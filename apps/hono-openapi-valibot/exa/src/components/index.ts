import { resolver } from 'hono-openapi'
import * as v from 'valibot'

type JsonValueType =
  | null
  | boolean
  | number
  | string
  | JsonValueType[]
  | { [key: string]: JsonValueType }

export const JsonValueSchema: v.GenericSchema<JsonValueType> = v.pipe(
  v.pipe(
    v.union([
      v.null(),
      v.boolean(),
      v.number(),
      v.string(),
      v.array(v.lazy(() => JsonValueSchema)),
      v.record(
        v.string(),
        v.lazy(() => JsonValueSchema),
      ),
    ]),
    v.description('Any JSON value.'),
  ),
  v.metadata({ ref: 'JsonValue' }),
)

export type JsonValue = v.InferOutput<typeof JsonValueSchema>

export const ContentsOptionsSchema = v.pipe(
  v.partial(
    v.object({
      text: v.union([
        v.pipe(
          v.union([
            v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'If true, returns full page text with default settings. If false, disables text return.',
              ),
            ),
            v.pipe(
              v.partial(
                v.object({
                  maxCharacters: v.union([
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000000)),
                      v.description(
                        'Maximum character limit for the full page text. Useful for controlling response size and API costs.',
                      ),
                    ),
                    v.null(),
                  ]),
                  includeHtmlTags: v.union([
                    v.pipe(
                      v.optional(v.boolean(), false),
                      v.description(
                        'If true, include lightweight HTML tags in returned text instead of plain markdown-style text.',
                      ),
                    ),
                    v.null(),
                  ]),
                  verbosity: v.union([
                    v.pipe(
                      v.optional(v.picklist(['compact', 'standard', 'full']), 'compact'),
                      v.description(
                        'Controls text rendering verbosity. compact focuses on main content, standard includes more surrounding page context, and full requests the most complete rendered text. Some pages may produce identical standard and full output.',
                      ),
                    ),
                    v.null(),
                  ]),
                  includeSections: v.union([
                    v.pipe(
                      v.array(
                        v.picklist([
                          'header',
                          'navigation',
                          'banner',
                          'body',
                          'sidebar',
                          'footer',
                          'metadata',
                        ]),
                      ),
                      v.description(
                        'Best-effort. Only include content classified into these semantic page sections. Section classification may be unavailable or incomplete for some pages; validate output if strict filtering is required.',
                      ),
                    ),
                    v.null(),
                  ]),
                  excludeSections: v.union([
                    v.pipe(
                      v.array(
                        v.picklist([
                          'header',
                          'navigation',
                          'banner',
                          'body',
                          'sidebar',
                          'footer',
                          'metadata',
                        ]),
                      ),
                      v.description(
                        'Exclude content classified into these semantic page sections. Section classification is best-effort.',
                      ),
                    ),
                    v.null(),
                  ]),
                }),
              ),
              v.description(
                'Advanced options for controlling text extraction. Use this when you need to limit text length or include HTML structure. Set `maxAgeHours: 0` to apply `includeHtmlTags`, `verbosity`, and section filters to freshly fetched content.',
              ),
            ),
          ]),
          v.description('Text extraction options for each result.'),
        ),
        v.null(),
      ]),
      highlights: v.union([
        v.pipe(
          v.union([
            v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'If true, returns highlights with default settings. If false, disables highlights.',
              ),
            ),
            v.pipe(
              v.partial(
                v.object({
                  query: v.union([
                    v.pipe(
                      v.string(),
                      v.description('Custom query that guides which highlights the LLM picks.'),
                    ),
                    v.null(),
                  ]),
                  verbosity: v.union([
                    v.pipe(
                      v.picklist(['low', 'medium', 'high']),
                      v.description(
                        'Preset highlight length: `low`, `medium`, and `high` allocate progressively larger token budgets for the returned highlights. With highlights.dynamic, the preset sets a single shared budget across the whole result set instead of a per-URL budget. Exact budgets are tuned by Exa and may change. Not compatible with maxCharacters or numSentences. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `verbosity` without it are rejected.',
                      ),
                    ),
                    v.null(),
                  ]),
                  dynamic: v.union([
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable Dynamic Highlights (research preview): considers all results together and allocates a single shared context budget across the result set instead of a per-document budget. Not compatible with maxCharacters. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `dynamic` without it are rejected.',
                      ),
                    ),
                    v.null(),
                  ]),
                  maxCharacters: v.union([
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000000)),
                      v.description(
                        'Maximum number of characters to return for highlights. Controls the total length of highlight text returned per URL. Not compatible with highlights.dynamic.',
                      ),
                    ),
                    v.null(),
                  ]),
                  numSentences: v.union([
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(1)),
                      v.description(
                        'Deprecated. Use `maxCharacters` instead. Currently mapped to a character budget of about 1333 characters per sentence. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
                      ),
                      v.metadata({ deprecated: true }),
                    ),
                    v.null(),
                  ]),
                  highlightsPerUrl: v.union([
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(1)),
                      v.description(
                        'Deprecated. Currently ignored. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
                      ),
                      v.metadata({ deprecated: true }),
                    ),
                    v.null(),
                  ]),
                }),
              ),
              v.description(
                'Advanced options for steering highlight extraction. Pass highlights: true for the highest-quality default; supply this object only when you need to guide selection with your own query.',
              ),
            ),
          ]),
          v.description('Text snippets the LLM identifies as most relevant from each page.'),
        ),
        v.null(),
      ]),
      summary: v.union([
        v.pipe(
          v.partial(
            v.object({
              query: v.union([
                v.pipe(v.string(), v.description('Custom query for the LLM-generated summary.')),
                v.null(),
              ]),
              schema: v.union([
                v.pipe(
                  v.record(v.string(), JsonValueSchema),
                  v.description(
                    'JSON schema for structured output from summary. See https://json-schema.org/overview/what-is-jsonschema for JSON Schema documentation.',
                  ),
                ),
                v.null(),
              ]),
            }),
          ),
          v.description('Summary of the webpage.'),
        ),
        v.null(),
      ]),
      extras: v.union([
        v.pipe(
          v.partial(
            v.object({
              links: v.union([
                v.pipe(
                  v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)), 0),
                  v.description('Number of URLs to return from each webpage.'),
                ),
                v.null(),
              ]),
              imageLinks: v.union([
                v.pipe(
                  v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)), 0),
                  v.description('Number of images to return for each result.'),
                ),
                v.null(),
              ]),
              richImageLinks: v.union([
                v.pipe(
                  v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)), 0),
                  v.description('Number of rich image links to return for each result.'),
                ),
                v.null(),
              ]),
              richLinks: v.union([
                v.pipe(
                  v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)), 0),
                  v.description('Deprecated. Number of rich links to return for each result.'),
                  v.metadata({ deprecated: true }),
                ),
                v.null(),
              ]),
              codeBlocks: v.union([
                v.pipe(
                  v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)), 0),
                  v.description('Deprecated. Number of code blocks to return for each result.'),
                  v.metadata({ deprecated: true }),
                ),
                v.null(),
              ]),
            }),
          ),
          v.description('Extra parameters to pass.'),
        ),
        v.null(),
      ]),
      livecrawlTimeout: v.union([
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(90000)), 10000),
          v.description('The timeout for livecrawling in milliseconds.'),
        ),
        v.null(),
      ]),
      maxAgeHours: v.union([
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(720)),
          v.description(
            'Maximum age of cached content, in hours, up to 720. Cached content younger than this is used, and older pages are fetched fresh. `0` always fetches fresh content and `-1` always uses the cache. When omitted, cached content is used when available and pages without it are fetched live.',
          ),
        ),
        v.null(),
      ]),
      snapshotAsOf: v.union([
        v.pipe(
          v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('ISO 8601 date-time.'),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('ISO 8601 date (`YYYY-MM-DD`), interpreted as midnight UTC.'),
            ),
          ]),
          v.description(
            'Return the newest stored version of each page as of this instant. Accepts an ISO 8601 date-time (`2026-01-15T00:00:00Z`) or a date-only value (`2026-01-15`), which is interpreted as midnight UTC. Historical requests are served from stored versions only and never fetch the live page.',
          ),
        ),
        v.null(),
      ]),
      context: v.union([
        v.pipe(
          v.union([
            v.pipe(
              v.boolean(),
              v.description(
                'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
              ),
              v.metadata({ deprecated: true }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  maxCharacters: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000000)),
                    v.description('Maximum character limit for the context string.'),
                  ),
                }),
              ),
              v.description(
                'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
              ),
              v.metadata({ deprecated: true }),
            ),
          ]),
          v.description(
            'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
          ),
          v.metadata({ deprecated: true }),
        ),
        v.null(),
      ]),
      livecrawl: v.union([
        v.pipe(
          v.picklist(['never', 'always', 'fallback', 'preferred']),
          v.description(
            'Deprecated. Use `maxAgeHours` instead. Does not guarantee freshly fetched content. Cannot be combined with `maxAgeHours`.',
          ),
          v.metadata({ deprecated: true }),
        ),
        v.null(),
      ]),
      crawledBeforeDate: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Deprecated. Use `snapshotAsOf` instead. Alias of snapshotAsOf with identical behavior.',
        ),
        v.metadata({ deprecated: true }),
      ),
      subpages: v.union([
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 0),
          v.description(
            'Deprecated. The number of subpages to crawl for each result. The actual number crawled may be limited by system constraints. To crawl subpages, send the result URLs to `/contents` with `subpages`.',
          ),
          v.metadata({ deprecated: true }),
        ),
        v.null(),
      ]),
      subpageTarget: v.union([
        v.pipe(
          v.union([
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.pipe(
              v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
              v.minLength(0),
              v.maxLength(100),
            ),
          ]),
          v.description(
            'Deprecated. Term to find specific subpages of search results. Can be a single string or an array of strings. To target subpages, send the result URLs to `/contents` with `subpageTarget`.',
          ),
          v.metadata({ deprecated: true }),
        ),
        v.null(),
      ]),
    }),
  ),
  v.metadata({ ref: 'ContentsOptions' }),
)

export type ContentsOptions = v.InferOutput<typeof ContentsOptionsSchema>

export const OutputSchemaTextSchema = v.pipe(
  v.object({ type: v.literal('text'), description: v.optional(v.string()) }),
  v.metadata({ ref: 'OutputSchemaText' }),
)

export type OutputSchemaText = v.InferOutput<typeof OutputSchemaTextSchema>

export const OutputSchemaObjectSchema = v.pipe(
  v.pipe(
    v.looseObject({
      type: v.literal('object'),
      description: v.optional(v.string()),
      properties: v.optional(v.record(v.string(), JsonValueSchema)),
      required: v.optional(v.array(v.string())),
      additionalProperties: v.optional(v.boolean()),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['type', 'description', 'properties', 'required', 'additionalProperties'].includes(key) ||
          v.safeParse(JsonValueSchema, value).success,
      ),
    ),
  ),
  v.metadata({ ref: 'OutputSchemaObject' }),
)

export type OutputSchemaObject = v.InferOutput<typeof OutputSchemaObjectSchema>

export const SearchRequestSchema = v.pipe(
  v.object({
    includeDomains: v.optional(
      v.union([
        v.pipe(
          v.pipe(v.array(v.string()), v.maxLength(1200)),
          v.description(
            'List of domains or domain paths to include in the search. Each entry can be a hostname (for example, `example.com`), a hostname with a path prefix (for example, `example.com/docs`), or a wildcard subdomain (for example, `*.example.com`). If specified, results will only come from the matching domains or paths. Use this parameter for domain or path filtering instead of adding a `site:` operator to the query.',
          ),
        ),
        v.null(),
      ]),
    ),
    excludeDomains: v.optional(
      v.union([
        v.pipe(
          v.pipe(v.array(v.string()), v.maxLength(1200)),
          v.description(
            'List of domains or domain paths to exclude from search results. Each entry can be a hostname (for example, `example.com`), a hostname with a path prefix (for example, `example.com/docs`), or a wildcard subdomain (for example, `*.example.com`). If specified, no results will be returned from the matching domains or paths. Use this parameter for domain or path filtering instead of adding a `site:` operator to the query.',
          ),
        ),
        v.null(),
      ]),
    ),
    startPublishedDate: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Only links with a published date after this will be returned. Must be specified in ISO 8601 format.',
          ),
        ),
        v.null(),
      ]),
    ),
    endPublishedDate: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Only links with a published date before this will be returned. Must be specified in ISO 8601 format.',
          ),
        ),
        v.null(),
      ]),
    ),
    numResults: v.optional(
      v.union([
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.description(
            'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
          ),
        ),
        v.null(),
      ]),
    ),
    moderation: v.optional(
      v.union([
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Enable content moderation to filter unsafe content from search results.'),
        ),
        v.null(),
      ]),
    ),
    contents: v.optional(
      v.union([
        v.pipe(
          ContentsOptionsSchema,
          v.description(
            'Content options for text, highlights, summary, extras, and freshness controls.',
          ),
        ),
        v.null(),
      ]),
    ),
    query: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The query string for the search.'),
    ),
    additionalQueries: v.optional(
      v.union([
        v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(10)),
          v.description(
            'Additional query variations for deep-search variants. Only works with a deep-search type. When provided, these queries are used alongside the main query for broader results.',
          ),
        ),
        v.null(),
      ]),
    ),
    type: v.pipe(
      v.optional(
        v.union([
          v.pipe(
            v.literal('auto'),
            v.description(
              'The default. A balanced mode that optimizes for both quality and speed and is recommended for most applications.',
            ),
          ),
          v.pipe(
            v.literal('lite'),
            v.description(
              'Low-cost, low-latency search for real-time and interactive experiences such as chat, voice agents, and autocomplete. Accepts only `query` (a single string), `objective`, `userIdentifier`, `metadata`, `category`, `numResults`, `contents.highlights`, `contents.text`, `contents.snapshotAsOf`, `userLocation`, `includeDomains`, `excludeDomains`, `startPublishedDate`, `endPublishedDate`, `moderation`, and `compliance`; a request that sets any other parameter is rejected. Serves cached content only; it never fetches live, so the freshness options are rejected.',
            ),
          ),
          v.pipe(
            v.literal('deep-lite'),
            v.description(
              'Performs lightweight research with synthesized results and a consistent 4-second latency, lower than full deep search.',
            ),
          ),
          v.pipe(
            v.literal('deep'),
            v.description('Conducts comprehensive multi-step research with synthesis.'),
          ),
          v.pipe(
            v.literal('instant'),
            v.description(
              'Legacy. Use `lite` instead. Runs a minimum-latency search that trades some search depth for speed. Unlike `lite`, it accepts every search parameter.',
            ),
          ),
          v.pipe(
            v.literal('fast'),
            v.description(
              'Legacy. Use `lite` instead. Runs a reduced-latency search for user-facing and interactive workflows. Unlike `lite`, it accepts every search parameter.',
            ),
          ),
          v.pipe(
            v.literal('deep-reasoning'),
            v.description(
              'Legacy. Use `deep` instead. Runs `deep` with stronger reasoning at each step, for complex analysis and decision-making tasks. For agentic, multi-step research, use the Agent API.',
            ),
          ),
          v.string(),
          v.null(),
        ]),
        'auto',
      ),
      v.description(
        'The search mode to use. Defaults to `auto`, a balanced mode recommended for most applications.\n\n- `auto`: The default. A balanced mode that optimizes for both quality and speed and is recommended for most applications.\n- `lite`: Low-cost, low-latency search for real-time and interactive experiences such as chat, voice agents, and autocomplete. Accepts only `query` (a single string), `objective`, `userIdentifier`, `metadata`, `category`, `numResults`, `contents.highlights`, `contents.text`, `contents.snapshotAsOf`, `userLocation`, `includeDomains`, `excludeDomains`, `startPublishedDate`, `endPublishedDate`, `moderation`, and `compliance`; a request that sets any other parameter is rejected. Serves cached content only; it never fetches live, so the freshness options are rejected.\n- `deep-lite`: Performs lightweight research with synthesized results and a consistent 4-second latency, lower than full deep search.\n- `deep`: Conducts comprehensive multi-step research with synthesis.\n- `instant`: Legacy. Use `lite` instead. Runs a minimum-latency search that trades some search depth for speed. Unlike `lite`, it accepts every search parameter.\n- `fast`: Legacy. Use `lite` instead. Runs a reduced-latency search for user-facing and interactive workflows. Unlike `lite`, it accepts every search parameter.\n- `deep-reasoning`: Legacy. Use `deep` instead. Runs `deep` with stronger reasoning at each step, for complex analysis and decision-making tasks. For agentic, multi-step research, use the Agent API.',
      ),
    ),
    category: v.optional(
      v.union([
        v.pipe(
          v.picklist([
            'company',
            'publication',
            'news',
            'personal site',
            'financial report',
            'people',
          ]),
          v.description(
            'A data category to focus on. Other strings are accepted and used as category hints. `people` and `company` return higher-quality people profiles and company pages. `publication` returns scholarly publications such as research papers, preprints, and journal articles, with metadata like authors, venue, and citations. `company` and `people` do not support `startPublishedDate` or `endPublishedDate`, and `people` also does not support `excludeDomains`. Requests that set an unsupported filter return a 400 error.',
          ),
        ),
        v.null(),
      ]),
    ),
    userLocation: v.optional(
      v.union([
        v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.description('The two-letter ISO 3166-1 country code of the user, e.g. `US`.'),
            ),
            v.pipe(
              v.strictObject({
                country: v.pipe(
                  v.string(),
                  v.description('The two-letter ISO 3166-1 country code of the user, e.g. `US`.'),
                ),
              }),
              v.description("The user's country only. Equivalent to the string form."),
            ),
            v.pipe(
              v.strictObject({
                country: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('The two-letter ISO 3166-1 country code of the user, e.g. `US`.'),
                  ),
                ),
                latitude: v.pipe(
                  v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                  v.description("The user's latitude in decimal degrees."),
                ),
                longitude: v.pipe(
                  v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                  v.description("The user's longitude in decimal degrees."),
                ),
              }),
              v.description("The user's coordinates, with an optional country."),
            ),
          ]),
          v.description(
            'The end user\'s location, as a two-letter ISO 3166-1 country code (e.g. `US`) or an object with `country`, a `latitude` and `longitude` pair, or both. The country localizes results. Coordinates are used only for queries that name no place but depend on where the user is, such as "coffee near me". They do not set a country, so send `country` with them to localize results. Send only the precision your use case needs.',
          ),
        ),
        v.null(),
      ]),
    ),
    compliance: v.optional(
      v.union([
        v.pipe(
          v.literal('hipaa'),
          v.description(
            'Enterprise-only compliance mode. Set to `hipaa` for HIPAA mode. Requires cache-only retrieval with supported parameters. See the HIPAA docs for details.',
          ),
        ),
        v.null(),
      ]),
    ),
    outputSchema: v.optional(
      v.union([
        v.pipe(
          v.union([
            v.intersect([OutputSchemaTextSchema, v.object({ type: v.literal('text') })]),
            v.intersect([OutputSchemaObjectSchema, v.object({ type: v.literal('object') })]),
          ]),
          v.description(
            'JSON schema for synthesized output. Supported root types are "text" and "object". When provided, the response includes an output object whose content matches this schema. Works with every search type and adds about 2 seconds of synthesis latency on top of the selected search type. Object schemas are limited to 10 properties in total (nested and array items properties count toward the limit) and 2 levels of nesting, and every array must define items.',
          ),
        ),
        v.null(),
      ]),
    ),
    objective: v.optional(
      v.pipe(
        v.union([v.pipe(v.string(), v.maxCodePoints(4096)), v.null()]),
        v.description(
          'The broader goal this search serves: the task the caller is working on, beyond the query itself. When exposing this field to an agent as a tool parameter, describe it as: "Goal for this search turn; say which documents should rank first, which should be excluded, and what specific facts or figures to pull from them."',
        ),
      ),
    ),
    userIdentifier: v.optional(
      v.pipe(
        v.union([
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.null(),
        ]),
        v.description(
          'An opaque ID your platform assigns to the end user this request is made for, such as a UUID. Lets Exa attribute usage to that end user rather than your whole team. Must not contain personal information such as an email address, phone number, username, or name. Hash such values before sending them. 1 to 64 characters: letters, digits, underscores, and hyphens. Retained even when your team has Zero Data Retention enabled. Does not affect results.',
        ),
        v.metadata({ examples: ['7f3a9c52-1d4e-4b8a-9e60-2c5d8a1f0b37'] }),
      ),
    ),
    systemPrompt: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.description(
            'Additional instructions that guide generated output or agent behavior. Use this for source preferences, novelty constraints, duplication constraints, or other behavior guidance.',
          ),
        ),
        v.null(),
      ]),
    ),
    stream: v.optional(
      v.union([
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Requests server-sent events for synthesized output streaming. Streaming is currently used only when outputSchema is provided; otherwise the endpoint returns the normal JSON search response.',
          ),
        ),
        v.null(),
      ]),
    ),
    startCrawlDate: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "Deprecated. Ignored by the API. Setting it adds an `IGNORED_FIELD` warning to the response's `warnings`.",
          ),
          v.metadata({ deprecated: true }),
        ),
        v.null(),
      ]),
    ),
    endCrawlDate: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "Deprecated. Ignored by the API. Setting it adds an `IGNORED_FIELD` warning to the response's `warnings`.",
          ),
          v.metadata({ deprecated: true }),
        ),
        v.null(),
      ]),
    ),
    includeText: v.optional(
      v.pipe(
        v.union([
          v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(4096))), v.maxLength(50)),
          v.null(),
        ]),
        v.description(
          'Deprecated. List of strings that must be present in the webpage text of results. Matching is approximate (word-level rather than exact phrase), so a multi-word entry can match pages where its words appear separately. Up to 50 strings, each up to 4096 characters.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    excludeText: v.optional(
      v.pipe(
        v.union([
          v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(4096))), v.maxLength(50)),
          v.null(),
        ]),
        v.description(
          'Deprecated. List of strings that must not be present in the webpage text of results. Matching is approximate (word-level rather than exact phrase). Up to 50 strings, each up to 4096 characters.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    context: v.optional(
      v.union([
        v.pipe(
          v.union([
            v.pipe(
              v.boolean(),
              v.description(
                'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
              ),
              v.metadata({ deprecated: true }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  maxCharacters: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000000)),
                    v.description('Maximum character limit for the context string.'),
                  ),
                }),
              ),
              v.description(
                'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
              ),
              v.metadata({ deprecated: true }),
            ),
          ]),
          v.description(
            'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
          ),
          v.metadata({ deprecated: true }),
        ),
        v.null(),
      ]),
    ),
  }),
  v.metadata({ ref: 'SearchRequest' }),
)

export type SearchRequest = v.InferOutput<typeof SearchRequestSchema>

export const ContentsRequestSchema = v.pipe(
  v.pipe(
    v.union([v.any(), v.any()]),
    v.description('Provide either `ids` or `urls`, but not both.'),
  ),
  v.metadata({ ref: 'ContentsRequest' }),
)

export type ContentsRequest = v.InferOutput<typeof ContentsRequestSchema>

