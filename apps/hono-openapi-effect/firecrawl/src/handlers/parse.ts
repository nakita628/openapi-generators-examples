import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { AuditMetadataSchema, ScrapeResponseSchema, RedactPIIEntitySchema } from '../components'

export const parseHandler = new Hono()
  .post(
    '/parse',
    describeRoute({
      summary: 'Upload and parse a file',
      operationId: 'parseFile',
      tags: ['Scraping'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScrapeResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    code: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['BAD_REQUEST'] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Invalid multipart form-data request.'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Payment required to access this resource.'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          'Request rate limit exceeded. Please wait and try again later.',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    code: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['UNKNOWN_ERROR'] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['An unexpected error occurred on the server.'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.instanceOf(File).annotate({
            description:
              'The file bytes to parse. Supported extensions: .html, .htm, .xhtml, .pdf, .docx, .doc, .docm, .odt, .ods, .odp, .rtf, .xlsx, .xls, .xlsm, .xlsb, .pptx, .ppt, .pptm, .epub, .csv.',
          }),
          options: Schema.Struct({
            formats: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Union([
                      Schema.Struct({ type: Schema.Literal('markdown') }),
                      Schema.Struct({ type: Schema.Literal('summary') }),
                      Schema.Struct({ type: Schema.Literal('html') }),
                      Schema.Struct({ type: Schema.Literal('rawHtml') }),
                      Schema.Struct({ type: Schema.Literal('links') }),
                      Schema.Struct({ type: Schema.Literal('images') }),
                      Schema.Struct({
                        type: Schema.Literal('json'),
                        schema: Schema.optionalKey(
                          Schema.Struct({}).annotate({
                            description:
                              'The schema to use for the JSON output. Must conform to [JSON Schema](https://json-schema.org/).',
                          }),
                        ),
                        prompt: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The prompt to use for the JSON output',
                          }),
                        ),
                      }),
                    ]),
                  ),
                ),
              ).annotate({
                description:
                  'Output formats supported for `/parse` uploads. Browser-rendering formats and change tracking are not supported.',
              }),
            ),
            onlyMainContent: Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
              .annotate({
                description:
                  'Only return the main content of the page excluding headers, navs, footers, etc.',
              }),
            includeTags: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ).annotate({ description: 'Tags to include in the output.' }),
            ),
            excludeTags: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ).annotate({ description: 'Tags to exclude from the output.' }),
            ),
            headers: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description: 'Headers to send when additional network requests are required.',
              }),
            ),
            timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(300000))
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(30000)))
              .annotate({
                description:
                  'Timeout in milliseconds for the request. Default is 30000 (30 seconds). Maximum is 300000 (300 seconds).',
              }),
            parsers: Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        type: Schema.Literal('pdf'),
                        mode: Schema.Literals(['fast', 'auto', 'ocr'])
                          .pipe(Schema.withDecodingDefaultType(Effect.succeed('auto')))
                          .annotate({
                            description:
                              'PDF parsing mode. "fast": text-only extraction. "auto": text-first with OCR fallback. "ocr": OCR on every page.',
                          }),
                        maxPages: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(1),
                              Schema.isLessThanOrEqualTo(10000),
                            )
                            .annotate({
                              description: 'Maximum number of pages to parse from the PDF.',
                            }),
                        ),
                        pages: Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Boolean,
                              SchemaTransformation.transform({
                                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                encode: (output) => (output ? 'true' : 'false'),
                              }),
                            ),
                          )
                          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                          .annotate({
                            description:
                              'Include physical per-page markdown alongside the document markdown. Populates the `pages` field on the document as an array of { pageNumber, markdown }. No additional cost.',
                          }),
                        blocks: Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Boolean,
                              SchemaTransformation.transform({
                                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                encode: (output) => (output ? 'true' : 'false'),
                              }),
                            ),
                          )
                          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                          .annotate({
                            description:
                              'Include per-page typed layout blocks alongside the document markdown. Populates the `blocks` field on the document: typed blocks (title, section_header, text, table, formula, figure, caption, ...) with normalized bounding boxes, reading order, character-span links into the markdown, and per-block confidence. No additional cost.',
                          }),
                        pageMarkers: Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Boolean,
                              SchemaTransformation.transform({
                                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                encode: (output) => (output ? 'true' : 'false'),
                              }),
                            ),
                          )
                          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                          .annotate({
                            description:
                              'Annotate page breaks in the document markdown: pages are joined with `\\n\\n---\\n\\n<!-- page N -->\\n\\n`, where N is the 1-based physical page of the content that follows. Markers appear between pages only (no leading marker for page 1), and numbering may skip pages merged across a page break — use `pages: true` when every physical page is needed. No new response field; no additional cost.',
                          }),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['type', 'mode', 'maxPages', 'pages', 'blocks', 'pageMarkers'].includes(
                            key,
                          ),
                        ),
                      ),
                    ),
                  ]),
                ),
              ),
            ).annotate({
              description:
                'Controls file parser behavior when relevant (for example PDF parser mode).',
            }),
            skipTlsVerification: Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
              .annotate({ description: 'Skip TLS certificate verification when making requests.' }),
            removeBase64Images: Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
              .annotate({
                description:
                  'Remove base64-encoded images from output and keep alt text placeholders.',
              }),
            blockAds: Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
              .annotate({ description: 'Enable ad and cookie popup blocking.' }),
            checkPromptInjection: Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
              .annotate({
                description:
                  'When enabled, scans the parsed content for prompt injection attempts before any LLM-backed format (such as json, summary or question) runs. If an injection is detected, the request fails with a 403 and error code SCRAPE_PROMPT_INJECTION_DETECTED. Adds 4 credits when the check runs. If the check cannot scan all of the content, the parse continues with a warning and the check is not billed.',
              }),
            redactPII: Schema.Union([
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
              Schema.StructWithRest(
                Schema.Struct({
                  mode: Schema.Literals(['accurate', 'aggressive', 'fast'])
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed('accurate')))
                    .annotate({
                      description:
                        'Redaction strategy. `accurate` is model-only and optimized for precision, `aggressive` increases recall with additional heuristics, and `fast` uses heuristics without the model call.',
                    }),
                  entities: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(RedactPIIEntitySchema)),
                    ).annotate({
                      description:
                        'Restrict redaction to these entity buckets. If omitted, all supported entities are redacted.',
                    }),
                  ),
                  replaceStyle: Schema.Literals(['tag', 'mask', 'remove'])
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed('tag')))
                    .annotate({
                      description:
                        '`tag` replaces spans with placeholders like `<EMAIL>`, `mask` replaces characters with `*`, and `remove` deletes the span text.',
                    }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['mode', 'entities', 'replaceStyle'].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Tuning options for PII redaction.' }),
            ])
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
              .annotate({
                description:
                  'Redact personally identifiable information from returned markdown. Pass `true` to use defaults, or an object to tune mode, entities, and replacement style.',
              }),
            proxy: Schema.optionalKey(
              Schema.Literals(['basic', 'auto']).annotate({
                description:
                  'Proxy mode for parse uploads. `/parse` supports only `basic` and `auto`.',
              }),
            ),
            origin: Schema.String.pipe(
              Schema.withDecodingDefaultType(Effect.succeed('api')),
            ).annotate({ description: 'Origin identifier for analytics and logging.' }),
            integration: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Optional integration identifier.',
              }),
            ),
            auditMetadata: Schema.optionalKey(AuditMetadataSchema),
            zeroDataRetention: Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
              .annotate({
                description:
                  'If true, this will enable zero data retention for this parse. To enable this feature, please contact help@firecrawl.dev',
              }),
          }).annotate({
            description: 'Optional parse options sent as JSON in the multipart `options` field.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/parse/formats',
    describeRoute({
      summary: 'List file formats supported by /parse',
      operationId: 'getParseFormats',
      tags: ['Scraping'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description:
            'Supported formats. Responses can be cached for up to an hour (`Cache-Control: private, max-age=3600`).',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                    data: Schema.optionalKey(
                      Schema.Struct({
                        formats: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              format: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Short name of the format, the canonical extension without the dot.',
                                  jsonSchemaExamples: ['docx'],
                                }),
                              ),
                              kind: Schema.optionalKey(
                                Schema.Literals(['document', 'image']).annotate({
                                  description:
                                    "Whether the format is parsed as a document or OCR'd as an image.",
                                  jsonSchemaExamples: ['document'],
                                }),
                              ),
                              extensions: Schema.optionalKey(
                                Schema.Array(Schema.String).annotate({
                                  description:
                                    'File extensions accepted for this format, canonical first.',
                                  jsonSchemaExamples: [['.docx']],
                                }),
                              ),
                              mimeTypes: Schema.optionalKey(
                                Schema.Array(Schema.String).annotate({
                                  description: 'MIME types accepted for this format.',
                                  jsonSchemaExamples: [
                                    [
                                      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                                    ],
                                  ],
                                }),
                              ),
                              available: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'Whether `/parse` accepts this format for your requests right now. Always `true` for documents; image formats are `false` where image OCR is not enabled.',
                                  jsonSchemaExamples: [true],
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Missing or invalid API key',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Unauthorized: Invalid token'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
