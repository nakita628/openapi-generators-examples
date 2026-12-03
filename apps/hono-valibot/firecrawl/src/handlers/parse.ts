import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AuditMetadataSchema, RedactPIIEntitySchema } from '../components'

export const parseHandler = new Hono()
  .post(
    '/parse',
    sValidator(
      'form',
      v.object({
        file: v.pipe(
          v.file(),
          v.description(
            'The file bytes to parse. Supported extensions: .html, .htm, .xhtml, .pdf, .docx, .doc, .docm, .odt, .ods, .odp, .rtf, .xlsx, .xls, .xlsm, .xlsb, .pptx, .ppt, .pptm, .epub, .csv.',
          ),
        ),
        options: v.optional(
          v.pipe(
            v.object({
              formats: v.optional(
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.union([
                        v.object({ type: v.literal('markdown') }),
                        v.object({ type: v.literal('summary') }),
                        v.object({ type: v.literal('html') }),
                        v.object({ type: v.literal('rawHtml') }),
                        v.object({ type: v.literal('links') }),
                        v.object({ type: v.literal('images') }),
                        v.object({
                          type: v.literal('json'),
                          schema: v.optional(
                            v.pipe(
                              v.object({}),
                              v.description(
                                'The schema to use for the JSON output. Must conform to [JSON Schema](https://json-schema.org/).',
                              ),
                            ),
                          ),
                          prompt: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('The prompt to use for the JSON output'),
                            ),
                          ),
                        }),
                      ]),
                    ),
                  ),
                  v.description(
                    'Output formats supported for `/parse` uploads. Browser-rendering formats and change tracking are not supported.',
                  ),
                ),
              ),
              onlyMainContent: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  'true',
                ),
                v.description(
                  'Only return the main content of the page excluding headers, navs, footers, etc.',
                ),
              ),
              includeTags: v.optional(
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.description('Tags to include in the output.'),
                ),
              ),
              excludeTags: v.optional(
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.description('Tags to exclude from the output.'),
                ),
              ),
              headers: v.optional(
                v.pipe(
                  v.object({}),
                  v.description('Headers to send when additional network requests are required.'),
                ),
              ),
              timeout: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', maximum: 300000 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.maxValue(300000),
                  ),
                  '30000',
                ),
                v.description(
                  'Timeout in milliseconds for the request. Default is 30000 (30 seconds). Maximum is 300000 (300 seconds).',
                ),
                v.metadata({ default: 30000 }),
              ),
              parsers: v.optional(
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.union([
                        v.strictObject({
                          type: v.literal('pdf'),
                          mode: v.pipe(
                            v.optional(v.picklist(['fast', 'auto', 'ocr']), 'auto'),
                            v.description(
                              'PDF parsing mode. "fast": text-only extraction. "auto": text-first with OCR fallback. "ocr": OCR on every page.',
                            ),
                          ),
                          maxPages: v.optional(
                            v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                                v.minValue(1),
                                v.maxValue(10000),
                              ),
                              v.description('Maximum number of pages to parse from the PDF.'),
                            ),
                          ),
                          pages: v.pipe(
                            v.optional(
                              v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              'false',
                            ),
                            v.description(
                              'Include physical per-page markdown alongside the document markdown. Populates the `pages` field on the document as an array of { pageNumber, markdown }. No additional cost.',
                            ),
                          ),
                          blocks: v.pipe(
                            v.optional(
                              v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              'false',
                            ),
                            v.description(
                              'Include per-page typed layout blocks alongside the document markdown. Populates the `blocks` field on the document: typed blocks (title, section_header, text, table, formula, figure, caption, ...) with normalized bounding boxes, reading order, character-span links into the markdown, and per-block confidence. No additional cost.',
                            ),
                          ),
                          pageMarkers: v.pipe(
                            v.optional(
                              v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              'false',
                            ),
                            v.description(
                              'Annotate page breaks in the document markdown: pages are joined with `\\n\\n---\\n\\n<!-- page N -->\\n\\n`, where N is the 1-based physical page of the content that follows. Markers appear between pages only (no leading marker for page 1), and numbering may skip pages merged across a page break — use `pages: true` when every physical page is needed. No new response field; no additional cost.',
                            ),
                          ),
                        }),
                      ]),
                    ),
                  ),
                  v.description(
                    'Controls file parser behavior when relevant (for example PDF parser mode).',
                  ),
                ),
              ),
              skipTlsVerification: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  'true',
                ),
                v.description('Skip TLS certificate verification when making requests.'),
              ),
              removeBase64Images: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  'true',
                ),
                v.description(
                  'Remove base64-encoded images from output and keep alt text placeholders.',
                ),
              ),
              blockAds: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  'true',
                ),
                v.description('Enable ad and cookie popup blocking.'),
              ),
              checkPromptInjection: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  'false',
                ),
                v.description(
                  'When enabled, scans the parsed content for prompt injection attempts before any LLM-backed format (such as json, summary or question) runs. If an injection is detected, the request fails with a 403 and error code SCRAPE_PROMPT_INJECTION_DETECTED. Adds 4 credits when the check runs. If the check cannot scan all of the content, the parse continues with a warning and the check is not billed.',
                ),
              ),
              redactPII: v.pipe(
                v.optional(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.pipe(
                      v.strictObject({
                        mode: v.pipe(
                          v.optional(v.picklist(['accurate', 'aggressive', 'fast']), 'accurate'),
                          v.description(
                            'Redaction strategy. `accurate` is model-only and optimized for precision, `aggressive` increases recall with additional heuristics, and `fast` uses heuristics without the model call.',
                          ),
                        ),
                        entities: v.optional(
                          v.pipe(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(RedactPIIEntitySchema),
                            ),
                            v.description(
                              'Restrict redaction to these entity buckets. If omitted, all supported entities are redacted.',
                            ),
                          ),
                        ),
                        replaceStyle: v.pipe(
                          v.optional(v.picklist(['tag', 'mask', 'remove']), 'tag'),
                          v.description(
                            '`tag` replaces spans with placeholders like `<EMAIL>`, `mask` replaces characters with `*`, and `remove` deletes the span text.',
                          ),
                        ),
                      }),
                      v.description('Tuning options for PII redaction.'),
                    ),
                  ]),
                  'false',
                ),
                v.description(
                  'Redact personally identifiable information from returned markdown. Pass `true` to use defaults, or an object to tune mode, entities, and replacement style.',
                ),
              ),
              proxy: v.optional(
                v.pipe(
                  v.picklist(['basic', 'auto']),
                  v.description(
                    'Proxy mode for parse uploads. `/parse` supports only `basic` and `auto`.',
                  ),
                ),
              ),
              origin: v.pipe(
                v.optional(v.string(), 'api'),
                v.description('Origin identifier for analytics and logging.'),
              ),
              integration: v.optional(
                v.pipe(v.nullable(v.string()), v.description('Optional integration identifier.')),
              ),
              auditMetadata: v.optional(AuditMetadataSchema),
              zeroDataRetention: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  'false',
                ),
                v.description(
                  'If true, this will enable zero data retention for this parse. To enable this feature, please contact help@firecrawl.dev',
                ),
              ),
            }),
            v.description('Optional parse options sent as JSON in the multipart `options` field.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/parse/formats', (c) => { throw new Error('Not implemented') })