export const AnswerRequestSchema = v.pipe(
  v.object({
    query: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Natural-language question or instructions for the request.'),
    ),
    stream: v.pipe(
      v.optional(v.boolean(), false),
      v.description('If true, the response is returned as a server-sent events (SSE) stream.'),
    ),
    text: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If true, returns full page text with default settings. If false, disables text return.',
      ),
    ),
    model: v.pipe(
      v.optional(v.picklist(['exa', 'exa-pro', 'exa-research', 'exa-fast']), 'exa'),
      v.description('The model used to generate the answer.'),
    ),
    systemPrompt: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Additional instructions that guide generated output or agent behavior. Use this for source preferences, novelty constraints, duplication constraints, or other behavior guidance.',
        ),
      ),
    ),
    userLocation: v.optional(
      v.union([
        v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.description('The two-letter ISO 3166-1 country code of the user, e.g. `US`.'),
            ),
            v.pipe(
              v.strictObject({
                country: v.pipe(
                  v.string(),
                  v.description('The two-letter ISO 3166-1 country code of the user, e.g. `US`.'),
                ),
              }),
              v.description("The user's country only. Equivalent to the string form."),
            ),
            v.pipe(
              v.strictObject({
                country: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('The two-letter ISO 3166-1 country code of the user, e.g. `US`.'),
                  ),
                ),
                latitude: v.pipe(
                  v.pipe(v.number(), v.minValue(-90), v.maxValue(90)),
                  v.description("The user's latitude in decimal degrees."),
                ),
                longitude: v.pipe(
                  v.pipe(v.number(), v.minValue(-180), v.maxValue(180)),
                  v.description("The user's longitude in decimal degrees."),
                ),
              }),
              v.description("The user's coordinates, with an optional country."),
            ),
          ]),
          v.description(
            'The end user\'s location, as a two-letter ISO 3166-1 country code (e.g. `US`) or an object with `country`, a `latitude` and `longitude` pair, or both. The country localizes results. Coordinates are used only for queries that name no place but depend on where the user is, such as "coffee near me". They do not set a country, so send `country` with them to localize results. Send only the precision your use case needs.',
          ),
        ),
        v.null(),
      ]),
    ),
    outputSchema: v.optional(
      v.pipe(
        v.pipe(
          v.looseObject({
            type: v.optional(
              v.pipe(v.string(), v.description('The root schema type (typically "object").')),
            ),
            properties: v.optional(
              v.pipe(
                v.record(v.string(), JsonValueSchema),
                v.description(
                  'An object where each key is a property name and each value is a JSON Schema describing that property (with `type`, `description`, etc).',
                ),
              ),
            ),
            required: v.optional(
              v.pipe(v.array(v.string()), v.description('List of required property names.')),
            ),
            description: v.optional(
              v.pipe(v.string(), v.description('A description of the schema.')),
            ),
            additionalProperties: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Whether to allow properties not listed in `properties`.'),
            ),
          }),
          v.check((input) =>
            Object.entries(input).every(
              ([key, value]) =>
                ['type', 'properties', 'required', 'description', 'additionalProperties'].includes(
                  key,
                ) || v.safeParse(JsonValueSchema, value).success,
            ),
          ),
        ),
        v.description(
          'A [JSON Schema Draft 7](https://json-schema.org/draft-07) specification for the desired answer structure. When provided, the answer is returned as a structured object matching the schema instead of a plain string.',
        ),
      ),
    ),
    userIdentifier: v.optional(
      v.pipe(
        v.union([
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.null(),
        ]),
        v.description(
          'An opaque ID your platform assigns to the end user this request is made for, such as a UUID. Lets Exa attribute usage to that end user rather than your whole team. Must not contain personal information such as an email address, phone number, username, or name. Hash such values before sending them. 1 to 64 characters: letters, digits, underscores, and hyphens. Retained even when your team has Zero Data Retention enabled. Does not affect results.',
        ),
        v.metadata({ examples: ['7f3a9c52-1d4e-4b8a-9e60-2c5d8a1f0b37'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'AnswerRequest' }),
)

export type AnswerRequest = v.InferOutput<typeof AnswerRequestSchema>

export const FindSimilarRequestSchema = v.pipe(
  v.object({
    includeDomains: v.optional(
      v.union([
        v.pipe(
          v.pipe(v.array(v.string()), v.maxLength(1200)),
          v.description(
            'List of domains or domain paths to include in the search. Each entry can be a hostname (for example, `example.com`), a hostname with a path prefix (for example, `example.com/docs`), or a wildcard subdomain (for example, `*.example.com`). If specified, results will only come from the matching domains or paths. Use this parameter for domain or path filtering instead of adding a `site:` operator to the query.',
          ),
        ),
        v.null(),
      ]),
    ),
    excludeDomains: v.optional(
      v.union([
        v.pipe(
          v.pipe(v.array(v.string()), v.maxLength(1200)),
          v.description(
            'List of domains or domain paths to exclude from search results. Each entry can be a hostname (for example, `example.com`), a hostname with a path prefix (for example, `example.com/docs`), or a wildcard subdomain (for example, `*.example.com`). If specified, no results will be returned from the matching domains or paths. Use this parameter for domain or path filtering instead of adding a `site:` operator to the query.',
          ),
        ),
        v.null(),
      ]),
    ),
    startPublishedDate: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Only links with a published date after this will be returned. Must be specified in ISO 8601 format.',
          ),
        ),
        v.null(),
      ]),
    ),
    endPublishedDate: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Only links with a published date before this will be returned. Must be specified in ISO 8601 format.',
          ),
        ),
        v.null(),
      ]),
    ),
    numResults: v.optional(
      v.union([
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.description(
            'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
          ),
        ),
        v.null(),
      ]),
    ),
    contents: v.optional(
      v.union([
        v.pipe(
          ContentsOptionsSchema,
          v.description(
            'Content options for text, highlights, summary, extras, and freshness controls.',
          ),
        ),
        v.null(),
      ]),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.minCodePoints(3)),
      v.description('The url for which you would like to find similar links.'),
    ),
    category: v.optional(
      v.union([
        v.pipe(
          v.picklist([
            'company',
            'publication',
            'news',
            'personal site',
            'financial report',
            'people',
          ]),
          v.description(
            'A data category to focus on. Other strings are accepted and used as category hints. `people` and `company` return higher-quality people profiles and company pages. `publication` returns scholarly publications such as research papers, preprints, and journal articles, with metadata like authors, venue, and citations. With `company` or `people`, domain, URL, published-date, and text filters are ignored.',
          ),
        ),
        v.null(),
      ]),
    ),
    excludeSourceDomain: v.optional(
      v.union([
        v.pipe(
          v.boolean(),
          v.description('If true, results from the same domain as the source url are excluded.'),
        ),
        v.null(),
      ]),
    ),
    startCrawlDate: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Deprecated. Ignored by the API.'),
          v.metadata({ deprecated: true }),
        ),
        v.null(),
      ]),
    ),
    endCrawlDate: v.optional(
      v.union([
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Deprecated. Ignored by the API.'),
          v.metadata({ deprecated: true }),
        ),
        v.null(),
      ]),
    ),
    includeText: v.optional(
      v.pipe(
        v.union([
          v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(4096))), v.maxLength(50)),
          v.null(),
        ]),
        v.description(
          'Deprecated. List of strings that must be present in the webpage text of results. Matching is approximate (word-level rather than exact phrase), so a multi-word entry can match pages where its words appear separately. Up to 50 strings, each up to 4096 characters. Ignored for the `company` and `people` categories.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    excludeText: v.optional(
      v.pipe(
        v.union([
          v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(4096))), v.maxLength(50)),
          v.null(),
        ]),
        v.description(
          'Deprecated. List of strings that must not be present in the webpage text of results. Matching is approximate (word-level rather than exact phrase). Up to 50 strings, each up to 4096 characters. Ignored for the `company` and `people` categories.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.metadata({ ref: 'FindSimilarRequest' }),
)

export type FindSimilarRequest = v.InferOutput<typeof FindSimilarRequestSchema>

export const SummaryWithMaxTokensOptionsSchema = v.pipe(
  v.partial(
    v.object({
      query: v.union([
        v.pipe(v.string(), v.description('Custom query for the LLM-generated summary.')),
        v.null(),
      ]),
      maxTokens: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Deprecated. Maximum tokens for the generated summary.'),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'SummaryWithMaxTokensOptions' }),
)

export type SummaryWithMaxTokensOptions = v.InferOutput<typeof SummaryWithMaxTokensOptionsSchema>

export const SearchMonitorContentsSchema = v.pipe(
  v.pipe(
    v.object({
      text: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'If true, returns full page text with default settings. If false, disables text return.',
              ),
            ),
            v.pipe(
              v.partial(
                v.object({
                  maxCharacters: v.union([
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000000)),
                      v.description(
                        'Maximum character limit for the full page text. Useful for controlling response size and API costs.',
                      ),
                    ),
                    v.null(),
                  ]),
                  includeHtmlTags: v.union([
                    v.pipe(
                      v.optional(v.boolean(), false),
                      v.description(
                        'If true, include lightweight HTML tags in returned text instead of plain markdown-style text.',
                      ),
                    ),
                    v.null(),
                  ]),
                  verbosity: v.union([
                    v.pipe(
                      v.optional(v.picklist(['compact', 'standard', 'full']), 'compact'),
                      v.description(
                        'Controls text rendering verbosity. compact focuses on main content, standard includes more surrounding page context, and full requests the most complete rendered text. Some pages may produce identical standard and full output.',
                      ),
                    ),
                    v.null(),
                  ]),
                  includeSections: v.union([
                    v.pipe(
                      v.array(
                        v.picklist([
                          'header',
                          'navigation',
                          'banner',
                          'body',
                          'sidebar',
                          'footer',
                          'metadata',
                        ]),
                      ),
                      v.description(
                        'Best-effort. Only include content classified into these semantic page sections. Section classification may be unavailable or incomplete for some pages; validate output if strict filtering is required.',
                      ),
                    ),
                    v.null(),
                  ]),
                  excludeSections: v.union([
                    v.pipe(
                      v.array(
                        v.picklist([
                          'header',
                          'navigation',
                          'banner',
                          'body',
                          'sidebar',
                          'footer',
                          'metadata',
                        ]),
                      ),
                      v.description(
                        'Exclude content classified into these semantic page sections. Section classification is best-effort.',
                      ),
                    ),
                    v.null(),
                  ]),
                }),
              ),
              v.description(
                'Advanced options for controlling text extraction. Use this when you need to limit text length or include HTML structure. Set `maxAgeHours: 0` to apply `includeHtmlTags`, `verbosity`, and section filters to freshly fetched content.',
              ),
            ),
          ]),
          v.description('Text extraction options for each result.'),
        ),
      ),
      highlights: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'If true, returns highlights with default settings. If false, disables highlights.',
              ),
            ),
            v.pipe(
              v.partial(
                v.object({
                  query: v.union([
                    v.pipe(
                      v.string(),
                      v.description('Custom query that guides which highlights the LLM picks.'),
                    ),
                    v.null(),
                  ]),
                  verbosity: v.union([
                    v.pipe(
                      v.picklist(['low', 'medium', 'high']),
                      v.description(
                        'Preset highlight length: `low`, `medium`, and `high` allocate progressively larger token budgets for the returned highlights. With highlights.dynamic, the preset sets a single shared budget across the whole result set instead of a per-URL budget. Exact budgets are tuned by Exa and may change. Not compatible with maxCharacters or numSentences. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `verbosity` without it are rejected.',
                      ),
                    ),
                    v.null(),
                  ]),
                  dynamic: v.union([
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable Dynamic Highlights (research preview): considers all results together and allocates a single shared context budget across the result set instead of a per-document budget. Not compatible with maxCharacters. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `dynamic` without it are rejected.',
                      ),
                    ),
                    v.null(),
                  ]),
                  maxCharacters: v.union([
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000000)),
                      v.description(
                        'Maximum number of characters to return for highlights. Controls the total length of highlight text returned per URL. Not compatible with highlights.dynamic.',
                      ),
                    ),
                    v.null(),
                  ]),
                  numSentences: v.union([
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(1)),
                      v.description(
                        'Deprecated. Use `maxCharacters` instead. Currently mapped to a character budget of about 1333 characters per sentence. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
                      ),
                      v.metadata({ deprecated: true }),
                    ),
                    v.null(),
                  ]),
                  highlightsPerUrl: v.union([
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(1)),
                      v.description(
                        'Deprecated. Currently ignored. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
                      ),
                      v.metadata({ deprecated: true }),
                    ),
                    v.null(),
                  ]),
                }),
              ),
              v.description(
                'Advanced options for steering highlight extraction. Pass highlights: true for the highest-quality default; supply this object only when you need to guide selection with your own query.',
              ),
            ),
          ]),
          v.description('Text snippets the LLM identifies as most relevant from each page.'),
        ),
      ),
      summary: v.optional(
        v.pipe(
          v.union([v.boolean(), SummaryWithMaxTokensOptionsSchema]),
          v.description(
            'Return an LLM-generated summary. Pass `true` for defaults, or an object with `query`.',
          ),
        ),
      ),
      extras: v.optional(
        v.pipe(
          v.partial(
            v.object({
              links: v.union([
                v.pipe(
                  v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)), 0),
                  v.description('Number of URLs to return from each webpage.'),
                ),
                v.null(),
              ]),
              imageLinks: v.union([
                v.pipe(
                  v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)), 0),
                  v.description('Number of images to return for each result.'),
                ),
                v.null(),
              ]),
              richImageLinks: v.union([
                v.pipe(
                  v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)), 0),
                  v.description('Number of rich image links to return for each result.'),
                ),
                v.null(),
              ]),
              richLinks: v.union([
                v.pipe(
                  v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)), 0),
                  v.description('Deprecated. Number of rich links to return for each result.'),
                  v.metadata({ deprecated: true }),
                ),
                v.null(),
              ]),
              codeBlocks: v.union([
                v.pipe(
                  v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)), 0),
                  v.description('Deprecated. Number of code blocks to return for each result.'),
                  v.metadata({ deprecated: true }),
                ),
                v.null(),
              ]),
            }),
          ),
          v.description('Extra parameters to pass.'),
        ),
      ),
      livecrawl: v.optional(
        v.pipe(
          v.union([v.picklist(['never', 'always', 'fallback', 'preferred']), v.literal('auto')]),
          v.description('Crawl strategy for fetching page content'),
        ),
      ),
      livecrawlTimeout: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(90000)), 10000),
        v.description('The timeout for livecrawling in milliseconds.'),
      ),
      maxAgeHours: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(720)),
          v.description(
            'Maximum age of cached content, in hours, up to 720. Cached content younger than this is used, and older pages are fetched fresh. `0` always fetches fresh content and `-1` always uses the cache. When omitted, cached content is used when available and pages without it are fetched live.',
          ),
        ),
      ),
      filterEmptyResults: v.optional(
        v.pipe(v.boolean(), v.description('Filter out results with no content')),
      ),
      subpages: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 0),
        v.description(
          'The number of subpages to crawl. The actual number crawled may be limited by system constraints.',
        ),
      ),
      subpageTarget: v.optional(
        v.pipe(
          v.union([
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.pipe(
              v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
              v.minLength(0),
              v.maxLength(100),
            ),
          ]),
          v.description(
            'Term to find specific subpages of search results. Can be a single string or an array of strings.',
          ),
        ),
      ),
      context: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.boolean(),
              v.description(
                'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
              ),
              v.metadata({ deprecated: true }),
            ),
            v.pipe(
              v.partial(
                v.object({
                  maxCharacters: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000000)),
                    v.description('Maximum character limit for the context string.'),
                  ),
                }),
              ),
              v.description(
                'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
              ),
              v.metadata({ deprecated: true }),
            ),
          ]),
          v.description(
            'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
    }),
    v.description(
      'Content extraction options applied to each search result. All fields are optional.',
    ),
  ),
  v.metadata({ ref: 'SearchMonitorContents' }),
)

export type SearchMonitorContents = v.InferOutput<typeof SearchMonitorContentsSchema>

export const SearchMonitorSearchSchema = v.pipe(
  v.object({
    query: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The query string for the search.'),
    ),
    numResults: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
      v.description(
        'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
      ),
    ),
    includeDomains: v.optional(
      v.pipe(v.array(v.string()), v.description('Restrict search results to these domains.')),
    ),
    excludeDomains: v.optional(
      v.pipe(v.array(v.string()), v.description('Exclude these domains from search results.')),
    ),
    contents: v.optional(SearchMonitorContentsSchema),
  }),
  v.metadata({ ref: 'SearchMonitorSearch' }),
)

export type SearchMonitorSearch = v.InferOutput<typeof SearchMonitorSearchSchema>

export const SearchMonitorTriggerSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.optional(v.literal('interval'), 'interval'),
      v.description('The type of trigger. Currently only `interval` is supported.'),
    ),
    period: v.pipe(
      v.string(),
      v.description(
        'A duration string specifying how often the monitor runs (e.g., "1h", "6h", "1d", "7d"). Single-unit only. Minimum interval is 1 hour. The schedule is anchored to the monitor\'s creation time (e.g., a daily monitor created at 2:30 PM runs daily around 2:30 PM).',
      ),
    ),
  }),
  v.metadata({ ref: 'SearchMonitorTrigger' }),
)

export type SearchMonitorTrigger = v.InferOutput<typeof SearchMonitorTriggerSchema>

export const SearchMonitorOutputSchemaSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.union([
          v.intersect([OutputSchemaTextSchema, v.object({ type: v.literal('text') })]),
          v.intersect([OutputSchemaObjectSchema, v.object({ type: v.literal('object') })]),
        ]),
        v.description(
          'JSON schema for synthesized output. Supported root types are "text" and "object". When provided, the response includes an output object whose content matches this schema. Works with every search type and adds about 2 seconds of synthesis latency on top of the selected search type. Object schemas are limited to 10 properties in total (nested and array items properties count toward the limit) and 2 levels of nesting, and every array must define items.',
        ),
      ),
      v.null(),
    ]),
    v.description(
      'Controls the format of the run output. Defaults to `{ "type": "text" }` if not specified. When `type` is `"text"`, the output is a plain text summary. When `type` is `"object"`, the output is structured JSON. If no `properties` are specified with `"object"` type, a schema is inferred automatically; otherwise the output adheres to the provided schema.',
    ),
  ),
  v.metadata({ ref: 'SearchMonitorOutputSchema' }),
)

export type SearchMonitorOutputSchema = v.InferOutput<typeof SearchMonitorOutputSchemaSchema>

export const SearchMonitorWebhookSchema = v.pipe(
  v.object({
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'The HTTPS URL to receive webhook events. Must not point to localhost or private IP ranges.',
      ),
    ),
    events: v.optional(
      v.pipe(
        v.array(
          v.picklist([
            'monitor.created',
            'monitor.updated',
            'monitor.deleted',
            'monitor.run.created',
            'monitor.run.completed',
          ]),
        ),
        v.description('Which events to subscribe to. Defaults to all events if not specified.'),
      ),
    ),
  }),
  v.metadata({ ref: 'SearchMonitorWebhook' }),
)

export type SearchMonitorWebhook = v.InferOutput<typeof SearchMonitorWebhookSchema>

export const CreateSearchMonitorParametersSchema = v.pipe(
  v.object({
    name: v.optional(v.pipe(v.string(), v.description('An optional name for the monitor'))),
    search: SearchMonitorSearchSchema,
    trigger: v.optional(SearchMonitorTriggerSchema),
    outputSchema: v.optional(SearchMonitorOutputSchemaSchema),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional key-value metadata. Echoed back in webhook deliveries so you can route updates to systems like Slack.',
        ),
      ),
    ),
    webhook: SearchMonitorWebhookSchema,
  }),
  v.metadata({ ref: 'CreateSearchMonitorParameters' }),
)

export type CreateSearchMonitorParameters = v.InferOutput<
  typeof CreateSearchMonitorParametersSchema
>

export const BatchMonitorsRequestSchema = v.pipe(
  v.object({
    action: v.pipe(
      v.picklist(['delete', 'pause', 'unpause']),
      v.description(
        'The action to perform on matching monitors. `delete` permanently removes them, `pause` sets their status to paused, and `unpause` sets their status to active.',
      ),
    ),
    filter: v.pipe(
      v.partial(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(250)),
            v.description('Filter by name (case-insensitive substring match)'),
          ),
          status: v.pipe(
            v.picklist(['active', 'paused', 'disabled']),
            v.description('Filter by monitor status'),
          ),
          metadata: v.pipe(
            v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(1000))),
            v.description('Filter by metadata key-value pairs (exact match, AND semantics)'),
          ),
        }),
      ),
      v.description(
        'At least one filter field must be provided to prevent accidental bulk operations.',
      ),
    ),
    dry_run: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'When `true`, returns the monitors that would be affected without performing the action. Defaults to `true`.',
      ),
    ),
    limit: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 50),
      v.description(
        'Maximum number of monitors to process in a single request. Defaults to 50, maximum 500.',
      ),
    ),
  }),
  v.metadata({ ref: 'BatchMonitorsRequest' }),
)

export type BatchMonitorsRequest = v.InferOutput<typeof BatchMonitorsRequestSchema>

export const UpdateSearchMonitorParametersSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.union([v.string(), v.null()]), v.description('Update the monitor name')),
      status: v.pipe(
        v.picklist(['active', 'paused']),
        v.description('Update the monitor status (can only set to `active` or `paused`)'),
      ),
      search: v.pipe(
        v.object({
          query: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1)),
              v.description('The query string for the search.'),
            ),
          ),
          numResults: v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
            v.description(
              'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
            ),
          ),
          includeDomains: v.optional(
            v.pipe(v.array(v.string()), v.description('Restrict search results to these domains.')),
          ),
          excludeDomains: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('Exclude these domains from search results.'),
            ),
          ),
          contents: v.optional(SearchMonitorContentsSchema),
        }),
        v.description('Partial search params to merge. All fields are optional for updates.'),
      ),
      trigger: v.pipe(
        v.union([
          v.object({
            type: v.pipe(
              v.optional(v.literal('interval'), 'interval'),
              v.description('The type of trigger. Currently only `interval` is supported.'),
            ),
            period: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'A duration string specifying how often the monitor runs (e.g., "1h", "6h", "1d", "7d"). Single-unit only. Minimum interval is 1 hour.',
                ),
              ),
            ),
          }),
          v.null(),
        ]),
        v.description('Update the schedule. Set to null to remove the schedule.'),
      ),
      outputSchema: SearchMonitorOutputSchemaSchema,
      metadata: v.pipe(
        v.union([
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Caller-provided key-value metadata for your own tracking.'),
          ),
          v.null(),
        ]),
        v.description(
          'Update metadata. Set to null to remove. Echoed back in webhook deliveries so you can route updates to systems like Slack.',
        ),
      ),
      webhook: v.pipe(
        v.partial(
          v.object({
            url: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description(
                'The HTTPS URL to receive webhook events. Must not point to localhost or private IP ranges.',
              ),
            ),
            events: v.pipe(
              v.array(
                v.picklist([
                  'monitor.created',
                  'monitor.updated',
                  'monitor.deleted',
                  'monitor.run.created',
                  'monitor.run.completed',
                ]),
              ),
              v.description(
                'Which events to subscribe to. Defaults to all events if not specified.',
              ),
            ),
          }),
        ),
        v.description('Partial webhook params to merge. All fields are optional for updates.'),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateSearchMonitorParameters' }),
)

export type UpdateSearchMonitorParameters = v.InferOutput<
  typeof UpdateSearchMonitorParametersSchema
>

export const AgentEffortSchema = v.pipe(
  v.pipe(
    v.optional(v.picklist(['minimal', 'low', 'medium', 'high', 'xhigh', 'auto', 'ultra']), 'auto'),
    v.description(
      'Cost and reasoning effort preference for the run. `auto` lets Exa choose the appropriate effort. `ultra` is the highest-effort tier for work where completeness and thoroughness matter more than latency or cost, including large list building, deep multi-source research, and criteria that are hard to verify.',
    ),
  ),
  v.metadata({ ref: 'AgentEffort' }),
)

export type AgentEffort = v.InferOutput<typeof AgentEffortSchema>

export const AgentRunIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[A-Za-z0-9_.:-]+$/), v.minCodePoints(1), v.maxCodePoints(200)),
    v.description('Agent run ID. New run IDs are returned with the `agent_run_` prefix.'),
  ),
  v.metadata({ ref: 'AgentRunId' }),
)

export type AgentRunId = v.InferOutput<typeof AgentRunIdSchema>

export const AgentDataSourceProviderSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description(
      'Identifier of an Exa Connect data provider, such as `fiber` or `financial_datasets`. A team can use the self-serve providers and any provider enabled for it; requesting any other provider returns a 400.',
    ),
  ),
  v.metadata({ ref: 'AgentDataSourceProvider' }),
)

export type AgentDataSourceProvider = v.InferOutput<typeof AgentDataSourceProviderSchema>

export const AgentDataSourceSchema = v.pipe(
  v.object({
    provider: v.pipe(
      AgentDataSourceProviderSchema,
      v.description(
        'Exa Connect data provider to enable for the run. All provider tools are available by default.',
      ),
    ),
  }),
  v.metadata({ ref: 'AgentDataSource' }),
)

export type AgentDataSource = v.InferOutput<typeof AgentDataSourceSchema>

export const AgentBudgetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        maxCostDollars: v.pipe(
          v.number(),
          v.description(
            'Maximum amount this run can spend in US dollars. Accepts $1–$100 and applies only to `auto` and `ultra`; when omitted, the default cap is $5 for `auto` and $20 for `ultra`.',
          ),
        ),
        maxDurationSeconds: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Soft wall-clock ceiling for the run in seconds. Accepts 300–10,800 (5 minutes to 3 hours) and applies only to `ultra`. As the run approaches the limit, the agent stops starting new work and returns what it has found with `stopReason: "time_limit_reached"`.',
          ),
        ),
      }),
    ),
    v.description(
      'Optional per-run spending and duration limits for the metered `auto` and `ultra` efforts. Runs that finish early may cost less than the limit.',
    ),
  ),
  v.metadata({ ref: 'AgentBudget' }),
)

export type AgentBudget = v.InferOutput<typeof AgentBudgetSchema>

