import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(ScrapeResponseSchema) } },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  code: z
                    .string()
                    .meta({ examples: ['BAD_REQUEST'] })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({ examples: ['Invalid multipart form-data request.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['Payment required to access this resource.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({
                      examples: ['Request rate limit exceeded. Please wait and try again later.'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  code: z
                    .string()
                    .meta({ examples: ['UNKNOWN_ERROR'] })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({ examples: ['An unexpected error occurred on the server.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      z.object({
        file: z
          .file()
          .meta({
            description:
              'The file bytes to parse. Supported extensions: .html, .htm, .xhtml, .pdf, .docx, .doc, .docm, .odt, .ods, .odp, .rtf, .xlsx, .xls, .xlsm, .xlsb, .pptx, .ppt, .pptm, .epub, .csv.',
          }),
        options: z
          .object({
            formats: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.union([
                    z.object({ type: z.literal('markdown') }),
                    z.object({ type: z.literal('summary') }),
                    z.object({ type: z.literal('html') }),
                    z.object({ type: z.literal('rawHtml') }),
                    z.object({ type: z.literal('links') }),
                    z.object({ type: z.literal('images') }),
                    z.object({
                      type: z.literal('json'),
                      schema: z
                        .object({})
                        .meta({
                          description:
                            'The schema to use for the JSON output. Must conform to [JSON Schema](https://json-schema.org/).',
                        })
                        .exactOptional(),
                      prompt: z
                        .string()
                        .meta({ description: 'The prompt to use for the JSON output' })
                        .exactOptional(),
                    }),
                  ]),
                ),
              )
              .meta({
                description:
                  'Output formats supported for `/parse` uploads. Browser-rendering formats and change tracking are not supported.',
              })
              .exactOptional(),
            onlyMainContent: z
              .stringbool()
              .default(true)
              .meta({
                description:
                  'Only return the main content of the page excluding headers, navs, footers, etc.',
              })
              .exactOptional(),
            includeTags: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .meta({ description: 'Tags to include in the output.' })
              .exactOptional(),
            excludeTags: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .meta({ description: 'Tags to exclude from the output.' })
              .exactOptional(),
            headers: z
              .object({})
              .meta({
                description: 'Headers to send when additional network requests are required.',
              })
              .exactOptional(),
            timeout: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().max(300000),
              )
              .default(30000)
              .meta({
                description:
                  'Timeout in milliseconds for the request. Default is 30000 (30 seconds). Maximum is 300000 (300 seconds).',
              })
              .exactOptional(),
            parsers: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.union([
                    z.strictObject({
                      type: z.literal('pdf'),
                      mode: z
                        .enum(['fast', 'auto', 'ocr'])
                        .default('auto')
                        .meta({
                          description:
                            'PDF parsing mode. "fast": text-only extraction. "auto": text-first with OCR fallback. "ocr": OCR on every page.',
                        })
                        .exactOptional(),
                      maxPages: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(1).max(10000),
                        )
                        .meta({ description: 'Maximum number of pages to parse from the PDF.' })
                        .exactOptional(),
                      pages: z
                        .stringbool()
                        .default(false)
                        .meta({
                          description:
                            'Include physical per-page markdown alongside the document markdown. Populates the `pages` field on the document as an array of { pageNumber, markdown }. No additional cost.',
                        })
                        .exactOptional(),
                      blocks: z
                        .stringbool()
                        .default(false)
                        .meta({
                          description:
                            'Include per-page typed layout blocks alongside the document markdown. Populates the `blocks` field on the document: typed blocks (title, section_header, text, table, formula, figure, caption, ...) with normalized bounding boxes, reading order, character-span links into the markdown, and per-block confidence. No additional cost.',
                        })
                        .exactOptional(),
                      pageMarkers: z
                        .stringbool()
                        .default(false)
                        .meta({
                          description:
                            'Annotate page breaks in the document markdown: pages are joined with `\\n\\n---\\n\\n<!-- page N -->\\n\\n`, where N is the 1-based physical page of the content that follows. Markers appear between pages only (no leading marker for page 1), and numbering may skip pages merged across a page break — use `pages: true` when every physical page is needed. No new response field; no additional cost.',
                        })
                        .exactOptional(),
                    }),
                  ]),
                ),
              )
              .meta({
                description:
                  'Controls file parser behavior when relevant (for example PDF parser mode).',
              })
              .exactOptional(),
            skipTlsVerification: z
              .stringbool()
              .default(true)
              .meta({ description: 'Skip TLS certificate verification when making requests.' })
              .exactOptional(),
            removeBase64Images: z
              .stringbool()
              .default(true)
              .meta({
                description:
                  'Remove base64-encoded images from output and keep alt text placeholders.',
              })
              .exactOptional(),
            blockAds: z
              .stringbool()
              .default(true)
              .meta({ description: 'Enable ad and cookie popup blocking.' })
              .exactOptional(),
            checkPromptInjection: z
              .stringbool()
              .default(false)
              .meta({
                description:
                  'When enabled, scans the parsed content for prompt injection attempts before any LLM-backed format (such as json, summary or question) runs. If an injection is detected, the request fails with a 403 and error code SCRAPE_PROMPT_INJECTION_DETECTED. Adds 4 credits when the check runs. If the check cannot scan all of the content, the parse continues with a warning and the check is not billed.',
              })
              .exactOptional(),
            redactPII: z
              .union([
                z.stringbool(),
                z
                  .strictObject({
                    mode: z
                      .enum(['accurate', 'aggressive', 'fast'])
                      .default('accurate')
                      .meta({
                        description:
                          'Redaction strategy. `accurate` is model-only and optimized for precision, `aggressive` increases recall with additional heuristics, and `fast` uses heuristics without the model call.',
                      })
                      .exactOptional(),
                    entities: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(RedactPIIEntitySchema),
                      )
                      .meta({
                        description:
                          'Restrict redaction to these entity buckets. If omitted, all supported entities are redacted.',
                      })
                      .exactOptional(),
                    replaceStyle: z
                      .enum(['tag', 'mask', 'remove'])
                      .default('tag')
                      .meta({
                        description:
                          '`tag` replaces spans with placeholders like `<EMAIL>`, `mask` replaces characters with `*`, and `remove` deletes the span text.',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Tuning options for PII redaction.' }),
              ])
              .default(false)
              .meta({
                description:
                  'Redact personally identifiable information from returned markdown. Pass `true` to use defaults, or an object to tune mode, entities, and replacement style.',
              })
              .exactOptional(),
            proxy: z
              .enum(['basic', 'auto'])
              .meta({
                description:
                  'Proxy mode for parse uploads. `/parse` supports only `basic` and `auto`.',
              })
              .exactOptional(),
            origin: z
              .string()
              .default('api')
              .meta({ description: 'Origin identifier for analytics and logging.' })
              .exactOptional(),
            integration: z
              .string()
              .nullable()
              .meta({ description: 'Optional integration identifier.' })
              .exactOptional(),
            auditMetadata: AuditMetadataSchema.exactOptional(),
            zeroDataRetention: z
              .stringbool()
              .default(false)
              .meta({
                description:
                  'If true, this will enable zero data retention for this parse. To enable this feature, please contact help@firecrawl.dev',
              })
              .exactOptional(),
          })
          .meta({
            description: 'Optional parse options sent as JSON in the multipart `options` field.',
          })
          .exactOptional(),
      }),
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
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                  data: z
                    .object({
                      formats: z
                        .array(
                          z.object({
                            format: z
                              .string()
                              .meta({
                                description:
                                  'Short name of the format, the canonical extension without the dot.',
                                examples: ['docx'],
                              })
                              .exactOptional(),
                            kind: z
                              .enum(['document', 'image'])
                              .meta({
                                description:
                                  "Whether the format is parsed as a document or OCR'd as an image.",
                                examples: ['document'],
                              })
                              .exactOptional(),
                            extensions: z
                              .array(z.string())
                              .meta({
                                description:
                                  'File extensions accepted for this format, canonical first.',
                                examples: [['.docx']],
                              })
                              .exactOptional(),
                            mimeTypes: z
                              .array(z.string())
                              .meta({
                                description: 'MIME types accepted for this format.',
                                examples: [
                                  [
                                    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                                  ],
                                ],
                              })
                              .exactOptional(),
                            available: z
                              .boolean()
                              .meta({
                                description:
                                  'Whether `/parse` accepts this format for your requests right now. Always `true` for documents; image formats are `false` where image OCR is not enabled.',
                                examples: [true],
                              })
                              .exactOptional(),
                          }),
                        )
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Missing or invalid API key',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({ examples: ['Unauthorized: Invalid token'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
