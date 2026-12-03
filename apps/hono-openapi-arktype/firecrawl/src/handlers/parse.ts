import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({ 'success?': 'boolean', 'code?': 'string', 'error?': 'string' }),
              ),
            },
          },
        },
        '402': {
          description: 'Payment required',
          content: { 'application/json': { schema: resolver(type({ 'error?': 'string' })) } },
        },
        '429': {
          description: 'Too many requests',
          content: { 'application/json': { schema: resolver(type({ 'error?': 'string' })) } },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'success?': 'boolean', 'code?': 'string', 'error?': 'string' }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      type({
        file: type('File').describe(
          'The file bytes to parse. Supported extensions: .html, .htm, .xhtml, .pdf, .docx, .doc, .docm, .odt, .ods, .odp, .rtf, .xlsx, .xls, .xlsm, .xlsb, .pptx, .ppt, .pptm, .epub, .csv.',
        ),
        'options?': type({
          'formats?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  type(
                    type(
                      type(
                        type(type(type({ type: "'markdown'" })).or(type({ type: "'summary'" }))).or(
                          type({ type: "'html'" }),
                        ),
                      ).or(type({ type: "'rawHtml'" })),
                    ).or(type({ type: "'links'" })),
                  ).or(type({ type: "'images'" })),
                ).or(
                  type({
                    type: "'json'",
                    'schema?': type({}).describe(
                      'The schema to use for the JSON output. Must conform to [JSON Schema](https://json-schema.org/).',
                    ),
                    'prompt?': type('string').describe('The prompt to use for the JSON output'),
                  }),
                ),
              ).array(),
            )
            .describe(
              'Output formats supported for `/parse` uploads. Browser-rendering formats and change tracking are not supported.',
            ),
          'onlyMainContent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Only return the main content of the page excluding headers, navs, footers, etc.',
            ),
          'includeTags?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Tags to include in the output.'),
          'excludeTags?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe('Tags to exclude from the output.'),
          'headers?': type({}).describe(
            'Headers to send when additional network requests are required.',
          ),
          'timeout?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer <= 300000')
            .describe(
              'Timeout in milliseconds for the request. Default is 30000 (30 seconds). Maximum is 300000 (300 seconds).',
            ),
          'parsers?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('unknown').pipe((data, ctx) => {
                  for (const branch of [
                    type({
                      type: "'pdf'",
                      'mode?': type("'fast' | 'auto' | 'ocr'").describe(
                        'PDF parsing mode. "fast": text-only extraction. "auto": text-first with OCR fallback. "ocr": OCR on every page.',
                      ),
                      'maxPages?': type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        })
                        .to('number.integer >= 1 & number.integer <= 10000')
                        .describe('Maximum number of pages to parse from the PDF.'),
                      'pages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                        .describe(
                          'Include physical per-page markdown alongside the document markdown. Populates the `pages` field on the document as an array of { pageNumber, markdown }. No additional cost.',
                        ),
                      'blocks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                        .describe(
                          'Include per-page typed layout blocks alongside the document markdown. Populates the `blocks` field on the document: typed blocks (title, section_header, text, table, formula, figure, caption, ...) with normalized bounding boxes, reading order, character-span links into the markdown, and per-block confidence. No additional cost.',
                        ),
                      'pageMarkers?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      )
                        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                        .describe(
                          'Annotate page breaks in the document markdown: pages are joined with `\\n\\n---\\n\\n<!-- page N -->\\n\\n`, where N is the 1-based physical page of the content that follows. Markers appear between pages only (no leading marker for page 1), and numbering may skip pages merged across a page break — use `pages: true` when every physical page is needed. No new response field; no additional cost.',
                        ),
                      '+': 'reject',
                    }),
                  ]) {
                    const out = branch(data)
                    if (!(out instanceof type.errors)) return out
                  }
                  return ctx.error('one of the members')
                }),
              ).array(),
            )
            .describe('Controls file parser behavior when relevant (for example PDF parser mode).'),
          'skipTlsVerification?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Skip TLS certificate verification when making requests.'),
          'removeBase64Images?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Remove base64-encoded images from output and keep alt text placeholders.'),
          'blockAds?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Enable ad and cookie popup blocking.'),
          'checkPromptInjection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'When enabled, scans the parsed content for prompt injection attempts before any LLM-backed format (such as json, summary or question) runs. If an injection is detected, the request fails with a 403 and error code SCRAPE_PROMPT_INJECTION_DETECTED. Adds 4 credits when the check runs. If the check cannot scan all of the content, the parse continues with a warning and the check is not billed.',
            ),
          'redactPII?': type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                  /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                type({
                  'mode?': type("'accurate' | 'aggressive' | 'fast'").describe(
                    'Redaction strategy. `accurate` is model-only and optimized for precision, `aggressive` increases recall with additional heuristics, and `fast` uses heuristics without the model call.',
                  ),
                  'entities?': type('unknown')
                    .pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(RedactPIIEntitySchema).array(),
                    )
                    .describe(
                      'Restrict redaction to these entity buckets. If omitted, all supported entities are redacted.',
                    ),
                  'replaceStyle?': type("'tag' | 'mask' | 'remove'").describe(
                    '`tag` replaces spans with placeholders like `<EMAIL>`, `mask` replaces characters with `*`, and `remove` deletes the span text.',
                  ),
                  '+': 'reject',
                }).describe('Tuning options for PII redaction.'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'Redact personally identifiable information from returned markdown. Pass `true` to use defaults, or an object to tune mode, entities, and replacement style.',
            ),
          'proxy?': type("'basic' | 'auto'").describe(
            'Proxy mode for parse uploads. `/parse` supports only `basic` and `auto`.',
          ),
          'origin?': type('string').describe('Origin identifier for analytics and logging.'),
          'integration?': type('string | null').describe('Optional integration identifier.'),
          'auditMetadata?': AuditMetadataSchema,
          'zeroDataRetention?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'If true, this will enable zero data retention for this parse. To enable this feature, please contact help@firecrawl.dev',
            ),
        }).describe('Optional parse options sent as JSON in the multipart `options` field.'),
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
                type({
                  'success?': 'boolean',
                  'data?': type({
                    'formats?': type(
                      type({
                        'format?': type('string').describe(
                          'Short name of the format, the canonical extension without the dot.',
                        ),
                        'kind?': type("'document' | 'image'").describe(
                          "Whether the format is parsed as a document or OCR'd as an image.",
                        ),
                        'extensions?': type('string[]').describe(
                          'File extensions accepted for this format, canonical first.',
                        ),
                        'mimeTypes?': type('string[]').describe(
                          'MIME types accepted for this format.',
                        ),
                        'available?': type('boolean').describe(
                          'Whether `/parse` accepts this format for your requests right now. Always `true` for documents; image formats are `false` where image OCR is not enabled.',
                        ),
                      }),
                    ).array(),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Missing or invalid API key',
          content: {
            'application/json': {
              schema: resolver(type({ 'success?': 'boolean', 'error?': 'string' })),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