export const CreateAgentRunRequestSchema = v.pipe(
  v.object({
    query: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Natural-language question or instructions for the request.'),
    ),
    systemPrompt: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Additional instructions that guide generated output or agent behavior. Use this for source preferences, novelty constraints, duplication constraints, or other behavior guidance.',
        ),
      ),
    ),
    effort: v.optional(AgentEffortSchema),
    input: v.optional(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(
              v.array(
                v.pipe(
                  v.record(v.string(), JsonValueSchema),
                  v.description('A JSON object record.'),
                ),
              ),
              v.description('Records the agent should process or enrich.'),
            ),
            exclusion: v.pipe(
              v.array(
                v.pipe(
                  v.record(v.string(), JsonValueSchema),
                  v.description('A JSON object record.'),
                ),
              ),
              v.description('Records or entities the agent should avoid returning.'),
            ),
          }),
        ),
        v.description('Records to process and records or entities to exclude from the answer.'),
      ),
    ),
    outputSchema: v.optional(
      v.union([
        v.pipe(
          v.record(v.string(), JsonValueSchema),
          v.description(
            'JSON Schema for validated structured output in `output.structured`. Fields unsupported by evidence may be returned as `null`. Supports draft-07, 2019-09, and 2020-12 via `$schema`.',
          ),
        ),
        v.null(),
      ]),
    ),
    previousRunId: v.optional(
      v.pipe(
        AgentRunIdSchema,
        v.description('Completed run ID to continue from. Must belong to the same team.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('Caller-provided metadata stored with the run.'),
      ),
    ),
    dataSources: v.optional(
      v.pipe(
        v.pipe(v.array(AgentDataSourceSchema), v.maxLength(5)),
        v.description(
          "Exa Connect data providers to enable for the run. Each entry enables all of that provider's tools.",
        ),
      ),
    ),
    budget: v.optional(AgentBudgetSchema),
    userIdentifier: v.optional(
      v.pipe(
        v.union([
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.null(),
        ]),
        v.description(
          'An opaque ID your platform assigns to the end user this request is made for, such as a UUID. Lets Exa attribute usage to that end user rather than your whole team. Must not contain personal information such as an email address, phone number, username, or name. Hash such values before sending them. 1 to 64 characters: letters, digits, underscores, and hyphens. Retained even when your team has Zero Data Retention enabled. Does not affect results.',
        ),
        v.metadata({ examples: ['7f3a9c52-1d4e-4b8a-9e60-2c5d8a1f0b37'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateAgentRunRequest' }),
)

export type CreateAgentRunRequest = v.InferOutput<typeof CreateAgentRunRequestSchema>

export const BatchRequestItemSchema = v.pipe(
  v.object({
    customId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description(
        'Your unique handle for this request; keys the result and must be unique in the batch.',
      ),
    ),
    method: v.pipe(
      v.literal('POST'),
      v.description('HTTP method of the batched request. POST-only in v1.'),
    ),
    url: v.pipe(
      v.picklist(['/search', '/agent/runs']),
      v.description('Target API route for the request.'),
    ),
    body: v.pipe(
      v.record(v.string(), JsonValueSchema),
      v.description(
        'Request body for the target route. Must be a JSON object; `stream: true` is not allowed.',
      ),
    ),
  }),
  v.metadata({ ref: 'BatchRequestItem' }),
)

export type BatchRequestItem = v.InferOutput<typeof BatchRequestItemSchema>

export const CreateBatchRequestSchema = v.pipe(
  v.object({
    requests: v.pipe(
      v.pipe(v.array(BatchRequestItemSchema), v.minLength(1)),
      v.description('The requests to enqueue. Each `customId` must be unique within the batch.'),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('Caller-provided metadata stored with the batch.'),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateBatchRequest' }),
)

export type CreateBatchRequest = v.InferOutput<typeof CreateBatchRequestSchema>

export const AnswerStreamTextDeltaChunkSchema = v.pipe(
  v.pipe(
    v.looseObject({
      choices: v.pipe(
        v.array(
          v.pipe(
            v.looseObject({
              index: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('Index of this streamed choice.'),
              ),
              delta: v.pipe(
                v.pipe(
                  v.partial(
                    v.looseObject({
                      role: v.literal('assistant'),
                      content: v.string(),
                      refusal: v.union([v.string(), v.null()]),
                    }),
                  ),
                  v.check((input) =>
                    Object.entries(input).every(
                      ([key, value]) =>
                        ['role', 'content', 'refusal'].includes(key) ||
                        v.safeParse(JsonValueSchema, value).success,
                    ),
                  ),
                ),
                v.description('Incremental answer content emitted by the model.'),
              ),
              finish_reason: v.optional(
                v.pipe(
                  v.union([v.string(), v.null()]),
                  v.description('Reason this streamed choice finished, when present.'),
                ),
              ),
            }),
            v.check((input) =>
              Object.entries(input).every(
                ([key, value]) =>
                  ['index', 'delta', 'finish_reason'].includes(key) ||
                  v.safeParse(JsonValueSchema, value).success,
              ),
            ),
          ),
        ),
        v.description('Streamed completion choices in the OpenAI chat completions format.'),
      ),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) => ['choices'].includes(key) || v.safeParse(JsonValueSchema, value).success,
      ),
    ),
  ),
  v.metadata({ ref: 'AnswerStreamTextDeltaChunk' }),
)

export type AnswerStreamTextDeltaChunk = v.InferOutput<typeof AnswerStreamTextDeltaChunkSchema>

export const SearchCompanyEntityOutputSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('Stable company entity identifier.')),
    type: v.pipe(v.literal('company'), v.description('Entity discriminator.')),
    version: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Entity schema version.'),
    ),
    properties: v.pipe(
      v.strictObject({
        name: v.pipe(v.union([v.string(), v.null()]), v.description('Company name.')),
        foundedYear: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.null()]),
          v.description('Year the company was founded.'),
        ),
        description: v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Short company description.'),
        ),
        workforce: v.pipe(
          v.union([
            v.strictObject({
              total: v.pipe(
                v.union([v.number(), v.null()]),
                v.description('Total estimated employee count.'),
              ),
            }),
            v.null(),
          ]),
          v.description('Company workforce information.'),
        ),
        headquarters: v.pipe(
          v.union([
            v.strictObject({
              address: v.pipe(
                v.union([v.string(), v.null()]),
                v.description('Company headquarters street address.'),
              ),
              city: v.pipe(
                v.union([v.string(), v.null()]),
                v.description('Company headquarters city.'),
              ),
              postalCode: v.pipe(
                v.union([v.string(), v.null()]),
                v.description('Company headquarters postal code.'),
              ),
              country: v.pipe(
                v.union([v.string(), v.null()]),
                v.description('Company headquarters country.'),
              ),
            }),
            v.null(),
          ]),
          v.description('Company headquarters information.'),
        ),
        financials: v.pipe(
          v.union([
            v.strictObject({
              revenueAnnual: v.pipe(
                v.union([v.number(), v.null()]),
                v.description('Estimated annual revenue in USD.'),
              ),
              fundingTotal: v.pipe(
                v.union([v.number(), v.null()]),
                v.description('Total funding raised in USD.'),
              ),
              fundingLatestRound: v.pipe(
                v.union([
                  v.strictObject({
                    name: v.pipe(
                      v.union([v.string(), v.null()]),
                      v.description('Funding round name.'),
                    ),
                    date: v.pipe(
                      v.union([v.string(), v.null()]),
                      v.description('Funding round date.'),
                    ),
                    amount: v.pipe(
                      v.union([v.number(), v.null()]),
                      v.description('Funding round amount in USD.'),
                    ),
                  }),
                  v.null(),
                ]),
                v.description('Most recent funding round, when available.'),
              ),
            }),
            v.null(),
          ]),
          v.description('Company financial information.'),
        ),
        webTraffic: v.pipe(
          v.union([
            v.strictObject({
              visitsMonthly: v.pipe(
                v.union([v.number(), v.null()]),
                v.description('Estimated monthly website visits.'),
              ),
              countryRank: v.pipe(
                v.union([v.pipe(v.number(), v.integer()), v.null()]),
                v.description(
                  "Estimated website traffic rank within the company's primary country.",
                ),
              ),
              avgDurationSeconds: v.pipe(
                v.union([v.number(), v.null()]),
                v.description('Estimated average visit duration, in seconds.'),
              ),
              history: v.pipe(
                v.array(
                  v.strictObject({
                    value: v.pipe(
                      v.number(),
                      v.description('Estimated monthly visits for this period.'),
                    ),
                    dateFrom: v.pipe(
                      v.string(),
                      v.description('Start month for this value, formatted as YYYY-MM.'),
                    ),
                    dateTo: v.pipe(
                      v.string(),
                      v.description('End month for this value, formatted as YYYY-MM.'),
                    ),
                  }),
                ),
                v.description('Historical monthly website visits.'),
              ),
            }),
            v.null(),
          ]),
          v.description('Company web traffic information.'),
        ),
        research: v.pipe(
          v.union([
            v.strictObject({
              worksCount: v.pipe(
                v.union([v.pipe(v.number(), v.integer()), v.null()]),
                v.description('Number of works with an affiliated author.'),
              ),
              citationCount: v.pipe(
                v.union([v.pipe(v.number(), v.integer()), v.null()]),
                v.description('Lifetime citation count.'),
              ),
              areas: v.pipe(
                v.array(v.string()),
                v.description('Ranked research areas, most active first.'),
              ),
              notableWorks: v.pipe(
                v.array(
                  v.strictObject({
                    title: v.pipe(
                      v.union([v.string(), v.null()]),
                      v.description('Publication title.'),
                    ),
                    year: v.pipe(
                      v.union([v.pipe(v.number(), v.integer()), v.null()]),
                      v.description('Publication year.'),
                    ),
                    venue: v.pipe(
                      v.union([v.string(), v.null()]),
                      v.description('Publication venue.'),
                    ),
                    citationCount: v.pipe(
                      v.union([v.pipe(v.number(), v.integer()), v.null()]),
                      v.description('Number of works citing this publication.'),
                    ),
                    doi: v.pipe(
                      v.union([v.string(), v.null()]),
                      v.description('Digital Object Identifier.'),
                    ),
                    id: v.pipe(
                      v.union([v.string(), v.null()]),
                      v.description('Resolved publication entity identifier, when available.'),
                    ),
                    type: v.pipe(
                      v.union([
                        v.picklist([
                          'article',
                          'book',
                          'book-chapter',
                          'dataset',
                          'dissertation',
                          'preprint',
                          'report',
                          'review',
                        ]),
                        v.null(),
                      ]),
                      v.description('Publication type.'),
                    ),
                  }),
                ),
                v.description('Most-cited notable works.'),
              ),
              topResearchers: v.pipe(
                v.array(
                  v.strictObject({
                    person: v.pipe(
                      v.union([
                        v.strictObject({
                          name: v.pipe(
                            v.union([v.string(), v.null()]),
                            v.description('Referenced person name.'),
                          ),
                          id: v.pipe(
                            v.union([v.string(), v.null()]),
                            v.description('Referenced person entity identifier.'),
                          ),
                        }),
                        v.null(),
                      ]),
                      v.description('Referenced researcher.'),
                    ),
                    worksCount: v.pipe(
                      v.union([v.pipe(v.number(), v.integer()), v.null()]),
                      v.description('Number of works produced at the organization.'),
                    ),
                    citationCount: v.pipe(
                      v.union([v.pipe(v.number(), v.integer()), v.null()]),
                      v.description('Number of citations for works produced at the organization.'),
                    ),
                  }),
                ),
                v.description('Researchers ordered by works produced at the organization.'),
              ),
            }),
            v.null(),
          ]),
          v.description('Company research information.'),
        ),
      }),
      v.description('Company-specific entity fields.'),
    ),
  }),
  v.metadata({ ref: 'SearchCompanyEntityOutput' }),
)

export type SearchCompanyEntityOutput = v.InferOutput<typeof SearchCompanyEntityOutputSchema>

export const SearchPersonEntityOutputSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('Stable person entity identifier.')),
    type: v.pipe(v.literal('person'), v.description('Entity discriminator.')),
    version: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Entity schema version.'),
    ),
    properties: v.pipe(
      v.strictObject({
        name: v.pipe(v.union([v.string(), v.null()]), v.description('Person name.')),
        firstName: v.pipe(v.union([v.string(), v.null()]), v.description('Person first name.')),
        lastName: v.pipe(v.union([v.string(), v.null()]), v.description('Person last name.')),
        location: v.pipe(v.union([v.string(), v.null()]), v.description('Person location.')),
        workHistory: v.pipe(
          v.array(
            v.strictObject({
              title: v.pipe(v.union([v.string(), v.null()]), v.description('Role title.')),
              location: v.pipe(v.union([v.string(), v.null()]), v.description('Role location.')),
              dates: v.pipe(
                v.union([
                  v.strictObject({
                    from: v.pipe(
                      v.union([v.string(), v.null()]),
                      v.description('Start date for the date range.'),
                    ),
                    to: v.pipe(
                      v.union([v.string(), v.null()]),
                      v.description('End date for the date range.'),
                    ),
                  }),
                  v.null(),
                ]),
                v.description('Role date range.'),
              ),
              company: v.pipe(
                v.union([
                  v.strictObject({
                    id: v.pipe(
                      v.union([v.string(), v.null()]),
                      v.description('Referenced company identifier.'),
                    ),
                    name: v.pipe(
                      v.union([v.string(), v.null()]),
                      v.description('Referenced company name.'),
                    ),
                  }),
                  v.null(),
                ]),
                v.description('Company for this role.'),
              ),
            }),
          ),
          v.description('Known professional roles for this person.'),
        ),
        educationHistory: v.pipe(
          v.array(
            v.strictObject({
              degree: v.pipe(
                v.union([v.string(), v.null()]),
                v.description('Degree or credential.'),
              ),
              dates: v.pipe(
                v.union([
                  v.strictObject({
                    from: v.pipe(
                      v.union([v.string(), v.null()]),
                      v.description('Start date for the date range.'),
                    ),
                    to: v.pipe(
                      v.union([v.string(), v.null()]),
                      v.description('End date for the date range.'),
                    ),
                  }),
                  v.null(),
                ]),
                v.description('Education date range.'),
              ),
              institution: v.pipe(
                v.union([
                  v.strictObject({
                    id: v.pipe(
                      v.union([v.string(), v.null()]),
                      v.description('Referenced institution identifier.'),
                    ),
                    name: v.pipe(
                      v.union([v.string(), v.null()]),
                      v.description('Referenced institution name.'),
                    ),
                  }),
                  v.null(),
                ]),
                v.description('Education institution.'),
              ),
            }),
          ),
          v.description('Known education history for this person.'),
        ),
        research: v.pipe(
          v.union([
            v.strictObject({
              worksCount: v.pipe(
                v.union([v.pipe(v.number(), v.integer()), v.null()]),
                v.description('Lifetime number of works.'),
              ),
              citationCount: v.pipe(
                v.union([v.pipe(v.number(), v.integer()), v.null()]),
                v.description('Lifetime citation count.'),
              ),
              hIndex: v.pipe(
                v.union([v.pipe(v.number(), v.integer()), v.null()]),
                v.description('Research h-index.'),
              ),
              firstPublicationYear: v.pipe(
                v.union([v.pipe(v.number(), v.integer()), v.null()]),
                v.description('Year of the first publication.'),
              ),
              latestPublicationYear: v.pipe(
                v.union([v.pipe(v.number(), v.integer()), v.null()]),
                v.description('Year of the latest publication.'),
              ),
              areas: v.pipe(
                v.array(v.string()),
                v.description('Ranked research areas, most active first.'),
              ),
              notableWorks: v.pipe(
                v.array(
                  v.strictObject({
                    title: v.pipe(
                      v.union([v.string(), v.null()]),
                      v.description('Publication title.'),
                    ),
                    year: v.pipe(
                      v.union([v.pipe(v.number(), v.integer()), v.null()]),
                      v.description('Publication year.'),
                    ),
                    venue: v.pipe(
                      v.union([v.string(), v.null()]),
                      v.description('Publication venue.'),
                    ),
                    citationCount: v.pipe(
                      v.union([v.pipe(v.number(), v.integer()), v.null()]),
                      v.description('Number of works citing this publication.'),
                    ),
                    doi: v.pipe(
                      v.union([v.string(), v.null()]),
                      v.description('Digital Object Identifier.'),
                    ),
                    id: v.pipe(
                      v.union([v.string(), v.null()]),
                      v.description('Resolved publication entity identifier, when available.'),
                    ),
                    type: v.pipe(
                      v.union([
                        v.picklist([
                          'article',
                          'book',
                          'book-chapter',
                          'dataset',
                          'dissertation',
                          'preprint',
                          'report',
                          'review',
                        ]),
                        v.null(),
                      ]),
                      v.description('Publication type.'),
                    ),
                  }),
                ),
                v.description('Most-cited notable works.'),
              ),
            }),
            v.null(),
          ]),
          v.description('Person research information.'),
        ),
      }),
      v.description('Person-specific entity fields.'),
    ),
  }),
  v.metadata({ ref: 'SearchPersonEntityOutput' }),
)

export type SearchPersonEntityOutput = v.InferOutput<typeof SearchPersonEntityOutputSchema>

export const SearchPublicationEntityOutputSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('Stable publication entity identifier.')),
    type: v.pipe(v.literal('publication'), v.description('Entity discriminator.')),
    version: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Entity schema version.'),
    ),
    properties: v.pipe(
      v.strictObject({
        title: v.pipe(v.union([v.string(), v.null()]), v.description('Publication title.')),
        year: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.null()]),
          v.description('Publication year.'),
        ),
        date: v.pipe(v.union([v.string(), v.null()]), v.description('Publication date.')),
        type: v.pipe(
          v.union([
            v.picklist([
              'article',
              'book',
              'book-chapter',
              'dataset',
              'dissertation',
              'preprint',
              'report',
              'review',
            ]),
            v.null(),
          ]),
          v.description('Publication type.'),
        ),
        language: v.pipe(v.union([v.string(), v.null()]), v.description('Publication language.')),
        citationCount: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.null()]),
          v.description('Number of works citing this publication (incoming references).'),
        ),
        authors: v.pipe(
          v.array(
            v.strictObject({
              name: v.pipe(v.union([v.string(), v.null()]), v.description('Author display name.')),
              id: v.pipe(
                v.union([v.string(), v.null()]),
                v.description('Resolved person entity identifier, when available.'),
              ),
            }),
          ),
          v.description('Ordered list of authors.'),
        ),
        referenceCount: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.null()]),
          v.description('Number of works this publication cites (outgoing references).'),
        ),
        abstract: v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Publication abstract text.'),
        ),
        doi: v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Bare DOI identifier (e.g. 10.1234/abcd).'),
        ),
      }),
      v.description('Publication-specific entity fields.'),
    ),
  }),
  v.metadata({ ref: 'SearchPublicationEntityOutput' }),
)

export type SearchPublicationEntityOutput = v.InferOutput<
  typeof SearchPublicationEntityOutputSchema
>

export const SearchResultOutputSchema = v.pipe(
  v.strictObject({
    title: v.pipe(v.string(), v.description('The title of the search result.')),
    url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL of the search result.')),
    publishedDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
        ),
      ),
    ),
    author: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('If available, the author of the content.'),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The temporary ID for the document. Useful for the /contents endpoint.'),
      ),
    ),
    image: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of an image associated with the search result, if available.'),
      ),
    ),
    favicon: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description("The URL of the favicon for the search result's domain."),
      ),
    ),
    text: v.optional(
      v.pipe(v.string(), v.description('The full content text of the search result.')),
    ),
    highlights: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Array of highlights extracted from the search result content.'),
      ),
    ),
    highlightScores: v.optional(
      v.pipe(
        v.array(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description('Array of cosine similarity scores for each highlighted snippet.'),
      ),
    ),
    summary: v.optional(v.pipe(v.string(), v.description('Summary of the webpage.'))),
    subpages: v.optional(
      v.pipe(
        v.array(
          v.strictObject({
            title: v.pipe(v.string(), v.description('The title of the search result.')),
            url: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('The URL of the search result.'),
            ),
            publishedDate: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
                ),
              ),
            ),
            author: v.optional(
              v.pipe(
                v.union([v.string(), v.null()]),
                v.description('If available, the author of the content.'),
              ),
            ),
            id: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The temporary ID for the document. Useful for the /contents endpoint.',
                ),
              ),
            ),
            image: v.optional(
              v.pipe(
                v.pipe(v.string(), v.url()),
                v.description(
                  'The URL of an image associated with the search result, if available.',
                ),
              ),
            ),
            favicon: v.optional(
              v.pipe(
                v.pipe(v.string(), v.url()),
                v.description("The URL of the favicon for the search result's domain."),
              ),
            ),
          }),
        ),
        v.description('Array of subpages for the search result.'),
      ),
    ),
    entities: v.optional(
      v.pipe(
        v.array(
          v.union([
            v.intersect([
              SearchCompanyEntityOutputSchema,
              v.object({ type: v.literal('company') }),
            ]),
            v.intersect([SearchPersonEntityOutputSchema, v.object({ type: v.literal('person') })]),
            v.intersect([
              SearchPublicationEntityOutputSchema,
              v.object({ type: v.literal('publication') }),
            ]),
          ]),
        ),
        v.description(
          'Structured entity data for company, person, publication, or product search results. Returned for supported entity-backed categories and for product listing pages.',
        ),
      ),
    ),
    extras: v.optional(
      v.pipe(
        v.partial(
          v.strictObject({
            links: v.pipe(
              v.array(v.string()),
              v.description('Array of links from the search result.'),
            ),
            imageLinks: v.pipe(
              v.array(v.string()),
              v.description('Array of image URLs from the search result.'),
            ),
            richImageLinks: v.pipe(
              v.array(
                v.strictObject({
                  url: v.pipe(v.string(), v.description('The URL of the image.')),
                  alt: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('The alt text of the image, when the page provides one.'),
                    ),
                  ),
                }),
              ),
              v.description(
                'Array of images with their alt text, in the order the images appear on the page.',
              ),
            ),
            richLinks: v.pipe(
              v.array(
                v.strictObject({
                  url: v.pipe(v.string(), v.description('The URL of the link.')),
                  anchor: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('The anchor text of the link, when the page provides one.'),
                    ),
                  ),
                }),
              ),
              v.description(
                'Array of links with their anchor text, in the order they appear on the page.',
              ),
            ),
            codeBlocks: v.pipe(
              v.array(
                v.strictObject({
                  text: v.pipe(v.string(), v.description('The contents of the code block.')),
                  source: v.pipe(
                    v.string(),
                    v.description('The language the code block is annotated with, if any.'),
                  ),
                }),
              ),
              v.description('Array of code blocks from the search result.'),
            ),
          }),
        ),
        v.description(
          'Results from extras. Each field is returned only when requested via contents.extras.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'SearchResultOutput' }),
)

export type SearchResultOutput = v.InferOutput<typeof SearchResultOutputSchema>

export const CostDollarsOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        total: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description(
            'Estimated total dollar cost for the completed request. This response value is not an invoice record.',
          ),
        ),
        search: v.pipe(
          v.partial(
            v.strictObject({
              neural: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Cost of neural search operations.'),
              ),
              keyword: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Cost of keyword search operations.'),
              ),
            }),
          ),
          v.description(
            'Estimated search cost by retrieval mode. Some search types report their cost only in `total`.',
          ),
        ),
        summary: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Cost of synthesized summary generation for search requests.'),
        ),
        contents: v.pipe(
          v.partial(
            v.strictObject({
              text: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Cost of text extraction.'),
              ),
              highlights: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Cost of highlight extraction.'),
              ),
              summary: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Cost of per-result summary generation.'),
              ),
            }),
          ),
          v.description(
            'Estimated cost breakdown for standalone content retrieval (text, highlights, and summaries billed outside the bundled search price).',
          ),
        ),
      }),
    ),
    v.description(
      'Estimated dollar cost of the request. Which fields appear depends on the endpoint.',
    ),
  ),
  v.metadata({ ref: 'CostDollarsOutput' }),
)

export type CostDollarsOutput = v.InferOutput<typeof CostDollarsOutputSchema>

export const SearchWarningOutputSchema = v.pipe(
  v.pipe(
    v.strictObject({
      code: v.pipe(
        v.string(),
        v.description(
          'Machine-readable warning code, UPPER_SNAKE. `IGNORED_FIELD`: the field at `path` is accepted and has no effect. Codes are an open set: tolerate codes you do not recognize.',
        ),
        v.metadata({ examples: ['IGNORED_FIELD'] }),
      ),
      path: v.pipe(
        v.string(),
        v.description('JSON Pointer to the request field the warning is about.'),
        v.metadata({ examples: ['/startCrawlDate'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('Human-readable and complete on its own: what to change in the request.'),
      ),
    }),
    v.description(
      'A note about the request itself, for whoever maintains the code that builds it. Log it; do not pass it to a model. A warning never changes the status code or the results.',
    ),
  ),
  v.metadata({ ref: 'SearchWarningOutput' }),
)

export type SearchWarningOutput = v.InferOutput<typeof SearchWarningOutputSchema>

export const SearchNoticeOutputSchema = v.pipe(
  v.pipe(
    v.strictObject({
      code: v.pipe(
        v.string(),
        v.description(
          'Machine-readable notice code, UPPER_SNAKE. `RESTRICTIONS_RELAXED`: the `site:` or exact-phrase restrictions written in the query matched nothing, so the results come from a search with them removed; filters set in the request body were kept. Codes are an open set: tolerate codes you do not recognize.',
        ),
        v.metadata({ examples: ['RESTRICTIONS_RELAXED'] }),
      ),
      path: v.pipe(
        v.string(),
        v.description('JSON Pointer to the request field the notice is about.'),
        v.metadata({ examples: ['/query'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('Human-readable and complete on its own; written to be shown to a model.'),
      ),
      details: v.optional(
        v.pipe(
          v.record(v.string(), v.any()),
          v.description(
            'Optional extra context for a harness or model. An open object: no schema is promised for its keys, and it never carries information that `message` lacks.',
          ),
        ),
      ),
    }),
    v.description(
      'A note about how the results were produced, written to be passed to a model with the results.',
    ),
  ),
  v.metadata({ ref: 'SearchNoticeOutput' }),
)

export type SearchNoticeOutput = v.InferOutput<typeof SearchNoticeOutputSchema>

export const SearchSynthesisOutputOutputSchema = v.pipe(
  v.pipe(
    v.strictObject({
      content: v.pipe(
        v.union([v.string(), v.record(v.string(), JsonValueSchema)]),
        v.description(
          'Synthesized content. String by default, or object when outputSchema is provided.',
        ),
      ),
      grounding: v.pipe(
        v.array(
          v.strictObject({
            field: v.pipe(
              v.string(),
              v.description(
                'Field path in output.content, for example content or companies[0].funding.',
              ),
            ),
            citations: v.pipe(
              v.array(
                v.strictObject({
                  url: v.pipe(v.pipe(v.string(), v.url()), v.description('Source URL.')),
                  title: v.pipe(v.string(), v.description('Source title.')),
                }),
              ),
              v.description('Sources supporting this output field.'),
            ),
            confidence: v.pipe(
              v.picklist(['low', 'medium', 'high']),
              v.description('Model-reported reliability for this field.'),
            ),
          }),
        ),
        v.description('Field-level grounding for synthesized output.'),
      ),
    }),
    v.description('Synthesized output. Returned when outputSchema is provided.'),
  ),
  v.metadata({ ref: 'SearchSynthesisOutputOutput' }),
)

export type SearchSynthesisOutputOutput = v.InferOutput<typeof SearchSynthesisOutputOutputSchema>

export const SearchSynthesisResponseSchema = v.pipe(
  v.strictObject({
    requestId: v.optional(v.pipe(v.string(), v.description('Unique identifier for the request.'))),
    results: v.pipe(
      v.array(SearchResultOutputSchema),
      v.description('A list of search results containing title, URL, published date, and author.'),
    ),
    costDollars: v.optional(CostDollarsOutputSchema),
    searchTime: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency.',
        ),
      ),
    ),
    warnings: v.optional(
      v.pipe(
        v.array(SearchWarningOutputSchema),
        v.description(
          'Warnings about the request, such as a field that has no effect. Log them; do not pass them to a model. Omitted when there are none.',
        ),
      ),
    ),
    notices: v.optional(
      v.pipe(
        v.array(SearchNoticeOutputSchema),
        v.description(
          'Notices about how the results were produced. Pass them to your model with the results. Omitted when there are none.',
        ),
      ),
    ),
    output: SearchSynthesisOutputOutputSchema,
    resolvedSearchType: v.optional(
      v.pipe(
        v.string(),
        v.description('Deprecated. May be an empty string. Do not branch on this value.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    context: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Deprecated. Use `results[].highlights` or `results[].text` instead. Combined context string from search results.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.metadata({ ref: 'SearchSynthesisResponse' }),
)

export type SearchSynthesisResponse = v.InferOutput<typeof SearchSynthesisResponseSchema>

export const SearchResultsResponseSchema = v.pipe(
  v.strictObject({
    requestId: v.optional(v.pipe(v.string(), v.description('Unique identifier for the request.'))),
    results: v.pipe(
      v.array(SearchResultOutputSchema),
      v.description('A list of search results containing title, URL, published date, and author.'),
    ),
    costDollars: v.optional(CostDollarsOutputSchema),
    searchTime: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency.',
        ),
      ),
    ),
    warnings: v.optional(
      v.pipe(
        v.array(SearchWarningOutputSchema),
        v.description(
          'Warnings about the request, such as a field that has no effect. Log them; do not pass them to a model. Omitted when there are none.',
        ),
      ),
    ),
    notices: v.optional(
      v.pipe(
        v.array(SearchNoticeOutputSchema),
        v.description(
          'Notices about how the results were produced. Pass them to your model with the results. Omitted when there are none.',
        ),
      ),
    ),
    resolvedSearchType: v.optional(
      v.pipe(
        v.string(),
        v.description('Deprecated. May be an empty string. Do not branch on this value.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    context: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Deprecated. Use `results[].highlights` or `results[].text` instead. Combined context string from search results.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.metadata({ ref: 'SearchResultsResponse' }),
)

export type SearchResultsResponse = v.InferOutput<typeof SearchResultsResponseSchema>

export const SearchResponseSchema = v.pipe(
  v.union([SearchSynthesisResponseSchema, SearchResultsResponseSchema]),
  v.metadata({ ref: 'SearchResponse' }),
)

export type SearchResponse = v.InferOutput<typeof SearchResponseSchema>

export const ErrorResponseSchema = v.pipe(
  v.pipe(
    v.strictObject({
      requestId: v.pipe(v.string(), v.description('Unique identifier for the request.')),
      error: v.pipe(v.string(), v.description('Human-readable message describing the error.')),
      tag: v.pipe(
        v.string(),
        v.description(
          "Machine-readable error tag identifying the failure. The set of tags is open-ended: new tags may be added at any time, so treat unrecognized tags as a generic error of the response's HTTP status. Known tags are listed as examples.",
        ),
      ),
    }),
    v.description('Standard error envelope returned by the Exa API for failed requests.'),
  ),
  v.metadata({ ref: 'ErrorResponse' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const X402PaymentChallengeSchema = v.pipe(
  v.pipe(
    v.strictObject({
      requestId: v.pipe(v.string(), v.description('Unique identifier for the request.')),
      error: v.pipe(v.string(), v.description('Human-readable message describing the error.')),
      tag: v.pipe(
        v.string(),
        v.description(
          "Machine-readable error tag identifying the failure. The set of tags is open-ended: new tags may be added at any time, so treat unrecognized tags as a generic error of the response's HTTP status. Known tags are listed as examples.",
        ),
      ),
      x402Version: v.pipe(
        v.number(),
        v.description('Version of the x402 protocol used to build this challenge.'),
      ),
      resource: v.pipe(
        v.strictObject({
          url: v.pipe(v.string(), v.description('URL of the priced resource being requested.')),
          description: v.pipe(v.string(), v.description('Human-readable resource description.')),
          mimeType: v.pipe(v.string(), v.description('MIME type of the priced resource.')),
        }),
        v.description('The priced resource this challenge applies to.'),
      ),
      accepts: v.pipe(
        v.array(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description(
              'An accepted x402 payment requirement (scheme, network, amount, payTo, asset, maxTimeoutSeconds, and scheme-specific `extra` fields).',
            ),
          ),
        ),
        v.description('Payment requirements the server accepts, one per supported rail.'),
      ),
      extensions: v.optional(
        v.pipe(
          v.record(v.string(), v.any()),
          v.description(
            'Optional x402 protocol extensions (e.g. Bazaar or AgentKit discovery metadata).',
          ),
        ),
      ),
    }),
    v.description(
      'x402 payment challenge: the standard error envelope extended with x402 payment metadata.',
    ),
  ),
  v.metadata({ ref: 'X402PaymentChallenge' }),
)

export type X402PaymentChallenge = v.InferOutput<typeof X402PaymentChallengeSchema>

export const ContentsResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      requestId: v.pipe(v.string(), v.description('Unique identifier for the request.')),
      results: v.array(SearchResultOutputSchema),
      statuses: v.pipe(
        v.array(
          v.strictObject({
            id: v.pipe(v.string(), v.description('The URL or document ID that was requested.')),
            status: v.pipe(
              v.picklist(['success', 'error']),
              v.description('Status of the content fetch operation.'),
            ),
            source: v.optional(
              v.pipe(
                v.picklist(['cached', 'crawled']),
                v.description('Where the returned content was sourced from.'),
              ),
            ),
            error: v.optional(
              v.pipe(
                v.union([
                  v.partial(
                    v.strictObject({
                      tag: v.pipe(v.string(), v.description('Specific error type.')),
                      httpStatusCode: v.pipe(
                        v.union([
                          v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(599)),
                          v.null(),
                        ]),
                        v.description('The corresponding HTTP status code.'),
                      ),
                    }),
                  ),
                  v.null(),
                ]),
                v.description('Error details, only present when status is "error".'),
              ),
            ),
          }),
        ),
        v.description('Status information for each requested URL or document ID.'),
      ),
      costDollars: CostDollarsOutputSchema,
      searchTime: v.pipe(
        v.number(),
        v.description(
          'Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency.',
        ),
      ),
      context: v.pipe(
        v.string(),
        v.description(
          'Deprecated. Use `results[].highlights` or `results[].text` instead. Combined context string from search results.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'ContentsResponse' }),
)

export type ContentsResponse = v.InferOutput<typeof ContentsResponseSchema>

export const AnswerResponseSchema = v.pipe(
  v.strictObject({
    requestId: v.optional(v.pipe(v.string(), v.description('Unique identifier for the request.'))),
    answer: v.pipe(
      v.union([v.string(), v.record(v.string(), JsonValueSchema)]),
      v.description(
        'The generated answer based on search results. Returns a string by default, or a structured object matching the provided outputSchema.',
      ),
    ),
    citations: v.optional(
      v.pipe(
        v.array(
          v.strictObject({
            title: v.pipe(v.string(), v.description('The title of the search result.')),
            url: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('The URL of the search result.'),
            ),
            publishedDate: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
                ),
              ),
            ),
            author: v.optional(
              v.pipe(
                v.union([v.string(), v.null()]),
                v.description('If available, the author of the content.'),
              ),
            ),
            id: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The temporary ID for the document. Useful for the /contents endpoint.',
                ),
              ),
            ),
            image: v.optional(
              v.pipe(
                v.pipe(v.string(), v.url()),
                v.description(
                  'The URL of an image associated with the search result, if available.',
                ),
              ),
            ),
            favicon: v.optional(
              v.pipe(
                v.pipe(v.string(), v.url()),
                v.description("The URL of the favicon for the search result's domain."),
              ),
            ),
            text: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The full text content of each source. Only present when text contents are requested.',
                ),
              ),
            ),
          }),
        ),
        v.description('Search results used to generate the answer.'),
      ),
    ),
    costDollars: v.optional(CostDollarsOutputSchema),
  }),
  v.metadata({ ref: 'AnswerResponse' }),
)

export type AnswerResponse = v.InferOutput<typeof AnswerResponseSchema>

export const FindSimilarResultSchema = v.pipe(
  v.strictObject({
    title: v.pipe(v.string(), v.description('The title of the search result.')),
    url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL of the search result.')),
    publishedDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
        ),
      ),
    ),
    author: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description('If available, the author of the content.'),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The temporary ID for the document. Useful for the /contents endpoint.'),
      ),
    ),
    image: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of an image associated with the search result, if available.'),
      ),
    ),
    favicon: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description("The URL of the favicon for the search result's domain."),
      ),
    ),
    text: v.optional(
      v.pipe(v.string(), v.description('The full content text of the search result.')),
    ),
    highlights: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Array of highlights extracted from the search result content.'),
      ),
    ),
    highlightScores: v.optional(
      v.pipe(
        v.array(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description('Array of cosine similarity scores for each highlighted snippet.'),
      ),
    ),
    summary: v.optional(v.pipe(v.string(), v.description('Summary of the webpage.'))),
    subpages: v.optional(
      v.pipe(
        v.array(
          v.strictObject({
            title: v.pipe(v.string(), v.description('The title of the search result.')),
            url: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('The URL of the search result.'),
            ),
            publishedDate: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
                ),
              ),
            ),
            author: v.optional(
              v.pipe(
                v.union([v.string(), v.null()]),
                v.description('If available, the author of the content.'),
              ),
            ),
            id: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The temporary ID for the document. Useful for the /contents endpoint.',
                ),
              ),
            ),
            image: v.optional(
              v.pipe(
                v.pipe(v.string(), v.url()),
                v.description(
                  'The URL of an image associated with the search result, if available.',
                ),
              ),
            ),
            favicon: v.optional(
              v.pipe(
                v.pipe(v.string(), v.url()),
                v.description("The URL of the favicon for the search result's domain."),
              ),
            ),
          }),
        ),
        v.description('Array of subpages for the search result.'),
      ),
    ),
    entities: v.optional(
      v.pipe(
        v.array(
          v.union([
            v.intersect([
              SearchCompanyEntityOutputSchema,
              v.object({ type: v.literal('company') }),
            ]),
            v.intersect([SearchPersonEntityOutputSchema, v.object({ type: v.literal('person') })]),
            v.intersect([
              SearchPublicationEntityOutputSchema,
              v.object({ type: v.literal('publication') }),
            ]),
          ]),
        ),
        v.description(
          'Structured entity data for company, person, publication, or product search results. Returned for supported entity-backed categories and for product listing pages.',
        ),
      ),
    ),
    extras: v.optional(
      v.pipe(
        v.partial(
          v.strictObject({
            links: v.pipe(
              v.array(v.string()),
              v.description('Array of links from the search result.'),
            ),
            imageLinks: v.pipe(
              v.array(v.string()),
              v.description('Array of image URLs from the search result.'),
            ),
            richImageLinks: v.pipe(
              v.array(
                v.strictObject({
                  url: v.pipe(v.string(), v.description('The URL of the image.')),
                  alt: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('The alt text of the image, when the page provides one.'),
                    ),
                  ),
                }),
              ),
              v.description(
                'Array of images with their alt text, in the order the images appear on the page.',
              ),
            ),
            richLinks: v.pipe(
              v.array(
                v.strictObject({
                  url: v.pipe(v.string(), v.description('The URL of the link.')),
                  anchor: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('The anchor text of the link, when the page provides one.'),
                    ),
                  ),
                }),
              ),
              v.description(
                'Array of links with their anchor text, in the order they appear on the page.',
              ),
            ),
            codeBlocks: v.pipe(
              v.array(
                v.strictObject({
                  text: v.pipe(v.string(), v.description('The contents of the code block.')),
                  source: v.pipe(
                    v.string(),
                    v.description('The language the code block is annotated with, if any.'),
                  ),
                }),
              ),
              v.description('Array of code blocks from the search result.'),
            ),
          }),
        ),
        v.description(
          'Results from extras. Each field is returned only when requested via contents.extras.',
        ),
      ),
    ),
    score: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Similarity score between the source url and the result. Higher values mean more similar; the scale is not normalized, so compare scores only within a single response.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'FindSimilarResult' }),
)

export type FindSimilarResult = v.InferOutput<typeof FindSimilarResultSchema>

export const FindSimilarResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      requestId: v.pipe(v.string(), v.description('Unique identifier for the request.')),
      results: v.pipe(
        v.array(FindSimilarResultSchema),
        v.description(
          'A list of search results containing title, URL, published date, and author.',
        ),
      ),
      costDollars: CostDollarsOutputSchema,
      searchTime: v.pipe(
        v.number(),
        v.description(
          'Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency.',
        ),
      ),
      context: v.pipe(
        v.string(),
        v.description(
          'Deprecated. Use `results[].highlights` or `results[].text` instead. Combined context string from search results.',
        ),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'FindSimilarResponse' }),
)

export type FindSimilarResponse = v.InferOutput<typeof FindSimilarResponseSchema>

export const SummaryWithMaxTokensOptionsOutputSchema = v.pipe(
  v.partial(
    v.strictObject({
      query: v.union([
        v.pipe(v.string(), v.description('Custom query for the LLM-generated summary.')),
        v.null(),
      ]),
      maxTokens: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Deprecated. Maximum tokens for the generated summary.'),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'SummaryWithMaxTokensOptionsOutput' }),
)

export type SummaryWithMaxTokensOptionsOutput = v.InferOutput<
  typeof SummaryWithMaxTokensOptionsOutputSchema
>

export const SearchMonitorContentsOutputSchema = v.pipe(
  v.pipe(
    v.strictObject({
      text: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'If true, returns full page text with default settings. If false, disables text return.',
              ),
            ),
            v.pipe(
              v.partial(
                v.strictObject({
                  maxCharacters: v.union([
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000000)),
                      v.description(
                        'Maximum character limit for the full page text. Useful for controlling response size and API costs.',
                      ),
                    ),
                    v.null(),
                  ]),
                  includeHtmlTags: v.union([
                    v.pipe(
                      v.optional(v.boolean(), false),
                      v.description(
                        'If true, include lightweight HTML tags in returned text instead of plain markdown-style text.',
                      ),
                    ),
                    v.null(),
                  ]),
                  verbosity: v.union([
                    v.pipe(
                      v.optional(v.picklist(['compact', 'standard', 'full']), 'compact'),
                      v.description(
                        'Controls text rendering verbosity. compact focuses on main content, standard includes more surrounding page context, and full requests the most complete rendered text. Some pages may produce identical standard and full output.',
                      ),
                    ),
                    v.null(),
                  ]),
                  includeSections: v.union([
                    v.pipe(
                      v.array(
                        v.picklist([
                          'header',
                          'navigation',
                          'banner',
                          'body',
                          'sidebar',
                          'footer',
                          'metadata',
                        ]),
                      ),
                      v.description(
                        'Best-effort. Only include content classified into these semantic page sections. Section classification may be unavailable or incomplete for some pages; validate output if strict filtering is required.',
                      ),
                    ),
                    v.null(),
                  ]),
                  excludeSections: v.union([
                    v.pipe(
                      v.array(
                        v.picklist([
                          'header',
                          'navigation',
                          'banner',
                          'body',
                          'sidebar',
                          'footer',
                          'metadata',
                        ]),
                      ),
                      v.description(
                        'Exclude content classified into these semantic page sections. Section classification is best-effort.',
                      ),
                    ),
                    v.null(),
                  ]),
                }),
              ),
              v.description(
                'Advanced options for controlling text extraction. Use this when you need to limit text length or include HTML structure. Set `maxAgeHours: 0` to apply `includeHtmlTags`, `verbosity`, and section filters to freshly fetched content.',
              ),
            ),
          ]),
          v.description('Text extraction options for each result.'),
        ),
      ),
      highlights: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'If true, returns highlights with default settings. If false, disables highlights.',
              ),
            ),
            v.pipe(
              v.partial(
                v.strictObject({
                  query: v.union([
                    v.pipe(
                      v.string(),
                      v.description('Custom query that guides which highlights the LLM picks.'),
                    ),
                    v.null(),
                  ]),
                  verbosity: v.union([
                    v.pipe(
                      v.picklist(['low', 'medium', 'high']),
                      v.description(
                        'Preset highlight length: `low`, `medium`, and `high` allocate progressively larger token budgets for the returned highlights. With highlights.dynamic, the preset sets a single shared budget across the whole result set instead of a per-URL budget. Exact budgets are tuned by Exa and may change. Not compatible with maxCharacters or numSentences. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `verbosity` without it are rejected.',
                      ),
                    ),
                    v.null(),
                  ]),
                  dynamic: v.union([
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable Dynamic Highlights (research preview): considers all results together and allocates a single shared context budget across the result set instead of a per-document budget. Not compatible with maxCharacters. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `dynamic` without it are rejected.',
                      ),
                    ),
                    v.null(),
                  ]),
                  maxCharacters: v.union([
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000000)),
                      v.description(
                        'Maximum number of characters to return for highlights. Controls the total length of highlight text returned per URL. Not compatible with highlights.dynamic.',
                      ),
                    ),
                    v.null(),
                  ]),
                  numSentences: v.union([
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(1)),
                      v.description(
                        'Deprecated. Use `maxCharacters` instead. Currently mapped to a character budget of about 1333 characters per sentence. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
                      ),
                      v.metadata({ deprecated: true }),
                    ),
                    v.null(),
                  ]),
                  highlightsPerUrl: v.union([
                    v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(1)),
                      v.description(
                        'Deprecated. Currently ignored. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
                      ),
                      v.metadata({ deprecated: true }),
                    ),
                    v.null(),
                  ]),
                }),
              ),
              v.description(
                'Advanced options for steering highlight extraction. Pass highlights: true for the highest-quality default; supply this object only when you need to guide selection with your own query.',
              ),
            ),
          ]),
          v.description('Text snippets the LLM identifies as most relevant from each page.'),
        ),
      ),
      summary: v.optional(
        v.pipe(
          v.union([v.boolean(), SummaryWithMaxTokensOptionsOutputSchema]),
          v.description(
            'Return an LLM-generated summary. Pass `true` for defaults, or an object with `query`.',
          ),
        ),
      ),
      extras: v.optional(
        v.pipe(
          v.partial(
            v.strictObject({
              links: v.union([
                v.pipe(
                  v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)), 0),
                  v.description('Number of URLs to return from each webpage.'),
                ),
                v.null(),
              ]),
              imageLinks: v.union([
                v.pipe(
                  v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)), 0),
                  v.description('Number of images to return for each result.'),
                ),
                v.null(),
              ]),
              richImageLinks: v.union([
                v.pipe(
                  v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)), 0),
                  v.description('Number of rich image links to return for each result.'),
                ),
                v.null(),
              ]),
              richLinks: v.union([
                v.pipe(
                  v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)), 0),
                  v.description('Deprecated. Number of rich links to return for each result.'),
                  v.metadata({ deprecated: true }),
                ),
                v.null(),
              ]),
              codeBlocks: v.union([
                v.pipe(
                  v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)), 0),
                  v.description('Deprecated. Number of code blocks to return for each result.'),
                  v.metadata({ deprecated: true }),
                ),
                v.null(),
              ]),
            }),
          ),
          v.description('Extra parameters to pass.'),
        ),
      ),
      livecrawl: v.optional(
        v.pipe(
          v.union([v.picklist(['never', 'always', 'fallback', 'preferred']), v.literal('auto')]),
          v.description('Crawl strategy for fetching page content'),
        ),
      ),
      livecrawlTimeout: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(90000)), 10000),
        v.description('The timeout for livecrawling in milliseconds.'),
      ),
      maxAgeHours: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(720)),
          v.description(
            'Maximum age of cached content, in hours, up to 720. Cached content younger than this is used, and older pages are fetched fresh. `0` always fetches fresh content and `-1` always uses the cache. When omitted, cached content is used when available and pages without it are fetched live.',
          ),
        ),
      ),
      filterEmptyResults: v.optional(
        v.pipe(v.boolean(), v.description('Filter out results with no content')),
      ),
      subpages: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 0),
        v.description(
          'The number of subpages to crawl. The actual number crawled may be limited by system constraints.',
        ),
      ),
      subpageTarget: v.optional(
        v.pipe(
          v.union([
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.pipe(
              v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
              v.minLength(0),
              v.maxLength(100),
            ),
          ]),
          v.description(
            'Term to find specific subpages of search results. Can be a single string or an array of strings.',
          ),
        ),
      ),
      context: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.boolean(),
              v.description(
                'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
              ),
              v.metadata({ deprecated: true }),
            ),
            v.pipe(
              v.partial(
                v.strictObject({
                  maxCharacters: v.pipe(
                    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000000)),
                    v.description('Maximum character limit for the context string.'),
                  ),
                }),
              ),
              v.description(
                'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
              ),
              v.metadata({ deprecated: true }),
            ),
          ]),
          v.description(
            'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
    }),
    v.description(
      'Content extraction options applied to each search result. All fields are optional.',
    ),
  ),
  v.metadata({ ref: 'SearchMonitorContentsOutput' }),
)

export type SearchMonitorContentsOutput = v.InferOutput<typeof SearchMonitorContentsOutputSchema>

export const SearchMonitorSearchOutputSchema = v.pipe(
  v.strictObject({
    query: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The query string for the search.'),
    ),
    numResults: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
      v.description(
        'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
      ),
    ),
    includeDomains: v.optional(
      v.pipe(v.array(v.string()), v.description('Restrict search results to these domains.')),
    ),
    excludeDomains: v.optional(
      v.pipe(v.array(v.string()), v.description('Exclude these domains from search results.')),
    ),
    contents: v.optional(SearchMonitorContentsOutputSchema),
  }),
  v.metadata({ ref: 'SearchMonitorSearchOutput' }),
)

export type SearchMonitorSearchOutput = v.InferOutput<typeof SearchMonitorSearchOutputSchema>

export const SearchMonitorTriggerOutputSchema = v.pipe(
  v.strictObject({
    type: v.pipe(
      v.optional(v.literal('interval'), 'interval'),
      v.description('The type of trigger. Currently only `interval` is supported.'),
    ),
    period: v.pipe(
      v.string(),
      v.description(
        'A duration string specifying how often the monitor runs (e.g., "1h", "6h", "1d", "7d"). Single-unit only. Minimum interval is 1 hour. The schedule is anchored to the monitor\'s creation time (e.g., a daily monitor created at 2:30 PM runs daily around 2:30 PM).',
      ),
    ),
  }),
  v.metadata({ ref: 'SearchMonitorTriggerOutput' }),
)

export type SearchMonitorTriggerOutput = v.InferOutput<typeof SearchMonitorTriggerOutputSchema>

export const OutputSchemaTextOutputSchema = v.pipe(
  v.strictObject({ type: v.literal('text'), description: v.optional(v.string()) }),
  v.metadata({ ref: 'OutputSchemaTextOutput' }),
)

export type OutputSchemaTextOutput = v.InferOutput<typeof OutputSchemaTextOutputSchema>

export const SearchMonitorOutputSchemaOutputSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.union([
          v.intersect([OutputSchemaTextOutputSchema, v.object({ type: v.literal('text') })]),
          v.intersect([OutputSchemaObjectSchema, v.object({ type: v.literal('object') })]),
        ]),
        v.description(
          'JSON schema for synthesized output. Supported root types are "text" and "object". When provided, the response includes an output object whose content matches this schema. Works with every search type and adds about 2 seconds of synthesis latency on top of the selected search type. Object schemas are limited to 10 properties in total (nested and array items properties count toward the limit) and 2 levels of nesting, and every array must define items.',
        ),
      ),
      v.null(),
    ]),
    v.description(
      'Controls the format of the run output. Defaults to `{ "type": "text" }` if not specified. When `type` is `"text"`, the output is a plain text summary. When `type` is `"object"`, the output is structured JSON. If no `properties` are specified with `"object"` type, a schema is inferred automatically; otherwise the output adheres to the provided schema.',
    ),
  ),
  v.metadata({ ref: 'SearchMonitorOutputSchemaOutput' }),
)

export type SearchMonitorOutputSchemaOutput = v.InferOutput<
  typeof SearchMonitorOutputSchemaOutputSchema
>

export const SearchMonitorWebhookOutputSchema = v.pipe(
  v.strictObject({
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'The HTTPS URL to receive webhook events. Must not point to localhost or private IP ranges.',
      ),
    ),
    events: v.optional(
      v.pipe(
        v.array(
          v.picklist([
            'monitor.created',
            'monitor.updated',
            'monitor.deleted',
            'monitor.run.created',
            'monitor.run.completed',
          ]),
        ),
        v.description('Which events to subscribe to. Defaults to all events if not specified.'),
      ),
    ),
  }),
  v.metadata({ ref: 'SearchMonitorWebhookOutput' }),
)

export type SearchMonitorWebhookOutput = v.InferOutput<typeof SearchMonitorWebhookOutputSchema>

export const CreateSearchMonitorResponseSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('The unique identifier for the monitor')),
    name: v.pipe(v.union([v.string(), v.null()]), v.description('An optional display name')),
    status: v.pipe(
      v.picklist(['active', 'paused', 'disabled']),
      v.description(
        'The status of the monitor. `active` monitors run on schedule and can be triggered manually. `paused` monitors can only be triggered manually. `disabled` monitors are auto-disabled after 10 consecutive authentication failures.',
      ),
    ),
    search: SearchMonitorSearchOutputSchema,
    trigger: v.pipe(
      v.union([SearchMonitorTriggerOutputSchema, v.null()]),
      v.description('The interval-based schedule for automatic runs. Null if no schedule is set.'),
    ),
    outputSchema: SearchMonitorOutputSchemaOutputSchema,
    metadata: v.pipe(
      v.union([
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Caller-provided key-value metadata for your own tracking.'),
        ),
        v.null(),
      ]),
      v.description(
        'Optional key-value metadata for your own tracking. Echoed back in webhook deliveries so you can route updates to systems like Slack.',
      ),
    ),
    webhook: SearchMonitorWebhookOutputSchema,
    nextRunAt: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('When the next scheduled run will occur. Null if no trigger is set.'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the monitor was created'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the monitor was last updated'),
    ),
    webhookSecret: v.pipe(
      v.string(),
      v.description(
        'The secret used to verify webhook signatures. This is only returned once at creation time. Store it securely.',
      ),
    ),
  }),
  v.metadata({ ref: 'CreateSearchMonitorResponse' }),
)

export type CreateSearchMonitorResponse = v.InferOutput<typeof CreateSearchMonitorResponseSchema>

export const SearchMonitorSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('The unique identifier for the monitor')),
    name: v.pipe(v.union([v.string(), v.null()]), v.description('An optional display name')),
    status: v.pipe(
      v.picklist(['active', 'paused', 'disabled']),
      v.description(
        'The status of the monitor. `active` monitors run on schedule and can be triggered manually. `paused` monitors can only be triggered manually. `disabled` monitors are auto-disabled after 10 consecutive authentication failures.',
      ),
    ),
    search: SearchMonitorSearchOutputSchema,
    trigger: v.pipe(
      v.union([SearchMonitorTriggerOutputSchema, v.null()]),
      v.description('The interval-based schedule for automatic runs. Null if no schedule is set.'),
    ),
    outputSchema: SearchMonitorOutputSchemaOutputSchema,
    metadata: v.pipe(
      v.union([
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Caller-provided key-value metadata for your own tracking.'),
        ),
        v.null(),
      ]),
      v.description(
        'Optional key-value metadata for your own tracking. Echoed back in webhook deliveries so you can route updates to systems like Slack.',
      ),
    ),
    webhook: SearchMonitorWebhookOutputSchema,
    nextRunAt: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('When the next scheduled run will occur. Null if no trigger is set.'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the monitor was created'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the monitor was last updated'),
    ),
  }),
  v.metadata({ ref: 'SearchMonitor' }),
)

export type SearchMonitor = v.InferOutput<typeof SearchMonitorSchema>

export const ListSearchMonitorsResponseSchema = v.pipe(
  v.strictObject({
    data: v.pipe(v.array(SearchMonitorSchema), v.description('The list of monitors')),
    hasMore: v.pipe(v.boolean(), v.description('Whether there are more results')),
    nextCursor: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('Cursor for the next page')),
    ),
  }),
  v.metadata({ ref: 'ListSearchMonitorsResponse' }),
)

export type ListSearchMonitorsResponse = v.InferOutput<typeof ListSearchMonitorsResponseSchema>

export const BatchMonitorsResponseSchema = v.pipe(
  v.strictObject({
    action: v.pipe(
      v.picklist(['delete', 'pause', 'unpause']),
      v.description('The action that was performed'),
    ),
    affected: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of monitors affected by the action'),
    ),
    ids: v.pipe(v.array(v.string()), v.description('The IDs of the monitors that were affected')),
    dry_run: v.pipe(v.boolean(), v.description('Whether this was a dry run')),
    has_more: v.pipe(
      v.boolean(),
      v.description(
        'Whether there are more monitors matching the filter. If `true`, repeat the request to process the next batch.',
      ),
    ),
  }),
  v.metadata({ ref: 'BatchMonitorsResponse' }),
)

export type BatchMonitorsResponse = v.InferOutput<typeof BatchMonitorsResponseSchema>

export const TriggerSearchMonitorResponseSchema = v.pipe(
  v.strictObject({
    triggered: v.pipe(v.boolean(), v.description('Whether the monitor was successfully triggered')),
  }),
  v.metadata({ ref: 'TriggerSearchMonitorResponse' }),
)

export type TriggerSearchMonitorResponse = v.InferOutput<typeof TriggerSearchMonitorResponseSchema>

export const SearchMonitorRunOutputSchema = v.pipe(
  v.partial(
    v.strictObject({
      results: v.pipe(
        v.union([v.array(v.record(v.string(), JsonValueSchema)), v.null()]),
        v.description('The search results'),
      ),
      content: v.pipe(
        v.union([JsonValueSchema, v.null()]),
        v.description(
          'Synthesized content from the search results. Shape depends on `outputSchema.type`.',
        ),
      ),
      grounding: v.pipe(
        v.union([
          v.array(
            v.strictObject({
              field: v.pipe(v.string(), v.description('The output field this citation applies to')),
              citations: v.array(
                v.strictObject({
                  url: v.pipe(v.pipe(v.string(), v.url()), v.description('Source URL.')),
                  title: v.pipe(v.string(), v.description('Source title.')),
                }),
              ),
              confidence: v.pipe(
                v.picklist(['low', 'medium', 'high']),
                v.description('Model-reported reliability for this field.'),
              ),
            }),
          ),
          v.null(),
        ]),
        v.description('Field-level citations with confidence levels'),
      ),
    }),
  ),
  v.metadata({ ref: 'SearchMonitorRunOutput' }),
)

export type SearchMonitorRunOutput = v.InferOutput<typeof SearchMonitorRunOutputSchema>

export const SearchMonitorRunSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('The unique identifier for the run')),
    monitorId: v.pipe(v.string(), v.description('The monitor this run belongs to')),
    status: v.pipe(
      v.picklist(['pending', 'running', 'completed', 'failed', 'cancelled']),
      v.description('The status of the run'),
    ),
    output: v.pipe(
      v.union([SearchMonitorRunOutputSchema, v.null()]),
      v.description('The output of the run. Null until the run completes.'),
    ),
    failReason: v.pipe(
      v.union([
        v.picklist([
          'api_key_invalid',
          'insufficient_credits',
          'invalid_params',
          'rate_limited',
          'source_not_available',
          'forbidden',
          'search_unavailable',
          'search_failed',
          'internal_error',
        ]),
        v.null(),
      ]),
      v.description(
        'The reason the run failed. Null unless status is `failed`. `source_not_available` means the search requested a domain Exa cannot return (remove it from the search), and `forbidden` means the request was otherwise not permitted.',
      ),
    ),
    startedAt: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('When the run started executing'),
    ),
    completedAt: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('When the run completed successfully'),
    ),
    failedAt: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('When the run failed'),
    ),
    cancelledAt: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('When the run was cancelled'),
    ),
    durationMs: v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.null()]),
      v.description('Total execution time in milliseconds'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the run was created'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the run was last updated'),
    ),
  }),
  v.metadata({ ref: 'SearchMonitorRun' }),
)

export type SearchMonitorRun = v.InferOutput<typeof SearchMonitorRunSchema>

export const ListSearchMonitorRunsResponseSchema = v.pipe(
  v.strictObject({
    data: v.pipe(v.array(SearchMonitorRunSchema), v.description('The list of runs')),
    hasMore: v.pipe(v.boolean(), v.description('Whether there are more results')),
    nextCursor: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('Cursor for the next page')),
    ),
  }),
  v.metadata({ ref: 'ListSearchMonitorRunsResponse' }),
)

export type ListSearchMonitorRunsResponse = v.InferOutput<
  typeof ListSearchMonitorRunsResponseSchema
>

export const AgentRunStatusSchema = v.pipe(
  v.picklist(['queued', 'running', 'completed', 'failed', 'cancelled']),
  v.metadata({ ref: 'AgentRunStatus' }),
)

export type AgentRunStatus = v.InferOutput<typeof AgentRunStatusSchema>

export const AgentStopReasonSchema = v.pipe(
  v.union([
    v.pipe(v.literal('schema_satisfied'), v.description('The agent finished the task.')),
    v.pipe(v.literal('budget_reached'), v.description('The run reached `budget.maxCostDollars`.')),
    v.pipe(
      v.literal('time_limit_reached'),
      v.description('The run reached `budget.maxDurationSeconds`.'),
    ),
    v.pipe(
      v.literal('iteration_limit_reached'),
      v.description('The run reached its maximum number of agent steps.'),
    ),
    v.pipe(
      v.literal('token_limit_reached'),
      v.description('The run reached its limit on model tokens.'),
    ),
    v.pipe(v.literal('stopped'), v.description('You stopped the run.')),
    v.pipe(v.literal('error'), v.description('The run failed.')),
    v.pipe(v.literal('cancelled'), v.description('The run was cancelled.')),
    v.string(),
  ]),
  v.metadata({ ref: 'AgentStopReason' }),
)

export type AgentStopReason = v.InferOutput<typeof AgentStopReasonSchema>

export const AgentDataSourceOutputSchema = v.pipe(
  v.strictObject({
    provider: v.pipe(
      AgentDataSourceProviderSchema,
      v.description(
        'Exa Connect data provider to enable for the run. All provider tools are available by default.',
      ),
    ),
  }),
  v.metadata({ ref: 'AgentDataSourceOutput' }),
)

export type AgentDataSourceOutput = v.InferOutput<typeof AgentDataSourceOutputSchema>

export const AgentBudgetOutputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        maxCostDollars: v.pipe(
          v.number(),
          v.description(
            'Maximum amount this run can spend in US dollars. Accepts $1–$100 and applies only to `auto` and `ultra`; when omitted, the default cap is $5 for `auto` and $20 for `ultra`.',
          ),
        ),
        maxDurationSeconds: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Soft wall-clock ceiling for the run in seconds. Accepts 300–10,800 (5 minutes to 3 hours) and applies only to `ultra`. As the run approaches the limit, the agent stops starting new work and returns what it has found with `stopReason: "time_limit_reached"`.',
          ),
        ),
      }),
    ),
    v.description(
      'Optional per-run spending and duration limits for the metered `auto` and `ultra` efforts. Runs that finish early may cost less than the limit.',
    ),
  ),
  v.metadata({ ref: 'AgentBudgetOutput' }),
)

export type AgentBudgetOutput = v.InferOutput<typeof AgentBudgetOutputSchema>

export const AgentRunRequestSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.partial(
        v.looseObject({
          query: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Natural-language question or instructions for the request.'),
          ),
          systemPrompt: v.pipe(
            v.string(),
            v.description(
              'Additional instructions that guide generated output or agent behavior. Use this for source preferences, novelty constraints, duplication constraints, or other behavior guidance.',
            ),
          ),
          effort: AgentEffortSchema,
          input: v.partial(
            v.strictObject({
              data: v.pipe(
                v.array(
                  v.pipe(
                    v.record(v.string(), JsonValueSchema),
                    v.description('A JSON object record.'),
                  ),
                ),
                v.description('Records the agent should process or enrich.'),
              ),
              exclusion: v.pipe(
                v.array(
                  v.pipe(
                    v.record(v.string(), JsonValueSchema),
                    v.description('A JSON object record.'),
                  ),
                ),
                v.description('Records or entities the agent should avoid returning.'),
              ),
            }),
          ),
          outputSchema: v.union([
            v.pipe(
              v.record(v.string(), JsonValueSchema),
              v.description(
                'JSON Schema for validated structured output in `output.structured`. Fields unsupported by evidence may be returned as `null`. Supports draft-07, 2019-09, and 2020-12 via `$schema`.',
              ),
            ),
            v.null(),
          ]),
          previousRunId: AgentRunIdSchema,
          metadata: v.pipe(
            v.record(v.string(), v.string()),
            v.description('Caller-provided key-value metadata for your own tracking.'),
          ),
          dataSources: v.pipe(
            v.array(AgentDataSourceOutputSchema),
            v.description('Exa Connect data providers configured for the run.'),
          ),
          budget: AgentBudgetOutputSchema,
        }),
      ),
      v.check((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            [
              'query',
              'systemPrompt',
              'effort',
              'input',
              'outputSchema',
              'previousRunId',
              'metadata',
              'dataSources',
              'budget',
            ].includes(key) || v.safeParse(JsonValueSchema, value).success,
        ),
      ),
    ),
    v.description('Canonicalized request fields stored with the run.'),
  ),
  v.metadata({ ref: 'AgentRunRequest' }),
)

export type AgentRunRequest = v.InferOutput<typeof AgentRunRequestSchema>

export const AgentCitationSchema = v.pipe(
  v.strictObject({
    url: v.pipe(v.pipe(v.string(), v.url()), v.description('Source URL.')),
    title: v.optional(v.pipe(v.string(), v.description('Source title.'))),
  }),
  v.metadata({ ref: 'AgentCitation' }),
)

export type AgentCitation = v.InferOutput<typeof AgentCitationSchema>

export const AgentGroundingSchema = v.pipe(
  v.strictObject({
    field: v.pipe(v.string(), v.description('Output field the citations support.')),
    citations: v.array(AgentCitationSchema),
    confidence: v.optional(
      v.union([
        v.pipe(
          v.picklist(['low', 'medium', 'high']),
          v.description('Model-reported reliability for this field.'),
        ),
        v.null(),
      ]),
    ),
  }),
  v.metadata({ ref: 'AgentGrounding' }),
)

export type AgentGrounding = v.InferOutput<typeof AgentGroundingSchema>

export const AgentRunOutputSchema = v.pipe(
  v.strictObject({
    text: v.pipe(v.string(), v.description('Natural-language answer or summary.')),
    structured: v.pipe(
      v.union([JsonValueSchema, v.null()]),
      v.description(
        'JSON shaped by `outputSchema`; fields unsupported by evidence may be `null`. `null` when no schema was provided.',
      ),
    ),
    grounding: v.pipe(
      v.array(AgentGroundingSchema),
      v.description('Field-level citations emitted by the run.'),
    ),
  }),
  v.metadata({ ref: 'AgentRunOutput' }),
)

export type AgentRunOutput = v.InferOutput<typeof AgentRunOutputSchema>

export const AgentDataSourceUsageSchema = v.pipe(
  v.pipe(
    v.record(v.string(), v.pipe(v.number(), v.integer(), v.minValue(0))),
    v.description(
      'Per-provider tool call counts for Exa Connect data sources used during the run. Keys are provider names (e.g. `fiber`, `similarweb`). Only providers with non-zero usage are included.',
    ),
  ),
  v.metadata({ ref: 'AgentDataSourceUsage' }),
)

export type AgentDataSourceUsage = v.InferOutput<typeof AgentDataSourceUsageSchema>

export const AgentUsageSchema = v.pipe(
  v.pipe(
    v.strictObject({
      agentComputeUnits: v.pipe(v.number(), v.minValue(0)),
      searches: v.pipe(v.number(), v.minValue(0)),
      emails: v.pipe(v.number(), v.minValue(0)),
      phoneNumbers: v.pipe(v.number(), v.minValue(0)),
      dataSources: v.optional(AgentDataSourceUsageSchema),
    }),
    v.description(
      "Billed usage for the run. When an `auto` or `ultra` run's metered cost exceeds `budget.maxCostDollars`, the run is billed the budget and each quantity except `dataSources` is scaled down in proportion, so quantities can be fractional.",
    ),
  ),
  v.metadata({ ref: 'AgentUsage' }),
)

export type AgentUsage = v.InferOutput<typeof AgentUsageSchema>

export const AgentDataSourceCostSchema = v.pipe(
  v.pipe(
    v.record(v.string(), v.pipe(v.number(), v.minValue(0))),
    v.description(
      'Per-provider cost in dollars for Exa Connect data sources used during the run. Keys are provider names (e.g. `fiber`, `similarweb`). Only providers with non-zero usage are included.',
    ),
  ),
  v.metadata({ ref: 'AgentDataSourceCost' }),
)

export type AgentDataSourceCost = v.InferOutput<typeof AgentDataSourceCostSchema>

export const AgentCostDollarsSchema = v.pipe(
  v.strictObject({
    total: v.pipe(v.number(), v.minValue(0)),
    agentCompute: v.pipe(v.number(), v.minValue(0)),
    search: v.pipe(v.number(), v.minValue(0)),
    emails: v.pipe(v.number(), v.minValue(0)),
    phoneNumbers: v.pipe(v.number(), v.minValue(0)),
    dataSources: v.optional(AgentDataSourceCostSchema),
  }),
  v.metadata({ ref: 'AgentCostDollars' }),
)

export type AgentCostDollars = v.InferOutput<typeof AgentCostDollarsSchema>

export const AgentRunSchema = v.pipe(
  v.strictObject({
    id: AgentRunIdSchema,
    object: v.literal('agent_run'),
    status: AgentRunStatusSchema,
    stopReason: v.pipe(
      v.union([AgentStopReasonSchema, v.null()]),
      v.description(
        'Why the run stopped. `null` while the run is queued or running. Every reason except `error` and `cancelled` means the run completed and returned what it found. Clients should accept values not listed here.',
      ),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the run was created'),
    ),
    completedAt: v.union([
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.null(),
    ]),
    request: v.union([AgentRunRequestSchema, v.null()]),
    output: AgentRunOutputSchema,
    usage: AgentUsageSchema,
    costDollars: AgentCostDollarsSchema,
  }),
  v.metadata({ ref: 'AgentRun' }),
)

export type AgentRun = v.InferOutput<typeof AgentRunSchema>

export const AgentErrorSchema = v.pipe(
  v.pipe(
    v.looseObject({
      type: v.picklist([
        'INVALID_REQUEST',
        'AUTHENTICATION_ERROR',
        'RATE_LIMIT_ERROR',
        'NOT_FOUND',
        'SERVER_ERROR',
      ]),
      code: v.picklist([
        'INVALID_REQUEST',
        'TEAM_NOT_FOUND',
        'RUN_NOT_FOUND',
        'PREVIOUS_RUN_NOT_FOUND',
        'PREVIOUS_RUN_NOT_COMPLETED',
        'CONCURRENCY_LIMIT_REACHED',
        'INVALID_OUTPUT_SCHEMA',
        'INVALID_DATA_SOURCE',
        'TIMEOUT',
        'SERVER_ERROR',
      ]),
      message: v.string(),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['type', 'code', 'message'].includes(key) || v.safeParse(JsonValueSchema, value).success,
      ),
    ),
  ),
  v.metadata({ ref: 'AgentError' }),
)

export type AgentError = v.InferOutput<typeof AgentErrorSchema>

export const AgentErrorResponseSchema = v.pipe(
  v.strictObject({ error: AgentErrorSchema }),
  v.metadata({ ref: 'AgentErrorResponse' }),
)

export type AgentErrorResponse = v.InferOutput<typeof AgentErrorResponseSchema>

export const AgentRunListSchema = v.pipe(
  v.strictObject({
    object: v.literal('list'),
    data: v.array(AgentRunSchema),
    hasMore: v.pipe(v.boolean(), v.description('Whether there are more results')),
    nextCursor: v.union([AgentRunIdSchema, v.null()]),
  }),
  v.metadata({ ref: 'AgentRunList' }),
)

export type AgentRunList = v.InferOutput<typeof AgentRunListSchema>

export const DeleteAgentRunResponseSchema = v.pipe(
  v.strictObject({
    id: AgentRunIdSchema,
    object: v.literal('agent_run.deleted'),
    deleted: v.literal(true),
  }),
  v.metadata({ ref: 'DeleteAgentRunResponse' }),
)

export type DeleteAgentRunResponse = v.InferOutput<typeof DeleteAgentRunResponseSchema>

export const AgentRunEventSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('Event ID within the run.')),
    event: v.picklist([
      'agent_run.created',
      'agent_run.started',
      'agent_run.completed',
      'agent_run.failed',
      'agent_run.cancelled',
    ]),
    data: JsonValueSchema,
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the event was created'),
    ),
  }),
  v.metadata({ ref: 'AgentRunEvent' }),
)

export type AgentRunEvent = v.InferOutput<typeof AgentRunEventSchema>

export const AgentRunEventListSchema = v.pipe(
  v.strictObject({
    object: v.literal('list'),
    data: v.array(AgentRunEventSchema),
    hasMore: v.pipe(v.boolean(), v.description('Whether there are more results')),
    nextCursor: v.union([v.string(), v.null()]),
  }),
  v.metadata({ ref: 'AgentRunEventList' }),
)

export type AgentRunEventList = v.InferOutput<typeof AgentRunEventListSchema>

export const BatchStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['in_progress', 'completed', 'cancelling', 'cancelled', 'expired']),
    v.description('Lifecycle status of the batch.'),
  ),
  v.metadata({ ref: 'BatchStatus' }),
)

export type BatchStatus = v.InferOutput<typeof BatchStatusSchema>

export const BatchRequestCountsSchema = v.pipe(
  v.strictObject({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Total requests in the batch.'),
    ),
    completed: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Requests that have completed successfully.'),
    ),
    failed: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Requests that have failed.'),
    ),
  }),
  v.metadata({ ref: 'BatchRequestCounts' }),
)

export type BatchRequestCounts = v.InferOutput<typeof BatchRequestCountsSchema>

export const BatchSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.string(),
      v.description('Batch ID. New batch IDs are returned with the `batch_` prefix.'),
    ),
    object: v.pipe(v.literal('batch'), v.description('The object type, always `batch`.')),
    status: BatchStatusSchema,
    requestCounts: BatchRequestCountsSchema,
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the batch was created.'),
    ),
    expiresAt: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description('When the batch expires, or `null` if it does not expire.'),
    ),
    endedAt: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.null(),
      ]),
      v.description(
        'When the batch reached a terminal status, or `null` while it is still running.',
      ),
    ),
    resultsUrl: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Short-lived download URL for the batch results file (JSONL), or `null` until the batch completes. Fetch it directly, without an API key. Retrieve the batch again for a fresh URL after it expires.',
      ),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Caller-provided key-value metadata for your own tracking.'),
    ),
  }),
  v.metadata({ ref: 'Batch' }),
)

export type Batch = v.InferOutput<typeof BatchSchema>

export const BatchListSchema = v.pipe(
  v.strictObject({
    object: v.pipe(v.literal('list'), v.description('The object type, always `list`.')),
    data: v.pipe(v.array(BatchSchema), v.description('The page of batches, newest first.')),
    hasMore: v.pipe(v.boolean(), v.description('Whether there are more results')),
    nextCursor: v.pipe(v.union([v.string(), v.null()]), v.description('Cursor for the next page')),
  }),
  v.metadata({ ref: 'BatchList' }),
)

export type BatchList = v.InferOutput<typeof BatchListSchema>

export const DeletedBatchSchema = v.pipe(
  v.strictObject({
    id: v.pipe(v.string(), v.description('ID of the deleted batch.')),
    object: v.pipe(
      v.literal('batch.deleted'),
      v.description('The object type, always `batch.deleted`.'),
    ),
    deleted: v.pipe(v.literal(true), v.description('Always `true` for a successful delete.')),
  }),
  v.metadata({ ref: 'DeletedBatch' }),
)

export type DeletedBatch = v.InferOutput<typeof DeletedBatchSchema>

export const WebsetsTeamInfoSchema = v.pipe(
  v.strictObject({
    object: v.pipe(v.literal('team'), v.description('The object type, always `"team"`.')),
    id: v.pipe(v.string(), v.description('Unique identifier for the team.')),
    name: v.pipe(v.string(), v.description('Name of the team.')),
    concurrency: v.pipe(
      v.strictObject({
        active: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of requests currently being processed.'),
        ),
        queued: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of requests currently queued.'),
        ),
      }),
      v.description('Current concurrency usage.'),
    ),
    limits: v.pipe(
      v.strictObject({
        maxConcurrent: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.null()]),
          v.description('Maximum number of concurrent requests allowed. Null means unlimited.'),
        ),
        maxQueued: v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.null()]),
          v.description('Maximum number of queued requests allowed. Null means unlimited.'),
        ),
      }),
      v.description('Concurrency limits for the team.'),
    ),
  }),
  v.metadata({ ref: 'WebsetsTeamInfo' }),
)

export type WebsetsTeamInfo = v.InferOutput<typeof WebsetsTeamInfoSchema>

export const AnswerStreamCitationsChunkOutputSchema = v.pipe(
  v.strictObject({
    citations: v.pipe(
      v.array(
        v.strictObject({
          title: v.pipe(v.string(), v.description('The title of the search result.')),
          url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL of the search result.')),
          publishedDate: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
              ),
            ),
          ),
          author: v.optional(
            v.pipe(
              v.union([v.string(), v.null()]),
              v.description('If available, the author of the content.'),
            ),
          ),
          id: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The temporary ID for the document. Useful for the /contents endpoint.',
              ),
            ),
          ),
          image: v.optional(
            v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('The URL of an image associated with the search result, if available.'),
            ),
          ),
          favicon: v.optional(
            v.pipe(
              v.pipe(v.string(), v.url()),
              v.description("The URL of the favicon for the search result's domain."),
            ),
          ),
          text: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The full text content of each source. Only present when text contents are requested.',
              ),
            ),
          ),
        }),
      ),
      v.description('Search results cited by the final streamed answer.'),
    ),
  }),
  v.metadata({ ref: 'AnswerStreamCitationsChunkOutput' }),
)

export type AnswerStreamCitationsChunkOutput = v.InferOutput<
  typeof AnswerStreamCitationsChunkOutputSchema
>

export const AnswerStreamCostChunkOutputSchema = v.pipe(
  v.strictObject({
    costDollars: CostDollarsOutputSchema,
    requestId: v.optional(v.pipe(v.string(), v.description('Unique identifier for the request.'))),
  }),
  v.metadata({ ref: 'AnswerStreamCostChunkOutput' }),
)

export type AnswerStreamCostChunkOutput = v.InferOutput<typeof AnswerStreamCostChunkOutputSchema>

export const AnswerStreamErrorChunkOutputSchema = v.pipe(
  v.strictObject({
    tag: v.literal('ERROR'),
    payload: v.strictObject({
      error: v.strictObject({ code: v.pipe(v.number(), v.integer()), message: v.string() }),
      requestId: v.optional(
        v.pipe(v.string(), v.description('Unique identifier for the request.')),
      ),
    }),
  }),
  v.metadata({ ref: 'AnswerStreamErrorChunkOutput' }),
)

export type AnswerStreamErrorChunkOutput = v.InferOutput<typeof AnswerStreamErrorChunkOutputSchema>

export const AnswerStreamChunkSchema = v.pipe(
  v.pipe(
    v.union([
      AnswerStreamTextDeltaChunkSchema,
      AnswerStreamCitationsChunkOutputSchema,
      AnswerStreamCostChunkOutputSchema,
      AnswerStreamErrorChunkOutputSchema,
    ]),
    v.description(
      'Schema for each JSON payload emitted in an `/answer` server-sent event stream. Each event is emitted as `data: <json>`.',
    ),
  ),
  v.metadata({ ref: 'AnswerStreamChunk' }),
)

export type AnswerStreamChunk = v.InferOutput<typeof AnswerStreamChunkSchema>

export const SearchStreamTextDeltaChunkOutputSchema = v.pipe(
  v.strictObject({
    requestId: v.optional(v.pipe(v.string(), v.description('Unique identifier for the request.'))),
    type: v.literal('text-delta'),
    delta: v.string(),
    choices: v.optional(
      v.array(
        v.strictObject({
          index: v.pipe(v.number(), v.integer(), v.minValue(0)),
          delta: v.partial(
            v.strictObject({
              role: v.literal('assistant'),
              content: v.string(),
              citations: v.array(
                v.strictObject({
                  url: v.pipe(v.pipe(v.string(), v.url()), v.description('Source URL.')),
                  title: v.pipe(v.string(), v.description('Source title.')),
                  id: v.string(),
                }),
              ),
            }),
          ),
          finish_reason: v.union([v.literal('stop'), v.null()]),
        }),
      ),
    ),
  }),
  v.metadata({ ref: 'SearchStreamTextDeltaChunkOutput' }),
)

export type SearchStreamTextDeltaChunkOutput = v.InferOutput<
  typeof SearchStreamTextDeltaChunkOutputSchema
>

export const SearchStreamGroundingChunkOutputSchema = v.pipe(
  v.strictObject({
    requestId: v.optional(v.pipe(v.string(), v.description('Unique identifier for the request.'))),
    type: v.literal('grounding'),
    grounding: v.pipe(
      v.array(
        v.strictObject({
          field: v.pipe(
            v.string(),
            v.description(
              'Field path in output.content, for example content or companies[0].funding.',
            ),
          ),
          citations: v.pipe(
            v.array(
              v.strictObject({
                url: v.pipe(v.pipe(v.string(), v.url()), v.description('Source URL.')),
                title: v.pipe(v.string(), v.description('Source title.')),
              }),
            ),
            v.description('Sources supporting this output field.'),
          ),
          confidence: v.pipe(
            v.picklist(['low', 'medium', 'high']),
            v.description('Model-reported reliability for this field.'),
          ),
        }),
      ),
      v.description('Field-level grounding for synthesized output.'),
    ),
    citations: v.optional(
      v.array(
        v.strictObject({
          url: v.pipe(v.pipe(v.string(), v.url()), v.description('Source URL.')),
          title: v.pipe(v.string(), v.description('Source title.')),
          id: v.string(),
        }),
      ),
    ),
    choices: v.optional(
      v.array(
        v.strictObject({
          index: v.pipe(v.number(), v.integer(), v.minValue(0)),
          delta: v.partial(
            v.strictObject({
              role: v.literal('assistant'),
              content: v.string(),
              citations: v.array(
                v.strictObject({
                  url: v.pipe(v.pipe(v.string(), v.url()), v.description('Source URL.')),
                  title: v.pipe(v.string(), v.description('Source title.')),
                  id: v.string(),
                }),
              ),
            }),
          ),
          finish_reason: v.union([v.literal('stop'), v.null()]),
        }),
      ),
    ),
  }),
  v.metadata({ ref: 'SearchStreamGroundingChunkOutput' }),
)

export type SearchStreamGroundingChunkOutput = v.InferOutput<
  typeof SearchStreamGroundingChunkOutputSchema
>

export const SearchStreamResultsChunkOutputSchema = v.pipe(
  v.strictObject({
    requestId: v.optional(v.pipe(v.string(), v.description('Unique identifier for the request.'))),
    type: v.literal('results'),
    results: v.array(SearchResultOutputSchema),
    warnings: v.optional(
      v.pipe(
        v.array(SearchWarningOutputSchema),
        v.description(
          'Warnings about the request, such as a field that has no effect. Log them; do not pass them to a model. Omitted when there are none.',
        ),
      ),
    ),
    notices: v.optional(
      v.pipe(
        v.array(SearchNoticeOutputSchema),
        v.description(
          'Notices about how the results were produced. Pass them to your model with the results. Omitted when there are none.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'SearchStreamResultsChunkOutput' }),
)

export type SearchStreamResultsChunkOutput = v.InferOutput<
  typeof SearchStreamResultsChunkOutputSchema
>

export const SearchStreamResetChunkOutputSchema = v.pipe(
  v.strictObject({
    requestId: v.optional(v.pipe(v.string(), v.description('Unique identifier for the request.'))),
    type: v.literal('stream-reset'),
    streamReset: v.literal(true),
  }),
  v.metadata({ ref: 'SearchStreamResetChunkOutput' }),
)

export type SearchStreamResetChunkOutput = v.InferOutput<typeof SearchStreamResetChunkOutputSchema>

export const SearchStreamDoneChunkOutputSchema = v.pipe(
  v.strictObject({
    requestId: v.optional(v.pipe(v.string(), v.description('Unique identifier for the request.'))),
    type: v.literal('done'),
    output: v.union([SearchSynthesisOutputOutputSchema, v.null()]),
    searchTime: v.pipe(
      v.number(),
      v.description(
        'Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency.',
      ),
    ),
    costDollars: v.optional(CostDollarsOutputSchema),
    choices: v.optional(
      v.array(
        v.strictObject({
          index: v.pipe(v.number(), v.integer(), v.minValue(0)),
          delta: v.partial(
            v.strictObject({
              role: v.literal('assistant'),
              content: v.string(),
              citations: v.array(
                v.strictObject({
                  url: v.pipe(v.pipe(v.string(), v.url()), v.description('Source URL.')),
                  title: v.pipe(v.string(), v.description('Source title.')),
                  id: v.string(),
                }),
              ),
            }),
          ),
          finish_reason: v.union([v.literal('stop'), v.null()]),
        }),
      ),
    ),
  }),
  v.metadata({ ref: 'SearchStreamDoneChunkOutput' }),
)

export type SearchStreamDoneChunkOutput = v.InferOutput<typeof SearchStreamDoneChunkOutputSchema>

export const SearchStreamErrorChunkOutputSchema = v.pipe(
  v.strictObject({
    requestId: v.optional(v.pipe(v.string(), v.description('Unique identifier for the request.'))),
    type: v.literal('error'),
    error: v.strictObject({ message: v.string() }),
  }),
  v.metadata({ ref: 'SearchStreamErrorChunkOutput' }),
)

export type SearchStreamErrorChunkOutput = v.InferOutput<typeof SearchStreamErrorChunkOutputSchema>

export const SearchStreamChunkSchema = v.pipe(
  v.pipe(
    v.union([
      v.intersect([
        SearchStreamTextDeltaChunkOutputSchema,
        v.object({ type: v.literal('text-delta') }),
      ]),
      v.intersect([
        SearchStreamGroundingChunkOutputSchema,
        v.object({ type: v.literal('grounding') }),
      ]),
      v.intersect([SearchStreamResultsChunkOutputSchema, v.object({ type: v.literal('results') })]),
      v.intersect([
        SearchStreamResetChunkOutputSchema,
        v.object({ type: v.literal('stream-reset') }),
      ]),
      v.intersect([SearchStreamDoneChunkOutputSchema, v.object({ type: v.literal('done') })]),
      v.intersect([SearchStreamErrorChunkOutputSchema, v.object({ type: v.literal('error') })]),
    ]),
    v.description(
      'Schema for each JSON payload emitted in a `/search` server-sent event stream. Each event is emitted as `data: <json>` and the stream terminates with `data: [DONE]`, which is not represented by this JSON schema.',
    ),
  ),
  v.metadata({ ref: 'SearchStreamChunk' }),
)

export type SearchStreamChunk = v.InferOutput<typeof SearchStreamChunkSchema>

export const CompanyEntitySchema = v.pipe(
  v.object({ type: v.optional(v.literal('company'), 'company') }),
  v.metadata({ ref: 'CompanyEntity' }),
)

export type CompanyEntity = v.InferOutput<typeof CompanyEntitySchema>

export const PersonEntitySchema = v.pipe(
  v.object({ type: v.optional(v.literal('person'), 'person') }),
  v.metadata({ ref: 'PersonEntity' }),
)

export type PersonEntity = v.InferOutput<typeof PersonEntitySchema>

export const ArticleEntitySchema = v.pipe(
  v.object({ type: v.optional(v.literal('article'), 'article') }),
  v.metadata({ ref: 'ArticleEntity' }),
)

export type ArticleEntity = v.InferOutput<typeof ArticleEntitySchema>

export const ResearchPaperEntitySchema = v.pipe(
  v.object({ type: v.optional(v.literal('research_paper'), 'research_paper') }),
  v.metadata({ ref: 'ResearchPaperEntity' }),
)

export type ResearchPaperEntity = v.InferOutput<typeof ResearchPaperEntitySchema>

export const CustomEntitySchema = v.pipe(
  v.object({
    description: v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(200)),
    type: v.optional(v.literal('custom'), 'custom'),
  }),
  v.metadata({ ref: 'CustomEntity' }),
)

export type CustomEntity = v.InferOutput<typeof CustomEntitySchema>

export const EntitySchema = v.pipe(
  v.union([
    CompanyEntitySchema,
    PersonEntitySchema,
    ArticleEntitySchema,
    ResearchPaperEntitySchema,
    CustomEntitySchema,
  ]),
  v.metadata({ ref: 'Entity' }),
)

export type Entity = v.InferOutput<typeof EntitySchema>

export const CreateCriterionParametersSchema = v.pipe(
  v.object({
    description: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
      v.description('The description of the criterion'),
    ),
  }),
  v.metadata({ ref: 'CreateCriterionParameters' }),
)

export type CreateCriterionParameters = v.InferOutput<typeof CreateCriterionParametersSchema>

export const WebsetEnrichmentFormatSchema = v.pipe(
  v.picklist(['text', 'date', 'number', 'options', 'email', 'phone', 'url']),
  v.metadata({ ref: 'WebsetEnrichmentFormat' }),
)

export type WebsetEnrichmentFormat = v.InferOutput<typeof WebsetEnrichmentFormatSchema>

export const CreateEnrichmentParametersSchema = v.pipe(
  v.object({
    description: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5000)),
      v.description(
        'Provide a description of the enrichment task you want to perform to each Webset Item.',
      ),
    ),
    format: v.optional(
      v.pipe(
        WebsetEnrichmentFormatSchema,
        v.description(
          'Format of the enrichment response.\n\nWe automatically select the best format based on the description. If you want to explicitly specify the format, you can do so here.',
        ),
      ),
    ),
    options: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.object({ label: v.pipe(v.string(), v.description('The label of the option')) }),
          ),
          v.minLength(1),
          v.maxLength(150),
        ),
        v.description(
          'When the format is options, the different options for the enrichment agent to choose from.',
        ),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(1000))),
        v.description('Set of key-value pairs you want to associate with this object.'),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateEnrichmentParameters' }),
)

export type CreateEnrichmentParameters = v.InferOutput<typeof CreateEnrichmentParametersSchema>

export const CreateWebsetParametersSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        title: v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Optional name that appears anywhere the Webset is displayed. Leave empty to have Exa generate one automatically.',
          ),
          v.metadata({ examples: ['Leading climate tech startups'] }),
        ),
        search: v.pipe(
          v.object({
            query: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5000)),
              v.description(
                'Natural language search query describing what you are looking for.\n\nBe specific and descriptive about your requirements, characteristics, and any constraints that help narrow down the results.\n\nAny URLs provided will be crawled and used as additional context for the search.',
              ),
              v.metadata({
                examples: [
                  'Marketing agencies based in the US, that focus on consumer products.',
                  'AI startups in Europe that raised Series A funding in 2024',
                  'SaaS companies with 50-200 employees in the fintech space',
                ],
              }),
            ),
            count: v.pipe(
              v.optional(v.pipe(v.number(), v.minValue(1)), 10),
              v.description(
                'Number of Items the Webset will attempt to find.\n\nThe actual number of Items found may be less than this number depending on the search complexity.',
              ),
            ),
            entity: v.optional(
              v.pipe(
                EntitySchema,
                v.description(
                  'Entity the Webset returns results for. Detected from the query when omitted.',
                ),
              ),
            ),
            criteria: v.optional(
              v.pipe(
                v.pipe(v.array(CreateCriterionParametersSchema), v.minLength(1), v.maxLength(5)),
                v.description(
                  'Criteria every Item is evaluated against. Generated from the query when omitted.',
                ),
              ),
            ),
            maxPeoplePerCompany: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1)),
                v.description(
                  'Optional soft cap for people searches. When set, the search will try to include at most this many matching people from the same current employer company.',
                ),
              ),
            ),
            recall: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  "Whether to estimate how many relevant results exist for this search. The estimate is returned in the search's `recall` field.",
                ),
              ),
            ),
            exclude: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    source: v.picklist(['import', 'webset']),
                    id: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.description('The ID of the source to exclude.'),
                    ),
                  }),
                ),
                v.description(
                  "Imports or Websets whose items are left out of this search's results.",
                ),
              ),
            ),
            scope: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    source: v.picklist(['import', 'webset']),
                    id: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.description('The ID of the source to search.'),
                    ),
                    relationship: v.optional(
                      v.object({
                        definition: v.pipe(
                          v.string(),
                          v.description(
                            'What the relationship of the entities you hope to find is relative to the entities contained in the provided source.',
                          ),
                        ),
                        limit: v.pipe(v.number(), v.minValue(1), v.maxValue(10)),
                      }),
                    ),
                  }),
                ),
                v.description(
                  'Limit the search to specific sources (existing imports or websets). Any results found within these sources matching the search criteria will be included in the Webset.',
                ),
              ),
            ),
          }),
          v.description('Create initial search for the Webset.'),
        ),
        import: v.pipe(
          v.array(
            v.object({
              source: v.picklist(['import', 'webset']),
              id: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.description('The ID of the source to import.'),
              ),
              evaluate: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'When true, items from this import will be evaluated against the search criteria. Requires a search to be provided.',
                  ),
                ),
              ),
            }),
          ),
          v.description('Import data from existing Websets and Imports into this Webset.'),
        ),
        enrichments: v.pipe(
          v.array(CreateEnrichmentParametersSchema),
          v.description(
            'Enrichments that extract additional data from each Item added to the Webset.',
          ),
        ),
        exclude: v.pipe(
          v.array(
            v.object({
              source: v.picklist(['import', 'webset']),
              id: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.description('The ID of the source to exclude.'),
              ),
            }),
          ),
          v.description(
            'Global exclusion sources (existing imports or websets) that apply to all operations within this Webset. Any results found within these sources will be omitted across all search and import operations.',
          ),
        ),
        externalId: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(300)),
          v.description(
            'The external identifier for the webset.\n\nYou can use this to reference the Webset by your own internal identifiers.',
          ),
        ),
        metadata: v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('Set of key-value pairs you want to associate with this object.'),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          search: {
            query: 'Marketing agencies based in the US, that focus on consumer products.',
            count: 10,
          },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'CreateWebsetParameters' }),
)

export type CreateWebsetParameters = v.InferOutput<typeof CreateWebsetParametersSchema>

export const UpdateWebsetRequestSchema = v.pipe(
  v.partial(
    v.object({
      metadata: v.pipe(
        v.nullable(v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(1000)))),
        v.description('Set of key-value pairs you want to associate with this object.'),
      ),
      title: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Optional name that appears anywhere the Webset is displayed.'),
        v.metadata({ examples: ['Leading climate tech startups'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateWebsetRequest' }),
)

export type UpdateWebsetRequest = v.InferOutput<typeof UpdateWebsetRequestSchema>

export const WebsetSearchBehaviorSchema = v.pipe(
  v.picklist(['override', 'append']),
  v.metadata({ ref: 'WebsetSearchBehavior' }),
)

export type WebsetSearchBehavior = v.InferOutput<typeof WebsetSearchBehaviorSchema>

export const CreateWebsetSearchParametersSchema = v.pipe(
  v.object({
    count: v.pipe(
      v.pipe(v.number(), v.minValue(1)),
      v.description(
        'Number of Items the Search will attempt to find.\n\nThe actual number of Items found may be less than this number depending on the query complexity.',
      ),
    ),
    query: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5000)),
      v.description(
        'Natural language search query describing what you are looking for.\n\nBe specific and descriptive about your requirements, characteristics, and any constraints that help narrow down the results.\n\nAny URLs provided will be crawled and used as additional context for the search.',
      ),
      v.metadata({
        examples: [
          'Marketing agencies based in the US, that focus on consumer products. Get brands worked with and city',
          'AI startups in Europe that raised Series A funding in 2024',
          'SaaS companies with 50-200 employees in the fintech space',
        ],
      }),
    ),
    entity: v.optional(
      v.pipe(
        EntitySchema,
        v.description(
          'Entity the search returns results for. Detected from the query when omitted.',
        ),
      ),
    ),
    criteria: v.optional(
      v.pipe(
        v.pipe(v.array(CreateCriterionParametersSchema), v.minLength(1), v.maxLength(5)),
        v.description(
          'Criteria every Item is evaluated against. Generated from the query when omitted.',
        ),
      ),
    ),
    maxPeoplePerCompany: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          'Optional soft cap for people searches. When set, the search will try to include at most this many matching people from the same current employer company.',
        ),
      ),
    ),
    exclude: v.optional(
      v.pipe(
        v.array(
          v.object({
            source: v.picklist(['import', 'webset']),
            id: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1)),
              v.description('The ID of the source to exclude.'),
            ),
          }),
        ),
        v.description("Imports or Websets whose items are left out of this search's results."),
      ),
    ),
    scope: v.optional(
      v.pipe(
        v.array(
          v.object({
            source: v.picklist(['import', 'webset']),
            id: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1)),
              v.description('The ID of the source to search.'),
            ),
            relationship: v.optional(
              v.object({
                definition: v.pipe(
                  v.string(),
                  v.description(
                    'What the relationship of the entities you hope to find is relative to the entities contained in the provided source.',
                  ),
                ),
                limit: v.pipe(v.number(), v.minValue(1), v.maxValue(10)),
              }),
            ),
          }),
        ),
        v.description(
          'Limit the search to specific sources (existing imports). Any results found within these sources matching the search criteria will be included in the Webset.',
        ),
      ),
    ),
    recall: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Whether to estimate how many relevant results exist for this search. The estimate is returned in the search's `recall` field.",
        ),
      ),
    ),
    behavior: v.pipe(
      v.optional(WebsetSearchBehaviorSchema, 'override'),
      v.description(
        'How this search interacts with existing items in the Webset:\n\n- **override**: Replace existing items and evaluate all items against new criteria\n- **append**: Add new items to existing ones, keeping items that match the new criteria',
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(1000))),
        v.description('Set of key-value pairs you want to associate with this object.'),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateWebsetSearchParameters' }),
)

export type CreateWebsetSearchParameters = v.InferOutput<typeof CreateWebsetSearchParametersSchema>

export const UpdateEnrichmentParametersSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5000)),
        v.description(
          'Provide a description of the enrichment task you want to perform to each Webset Item.',
        ),
      ),
      format: v.pipe(
        WebsetEnrichmentFormatSchema,
        v.description(
          'Format of the enrichment response.\n\nWe automatically select the best format based on the description. If you want to explicitly specify the format, you can do so here.',
        ),
      ),
      options: v.pipe(
        v.pipe(
          v.array(
            v.object({ label: v.pipe(v.string(), v.description('The label of the option')) }),
          ),
          v.minLength(1),
          v.maxLength(150),
        ),
        v.description(
          'When the format is options, the different options for the enrichment agent to choose from.',
        ),
      ),
      metadata: v.pipe(
        v.nullable(v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(1000)))),
        v.description('Set of key-value pairs you want to associate with this object.'),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateEnrichmentParameters' }),
)

export type UpdateEnrichmentParameters = v.InferOutput<typeof UpdateEnrichmentParametersSchema>

export const PreviewWebsetParametersSchema = v.pipe(
  v.object({
    search: v.object({
      query: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5000)),
        v.description(
          'Natural language search query describing what you are looking for.\n\nBe specific and descriptive about your requirements, characteristics, and any constraints that help narrow down the results.',
        ),
        v.metadata({
          examples: [
            'Marketing agencies based in the US, that focus on consumer products. Get brands worked with and city',
            'AI startups in Europe that raised Series A funding in 2024',
            'SaaS companies with 50-200 employees in the fintech space',
          ],
        }),
      ),
      entity: v.optional(
        v.pipe(
          EntitySchema,
          v.description('Entity to search for. Detected from the query when omitted.'),
        ),
      ),
      count: v.pipe(
        v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(10)), 10),
        v.description('When query parameter search=true, the number of preview items to return.'),
      ),
    }),
  }),
  v.metadata({ ref: 'PreviewWebsetParameters' }),
)

export type PreviewWebsetParameters = v.InferOutput<typeof PreviewWebsetParametersSchema>

export const MonitorCadenceSchema = v.pipe(
  v.object({
    cron: v.pipe(
      v.string(),
      v.description(
        'Cron expression for monitor cadence (must be a valid Unix cron with 5 fields). The schedule must trigger at most once per day.',
      ),
    ),
    timezone: v.pipe(
      v.optional(v.string(), 'Etc/UTC'),
      v.description('IANA timezone (e.g., "America/New_York")'),
    ),
  }),
  v.metadata({ ref: 'MonitorCadence' }),
)

export type MonitorCadence = v.InferOutput<typeof MonitorCadenceSchema>

export const MonitorBehaviorSchema = v.pipe(
  v.object({
    config: v.pipe(
      v.object({
        query: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(10000)),
            v.description(
              'The query to search for. By default, the query from the last search is used.',
            ),
          ),
        ),
        criteria: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({
                  description: v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(1000)),
                }),
              ),
              v.maxLength(5),
            ),
            v.description(
              'The criteria to search for. By default, the criteria from the last search is used.',
            ),
          ),
        ),
        entity: v.optional(
          v.pipe(
            EntitySchema,
            v.description(
              'The entity to search for. By default, the entity from the last search/import is used.',
            ),
          ),
        ),
        count: v.pipe(
          v.pipe(v.number(), v.gtValue(0)),
          v.description('The maximum number of results to find'),
        ),
        behavior: v.pipe(
          v.optional(WebsetSearchBehaviorSchema, 'append'),
          v.description('The behaviour of the Search when it is added to a Webset.'),
        ),
      }),
      v.description('Search parameters for each Monitor run.'),
    ),
    type: v.pipe(
      v.optional(v.literal('search'), 'search'),
      v.description('Configure the Monitor to find new Items matching your search criteria'),
    ),
  }),
  v.metadata({ ref: 'MonitorBehavior' }),
)

export type MonitorBehavior = v.InferOutput<typeof MonitorBehaviorSchema>

export const CreateMonitorParametersSchema = v.pipe(
  v.object({
    websetId: v.pipe(v.string(), v.description('The id of the Webset')),
    cadence: v.pipe(MonitorCadenceSchema, v.description('How often the monitor will run')),
    behavior: v.pipe(MonitorBehaviorSchema, v.description('Behavior to perform when monitor runs')),
    metadata: v.optional(v.record(v.string(), v.string())),
  }),
  v.metadata({ ref: 'CreateMonitorParameters' }),
)

export type CreateMonitorParameters = v.InferOutput<typeof CreateMonitorParametersSchema>

export const UpdateMonitorSchema = v.pipe(
  v.partial(
    v.object({
      metadata: v.record(v.string(), v.string()),
      status: v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('The status of the monitor.'),
      ),
      cadence: MonitorCadenceSchema,
      behavior: MonitorBehaviorSchema,
    }),
  ),
  v.metadata({ ref: 'UpdateMonitor' }),
)

export type UpdateMonitor = v.InferOutput<typeof UpdateMonitorSchema>

export const CreateImportParametersSchema = v.pipe(
  v.variant('format', [
    v.object({
      size: v.pipe(
        v.pipe(v.number(), v.maxValue(50000000)),
        v.description('The size of the file in bytes. Maximum size is 50 MB.'),
      ),
      count: v.pipe(v.number(), v.description('The number of records to import')),
      title: v.optional(v.pipe(v.string(), v.description('The title of the import'))),
      format: v.pipe(
        v.literal('csv'),
        v.description(
          'The file format. The CSV must include a column that identifies each entity, or the import fails.',
        ),
      ),
      metadata: v.optional(
        v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(1000))),
          v.description('Set of key-value pairs you want to associate with this object.'),
        ),
      ),
      entity: v.pipe(EntitySchema, v.description('The type of entity each row describes.')),
      csv: v.optional(
        v.pipe(
          v.partial(
            v.object({
              identifier: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description(
                  'Column containing the key identifier for the entity (e.g. URL, Name, etc.). If not provided, we will try to infer it from the file.',
                ),
              ),
            }),
          ),
          v.description('When format is `csv`, these are the specific import parameters.'),
        ),
      ),
    }),
  ]),
  v.metadata({ ref: 'CreateImportParameters' }),
)

export type CreateImportParameters = v.InferOutput<typeof CreateImportParametersSchema>

export const UpdateImportSchema = v.pipe(
  v.partial(v.object({ metadata: v.record(v.string(), v.string()), title: v.string() })),
  v.metadata({ ref: 'UpdateImport' }),
)

export type UpdateImport = v.InferOutput<typeof UpdateImportSchema>

export const EventTypeSchema = v.pipe(
  v.picklist([
    'webset.created',
    'webset.deleted',
    'webset.paused',
    'webset.idle',
    'webset.search.created',
    'webset.search.canceled',
    'webset.search.completed',
    'webset.search.updated',
    'import.created',
    'import.completed',
    'webset.item.created',
    'webset.item.enriched',
    'monitor.created',
    'monitor.updated',
    'monitor.deleted',
    'monitor.run.created',
    'monitor.run.completed',
    'webset.export.created',
    'webset.export.completed',
  ]),
  v.metadata({ ref: 'EventType' }),
)

export type EventType = v.InferOutput<typeof EventTypeSchema>

export const CreateWebhookParametersSchema = v.pipe(
  v.object({
    events: v.pipe(
      v.pipe(v.array(EventTypeSchema), v.minLength(1), v.maxLength(19)),
      v.description('The events to trigger the webhook'),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL to send the webhook to')),
    metadata: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(1000))),
        v.description('Set of key-value pairs you want to associate with this object.'),
      ),
    ),
  }),
  v.metadata({ ref: 'CreateWebhookParameters' }),
)

export type CreateWebhookParameters = v.InferOutput<typeof CreateWebhookParametersSchema>

export const UpdateWebhookParametersSchema = v.pipe(
  v.partial(
    v.object({
      events: v.pipe(
        v.pipe(v.array(EventTypeSchema), v.minLength(1), v.maxLength(19)),
        v.description('The events to trigger the webhook'),
      ),
      url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL to send the webhook to')),
      metadata: v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(1000))),
        v.description('Set of key-value pairs you want to associate with this object.'),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateWebhookParameters' }),
)

export type UpdateWebhookParameters = v.InferOutput<typeof UpdateWebhookParametersSchema>

export const WebsetSearchCanceledReasonSchema = v.pipe(
  v.picklist(['webset_deleted', 'webset_canceled', 'out_of_credits']),
  v.metadata({ ref: 'WebsetSearchCanceledReason' }),
)

export type WebsetSearchCanceledReason = v.InferOutput<typeof WebsetSearchCanceledReasonSchema>

export const WebsetSearchSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The unique identifier for the search')),
    object: v.pipe(
      v.optional(v.literal('webset_search'), 'webset_search'),
      v.description('The type of object'),
    ),
    websetId: v.pipe(
      v.string(),
      v.description('The unique identifier for the Webset this search belongs to'),
    ),
    status: v.pipe(
      v.picklist(['created', 'pending', 'running', 'completed', 'canceled']),
      v.description('The status of the search'),
    ),
    query: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5000)),
      v.description('The query used to create the search.'),
    ),
    entity: v.pipe(
      v.nullable(EntitySchema),
      v.description(
        'The entity the search will return results for.\n\nWhen no entity is provided during creation, we will automatically select the best entity based on the query.',
      ),
    ),
    criteria: v.pipe(
      v.array(
        v.object({
          description: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
            v.description('The description of the criterion'),
          ),
          successRate: v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
            v.description(
              'Value between 0 and 100 representing the percentage of results that meet the criterion.',
            ),
          ),
        }),
      ),
      v.description(
        'The criteria the search will use to evaluate the results. If not provided, we will automatically generate them for you.',
      ),
    ),
    count: v.pipe(
      v.pipe(v.number(), v.minValue(1)),
      v.description(
        'The number of results the search will attempt to find. The actual number of results may be less than this number depending on the search complexity.',
      ),
    ),
    maxPeoplePerCompany: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
      v.description(
        'The soft cap requested for matching people from the same current employer company, or null when no cap was requested.',
      ),
    ),
    behavior: v.pipe(
      v.optional(WebsetSearchBehaviorSchema, 'override'),
      v.description(
        "The behavior of the search when it is added to a Webset.\n\n- `override`: the search will replace the existing Items found in the Webset and evaluate them against the new criteria. Any Items that don't match the new criteria will be discarded.\n- `append`: the search will add the new Items found to the existing Webset. Any Items that don't match the new criteria will be discarded.",
      ),
    ),
    exclude: v.pipe(
      v.array(v.object({ source: v.picklist(['import', 'webset']), id: v.string() })),
      v.description(
        'Sources (existing imports or websets) used to omit certain results to be found during the search.',
      ),
    ),
    scope: v.pipe(
      v.array(
        v.object({
          source: v.picklist(['import', 'webset']),
          id: v.string(),
          relationship: v.optional(
            v.object({
              definition: v.pipe(
                v.string(),
                v.description(
                  'What the relationship of the entities you hope to find is relative to the entities contained in the provided source.',
                ),
              ),
              limit: v.pipe(v.number(), v.minValue(1), v.maxValue(10)),
            }),
          ),
        }),
      ),
      v.description(
        'Sources the search is limited to. Empty when the search covers the whole web.',
      ),
    ),
    progress: v.pipe(
      v.object({
        found: v.pipe(v.number(), v.description('The number of results found so far')),
        analyzed: v.pipe(v.number(), v.description('The number of results analyzed so far')),
        completion: v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
          v.description('The completion percentage of the search'),
        ),
        timeLeft: v.pipe(
          v.nullable(v.number()),
          v.description('The estimated time remaining in seconds, null if unknown'),
        ),
      }),
      v.description('The progress of the search'),
    ),
    recall: v.pipe(
      v.nullable(
        v.object({
          expected: v.object({
            total: v.pipe(
              v.number(),
              v.description('The estimated total number of potential matches'),
            ),
            confidence: v.pipe(
              v.picklist(['high', 'medium', 'low']),
              v.description('The confidence in the estimate'),
            ),
            bounds: v.object({
              min: v.pipe(
                v.number(),
                v.description('The minimum estimated total number of potential matches'),
              ),
              max: v.pipe(
                v.number(),
                v.description('The maximum estimated total number of potential matches'),
              ),
            }),
          }),
          reasoning: v.pipe(v.string(), v.description('The reasoning for the estimate')),
        }),
      ),
      v.description('Recall metrics for the search, null if not yet computed or requested.'),
    ),
    metadata: v.pipe(
      v.optional(v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(1000))), {}),
      v.description('Set of key-value pairs you want to associate with this object.'),
    ),
    canceledAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('The date and time the search was canceled'),
    ),
    canceledReason: v.pipe(
      v.nullable(WebsetSearchCanceledReasonSchema),
      v.description('The reason the search was canceled'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time the search was created'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time the search was updated'),
    ),
  }),
  v.metadata({ ref: 'WebsetSearch' }),
)

export type WebsetSearch = v.InferOutput<typeof WebsetSearchSchema>

export const ImportSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The unique identifier for the Import')),
    object: v.pipe(v.literal('import'), v.description('The type of object')),
    status: v.pipe(
      v.picklist(['pending', 'processing', 'completed', 'failed', 'canceled']),
      v.description('The status of the Import'),
    ),
    format: v.pipe(v.picklist(['csv', 'webset']), v.description('The format of the import.')),
    entity: v.pipe(
      v.nullable(EntitySchema),
      v.description('The type of entity the import contains.'),
    ),
    title: v.pipe(v.string(), v.description('The title of the import')),
    count: v.pipe(v.number(), v.description('The number of entities in the import')),
    metadata: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(1000))),
      v.description('Set of key-value pairs you want to associate with this object.'),
    ),
    failedReason: v.pipe(
      v.nullable(v.picklist(['invalid_format', 'invalid_file_content', 'missing_identifier'])),
      v.description('The reason the import failed'),
    ),
    failedAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('When the import failed'),
    ),
    failedMessage: v.pipe(
      v.nullable(v.string()),
      v.description('A human readable message of the import failure'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the import was created'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the import was last updated'),
    ),
  }),
  v.metadata({ ref: 'Import' }),
)

export type Import = v.InferOutput<typeof ImportSchema>

export const WebsetEnrichmentSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The unique identifier for the enrichment')),
    object: v.pipe(
      v.optional(v.literal('webset_enrichment'), 'webset_enrichment'),
      v.description('The type of object'),
    ),
    status: v.pipe(
      v.picklist(['pending', 'canceled', 'completed']),
      v.description('The status of the enrichment'),
    ),
    websetId: v.pipe(
      v.string(),
      v.description('The unique identifier for the Webset this enrichment belongs to.'),
    ),
    title: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The title of the enrichment.\n\nThis will be automatically generated based on the description and format.',
      ),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        'The description of the enrichment task provided during the creation of the enrichment.',
      ),
    ),
    format: v.pipe(
      v.nullable(WebsetEnrichmentFormatSchema),
      v.description('The format of the enrichment response.'),
    ),
    options: v.pipe(
      v.nullable(
        v.array(v.object({ label: v.pipe(v.string(), v.description('The label of the option')) })),
      ),
      v.description(
        'When the format is options, the different options for the enrichment agent to choose from.',
      ),
    ),
    instructions: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The instructions for the enrichment Agent.\n\nThis will be automatically generated based on the description and format.',
      ),
    ),
    metadata: v.pipe(
      v.optional(v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(1000))), {}),
      v.description('The metadata of the enrichment'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time the enrichment was created'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time the enrichment was updated'),
    ),
  }),
  v.metadata({ ref: 'WebsetEnrichment' }),
)

export type WebsetEnrichment = v.InferOutput<typeof WebsetEnrichmentSchema>

export const MonitorRunSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The unique identifier for the Monitor Run')),
    object: v.pipe(v.literal('monitor_run'), v.description('The type of object')),
    monitorId: v.pipe(v.string(), v.description('The monitor that the run is associated with')),
    status: v.pipe(
      v.picklist(['created', 'running', 'completed', 'canceled', 'failed']),
      v.description('The status of the Monitor Run'),
    ),
    completedAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('When the run completed'),
    ),
    failedAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('When the run failed'),
    ),
    failedReason: v.pipe(v.nullable(v.string()), v.description('The reason the run failed')),
    canceledAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('When the run was canceled'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the run was created'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the run was last updated'),
    ),
    type: v.pipe(v.picklist(['search', 'refresh']), v.description('The type of the Monitor Run')),
  }),
  v.metadata({ ref: 'MonitorRun' }),
)

export type MonitorRun = v.InferOutput<typeof MonitorRunSchema>

export const MonitorSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The unique identifier for the Monitor')),
    object: v.pipe(v.literal('monitor'), v.description('The type of object')),
    status: v.pipe(v.picklist(['enabled', 'disabled']), v.description('The status of the Monitor')),
    websetId: v.pipe(v.string(), v.description('The id of the Webset the Monitor belongs to')),
    cadence: v.pipe(MonitorCadenceSchema, v.description('How often the monitor will run')),
    behavior: v.pipe(MonitorBehaviorSchema, v.description('Behavior to perform when monitor runs')),
    lastRun: v.pipe(v.nullable(MonitorRunSchema), v.description('The last run of the monitor')),
    nextRunAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Date and time when the next run will occur in'),
    ),
    metadata: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(1000))),
      v.description('Set of key-value pairs you want to associate with this object.'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the monitor was created'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the monitor was last updated'),
    ),
  }),
  v.metadata({ ref: 'Monitor' }),
)

export type Monitor = v.InferOutput<typeof MonitorSchema>

export const WebsetSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The unique identifier for the webset')),
    object: v.pipe(v.optional(v.literal('webset'), 'webset'), v.description('The type of object')),
    status: v.pipe(
      v.picklist(['idle', 'pending', 'running', 'paused']),
      v.description('The status of the webset'),
    ),
    externalId: v.pipe(
      v.nullable(v.string()),
      v.description('The external identifier for the webset'),
    ),
    title: v.pipe(v.nullable(v.string()), v.description('The title of the webset')),
    searches: v.pipe(
      v.array(WebsetSearchSchema),
      v.description('The searches that have been performed on the webset.'),
    ),
    imports: v.pipe(
      v.array(ImportSchema),
      v.description('Imports that have been performed on the webset.'),
    ),
    enrichments: v.pipe(
      v.array(WebsetEnrichmentSchema),
      v.description('The Enrichments to apply to the Webset Items.'),
    ),
    monitors: v.pipe(v.array(MonitorSchema), v.description('The Monitors for the Webset.')),
    excludes: v.optional(
      v.pipe(
        v.array(v.object({ source: v.picklist(['import', 'webset']), id: v.string() })),
        v.description(
          'The Excludes sources (existing imports or websets) that apply to all operations within this Webset. Any results found within these sources will be omitted across all search and import operations.',
        ),
      ),
    ),
    metadata: v.pipe(
      v.optional(v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(1000))), {}),
      v.description('Set of key-value pairs you want to associate with this object.'),
    ),
    dashboardUrl: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('The URL to view the webset in the Exa dashboard'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time the webset was created'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time the webset was updated'),
    ),
  }),
  v.metadata({ ref: 'Webset' }),
)

export type Webset = v.InferOutput<typeof WebsetSchema>

export const ListWebsetsResponseSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(WebsetSchema), v.description('The list of websets')),
    hasMore: v.pipe(
      v.boolean(),
      v.description('Whether there are more results to paginate through'),
    ),
    nextCursor: v.pipe(
      v.nullable(v.string()),
      v.description('The cursor to paginate through the next set of results'),
    ),
  }),
  v.metadata({ ref: 'ListWebsetsResponse' }),
)

export type ListWebsetsResponse = v.InferOutput<typeof ListWebsetsResponseSchema>

export const WebsetItemPersonPropertiesSchema = v.pipe(
  v.object({
    url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL of the person profile')),
    description: v.pipe(
      v.string(),
      v.description('Short description of the relevance of the person'),
    ),
    person: v.object({
      name: v.pipe(v.string(), v.description('The name of the person')),
      location: v.pipe(v.nullable(v.string()), v.description('The location of the person')),
      position: v.pipe(
        v.nullable(v.string()),
        v.description('The current work position of the person'),
      ),
      company: v.nullable(
        v.object({
          name: v.pipe(v.string(), v.description('The name of the company')),
          location: v.pipe(
            v.nullable(v.string()),
            v.description('The location the person is working at the company'),
          ),
        }),
      ),
      pictureUrl: v.pipe(
        v.nullable(v.pipe(v.string(), v.url())),
        v.description('The image URL of the person'),
      ),
      workHistory: v.pipe(
        v.array(
          v.object({
            title: v.pipe(v.nullable(v.string()), v.description('Job title or position')),
            location: v.pipe(v.nullable(v.string()), v.description('Work location')),
            dates: v.pipe(
              v.nullable(
                v.object({
                  from: v.pipe(v.nullable(v.string()), v.description('Start date')),
                  to: v.pipe(v.nullable(v.string()), v.description('End date')),
                }),
              ),
              v.description('Employment dates'),
            ),
            company: v.nullable(
              v.object({
                id: v.pipe(v.nullable(v.string()), v.description('Entity ID of the company')),
                name: v.pipe(v.nullable(v.string()), v.description('Company name')),
                linkedinUrl: v.pipe(
                  v.nullable(v.string()),
                  v.description('LinkedIn URL of the company'),
                ),
              }),
            ),
          }),
        ),
        v.description('The work history of the person'),
      ),
      educationHistory: v.pipe(
        v.array(
          v.object({
            degree: v.pipe(v.nullable(v.string()), v.description('Degree obtained')),
            dates: v.pipe(
              v.nullable(
                v.object({
                  from: v.pipe(v.nullable(v.string()), v.description('Start date')),
                  to: v.pipe(v.nullable(v.string()), v.description('End date')),
                }),
              ),
              v.description('Education dates'),
            ),
            institution: v.nullable(
              v.object({
                id: v.pipe(v.nullable(v.string()), v.description('Entity ID of the institution')),
                name: v.pipe(v.nullable(v.string()), v.description('Institution name')),
                linkedinUrl: v.pipe(
                  v.nullable(v.string()),
                  v.description('LinkedIn URL of the institution'),
                ),
              }),
            ),
          }),
        ),
        v.description('The education history of the person'),
      ),
    }),
    type: v.optional(v.literal('person'), 'person'),
  }),
  v.metadata({ ref: 'WebsetItemPersonProperties' }),
)

export type WebsetItemPersonProperties = v.InferOutput<typeof WebsetItemPersonPropertiesSchema>

export const WebsetItemCompanyPropertiesSchema = v.pipe(
  v.object({
    url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL of the company website')),
    description: v.pipe(
      v.string(),
      v.description('Short description of the relevance of the company'),
    ),
    content: v.pipe(
      v.nullable(v.string()),
      v.description('The text content of the company website'),
    ),
    company: v.object({
      name: v.pipe(v.string(), v.description('The name of the company')),
      location: v.pipe(v.nullable(v.string()), v.description('The main location of the company')),
      employees: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The number of employees of the company'),
      ),
      industry: v.pipe(v.nullable(v.string()), v.description('The industry of the company')),
      about: v.pipe(v.nullable(v.string()), v.description('A short description of the company')),
      logoUrl: v.pipe(
        v.nullable(v.pipe(v.string(), v.url())),
        v.description('The logo URL of the company'),
      ),
      foundedYear: v.pipe(
        v.nullable(v.number()),
        v.description('The year the company was founded'),
      ),
      headquarters: v.pipe(
        v.nullable(
          v.object({
            address: v.pipe(
              v.nullable(v.string()),
              v.description('The street address of the headquarters'),
            ),
            city: v.pipe(v.nullable(v.string()), v.description('The city of the headquarters')),
            state: v.pipe(
              v.nullable(v.string()),
              v.description('The state or region of the headquarters'),
            ),
            postalCode: v.pipe(
              v.nullable(v.string()),
              v.description('The postal code of the headquarters'),
            ),
            country: v.pipe(
              v.nullable(v.string()),
              v.description('The country of the headquarters'),
            ),
            countryCode: v.pipe(
              v.nullable(v.string()),
              v.description('The ISO country code of the headquarters'),
            ),
          }),
        ),
        v.description('The structured headquarters address of the company'),
      ),
      financials: v.pipe(
        v.nullable(
          v.object({
            revenueAnnual: v.pipe(
              v.nullable(v.number()),
              v.description('The annual revenue of the company (USD)'),
            ),
            fundingTotal: v.pipe(
              v.nullable(v.number()),
              v.description('The total funding raised by the company (USD)'),
            ),
            fundingLatestRound: v.pipe(
              v.nullable(
                v.object({
                  name: v.pipe(
                    v.nullable(v.string()),
                    v.description('The name of the funding round (e.g. Series A)'),
                  ),
                  date: v.pipe(
                    v.nullable(v.string()),
                    v.description('The date of the funding round'),
                  ),
                  amount: v.pipe(
                    v.nullable(v.number()),
                    v.description('The amount raised in the funding round (USD)'),
                  ),
                }),
              ),
              v.description('The latest funding round'),
            ),
          }),
        ),
        v.description('Financial information about the company'),
      ),
      webTraffic: v.pipe(
        v.nullable(
          v.object({
            visitsMonthly: v.pipe(
              v.nullable(v.number()),
              v.description('The estimated monthly website visits'),
            ),
            uniqueVisitors: v.pipe(
              v.nullable(v.number()),
              v.description('The estimated monthly unique visitors'),
            ),
          }),
        ),
        v.description('Web traffic metrics for the company'),
      ),
    }),
    type: v.optional(v.literal('company'), 'company'),
  }),
  v.metadata({ ref: 'WebsetItemCompanyProperties' }),
)

export type WebsetItemCompanyProperties = v.InferOutput<typeof WebsetItemCompanyPropertiesSchema>

export const WebsetItemArticlePropertiesSchema = v.pipe(
  v.object({
    url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL of the article')),
    description: v.pipe(
      v.string(),
      v.description('Short description of the relevance of the article'),
    ),
    content: v.pipe(v.nullable(v.string()), v.description('The text content for the article')),
    article: v.object({
      title: v.pipe(v.nullable(v.string()), v.description('The title of the article')),
      author: v.pipe(v.nullable(v.string()), v.description('The author(s) of the article')),
      publishedAt: v.pipe(
        v.nullable(v.string()),
        v.description('The date and time the article was published'),
      ),
    }),
    type: v.optional(v.literal('article'), 'article'),
  }),
  v.metadata({ ref: 'WebsetItemArticleProperties' }),
)

export type WebsetItemArticleProperties = v.InferOutput<typeof WebsetItemArticlePropertiesSchema>

export const WebsetItemResearchPaperPropertiesSchema = v.pipe(
  v.object({
    url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL of the research paper')),
    description: v.pipe(
      v.string(),
      v.description('Short description of the relevance of the research paper'),
    ),
    content: v.pipe(
      v.nullable(v.string()),
      v.description('The text content of the research paper'),
    ),
    researchPaper: v.object({
      title: v.pipe(v.nullable(v.string()), v.description('The title of the research paper')),
      author: v.pipe(v.nullable(v.string()), v.description('The author(s) of the research paper')),
      publishedAt: v.pipe(
        v.nullable(v.string()),
        v.description('The date and time the research paper was published'),
      ),
    }),
    type: v.optional(v.literal('research_paper'), 'research_paper'),
  }),
  v.metadata({ ref: 'WebsetItemResearchPaperProperties' }),
)

export type WebsetItemResearchPaperProperties = v.InferOutput<
  typeof WebsetItemResearchPaperPropertiesSchema
>

export const WebsetItemCustomPropertiesSchema = v.pipe(
  v.object({
    url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL of the Item')),
    description: v.pipe(v.string(), v.description('Short description of the Item')),
    content: v.pipe(v.nullable(v.string()), v.description('The text content of the Item')),
    custom: v.object({
      title: v.pipe(v.nullable(v.string()), v.description('The title of the website')),
      author: v.pipe(v.nullable(v.string()), v.description('The author(s) of the website')),
      publishedAt: v.pipe(
        v.nullable(v.string()),
        v.description('The date and time the website was published'),
      ),
    }),
    type: v.optional(v.literal('custom'), 'custom'),
  }),
  v.metadata({ ref: 'WebsetItemCustomProperties' }),
)

export type WebsetItemCustomProperties = v.InferOutput<typeof WebsetItemCustomPropertiesSchema>

export const WebsetItemEvaluationSchema = v.pipe(
  v.object({
    criterion: v.pipe(v.string(), v.description('The description of the criterion')),
    reasoning: v.pipe(v.string(), v.description('The reasoning for the result of the evaluation')),
    satisfied: v.pipe(
      v.picklist(['yes', 'no', 'unclear']),
      v.description('The satisfaction of the criterion'),
    ),
    references: v.pipe(
      v.optional(
        v.array(
          v.object({
            title: v.pipe(v.nullable(v.string()), v.description('The title of the reference')),
            snippet: v.pipe(
              v.nullable(v.string()),
              v.description('The relevant snippet of the reference content'),
            ),
            url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL of the reference')),
          }),
        ),
        [],
      ),
      v.description('The references used to generate the result.'),
    ),
  }),
  v.metadata({ ref: 'WebsetItemEvaluation' }),
)

export type WebsetItemEvaluation = v.InferOutput<typeof WebsetItemEvaluationSchema>

export const EnrichmentResultSchema = v.pipe(
  v.object({
    object: v.pipe(
      v.optional(v.literal('enrichment_result'), 'enrichment_result'),
      v.description('The type of object'),
    ),
    status: v.pipe(
      v.picklist(['pending', 'completed', 'canceled']),
      v.description('The status of the enrichment result.'),
    ),
    format: WebsetEnrichmentFormatSchema,
    result: v.pipe(v.nullable(v.array(v.string())), v.description('The result of the enrichment.')),
    reasoning: v.pipe(
      v.nullable(v.string()),
      v.description('The reasoning for the result when an Agent is used.'),
    ),
    references: v.pipe(
      v.array(
        v.object({
          title: v.pipe(v.nullable(v.string()), v.description('The title of the reference')),
          snippet: v.pipe(
            v.nullable(v.string()),
            v.description('The relevant snippet of the reference content'),
          ),
          url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL of the reference')),
        }),
      ),
      v.description('The references used to generate the result.'),
    ),
    enrichmentId: v.pipe(
      v.string(),
      v.description('The id of the Enrichment that generated the result'),
    ),
  }),
  v.metadata({ ref: 'EnrichmentResult' }),
)

export type EnrichmentResult = v.InferOutput<typeof EnrichmentResultSchema>

export const WebsetItemSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The unique identifier for the Webset Item')),
    object: v.pipe(
      v.optional(v.literal('webset_item'), 'webset_item'),
      v.description('The type of object'),
    ),
    source: v.pipe(v.picklist(['search', 'import']), v.description('The source of the Item')),
    sourceId: v.pipe(v.string(), v.description('The unique identifier for the source')),
    sourceEntityId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The original identifier used to resolve this item (e.g., email, name, or URL). Only relevant when the source is import.',
        ),
      ),
    ),
    scopeId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The import that sourced this item, when the item came from a scoped search with evaluate enabled on the import.',
        ),
      ),
    ),
    websetId: v.pipe(
      v.string(),
      v.description('The unique identifier for the Webset this Item belongs to.'),
    ),
    properties: v.pipe(
      v.union([
        WebsetItemPersonPropertiesSchema,
        WebsetItemCompanyPropertiesSchema,
        WebsetItemArticlePropertiesSchema,
        WebsetItemResearchPaperPropertiesSchema,
        WebsetItemCustomPropertiesSchema,
      ]),
      v.description('The properties of the Item'),
    ),
    evaluations: v.pipe(
      v.array(WebsetItemEvaluationSchema),
      v.description('The criteria evaluations of the item'),
    ),
    enrichments: v.pipe(
      v.nullable(v.array(EnrichmentResultSchema)),
      v.description('The enrichments results of the Webset item'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time the item was created'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time the item was last updated'),
    ),
  }),
  v.metadata({ ref: 'WebsetItem' }),
)

export type WebsetItem = v.InferOutput<typeof WebsetItemSchema>

export const GetWebsetResponseSchema = v.pipe(
  v.intersect([
    WebsetSchema,
    v.partial(
      v.object({
        items: v.pipe(
          v.array(WebsetItemSchema),
          v.description(
            'When expand query parameter contains `items`, this will contain the items in the webset',
          ),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'GetWebsetResponse' }),
)

export type GetWebsetResponse = v.InferOutput<typeof GetWebsetResponseSchema>

export const ListWebsetItemResponseSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(WebsetItemSchema), v.description('The list of webset items')),
    hasMore: v.pipe(v.boolean(), v.description('Whether there are more Items to paginate through')),
    nextCursor: v.pipe(
      v.nullable(v.string()),
      v.description('The cursor to paginate through the next set of Items'),
    ),
  }),
  v.metadata({ ref: 'ListWebsetItemResponse' }),
)

export type ListWebsetItemResponse = v.InferOutput<typeof ListWebsetItemResponseSchema>

export const WebsetItemPreviewSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The unique identifier for the preview item')),
    properties: v.pipe(
      v.union([
        WebsetItemPersonPropertiesSchema,
        WebsetItemCompanyPropertiesSchema,
        WebsetItemArticlePropertiesSchema,
        WebsetItemResearchPaperPropertiesSchema,
        WebsetItemCustomPropertiesSchema,
      ]),
      v.description('The properties of the preview item'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time the preview was created'),
    ),
  }),
  v.metadata({ ref: 'WebsetItemPreview' }),
)

export type WebsetItemPreview = v.InferOutput<typeof WebsetItemPreviewSchema>

export const PreviewWebsetResponseSchema = v.pipe(
  v.object({
    search: v.object({
      entity: v.pipe(
        v.union([
          CompanyEntitySchema,
          PersonEntitySchema,
          ArticleEntitySchema,
          ResearchPaperEntitySchema,
          CustomEntitySchema,
        ]),
        v.description('Detected entity from the query.'),
      ),
      criteria: v.pipe(
        v.array(v.object({ description: v.string() })),
        v.description('Detected criteria from the query.'),
      ),
    }),
    enrichments: v.pipe(
      v.array(
        v.object({
          description: v.pipe(v.string(), v.description('Description of the enrichment.')),
          format: v.pipe(
            v.picklist(['text', 'date', 'number', 'options', 'email', 'phone', 'url']),
            v.description('Format of the enrichment.'),
          ),
          options: v.optional(
            v.pipe(
              v.array(
                v.object({ label: v.pipe(v.string(), v.description('Label of the option.')) }),
              ),
              v.description('When format is options, the options detected from the query.'),
            ),
          ),
        }),
      ),
      v.description('Detected enrichments from the query.'),
    ),
    items: v.pipe(
      v.array(WebsetItemPreviewSchema),
      v.description('Preview items matching the search criteria.'),
    ),
  }),
  v.metadata({ ref: 'PreviewWebsetResponse' }),
)

export type PreviewWebsetResponse = v.InferOutput<typeof PreviewWebsetResponseSchema>

export const ListMonitorsResponseSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(MonitorSchema), v.description('The list of monitors')),
    hasMore: v.pipe(
      v.boolean(),
      v.description('Whether there are more results to paginate through'),
    ),
    nextCursor: v.pipe(
      v.nullable(v.string()),
      v.description('The cursor to paginate through the next set of results'),
    ),
  }),
  v.metadata({ ref: 'ListMonitorsResponse' }),
)

export type ListMonitorsResponse = v.InferOutput<typeof ListMonitorsResponseSchema>

export const ListMonitorRunsResponseSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(MonitorRunSchema), v.description('The list of monitor runs')),
    hasMore: v.pipe(
      v.boolean(),
      v.description('Whether there are more results to paginate through'),
    ),
    nextCursor: v.pipe(
      v.nullable(v.string()),
      v.description('The cursor to paginate through the next set of results'),
    ),
  }),
  v.metadata({ ref: 'ListMonitorRunsResponse' }),
)

export type ListMonitorRunsResponse = v.InferOutput<typeof ListMonitorRunsResponseSchema>

export const CreateImportResponseSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.string(), v.description('The unique identifier for the Import')),
      object: v.pipe(v.literal('import'), v.description('The type of object')),
      status: v.pipe(
        v.picklist(['pending', 'processing', 'completed', 'failed', 'canceled']),
        v.description('The status of the Import'),
      ),
      format: v.pipe(v.picklist(['csv', 'webset']), v.description('The format of the import.')),
      entity: v.pipe(
        v.nullable(EntitySchema),
        v.description('The type of entity the import contains.'),
      ),
      title: v.pipe(v.string(), v.description('The title of the import')),
      count: v.pipe(v.number(), v.description('The number of entities in the import')),
      metadata: v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(1000))),
        v.description('Set of key-value pairs you want to associate with this object.'),
      ),
      failedReason: v.pipe(
        v.nullable(v.picklist(['invalid_format', 'invalid_file_content', 'missing_identifier'])),
        v.description('The reason the import failed'),
      ),
      failedAt: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('When the import failed'),
      ),
      failedMessage: v.pipe(
        v.nullable(v.string()),
        v.description('A human readable message of the import failure'),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the import was created'),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the import was last updated'),
      ),
      uploadUrl: v.pipe(v.string(), v.description('The URL to upload the file to')),
      uploadValidUntil: v.pipe(
        v.string(),
        v.description(
          'The date and time until the upload URL is valid. The upload URL will be valid for 1 hour.',
        ),
      ),
    }),
    v.description('An Import with the URL to upload your file to.'),
  ),
  v.metadata({ ref: 'CreateImportResponse' }),
)

export type CreateImportResponse = v.InferOutput<typeof CreateImportResponseSchema>

export const ListImportsResponseSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(ImportSchema), v.description('The list of imports')),
    hasMore: v.pipe(
      v.boolean(),
      v.description('Whether there are more results to paginate through'),
    ),
    nextCursor: v.pipe(
      v.nullable(v.string()),
      v.description('The cursor to paginate through the next set of results'),
    ),
  }),
  v.metadata({ ref: 'ListImportsResponse' }),
)

export type ListImportsResponse = v.InferOutput<typeof ListImportsResponseSchema>

export const WebhookSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The unique identifier for the webhook')),
    object: v.pipe(
      v.optional(v.literal('webhook'), 'webhook'),
      v.description('The type of object'),
    ),
    status: v.pipe(v.picklist(['active', 'inactive']), v.description('The status of the webhook')),
    events: v.pipe(
      v.pipe(v.array(EventTypeSchema), v.minLength(1)),
      v.description('The events to trigger the webhook'),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL to send the webhook to')),
    secret: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The secret to verify the webhook signature. Only returned on Webhook creation.',
      ),
    ),
    metadata: v.pipe(
      v.optional(v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(1000))), {}),
      v.description('The metadata of the webhook'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time the webhook was created'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time the webhook was last updated'),
    ),
  }),
  v.metadata({ ref: 'Webhook' }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const ListWebhooksResponseSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(WebhookSchema), v.description('The list of webhooks')),
    hasMore: v.pipe(
      v.boolean(),
      v.description('Whether there are more results to paginate through'),
    ),
    nextCursor: v.pipe(
      v.nullable(v.string()),
      v.description('The cursor to paginate through the next set of results'),
    ),
  }),
  v.metadata({ ref: 'ListWebhooksResponse' }),
)

export type ListWebhooksResponse = v.InferOutput<typeof ListWebhooksResponseSchema>

export const WebhookAttemptSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The unique identifier for the webhook attempt')),
    object: v.pipe(
      v.optional(v.literal('webhook_attempt'), 'webhook_attempt'),
      v.description('The type of object'),
    ),
    eventId: v.pipe(v.string(), v.description('The unique identifier for the event')),
    eventType: v.pipe(EventTypeSchema, v.description('The type of event')),
    webhookId: v.pipe(v.string(), v.description('The unique identifier for the webhook')),
    url: v.pipe(v.string(), v.description('The URL that was used during the attempt')),
    successful: v.pipe(v.boolean(), v.description('Whether the attempt was successful')),
    responseHeaders: v.pipe(
      v.record(v.string(), v.string()),
      v.description('The headers of the response'),
    ),
    responseBody: v.pipe(v.nullable(v.string()), v.description('The body of the response')),
    responseStatusCode: v.pipe(v.number(), v.description('The status code of the response')),
    attempt: v.pipe(v.number(), v.description('The attempt number of the webhook')),
    attemptedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time the webhook attempt was made'),
    ),
  }),
  v.metadata({ ref: 'WebhookAttempt' }),
)

export type WebhookAttempt = v.InferOutput<typeof WebhookAttemptSchema>

export const ListWebhookAttemptsResponseSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(WebhookAttemptSchema), v.description('The list of webhook attempts')),
    hasMore: v.pipe(
      v.boolean(),
      v.description('Whether there are more results to paginate through'),
    ),
    nextCursor: v.pipe(
      v.nullable(v.string()),
      v.description('The cursor to paginate through the next set of results'),
    ),
  }),
  v.metadata({ ref: 'ListWebhookAttemptsResponse' }),
)

export type ListWebhookAttemptsResponse = v.InferOutput<typeof ListWebhookAttemptsResponseSchema>

export const EventSchema = v.pipe(
  v.variant('type', [
    v.object({
      id: v.pipe(v.string(), v.description('The unique identifier for the event')),
      object: v.pipe(v.optional(v.literal('event'), 'event'), v.description('The type of object')),
      data: WebsetSchema,
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the event was created'),
      ),
      type: v.pipe(
        v.optional(v.literal('webset.created'), 'webset.created'),
        v.description('The type of event'),
      ),
    }),
    v.object({
      id: v.pipe(v.string(), v.description('The unique identifier for the event')),
      object: v.pipe(v.optional(v.literal('event'), 'event'), v.description('The type of object')),
      data: WebsetSchema,
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the event was created'),
      ),
      type: v.pipe(
        v.optional(v.literal('webset.deleted'), 'webset.deleted'),
        v.description('The type of event'),
      ),
    }),
    v.object({
      id: v.pipe(v.string(), v.description('The unique identifier for the event')),
      object: v.pipe(v.optional(v.literal('event'), 'event'), v.description('The type of object')),
      data: WebsetSchema,
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the event was created'),
      ),
      type: v.pipe(
        v.optional(v.literal('webset.idle'), 'webset.idle'),
        v.description('The type of event'),
      ),
    }),
    v.object({
      id: v.pipe(v.string(), v.description('The unique identifier for the event')),
      object: v.pipe(v.optional(v.literal('event'), 'event'), v.description('The type of object')),
      data: WebsetSchema,
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the event was created'),
      ),
      type: v.pipe(
        v.optional(v.literal('webset.paused'), 'webset.paused'),
        v.description('The type of event'),
      ),
    }),
    v.object({
      id: v.pipe(v.string(), v.description('The unique identifier for the event')),
      object: v.pipe(v.optional(v.literal('event'), 'event'), v.description('The type of object')),
      data: WebsetItemSchema,
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the event was created'),
      ),
      type: v.pipe(
        v.optional(v.literal('webset.item.created'), 'webset.item.created'),
        v.description('The type of event'),
      ),
    }),
    v.object({
      id: v.pipe(v.string(), v.description('The unique identifier for the event')),
      object: v.pipe(v.optional(v.literal('event'), 'event'), v.description('The type of object')),
      data: WebsetItemSchema,
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the event was created'),
      ),
      type: v.pipe(
        v.optional(v.literal('webset.item.enriched'), 'webset.item.enriched'),
        v.description('The type of event'),
      ),
    }),
    v.object({
      id: v.pipe(v.string(), v.description('The unique identifier for the event')),
      object: v.pipe(v.optional(v.literal('event'), 'event'), v.description('The type of object')),
      data: WebsetSearchSchema,
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the event was created'),
      ),
      type: v.pipe(
        v.optional(v.literal('webset.search.created'), 'webset.search.created'),
        v.description('The type of event'),
      ),
    }),
    v.object({
      id: v.pipe(v.string(), v.description('The unique identifier for the event')),
      object: v.pipe(v.optional(v.literal('event'), 'event'), v.description('The type of object')),
      data: WebsetSearchSchema,
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the event was created'),
      ),
      type: v.pipe(
        v.optional(v.literal('webset.search.updated'), 'webset.search.updated'),
        v.description('The type of event'),
      ),
    }),
    v.object({
      id: v.pipe(v.string(), v.description('The unique identifier for the event')),
      object: v.pipe(v.optional(v.literal('event'), 'event'), v.description('The type of object')),
      data: WebsetSearchSchema,
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the event was created'),
      ),
      type: v.pipe(
        v.optional(v.literal('webset.search.canceled'), 'webset.search.canceled'),
        v.description('The type of event'),
      ),
    }),
    v.object({
      id: v.pipe(v.string(), v.description('The unique identifier for the event')),
      object: v.pipe(v.optional(v.literal('event'), 'event'), v.description('The type of object')),
      data: WebsetSearchSchema,
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the event was created'),
      ),
      type: v.pipe(
        v.optional(v.literal('webset.search.completed'), 'webset.search.completed'),
        v.description('The type of event'),
      ),
    }),
    v.object({
      id: v.pipe(v.string(), v.description('The unique identifier for the event')),
      object: v.pipe(v.optional(v.literal('event'), 'event'), v.description('The type of object')),
      data: ImportSchema,
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the event was created'),
      ),
      type: v.pipe(
        v.optional(v.literal('import.created'), 'import.created'),
        v.description('The type of event'),
      ),
    }),
    v.object({
      id: v.pipe(v.string(), v.description('The unique identifier for the event')),
      object: v.pipe(v.optional(v.literal('event'), 'event'), v.description('The type of object')),
      data: ImportSchema,
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the event was created'),
      ),
      type: v.pipe(
        v.optional(v.literal('import.completed'), 'import.completed'),
        v.description('The type of event'),
      ),
    }),
    v.object({
      id: v.pipe(v.string(), v.description('The unique identifier for the event')),
      object: v.pipe(v.optional(v.literal('event'), 'event'), v.description('The type of object')),
      data: MonitorSchema,
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the event was created'),
      ),
      type: v.pipe(
        v.optional(v.literal('monitor.created'), 'monitor.created'),
        v.description('The type of event'),
      ),
    }),
    v.object({
      id: v.pipe(v.string(), v.description('The unique identifier for the event')),
      object: v.pipe(v.optional(v.literal('event'), 'event'), v.description('The type of object')),
      data: MonitorSchema,
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the event was created'),
      ),
      type: v.pipe(
        v.optional(v.literal('monitor.updated'), 'monitor.updated'),
        v.description('The type of event'),
      ),
    }),
    v.object({
      id: v.pipe(v.string(), v.description('The unique identifier for the event')),
      object: v.pipe(v.optional(v.literal('event'), 'event'), v.description('The type of object')),
      data: MonitorSchema,
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the event was created'),
      ),
      type: v.pipe(
        v.optional(v.literal('monitor.deleted'), 'monitor.deleted'),
        v.description('The type of event'),
      ),
    }),
    v.object({
      id: v.pipe(v.string(), v.description('The unique identifier for the event')),
      object: v.pipe(v.optional(v.literal('event'), 'event'), v.description('The type of object')),
      data: MonitorRunSchema,
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the event was created'),
      ),
      type: v.pipe(
        v.optional(v.literal('monitor.run.created'), 'monitor.run.created'),
        v.description('The type of event'),
      ),
    }),
    v.object({
      id: v.pipe(v.string(), v.description('The unique identifier for the event')),
      object: v.pipe(v.optional(v.literal('event'), 'event'), v.description('The type of object')),
      data: MonitorRunSchema,
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the event was created'),
      ),
      type: v.pipe(
        v.optional(v.literal('monitor.run.completed'), 'monitor.run.completed'),
        v.description('The type of event'),
      ),
    }),
  ]),
  v.metadata({ ref: 'Event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const ListEventsResponseSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(EventSchema), v.description('The list of events')),
    hasMore: v.pipe(
      v.boolean(),
      v.description('Whether there are more results to paginate through'),
    ),
    nextCursor: v.pipe(
      v.nullable(v.string()),
      v.description('The cursor to paginate through the next set of results'),
    ),
  }),
  v.metadata({ ref: 'ListEventsResponse' }),
)

export type ListEventsResponse = v.InferOutput<typeof ListEventsResponseSchema>

export const AcceptHeaderParamsSchema = resolver(
  v.pipe(
    v.picklist(['application/json', 'text/event-stream']),
    v.description('Set to `text/event-stream` to receive server-sent events.'),
  ),
)
export const ExaBetaHeaderParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.description('Comma-separated beta feature tokens for opting into experimental features.'),
  ),
)
export const LastEventIdParamsSchema = resolver(
  v.pipe(v.string(), v.description('For SSE replay, return only events after this event ID.')),
)
export const BatchesBetaHeaderParamsSchema = resolver(
  v.pipe(v.literal('batches-2026-06-06'), v.description('Required beta token for the Batch API.')),
)

export const XRequestIdHeaderSchema = resolver(v.string())
export const XExaQueuedHeaderSchema = resolver(v.picklist(['true', 'false']))
export const XExaQueueMsHeaderSchema = resolver(v.string())

export const ApiKeySecurityScheme = {
  type: 'apiKey',
  name: 'x-api-key',
  in: 'header',
  description:
    'Pass your Exa API key in the x-api-key header. You can also authenticate with Authorization: Bearer <key>.',
}
export const BearerSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    'Pass your Exa API key in the x-api-key header. You can also authenticate with Authorization: Bearer <key>.',
}

export const BadRequestResponseResponse = {
  description: 'The request body or query parameters failed validation.',
  headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const UnauthorizedResponseResponse = {
  description: 'The API key is missing or invalid.',
  headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const ForbiddenResponseResponse = {
  description:
    'The team is not permitted to use this endpoint (`TEAM_BLOCKED`), or the feature is not enabled for it (`FEATURE_DISABLED`).',
  headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const TooManyRequestsResponseResponse = {
  description: 'A rate limit for this API key, team, or network was exceeded.',
  headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const InternalServerErrorResponseResponse = {
  description: 'An unexpected error occurred while processing the request.',
  headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const ServiceUnavailableResponseResponse = {
  description:
    'Exa is temporarily over capacity or unavailable. The request was not processed; retry with exponential backoff.',
  headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const PaymentRequiredResponseResponse = {
  description: 'The team is out of credits or a spending budget has been exceeded.',
  headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const NotFoundResponseResponse = {
  description: 'The requested resource does not exist.',
  headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const ConflictResponseResponse = {
  description: 'The request conflicts with the current state of the resource.',
  headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
