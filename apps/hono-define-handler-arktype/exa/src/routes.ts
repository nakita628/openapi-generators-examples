import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const JsonValueSchema = scope({
  JsonValueSchema: [
    [
      [[[['null', '|', 'boolean'], '|', 'number'], '|', 'string'], '|', 'JsonValueSchema[]'],
      '|',
      { '[string]': 'JsonValueSchema' },
    ],
    '@',
    'Any JSON value.',
  ],
}).export().JsonValueSchema

export type JsonValue = typeof JsonValueSchema.infer

export const ContentsOptionsSchema = type({
  'text?': type(
    type(
      type('boolean').describe(
        'If true, returns full page text with default settings. If false, disables text return.',
      ),
    )
      .or(
        type({
          'maxCharacters?': type(
            type('number.integer >= 1 & number.integer <= 1000000').describe(
              'Maximum character limit for the full page text. Useful for controlling response size and API costs.',
            ),
          ).or('null'),
          'includeHtmlTags?': type(
            type('boolean').describe(
              'If true, include lightweight HTML tags in returned text instead of plain markdown-style text.',
            ),
          ).or('null'),
          'verbosity?': type(
            type("'compact' | 'standard' | 'full'").describe(
              'Controls text rendering verbosity. compact focuses on main content, standard includes more surrounding page context, and full requests the most complete rendered text. Some pages may produce identical standard and full output.',
            ),
          ).or('null'),
          'includeSections?': type(
            type("'header' | 'navigation' | 'banner' | 'body' | 'sidebar' | 'footer' | 'metadata'")
              .array()
              .describe(
                'Best-effort. Only include content classified into these semantic page sections. Section classification may be unavailable or incomplete for some pages; validate output if strict filtering is required.',
              ),
          ).or('null'),
          'excludeSections?': type(
            type("'header' | 'navigation' | 'banner' | 'body' | 'sidebar' | 'footer' | 'metadata'")
              .array()
              .describe(
                'Exclude content classified into these semantic page sections. Section classification is best-effort.',
              ),
          ).or('null'),
        }).describe(
          'Advanced options for controlling text extraction. Use this when you need to limit text length or include HTML structure. Set `maxAgeHours: 0` to apply `includeHtmlTags`, `verbosity`, and section filters to freshly fetched content.',
        ),
      )
      .describe('Text extraction options for each result.'),
  ).or('null'),
  'highlights?': type(
    type(
      type('boolean').describe(
        'If true, returns highlights with default settings. If false, disables highlights.',
      ),
    )
      .or(
        type({
          'query?': type(
            type('string').describe('Custom query that guides which highlights the LLM picks.'),
          ).or('null'),
          'verbosity?': type(
            type("'low' | 'medium' | 'high'").describe(
              'Preset highlight length: `low`, `medium`, and `high` allocate progressively larger token budgets for the returned highlights. With highlights.dynamic, the preset sets a single shared budget across the whole result set instead of a per-URL budget. Exact budgets are tuned by Exa and may change. Not compatible with maxCharacters or numSentences. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `verbosity` without it are rejected.',
            ),
          ).or('null'),
          'dynamic?': type(
            type('boolean').describe(
              'Enable Dynamic Highlights (research preview): considers all results together and allocates a single shared context budget across the result set instead of a per-document budget. Not compatible with maxCharacters. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `dynamic` without it are rejected.',
            ),
          ).or('null'),
          'maxCharacters?': type(
            type('number.integer >= 1 & number.integer <= 1000000').describe(
              'Maximum number of characters to return for highlights. Controls the total length of highlight text returned per URL. Not compatible with highlights.dynamic.',
            ),
          ).or('null'),
          'numSentences?': type(
            type('number.integer >= 1').describe(
              'Deprecated. Use `maxCharacters` instead. Currently mapped to a character budget of about 1333 characters per sentence. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
            ),
          ).or('null'),
          'highlightsPerUrl?': type(
            type('number.integer >= 1').describe(
              'Deprecated. Currently ignored. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
            ),
          ).or('null'),
        }).describe(
          'Advanced options for steering highlight extraction. Pass highlights: true for the highest-quality default; supply this object only when you need to guide selection with your own query.',
        ),
      )
      .describe('Text snippets the LLM identifies as most relevant from each page.'),
  ).or('null'),
  'summary?': type(
    type({
      'query?': type(type('string').describe('Custom query for the LLM-generated summary.')).or(
        'null',
      ),
      'schema?': type(
        type({ '[string]': JsonValueSchema }).describe(
          'JSON schema for structured output from summary. See https://json-schema.org/overview/what-is-jsonschema for JSON Schema documentation.',
        ),
      ).or('null'),
    }).describe('Summary of the webpage.'),
  ).or('null'),
  'extras?': type(
    type({
      'links?': type(
        type('number.integer >= 0 & number.integer <= 1000').describe(
          'Number of URLs to return from each webpage.',
        ),
      ).or('null'),
      'imageLinks?': type(
        type('number.integer >= 0 & number.integer <= 1000').describe(
          'Number of images to return for each result.',
        ),
      ).or('null'),
      'richImageLinks?': type(
        type('number.integer >= 0 & number.integer <= 1000').describe(
          'Number of rich image links to return for each result.',
        ),
      ).or('null'),
      'richLinks?': type(
        type('number.integer >= 0 & number.integer <= 1000').describe(
          'Deprecated. Number of rich links to return for each result.',
        ),
      ).or('null'),
      'codeBlocks?': type(
        type('number.integer >= 0 & number.integer <= 1000').describe(
          'Deprecated. Number of code blocks to return for each result.',
        ),
      ).or('null'),
    }).describe('Extra parameters to pass.'),
  ).or('null'),
  'livecrawlTimeout?': type(
    type('number.integer > 0 & number.integer <= 90000').describe(
      'The timeout for livecrawling in milliseconds.',
    ),
  ).or('null'),
  'maxAgeHours?': type(
    type('number.integer >= -1 & number.integer <= 720').describe(
      'Maximum age of cached content, in hours, up to 720. Cached content younger than this is used, and older pages are fetched fresh. `0` always fetches fresh content and `-1` always uses the cache. When omitted, cached content is used when available and pages without it are fetched live.',
    ),
  ).or('null'),
  'snapshotAsOf?': type(
    type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('ISO 8601 date-time.'),
    )
      .or(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('ISO 8601 date (`YYYY-MM-DD`), interpreted as midnight UTC.'),
      )
      .describe(
        'Return the newest stored version of each page as of this instant. Accepts an ISO 8601 date-time (`2026-01-15T00:00:00Z`) or a date-only value (`2026-01-15`), which is interpreted as midnight UTC. Historical requests are served from stored versions only and never fetch the live page.',
      ),
  ).or('null'),
  'context?': type(
    type(
      type('boolean').describe(
        'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
      ),
    )
      .or(
        type({
          'maxCharacters?': type('number.integer >= 1 & number.integer <= 1000000').describe(
            'Maximum character limit for the context string.',
          ),
        }).describe(
          'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
        ),
      )
      .describe(
        'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
      ),
  ).or('null'),
  'livecrawl?': type(
    type("'never' | 'always' | 'fallback' | 'preferred'").describe(
      'Deprecated. Use `maxAgeHours` instead. Does not guarantee freshly fetched content. Cannot be combined with `maxAgeHours`.',
    ),
  ).or('null'),
  'crawledBeforeDate?': type('string | null').describe(
    'Deprecated. Use `snapshotAsOf` instead. Alias of snapshotAsOf with identical behavior.',
  ),
  'subpages?': type(
    type('number.integer >= 0 & number.integer <= 100').describe(
      'Deprecated. The number of subpages to crawl for each result. The actual number crawled may be limited by system constraints. To crawl subpages, send the result URLs to `/contents` with `subpages`.',
    ),
  ).or('null'),
  'subpageTarget?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    )
      .or(
        type(
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
              ),
          ).array(),
        ).and(type('0 <= unknown[] <= 100')),
      )
      .describe(
        'Deprecated. Term to find specific subpages of search results. Can be a single string or an array of strings. To target subpages, send the result URLs to `/contents` with `subpageTarget`.',
      ),
  ).or('null'),
})

export type ContentsOptions = typeof ContentsOptionsSchema.infer

export const OutputSchemaTextSchema = type({ type: "'text'", 'description?': 'string' })

export type OutputSchemaText = typeof OutputSchemaTextSchema.infer

export const OutputSchemaObjectSchema = type({
  type: "'object'",
  'description?': 'string',
  'properties?': type({ '[string]': JsonValueSchema }),
  'required?': 'string[]',
  'additionalProperties?': 'boolean',
}).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) =>
      ['type', 'description', 'properties', 'required', 'additionalProperties'].includes(key) ||
      JsonValueSchema.allows(value),
  ),
)

export type OutputSchemaObject = typeof OutputSchemaObjectSchema.infer

export const SearchRequestSchema = type({
  'includeDomains?': type(
    type('string[]')
      .and(type('unknown[] <= 1200'))
      .describe(
        'List of domains or domain paths to include in the search. Each entry can be a hostname (for example, `example.com`), a hostname with a path prefix (for example, `example.com/docs`), or a wildcard subdomain (for example, `*.example.com`). If specified, results will only come from the matching domains or paths. Use this parameter for domain or path filtering instead of adding a `site:` operator to the query.',
      ),
  ).or('null'),
  'excludeDomains?': type(
    type('string[]')
      .and(type('unknown[] <= 1200'))
      .describe(
        'List of domains or domain paths to exclude from search results. Each entry can be a hostname (for example, `example.com`), a hostname with a path prefix (for example, `example.com/docs`), or a wildcard subdomain (for example, `*.example.com`). If specified, no results will be returned from the matching domains or paths. Use this parameter for domain or path filtering instead of adding a `site:` operator to the query.',
      ),
  ).or('null'),
  'startPublishedDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Only links with a published date after this will be returned. Must be specified in ISO 8601 format.',
    ),
  ).or('null'),
  'endPublishedDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Only links with a published date before this will be returned. Must be specified in ISO 8601 format.',
    ),
  ).or('null'),
  'numResults?': type(
    type('number.integer >= 1 & number.integer <= 100').describe(
      'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
    ),
  ).or('null'),
  'moderation?': type(
    type('boolean').describe(
      'Enable content moderation to filter unsafe content from search results.',
    ),
  ).or('null'),
  'contents?': type(
    ContentsOptionsSchema.describe(
      'Content options for text, highlights, summary, extras, and freshness controls.',
    ),
  ).or('null'),
  query: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The query string for the search.'),
  'additionalQueries?': type(
    type('string[]')
      .and(type('1 <= unknown[] <= 10'))
      .describe(
        'Additional query variations for deep-search variants. Only works with a deep-search type. When provided, these queries are used alongside the main query for broader results.',
      ),
  ).or('null'),
  'type?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type("'auto'").describe(
                    'The default. A balanced mode that optimizes for both quality and speed and is recommended for most applications.',
                  ),
                ).or(
                  type("'lite'").describe(
                    'Low-cost, low-latency search for real-time and interactive experiences such as chat, voice agents, and autocomplete. Accepts only `query` (a single string), `objective`, `userIdentifier`, `metadata`, `category`, `numResults`, `contents.highlights`, `contents.text`, `contents.snapshotAsOf`, `userLocation`, `includeDomains`, `excludeDomains`, `startPublishedDate`, `endPublishedDate`, `moderation`, and `compliance`; a request that sets any other parameter is rejected. Serves cached content only; it never fetches live, so the freshness options are rejected.',
                  ),
                ),
              ).or(
                type("'deep-lite'").describe(
                  'Performs lightweight research with synthesized results and a consistent 4-second latency, lower than full deep search.',
                ),
              ),
            ).or(
              type("'deep'").describe('Conducts comprehensive multi-step research with synthesis.'),
            ),
          ).or(
            type("'instant'").describe(
              'Legacy. Use `lite` instead. Runs a minimum-latency search that trades some search depth for speed. Unlike `lite`, it accepts every search parameter.',
            ),
          ),
        ).or(
          type("'fast'").describe(
            'Legacy. Use `lite` instead. Runs a reduced-latency search for user-facing and interactive workflows. Unlike `lite`, it accepts every search parameter.',
          ),
        ),
      ).or(
        type("'deep-reasoning'").describe(
          'Legacy. Use `deep` instead. Runs `deep` with stronger reasoning at each step, for complex analysis and decision-making tasks. For agentic, multi-step research, use the Agent API.',
        ),
      ),
    ).or('string'),
  )
    .or('null')
    .describe(
      'The search mode to use. Defaults to `auto`, a balanced mode recommended for most applications.\n\n- `auto`: The default. A balanced mode that optimizes for both quality and speed and is recommended for most applications.\n- `lite`: Low-cost, low-latency search for real-time and interactive experiences such as chat, voice agents, and autocomplete. Accepts only `query` (a single string), `objective`, `userIdentifier`, `metadata`, `category`, `numResults`, `contents.highlights`, `contents.text`, `contents.snapshotAsOf`, `userLocation`, `includeDomains`, `excludeDomains`, `startPublishedDate`, `endPublishedDate`, `moderation`, and `compliance`; a request that sets any other parameter is rejected. Serves cached content only; it never fetches live, so the freshness options are rejected.\n- `deep-lite`: Performs lightweight research with synthesized results and a consistent 4-second latency, lower than full deep search.\n- `deep`: Conducts comprehensive multi-step research with synthesis.\n- `instant`: Legacy. Use `lite` instead. Runs a minimum-latency search that trades some search depth for speed. Unlike `lite`, it accepts every search parameter.\n- `fast`: Legacy. Use `lite` instead. Runs a reduced-latency search for user-facing and interactive workflows. Unlike `lite`, it accepts every search parameter.\n- `deep-reasoning`: Legacy. Use `deep` instead. Runs `deep` with stronger reasoning at each step, for complex analysis and decision-making tasks. For agentic, multi-step research, use the Agent API.',
    ),
  'category?': type(
    type(
      "'company' | 'publication' | 'news' | 'personal site' | 'financial report' | 'people'",
    ).describe(
      'A data category to focus on. Other strings are accepted and used as category hints. `people` and `company` return higher-quality people profiles and company pages. `publication` returns scholarly publications such as research papers, preprints, and journal articles, with metadata like authors, venue, and citations. `company` and `people` do not support `startPublishedDate` or `endPublishedDate`, and `people` also does not support `excludeDomains`. Requests that set an unsupported filter return a 400 error.',
    ),
  ).or('null'),
  'userLocation?': type(
    type(
      type(
        type('string').describe('The two-letter ISO 3166-1 country code of the user, e.g. `US`.'),
      ).or(
        type({
          country: type('string').describe(
            'The two-letter ISO 3166-1 country code of the user, e.g. `US`.',
          ),
          '+': 'reject',
        }).describe("The user's country only. Equivalent to the string form."),
      ),
    )
      .or(
        type({
          'country?': type('string').describe(
            'The two-letter ISO 3166-1 country code of the user, e.g. `US`.',
          ),
          latitude: type('number >= -90 & number <= 90').describe(
            "The user's latitude in decimal degrees.",
          ),
          longitude: type('number >= -180 & number <= 180').describe(
            "The user's longitude in decimal degrees.",
          ),
          '+': 'reject',
        }).describe("The user's coordinates, with an optional country."),
      )
      .describe(
        'The end user\'s location, as a two-letter ISO 3166-1 country code (e.g. `US`) or an object with `country`, a `latitude` and `longitude` pair, or both. The country localizes results. Coordinates are used only for queries that name no place but depend on where the user is, such as "coffee near me". They do not set a country, so send `country` with them to localize results. Send only the precision your use case needs.',
      ),
  ).or('null'),
  'compliance?': type(
    type("'hipaa'").describe(
      'Enterprise-only compliance mode. Set to `hipaa` for HIPAA mode. Requires cache-only retrieval with supported parameters. See the HIPAA docs for details.',
    ),
  ).or('null'),
  'outputSchema?': type(
    type(type(OutputSchemaTextSchema).and({ type: "'text'" }))
      .or(type(OutputSchemaObjectSchema).and({ type: "'object'" }))
      .describe(
        'JSON schema for synthesized output. Supported root types are "text" and "object". When provided, the response includes an output object whose content matches this schema. Works with every search type and adds about 2 seconds of synthesis latency on top of the selected search type. Object schemas are limited to 10 properties in total (nested and array items properties count toward the limit) and 2 levels of nesting, and every array must define items.',
      ),
  ).or('null'),
  'objective?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
    ),
  )
    .or('null')
    .describe(
      'The broader goal this search serves: the task the caller is working on, beyond the query itself. When exposing this field to an agent as a tool parameter, describe it as: "Goal for this search turn; say which documents should rank first, which should be excluded, and what specific facts or figures to pull from them."',
    ),
  'userIdentifier?': type(
    type('string')
      .and(/^[A-Za-z0-9_-]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  )
    .or('null')
    .describe(
      'An opaque ID your platform assigns to the end user this request is made for, such as a UUID. Lets Exa attribute usage to that end user rather than your whole team. Must not contain personal information such as an email address, phone number, username, or name. Hash such values before sending them. 1 to 64 characters: letters, digits, underscores, and hyphens. Retained even when your team has Zero Data Retention enabled. Does not affect results.',
    ),
  'systemPrompt?': type(
    type('string').describe(
      'Additional instructions that guide generated output or agent behavior. Use this for source preferences, novelty constraints, duplication constraints, or other behavior guidance.',
    ),
  ).or('null'),
  'stream?': type(
    type('boolean').describe(
      'Requests server-sent events for synthesized output streaming. Streaming is currently used only when outputSchema is provided; otherwise the endpoint returns the normal JSON search response.',
    ),
  ).or('null'),
  'startCrawlDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      "Deprecated. Ignored by the API. Setting it adds an `IGNORED_FIELD` warning to the response's `warnings`.",
    ),
  ).or('null'),
  'endCrawlDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      "Deprecated. Ignored by the API. Setting it adds an `IGNORED_FIELD` warning to the response's `warnings`.",
    ),
  ).or('null'),
  'includeText?': type(
    type(
      type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).array(),
    ).and(type('unknown[] <= 50')),
  )
    .or('null')
    .describe(
      'Deprecated. List of strings that must be present in the webpage text of results. Matching is approximate (word-level rather than exact phrase), so a multi-word entry can match pages where its words appear separately. Up to 50 strings, each up to 4096 characters.',
    ),
  'excludeText?': type(
    type(
      type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).array(),
    ).and(type('unknown[] <= 50')),
  )
    .or('null')
    .describe(
      'Deprecated. List of strings that must not be present in the webpage text of results. Matching is approximate (word-level rather than exact phrase). Up to 50 strings, each up to 4096 characters.',
    ),
  'context?': type(
    type(
      type('boolean').describe(
        'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
      ),
    )
      .or(
        type({
          'maxCharacters?': type('number.integer >= 1 & number.integer <= 1000000').describe(
            'Maximum character limit for the context string.',
          ),
        }).describe(
          'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
        ),
      )
      .describe(
        'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
      ),
  ).or('null'),
})

export type SearchRequest = typeof SearchRequestSchema.infer

export const ContentsRequestSchema = type('unknown | unknown').describe(
  'Provide either `ids` or `urls`, but not both.',
)

export type ContentsRequest = typeof ContentsRequestSchema.infer

export const AnswerRequestSchema = type({
  query: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Natural-language question or instructions for the request.'),
  'stream?': type('boolean').describe(
    'If true, the response is returned as a server-sent events (SSE) stream.',
  ),
  'text?': type('boolean').describe(
    'If true, returns full page text with default settings. If false, disables text return.',
  ),
  'model?': type("'exa' | 'exa-pro' | 'exa-research' | 'exa-fast'").describe(
    'The model used to generate the answer.',
  ),
  'systemPrompt?': type('string').describe(
    'Additional instructions that guide generated output or agent behavior. Use this for source preferences, novelty constraints, duplication constraints, or other behavior guidance.',
  ),
  'userLocation?': type(
    type(
      type(
        type('string').describe('The two-letter ISO 3166-1 country code of the user, e.g. `US`.'),
      ).or(
        type({
          country: type('string').describe(
            'The two-letter ISO 3166-1 country code of the user, e.g. `US`.',
          ),
          '+': 'reject',
        }).describe("The user's country only. Equivalent to the string form."),
      ),
    )
      .or(
        type({
          'country?': type('string').describe(
            'The two-letter ISO 3166-1 country code of the user, e.g. `US`.',
          ),
          latitude: type('number >= -90 & number <= 90').describe(
            "The user's latitude in decimal degrees.",
          ),
          longitude: type('number >= -180 & number <= 180').describe(
            "The user's longitude in decimal degrees.",
          ),
          '+': 'reject',
        }).describe("The user's coordinates, with an optional country."),
      )
      .describe(
        'The end user\'s location, as a two-letter ISO 3166-1 country code (e.g. `US`) or an object with `country`, a `latitude` and `longitude` pair, or both. The country localizes results. Coordinates are used only for queries that name no place but depend on where the user is, such as "coffee near me". They do not set a country, so send `country` with them to localize results. Send only the precision your use case needs.',
      ),
  ).or('null'),
  'outputSchema?': type({
    'type?': type('string').describe('The root schema type (typically "object").'),
    'properties?': type({ '[string]': JsonValueSchema }).describe(
      'An object where each key is a property name and each value is a JSON Schema describing that property (with `type`, `description`, etc).',
    ),
    'required?': type('string[]').describe('List of required property names.'),
    'description?': type('string').describe('A description of the schema.'),
    'additionalProperties?': type('boolean').describe(
      'Whether to allow properties not listed in `properties`.',
    ),
  })
    .narrow((data) =>
      Object.entries(data).every(
        ([key, value]) =>
          ['type', 'properties', 'required', 'description', 'additionalProperties'].includes(key) ||
          JsonValueSchema.allows(value),
      ),
    )
    .describe(
      'A [JSON Schema Draft 7](https://json-schema.org/draft-07) specification for the desired answer structure. When provided, the answer is returned as a structured object matching the schema instead of a plain string.',
    ),
  'userIdentifier?': type(
    type('string')
      .and(/^[A-Za-z0-9_-]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  )
    .or('null')
    .describe(
      'An opaque ID your platform assigns to the end user this request is made for, such as a UUID. Lets Exa attribute usage to that end user rather than your whole team. Must not contain personal information such as an email address, phone number, username, or name. Hash such values before sending them. 1 to 64 characters: letters, digits, underscores, and hyphens. Retained even when your team has Zero Data Retention enabled. Does not affect results.',
    ),
})

export type AnswerRequest = typeof AnswerRequestSchema.infer

export const FindSimilarRequestSchema = type({
  'includeDomains?': type(
    type('string[]')
      .and(type('unknown[] <= 1200'))
      .describe(
        'List of domains or domain paths to include in the search. Each entry can be a hostname (for example, `example.com`), a hostname with a path prefix (for example, `example.com/docs`), or a wildcard subdomain (for example, `*.example.com`). If specified, results will only come from the matching domains or paths. Use this parameter for domain or path filtering instead of adding a `site:` operator to the query.',
      ),
  ).or('null'),
  'excludeDomains?': type(
    type('string[]')
      .and(type('unknown[] <= 1200'))
      .describe(
        'List of domains or domain paths to exclude from search results. Each entry can be a hostname (for example, `example.com`), a hostname with a path prefix (for example, `example.com/docs`), or a wildcard subdomain (for example, `*.example.com`). If specified, no results will be returned from the matching domains or paths. Use this parameter for domain or path filtering instead of adding a `site:` operator to the query.',
      ),
  ).or('null'),
  'startPublishedDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Only links with a published date after this will be returned. Must be specified in ISO 8601 format.',
    ),
  ).or('null'),
  'endPublishedDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Only links with a published date before this will be returned. Must be specified in ISO 8601 format.',
    ),
  ).or('null'),
  'numResults?': type(
    type('number.integer >= 1 & number.integer <= 100').describe(
      'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
    ),
  ).or('null'),
  'contents?': type(
    ContentsOptionsSchema.describe(
      'Content options for text, highlights, summary, extras, and freshness controls.',
    ),
  ).or('null'),
  url: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .describe('The url for which you would like to find similar links.'),
  'category?': type(
    type(
      "'company' | 'publication' | 'news' | 'personal site' | 'financial report' | 'people'",
    ).describe(
      'A data category to focus on. Other strings are accepted and used as category hints. `people` and `company` return higher-quality people profiles and company pages. `publication` returns scholarly publications such as research papers, preprints, and journal articles, with metadata like authors, venue, and citations. With `company` or `people`, domain, URL, published-date, and text filters are ignored.',
    ),
  ).or('null'),
  'excludeSourceDomain?': type(
    type('boolean').describe(
      'If true, results from the same domain as the source url are excluded.',
    ),
  ).or('null'),
  'startCrawlDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Deprecated. Ignored by the API.'),
  ).or('null'),
  'endCrawlDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Deprecated. Ignored by the API.'),
  ).or('null'),
  'includeText?': type(
    type(
      type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).array(),
    ).and(type('unknown[] <= 50')),
  )
    .or('null')
    .describe(
      'Deprecated. List of strings that must be present in the webpage text of results. Matching is approximate (word-level rather than exact phrase), so a multi-word entry can match pages where its words appear separately. Up to 50 strings, each up to 4096 characters. Ignored for the `company` and `people` categories.',
    ),
  'excludeText?': type(
    type(
      type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).array(),
    ).and(type('unknown[] <= 50')),
  )
    .or('null')
    .describe(
      'Deprecated. List of strings that must not be present in the webpage text of results. Matching is approximate (word-level rather than exact phrase). Up to 50 strings, each up to 4096 characters. Ignored for the `company` and `people` categories.',
    ),
})

export type FindSimilarRequest = typeof FindSimilarRequestSchema.infer

export const SummaryWithMaxTokensOptionsSchema = type({
  'query?': type(type('string').describe('Custom query for the LLM-generated summary.')).or('null'),
  'maxTokens?': type('number.integer >= 1').describe(
    'Deprecated. Maximum tokens for the generated summary.',
  ),
})

export type SummaryWithMaxTokensOptions = typeof SummaryWithMaxTokensOptionsSchema.infer

export const SearchMonitorContentsSchema = type({
  'text?': type(
    type('boolean').describe(
      'If true, returns full page text with default settings. If false, disables text return.',
    ),
  )
    .or(
      type({
        'maxCharacters?': type(
          type('number.integer >= 1 & number.integer <= 1000000').describe(
            'Maximum character limit for the full page text. Useful for controlling response size and API costs.',
          ),
        ).or('null'),
        'includeHtmlTags?': type(
          type('boolean').describe(
            'If true, include lightweight HTML tags in returned text instead of plain markdown-style text.',
          ),
        ).or('null'),
        'verbosity?': type(
          type("'compact' | 'standard' | 'full'").describe(
            'Controls text rendering verbosity. compact focuses on main content, standard includes more surrounding page context, and full requests the most complete rendered text. Some pages may produce identical standard and full output.',
          ),
        ).or('null'),
        'includeSections?': type(
          type("'header' | 'navigation' | 'banner' | 'body' | 'sidebar' | 'footer' | 'metadata'")
            .array()
            .describe(
              'Best-effort. Only include content classified into these semantic page sections. Section classification may be unavailable or incomplete for some pages; validate output if strict filtering is required.',
            ),
        ).or('null'),
        'excludeSections?': type(
          type("'header' | 'navigation' | 'banner' | 'body' | 'sidebar' | 'footer' | 'metadata'")
            .array()
            .describe(
              'Exclude content classified into these semantic page sections. Section classification is best-effort.',
            ),
        ).or('null'),
      }).describe(
        'Advanced options for controlling text extraction. Use this when you need to limit text length or include HTML structure. Set `maxAgeHours: 0` to apply `includeHtmlTags`, `verbosity`, and section filters to freshly fetched content.',
      ),
    )
    .describe('Text extraction options for each result.'),
  'highlights?': type(
    type('boolean').describe(
      'If true, returns highlights with default settings. If false, disables highlights.',
    ),
  )
    .or(
      type({
        'query?': type(
          type('string').describe('Custom query that guides which highlights the LLM picks.'),
        ).or('null'),
        'verbosity?': type(
          type("'low' | 'medium' | 'high'").describe(
            'Preset highlight length: `low`, `medium`, and `high` allocate progressively larger token budgets for the returned highlights. With highlights.dynamic, the preset sets a single shared budget across the whole result set instead of a per-URL budget. Exact budgets are tuned by Exa and may change. Not compatible with maxCharacters or numSentences. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `verbosity` without it are rejected.',
          ),
        ).or('null'),
        'dynamic?': type(
          type('boolean').describe(
            'Enable Dynamic Highlights (research preview): considers all results together and allocates a single shared context budget across the result set instead of a per-document budget. Not compatible with maxCharacters. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `dynamic` without it are rejected.',
          ),
        ).or('null'),
        'maxCharacters?': type(
          type('number.integer >= 1 & number.integer <= 1000000').describe(
            'Maximum number of characters to return for highlights. Controls the total length of highlight text returned per URL. Not compatible with highlights.dynamic.',
          ),
        ).or('null'),
        'numSentences?': type(
          type('number.integer >= 1').describe(
            'Deprecated. Use `maxCharacters` instead. Currently mapped to a character budget of about 1333 characters per sentence. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
          ),
        ).or('null'),
        'highlightsPerUrl?': type(
          type('number.integer >= 1').describe(
            'Deprecated. Currently ignored. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
          ),
        ).or('null'),
      }).describe(
        'Advanced options for steering highlight extraction. Pass highlights: true for the highest-quality default; supply this object only when you need to guide selection with your own query.',
      ),
    )
    .describe('Text snippets the LLM identifies as most relevant from each page.'),
  'summary?': type('boolean')
    .or(SummaryWithMaxTokensOptionsSchema)
    .describe(
      'Return an LLM-generated summary. Pass `true` for defaults, or an object with `query`.',
    ),
  'extras?': type({
    'links?': type(
      type('number.integer >= 0 & number.integer <= 1000').describe(
        'Number of URLs to return from each webpage.',
      ),
    ).or('null'),
    'imageLinks?': type(
      type('number.integer >= 0 & number.integer <= 1000').describe(
        'Number of images to return for each result.',
      ),
    ).or('null'),
    'richImageLinks?': type(
      type('number.integer >= 0 & number.integer <= 1000').describe(
        'Number of rich image links to return for each result.',
      ),
    ).or('null'),
    'richLinks?': type(
      type('number.integer >= 0 & number.integer <= 1000').describe(
        'Deprecated. Number of rich links to return for each result.',
      ),
    ).or('null'),
    'codeBlocks?': type(
      type('number.integer >= 0 & number.integer <= 1000').describe(
        'Deprecated. Number of code blocks to return for each result.',
      ),
    ).or('null'),
  }).describe('Extra parameters to pass.'),
  'livecrawl?': type("'never' | 'always' | 'fallback' | 'preferred' | 'auto'").describe(
    'Crawl strategy for fetching page content',
  ),
  'livecrawlTimeout?': type('number.integer > 0 & number.integer <= 90000').describe(
    'The timeout for livecrawling in milliseconds.',
  ),
  'maxAgeHours?': type('number.integer >= -1 & number.integer <= 720').describe(
    'Maximum age of cached content, in hours, up to 720. Cached content younger than this is used, and older pages are fetched fresh. `0` always fetches fresh content and `-1` always uses the cache. When omitted, cached content is used when available and pages without it are fetched live.',
  ),
  'filterEmptyResults?': type('boolean').describe('Filter out results with no content'),
  'subpages?': type('number.integer >= 0 & number.integer <= 100').describe(
    'The number of subpages to crawl. The actual number crawled may be limited by system constraints.',
  ),
  'subpageTarget?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  )
    .or(
      type(
        type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        ).array(),
      ).and(type('0 <= unknown[] <= 100')),
    )
    .describe(
      'Term to find specific subpages of search results. Can be a single string or an array of strings.',
    ),
  'context?': type(
    type('boolean').describe(
      'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
    ),
  )
    .or(
      type({
        'maxCharacters?': type('number.integer >= 1 & number.integer <= 1000000').describe(
          'Maximum character limit for the context string.',
        ),
      }).describe(
        'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
      ),
    )
    .describe(
      'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
    ),
}).describe('Content extraction options applied to each search result. All fields are optional.')

export type SearchMonitorContents = typeof SearchMonitorContentsSchema.infer

export const SearchMonitorSearchSchema = type({
  query: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The query string for the search.'),
  'numResults?': type('number.integer >= 1 & number.integer <= 100').describe(
    'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
  ),
  'includeDomains?': type('string[]').describe('Restrict search results to these domains.'),
  'excludeDomains?': type('string[]').describe('Exclude these domains from search results.'),
  'contents?': SearchMonitorContentsSchema,
})

export type SearchMonitorSearch = typeof SearchMonitorSearchSchema.infer

export const SearchMonitorTriggerSchema = type({
  type: type("'interval'").describe('The type of trigger. Currently only `interval` is supported.'),
  period: type('string').describe(
    'A duration string specifying how often the monitor runs (e.g., "1h", "6h", "1d", "7d"). Single-unit only. Minimum interval is 1 hour. The schedule is anchored to the monitor\'s creation time (e.g., a daily monitor created at 2:30 PM runs daily around 2:30 PM).',
  ),
})

export type SearchMonitorTrigger = typeof SearchMonitorTriggerSchema.infer

export const SearchMonitorOutputSchemaSchema = type(
  type(type(OutputSchemaTextSchema).and({ type: "'text'" }))
    .or(type(OutputSchemaObjectSchema).and({ type: "'object'" }))
    .describe(
      'JSON schema for synthesized output. Supported root types are "text" and "object". When provided, the response includes an output object whose content matches this schema. Works with every search type and adds about 2 seconds of synthesis latency on top of the selected search type. Object schemas are limited to 10 properties in total (nested and array items properties count toward the limit) and 2 levels of nesting, and every array must define items.',
    ),
)
  .or('null')
  .describe(
    'Controls the format of the run output. Defaults to `{ "type": "text" }` if not specified. When `type` is `"text"`, the output is a plain text summary. When `type` is `"object"`, the output is structured JSON. If no `properties` are specified with `"object"` type, a schema is inferred automatically; otherwise the output adheres to the provided schema.',
  )

export type SearchMonitorOutputSchema = typeof SearchMonitorOutputSchemaSchema.infer

export const SearchMonitorWebhookSchema = type({
  url: type('string.url').describe(
    'The HTTPS URL to receive webhook events. Must not point to localhost or private IP ranges.',
  ),
  'events?': type(
    "'monitor.created' | 'monitor.updated' | 'monitor.deleted' | 'monitor.run.created' | 'monitor.run.completed'",
  )
    .array()
    .describe('Which events to subscribe to. Defaults to all events if not specified.'),
})

export type SearchMonitorWebhook = typeof SearchMonitorWebhookSchema.infer

export const CreateSearchMonitorParametersSchema = type({
  'name?': type('string').describe('An optional name for the monitor'),
  search: SearchMonitorSearchSchema,
  'trigger?': SearchMonitorTriggerSchema,
  'outputSchema?': SearchMonitorOutputSchemaSchema,
  'metadata?': type({ '[string]': 'string' }).describe(
    'Optional key-value metadata. Echoed back in webhook deliveries so you can route updates to systems like Slack.',
  ),
  webhook: SearchMonitorWebhookSchema,
})

export type CreateSearchMonitorParameters = typeof CreateSearchMonitorParametersSchema.infer

export const BatchMonitorsRequestSchema = type({
  action: type("'delete' | 'pause' | 'unpause'").describe(
    'The action to perform on matching monitors. `delete` permanently removes them, `pause` sets their status to paused, and `unpause` sets their status to active.',
  ),
  filter: type({
    'name?': type('string')
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
      .describe('Filter by name (case-insensitive substring match)'),
    'status?': type("'active' | 'paused' | 'disabled'").describe('Filter by monitor status'),
    'metadata?': type({
      '[string]': type('string').narrow(
        (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
      ),
    }).describe('Filter by metadata key-value pairs (exact match, AND semantics)'),
  }).describe('At least one filter field must be provided to prevent accidental bulk operations.'),
  'dry_run?': type('boolean').describe(
    'When `true`, returns the monitors that would be affected without performing the action. Defaults to `true`.',
  ),
  'limit?': type('number.integer >= 1 & number.integer <= 500').describe(
    'Maximum number of monitors to process in a single request. Defaults to 50, maximum 500.',
  ),
})

export type BatchMonitorsRequest = typeof BatchMonitorsRequestSchema.infer

export const UpdateSearchMonitorParametersSchema = type({
  'name?': type('string | null').describe('Update the monitor name'),
  'status?': type("'active' | 'paused'").describe(
    'Update the monitor status (can only set to `active` or `paused`)',
  ),
  'search?': type({
    'query?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe('The query string for the search.'),
    'numResults?': type('number.integer >= 1 & number.integer <= 100').describe(
      'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
    ),
    'includeDomains?': type('string[]').describe('Restrict search results to these domains.'),
    'excludeDomains?': type('string[]').describe('Exclude these domains from search results.'),
    'contents?': SearchMonitorContentsSchema,
  }).describe('Partial search params to merge. All fields are optional for updates.'),
  'trigger?': type(
    type({
      'type?': type("'interval'").describe(
        'The type of trigger. Currently only `interval` is supported.',
      ),
      'period?': type('string').describe(
        'A duration string specifying how often the monitor runs (e.g., "1h", "6h", "1d", "7d"). Single-unit only. Minimum interval is 1 hour.',
      ),
    }),
  )
    .or('null')
    .describe('Update the schedule. Set to null to remove the schedule.'),
  'outputSchema?': SearchMonitorOutputSchemaSchema,
  'metadata?': type(
    type({ '[string]': 'string' }).describe(
      'Caller-provided key-value metadata for your own tracking.',
    ),
  )
    .or('null')
    .describe(
      'Update metadata. Set to null to remove. Echoed back in webhook deliveries so you can route updates to systems like Slack.',
    ),
  'webhook?': type({
    'url?': type('string.url').describe(
      'The HTTPS URL to receive webhook events. Must not point to localhost or private IP ranges.',
    ),
    'events?': type(
      "'monitor.created' | 'monitor.updated' | 'monitor.deleted' | 'monitor.run.created' | 'monitor.run.completed'",
    )
      .array()
      .describe('Which events to subscribe to. Defaults to all events if not specified.'),
  }).describe('Partial webhook params to merge. All fields are optional for updates.'),
})

export type UpdateSearchMonitorParameters = typeof UpdateSearchMonitorParametersSchema.infer

export const AgentEffortSchema = type(
  "'minimal' | 'low' | 'medium' | 'high' | 'xhigh' | 'auto' | 'ultra'",
).describe(
  'Cost and reasoning effort preference for the run. `auto` lets Exa choose the appropriate effort. `ultra` is the highest-effort tier for work where completeness and thoroughness matter more than latency or cost, including large list building, deep multi-source research, and criteria that are hard to verify.',
)

export type AgentEffort = typeof AgentEffortSchema.infer

export const AgentRunIdSchema = type('string')
  .and(/^[A-Za-z0-9_.:-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
  .describe('Agent run ID. New run IDs are returned with the `agent_run_` prefix.')

export type AgentRunId = typeof AgentRunIdSchema.infer

export const AgentDataSourceProviderSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .describe(
    'Identifier of an Exa Connect data provider, such as `fiber` or `financial_datasets`. A team can use the self-serve providers and any provider enabled for it; requesting any other provider returns a 400.',
  )

export type AgentDataSourceProvider = typeof AgentDataSourceProviderSchema.infer

export const AgentDataSourceSchema = type({
  provider: AgentDataSourceProviderSchema.describe(
    'Exa Connect data provider to enable for the run. All provider tools are available by default.',
  ),
})

export type AgentDataSource = typeof AgentDataSourceSchema.infer

export const AgentBudgetSchema = type({
  'maxCostDollars?': type('number').describe(
    'Maximum amount this run can spend in US dollars. Accepts $1–$100 and applies only to `auto` and `ultra`; when omitted, the default cap is $5 for `auto` and $20 for `ultra`.',
  ),
  'maxDurationSeconds?': type('number.integer').describe(
    'Soft wall-clock ceiling for the run in seconds. Accepts 300–10,800 (5 minutes to 3 hours) and applies only to `ultra`. As the run approaches the limit, the agent stops starting new work and returns what it has found with `stopReason: "time_limit_reached"`.',
  ),
}).describe(
  'Optional per-run spending and duration limits for the metered `auto` and `ultra` efforts. Runs that finish early may cost less than the limit.',
)

export type AgentBudget = typeof AgentBudgetSchema.infer

export const CreateAgentRunRequestSchema = type({
  query: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Natural-language question or instructions for the request.'),
  'systemPrompt?': type('string').describe(
    'Additional instructions that guide generated output or agent behavior. Use this for source preferences, novelty constraints, duplication constraints, or other behavior guidance.',
  ),
  'effort?': AgentEffortSchema,
  'input?': type({
    'data?': type(type({ '[string]': JsonValueSchema }).describe('A JSON object record.'))
      .array()
      .describe('Records the agent should process or enrich.'),
    'exclusion?': type(type({ '[string]': JsonValueSchema }).describe('A JSON object record.'))
      .array()
      .describe('Records or entities the agent should avoid returning.'),
  }).describe('Records to process and records or entities to exclude from the answer.'),
  'outputSchema?': type(
    type({ '[string]': JsonValueSchema }).describe(
      'JSON Schema for validated structured output in `output.structured`. Fields unsupported by evidence may be returned as `null`. Supports draft-07, 2019-09, and 2020-12 via `$schema`.',
    ),
  ).or('null'),
  'previousRunId?': AgentRunIdSchema.describe(
    'Completed run ID to continue from. Must belong to the same team.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Caller-provided metadata stored with the run.',
  ),
  'dataSources?': type(type(AgentDataSourceSchema).array())
    .and(type('unknown[] <= 5'))
    .describe(
      "Exa Connect data providers to enable for the run. Each entry enables all of that provider's tools.",
    ),
  'budget?': AgentBudgetSchema,
  'userIdentifier?': type(
    type('string')
      .and(/^[A-Za-z0-9_-]+$/)
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  )
    .or('null')
    .describe(
      'An opaque ID your platform assigns to the end user this request is made for, such as a UUID. Lets Exa attribute usage to that end user rather than your whole team. Must not contain personal information such as an email address, phone number, username, or name. Hash such values before sending them. 1 to 64 characters: letters, digits, underscores, and hyphens. Retained even when your team has Zero Data Retention enabled. Does not affect results.',
    ),
})

export type CreateAgentRunRequest = typeof CreateAgentRunRequestSchema.infer

export const BatchRequestItemSchema = type({
  customId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'Your unique handle for this request; keys the result and must be unique in the batch.',
    ),
  method: type("'POST'").describe('HTTP method of the batched request. POST-only in v1.'),
  url: type("'/search' | '/agent/runs'").describe('Target API route for the request.'),
  body: type({ '[string]': JsonValueSchema }).describe(
    'Request body for the target route. Must be a JSON object; `stream: true` is not allowed.',
  ),
})

export type BatchRequestItem = typeof BatchRequestItemSchema.infer

export const CreateBatchRequestSchema = type({
  requests: type(type(BatchRequestItemSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The requests to enqueue. Each `customId` must be unique within the batch.'),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Caller-provided metadata stored with the batch.',
  ),
})

export type CreateBatchRequest = typeof CreateBatchRequestSchema.infer

export const AnswerStreamTextDeltaChunkSchema = type({
  choices: type(
    type({
      index: type('number.integer >= 0').describe('Index of this streamed choice.'),
      delta: type({ 'role?': "'assistant'", 'content?': 'string', 'refusal?': 'string | null' })
        .narrow((data) =>
          Object.entries(data).every(
            ([key, value]) =>
              ['role', 'content', 'refusal'].includes(key) || JsonValueSchema.allows(value),
          ),
        )
        .describe('Incremental answer content emitted by the model.'),
      'finish_reason?': type('string | null').describe(
        'Reason this streamed choice finished, when present.',
      ),
    }).narrow((data) =>
      Object.entries(data).every(
        ([key, value]) =>
          ['index', 'delta', 'finish_reason'].includes(key) || JsonValueSchema.allows(value),
      ),
    ),
  )
    .array()
    .describe('Streamed completion choices in the OpenAI chat completions format.'),
}).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) => ['choices'].includes(key) || JsonValueSchema.allows(value),
  ),
)

export type AnswerStreamTextDeltaChunk = typeof AnswerStreamTextDeltaChunkSchema.infer

export const SearchCompanyEntityOutputSchema = type({
  id: type('string').describe('Stable company entity identifier.'),
  type: type("'company'").describe('Entity discriminator.'),
  version: type('number.integer >= 1').describe('Entity schema version.'),
  properties: type({
    name: type('string | null').describe('Company name.'),
    foundedYear: type('number.integer | null').describe('Year the company was founded.'),
    description: type('string | null').describe('Short company description.'),
    workforce: type(
      type({
        total: type('number | null').describe('Total estimated employee count.'),
        '+': 'reject',
      }),
    )
      .or('null')
      .describe('Company workforce information.'),
    headquarters: type(
      type({
        address: type('string | null').describe('Company headquarters street address.'),
        city: type('string | null').describe('Company headquarters city.'),
        postalCode: type('string | null').describe('Company headquarters postal code.'),
        country: type('string | null').describe('Company headquarters country.'),
        '+': 'reject',
      }),
    )
      .or('null')
      .describe('Company headquarters information.'),
    financials: type(
      type({
        revenueAnnual: type('number | null').describe('Estimated annual revenue in USD.'),
        fundingTotal: type('number | null').describe('Total funding raised in USD.'),
        fundingLatestRound: type(
          type({
            name: type('string | null').describe('Funding round name.'),
            date: type('string | null').describe('Funding round date.'),
            amount: type('number | null').describe('Funding round amount in USD.'),
            '+': 'reject',
          }),
        )
          .or('null')
          .describe('Most recent funding round, when available.'),
        '+': 'reject',
      }),
    )
      .or('null')
      .describe('Company financial information.'),
    webTraffic: type(
      type({
        visitsMonthly: type('number | null').describe('Estimated monthly website visits.'),
        countryRank: type('number.integer | null').describe(
          "Estimated website traffic rank within the company's primary country.",
        ),
        avgDurationSeconds: type('number | null').describe(
          'Estimated average visit duration, in seconds.',
        ),
        history: type(
          type({
            value: type('number').describe('Estimated monthly visits for this period.'),
            dateFrom: type('string').describe('Start month for this value, formatted as YYYY-MM.'),
            dateTo: type('string').describe('End month for this value, formatted as YYYY-MM.'),
            '+': 'reject',
          }),
        )
          .array()
          .describe('Historical monthly website visits.'),
        '+': 'reject',
      }),
    )
      .or('null')
      .describe('Company web traffic information.'),
    research: type(
      type({
        worksCount: type('number.integer | null').describe(
          'Number of works with an affiliated author.',
        ),
        citationCount: type('number.integer | null').describe('Lifetime citation count.'),
        areas: type('string[]').describe('Ranked research areas, most active first.'),
        notableWorks: type(
          type({
            title: type('string | null').describe('Publication title.'),
            year: type('number.integer | null').describe('Publication year.'),
            venue: type('string | null').describe('Publication venue.'),
            citationCount: type('number.integer | null').describe(
              'Number of works citing this publication.',
            ),
            doi: type('string | null').describe('Digital Object Identifier.'),
            id: type('string | null').describe(
              'Resolved publication entity identifier, when available.',
            ),
            type: type(
              "'article' | 'book' | 'book-chapter' | 'dataset' | 'dissertation' | 'preprint' | 'report' | 'review' | null",
            ).describe('Publication type.'),
            '+': 'reject',
          }),
        )
          .array()
          .describe('Most-cited notable works.'),
        topResearchers: type(
          type({
            person: type(
              type({
                name: type('string | null').describe('Referenced person name.'),
                id: type('string | null').describe('Referenced person entity identifier.'),
                '+': 'reject',
              }),
            )
              .or('null')
              .describe('Referenced researcher.'),
            worksCount: type('number.integer | null').describe(
              'Number of works produced at the organization.',
            ),
            citationCount: type('number.integer | null').describe(
              'Number of citations for works produced at the organization.',
            ),
            '+': 'reject',
          }),
        )
          .array()
          .describe('Researchers ordered by works produced at the organization.'),
        '+': 'reject',
      }),
    )
      .or('null')
      .describe('Company research information.'),
    '+': 'reject',
  }).describe('Company-specific entity fields.'),
  '+': 'reject',
})

export type SearchCompanyEntityOutput = typeof SearchCompanyEntityOutputSchema.infer

export const SearchPersonEntityOutputSchema = type({
  id: type('string').describe('Stable person entity identifier.'),
  type: type("'person'").describe('Entity discriminator.'),
  version: type('number.integer >= 1').describe('Entity schema version.'),
  properties: type({
    name: type('string | null').describe('Person name.'),
    firstName: type('string | null').describe('Person first name.'),
    lastName: type('string | null').describe('Person last name.'),
    location: type('string | null').describe('Person location.'),
    workHistory: type(
      type({
        title: type('string | null').describe('Role title.'),
        location: type('string | null').describe('Role location.'),
        dates: type(
          type({
            from: type('string | null').describe('Start date for the date range.'),
            to: type('string | null').describe('End date for the date range.'),
            '+': 'reject',
          }),
        )
          .or('null')
          .describe('Role date range.'),
        company: type(
          type({
            id: type('string | null').describe('Referenced company identifier.'),
            name: type('string | null').describe('Referenced company name.'),
            '+': 'reject',
          }),
        )
          .or('null')
          .describe('Company for this role.'),
        '+': 'reject',
      }),
    )
      .array()
      .describe('Known professional roles for this person.'),
    educationHistory: type(
      type({
        degree: type('string | null').describe('Degree or credential.'),
        dates: type(
          type({
            from: type('string | null').describe('Start date for the date range.'),
            to: type('string | null').describe('End date for the date range.'),
            '+': 'reject',
          }),
        )
          .or('null')
          .describe('Education date range.'),
        institution: type(
          type({
            id: type('string | null').describe('Referenced institution identifier.'),
            name: type('string | null').describe('Referenced institution name.'),
            '+': 'reject',
          }),
        )
          .or('null')
          .describe('Education institution.'),
        '+': 'reject',
      }),
    )
      .array()
      .describe('Known education history for this person.'),
    research: type(
      type({
        worksCount: type('number.integer | null').describe('Lifetime number of works.'),
        citationCount: type('number.integer | null').describe('Lifetime citation count.'),
        hIndex: type('number.integer | null').describe('Research h-index.'),
        firstPublicationYear: type('number.integer | null').describe(
          'Year of the first publication.',
        ),
        latestPublicationYear: type('number.integer | null').describe(
          'Year of the latest publication.',
        ),
        areas: type('string[]').describe('Ranked research areas, most active first.'),
        notableWorks: type(
          type({
            title: type('string | null').describe('Publication title.'),
            year: type('number.integer | null').describe('Publication year.'),
            venue: type('string | null').describe('Publication venue.'),
            citationCount: type('number.integer | null').describe(
              'Number of works citing this publication.',
            ),
            doi: type('string | null').describe('Digital Object Identifier.'),
            id: type('string | null').describe(
              'Resolved publication entity identifier, when available.',
            ),
            type: type(
              "'article' | 'book' | 'book-chapter' | 'dataset' | 'dissertation' | 'preprint' | 'report' | 'review' | null",
            ).describe('Publication type.'),
            '+': 'reject',
          }),
        )
          .array()
          .describe('Most-cited notable works.'),
        '+': 'reject',
      }),
    )
      .or('null')
      .describe('Person research information.'),
    '+': 'reject',
  }).describe('Person-specific entity fields.'),
  '+': 'reject',
})

export type SearchPersonEntityOutput = typeof SearchPersonEntityOutputSchema.infer

export const SearchPublicationEntityOutputSchema = type({
  id: type('string').describe('Stable publication entity identifier.'),
  type: type("'publication'").describe('Entity discriminator.'),
  version: type('number.integer >= 1').describe('Entity schema version.'),
  properties: type({
    title: type('string | null').describe('Publication title.'),
    year: type('number.integer | null').describe('Publication year.'),
    date: type('string | null').describe('Publication date.'),
    type: type(
      "'article' | 'book' | 'book-chapter' | 'dataset' | 'dissertation' | 'preprint' | 'report' | 'review' | null",
    ).describe('Publication type.'),
    language: type('string | null').describe('Publication language.'),
    citationCount: type('number.integer | null').describe(
      'Number of works citing this publication (incoming references).',
    ),
    authors: type(
      type({
        name: type('string | null').describe('Author display name.'),
        id: type('string | null').describe('Resolved person entity identifier, when available.'),
        '+': 'reject',
      }),
    )
      .array()
      .describe('Ordered list of authors.'),
    referenceCount: type('number.integer | null').describe(
      'Number of works this publication cites (outgoing references).',
    ),
    abstract: type('string | null').describe('Publication abstract text.'),
    doi: type('string | null').describe('Bare DOI identifier (e.g. 10.1234/abcd).'),
    '+': 'reject',
  }).describe('Publication-specific entity fields.'),
  '+': 'reject',
})

export type SearchPublicationEntityOutput = typeof SearchPublicationEntityOutputSchema.infer

export const SearchResultOutputSchema = type({
  title: type('string').describe('The title of the search result.'),
  url: type('string.url').describe('The URL of the search result.'),
  'publishedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.'),
  'author?': type('string | null').describe('If available, the author of the content.'),
  'id?': type('string').describe(
    'The temporary ID for the document. Useful for the /contents endpoint.',
  ),
  'image?': type('string.url').describe(
    'The URL of an image associated with the search result, if available.',
  ),
  'favicon?': type('string.url').describe("The URL of the favicon for the search result's domain."),
  'text?': type('string').describe('The full content text of the search result.'),
  'highlights?': type('string[]').describe(
    'Array of highlights extracted from the search result content.',
  ),
  'highlightScores?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe('Array of cosine similarity scores for each highlighted snippet.'),
  'summary?': type('string').describe('Summary of the webpage.'),
  'subpages?': type(
    type({
      title: type('string').describe('The title of the search result.'),
      url: type('string.url').describe('The URL of the search result.'),
      'publishedDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
      ),
      'author?': type('string | null').describe('If available, the author of the content.'),
      'id?': type('string').describe(
        'The temporary ID for the document. Useful for the /contents endpoint.',
      ),
      'image?': type('string.url').describe(
        'The URL of an image associated with the search result, if available.',
      ),
      'favicon?': type('string.url').describe(
        "The URL of the favicon for the search result's domain.",
      ),
      '+': 'reject',
    }),
  )
    .array()
    .describe('Array of subpages for the search result.'),
  'entities?': type(
    type(
      type(type(SearchCompanyEntityOutputSchema).and({ type: "'company'" })).or(
        type(SearchPersonEntityOutputSchema).and({ type: "'person'" }),
      ),
    ).or(type(SearchPublicationEntityOutputSchema).and({ type: "'publication'" })),
  )
    .array()
    .describe(
      'Structured entity data for company, person, publication, or product search results. Returned for supported entity-backed categories and for product listing pages.',
    ),
  'extras?': type({
    'links?': type('string[]').describe('Array of links from the search result.'),
    'imageLinks?': type('string[]').describe('Array of image URLs from the search result.'),
    'richImageLinks?': type(
      type({
        url: type('string').describe('The URL of the image.'),
        'alt?': type('string').describe('The alt text of the image, when the page provides one.'),
        '+': 'reject',
      }),
    )
      .array()
      .describe('Array of images with their alt text, in the order the images appear on the page.'),
    'richLinks?': type(
      type({
        url: type('string').describe('The URL of the link.'),
        'anchor?': type('string').describe(
          'The anchor text of the link, when the page provides one.',
        ),
        '+': 'reject',
      }),
    )
      .array()
      .describe('Array of links with their anchor text, in the order they appear on the page.'),
    'codeBlocks?': type(
      type({
        text: type('string').describe('The contents of the code block.'),
        source: type('string').describe('The language the code block is annotated with, if any.'),
        '+': 'reject',
      }),
    )
      .array()
      .describe('Array of code blocks from the search result.'),
    '+': 'reject',
  }).describe(
    'Results from extras. Each field is returned only when requested via contents.extras.',
  ),
  '+': 'reject',
})

export type SearchResultOutput = typeof SearchResultOutputSchema.infer

export const CostDollarsOutputSchema = type({
  'total?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Estimated total dollar cost for the completed request. This response value is not an invoice record.',
    ),
  'search?': type({
    'neural?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe('Cost of neural search operations.'),
    'keyword?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe('Cost of keyword search operations.'),
    '+': 'reject',
  }).describe(
    'Estimated search cost by retrieval mode. Some search types report their cost only in `total`.',
  ),
  'summary?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Cost of synthesized summary generation for search requests.'),
  'contents?': type({
    'text?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe('Cost of text extraction.'),
    'highlights?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe('Cost of highlight extraction.'),
    'summary?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe('Cost of per-result summary generation.'),
    '+': 'reject',
  }).describe(
    'Estimated cost breakdown for standalone content retrieval (text, highlights, and summaries billed outside the bundled search price).',
  ),
  '+': 'reject',
}).describe('Estimated dollar cost of the request. Which fields appear depends on the endpoint.')

export type CostDollarsOutput = typeof CostDollarsOutputSchema.infer

export const SearchWarningOutputSchema = type({
  code: type('string').describe(
    'Machine-readable warning code, UPPER_SNAKE. `IGNORED_FIELD`: the field at `path` is accepted and has no effect. Codes are an open set: tolerate codes you do not recognize.',
  ),
  path: type('string').describe('JSON Pointer to the request field the warning is about.'),
  message: type('string').describe(
    'Human-readable and complete on its own: what to change in the request.',
  ),
  '+': 'reject',
}).describe(
  'A note about the request itself, for whoever maintains the code that builds it. Log it; do not pass it to a model. A warning never changes the status code or the results.',
)

export type SearchWarningOutput = typeof SearchWarningOutputSchema.infer

export const SearchNoticeOutputSchema = type({
  code: type('string').describe(
    'Machine-readable notice code, UPPER_SNAKE. `RESTRICTIONS_RELAXED`: the `site:` or exact-phrase restrictions written in the query matched nothing, so the results come from a search with them removed; filters set in the request body were kept. Codes are an open set: tolerate codes you do not recognize.',
  ),
  path: type('string').describe('JSON Pointer to the request field the notice is about.'),
  message: type('string').describe(
    'Human-readable and complete on its own; written to be shown to a model.',
  ),
  'details?': type({ '[string]': 'unknown' }).describe(
    'Optional extra context for a harness or model. An open object: no schema is promised for its keys, and it never carries information that `message` lacks.',
  ),
  '+': 'reject',
}).describe(
  'A note about how the results were produced, written to be passed to a model with the results.',
)

export type SearchNoticeOutput = typeof SearchNoticeOutputSchema.infer

export const SearchSynthesisOutputOutputSchema = type({
  content: type('string')
    .or(type({ '[string]': JsonValueSchema }))
    .describe('Synthesized content. String by default, or object when outputSchema is provided.'),
  grounding: type(
    type({
      field: type('string').describe(
        'Field path in output.content, for example content or companies[0].funding.',
      ),
      citations: type(
        type({
          url: type('string.url').describe('Source URL.'),
          title: type('string').describe('Source title.'),
          '+': 'reject',
        }),
      )
        .array()
        .describe('Sources supporting this output field.'),
      confidence: type("'low' | 'medium' | 'high'").describe(
        'Model-reported reliability for this field.',
      ),
      '+': 'reject',
    }),
  )
    .array()
    .describe('Field-level grounding for synthesized output.'),
  '+': 'reject',
}).describe('Synthesized output. Returned when outputSchema is provided.')

export type SearchSynthesisOutputOutput = typeof SearchSynthesisOutputOutputSchema.infer

export const SearchSynthesisResponseSchema = type({
  'requestId?': type('string').describe('Unique identifier for the request.'),
  results: type(SearchResultOutputSchema)
    .array()
    .describe('A list of search results containing title, URL, published date, and author.'),
  'costDollars?': CostDollarsOutputSchema,
  'searchTime?': type('number').describe(
    'Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency.',
  ),
  'warnings?': type(SearchWarningOutputSchema)
    .array()
    .describe(
      'Warnings about the request, such as a field that has no effect. Log them; do not pass them to a model. Omitted when there are none.',
    ),
  'notices?': type(SearchNoticeOutputSchema)
    .array()
    .describe(
      'Notices about how the results were produced. Pass them to your model with the results. Omitted when there are none.',
    ),
  output: SearchSynthesisOutputOutputSchema,
  'resolvedSearchType?': type('string').describe(
    'Deprecated. May be an empty string. Do not branch on this value.',
  ),
  'context?': type('string').describe(
    'Deprecated. Use `results[].highlights` or `results[].text` instead. Combined context string from search results.',
  ),
  '+': 'reject',
})

export type SearchSynthesisResponse = typeof SearchSynthesisResponseSchema.infer

export const SearchResultsResponseSchema = type({
  'requestId?': type('string').describe('Unique identifier for the request.'),
  results: type(SearchResultOutputSchema)
    .array()
    .describe('A list of search results containing title, URL, published date, and author.'),
  'costDollars?': CostDollarsOutputSchema,
  'searchTime?': type('number').describe(
    'Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency.',
  ),
  'warnings?': type(SearchWarningOutputSchema)
    .array()
    .describe(
      'Warnings about the request, such as a field that has no effect. Log them; do not pass them to a model. Omitted when there are none.',
    ),
  'notices?': type(SearchNoticeOutputSchema)
    .array()
    .describe(
      'Notices about how the results were produced. Pass them to your model with the results. Omitted when there are none.',
    ),
  'resolvedSearchType?': type('string').describe(
    'Deprecated. May be an empty string. Do not branch on this value.',
  ),
  'context?': type('string').describe(
    'Deprecated. Use `results[].highlights` or `results[].text` instead. Combined context string from search results.',
  ),
  '+': 'reject',
})

export type SearchResultsResponse = typeof SearchResultsResponseSchema.infer

export const SearchResponseSchema = type(SearchSynthesisResponseSchema).or(
  SearchResultsResponseSchema,
)

export type SearchResponse = typeof SearchResponseSchema.infer

export const ErrorResponseSchema = type({
  requestId: type('string').describe('Unique identifier for the request.'),
  error: type('string').describe('Human-readable message describing the error.'),
  tag: type('string').describe(
    "Machine-readable error tag identifying the failure. The set of tags is open-ended: new tags may be added at any time, so treat unrecognized tags as a generic error of the response's HTTP status. Known tags are listed as examples.",
  ),
  '+': 'reject',
}).describe('Standard error envelope returned by the Exa API for failed requests.')

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const X402PaymentChallengeSchema = type({
  requestId: type('string').describe('Unique identifier for the request.'),
  error: type('string').describe('Human-readable message describing the error.'),
  tag: type('string').describe(
    "Machine-readable error tag identifying the failure. The set of tags is open-ended: new tags may be added at any time, so treat unrecognized tags as a generic error of the response's HTTP status. Known tags are listed as examples.",
  ),
  x402Version: type('number').describe(
    'Version of the x402 protocol used to build this challenge.',
  ),
  resource: type({
    url: type('string').describe('URL of the priced resource being requested.'),
    description: type('string').describe('Human-readable resource description.'),
    mimeType: type('string').describe('MIME type of the priced resource.'),
    '+': 'reject',
  }).describe('The priced resource this challenge applies to.'),
  accepts: type(
    type({ '[string]': 'unknown' }).describe(
      'An accepted x402 payment requirement (scheme, network, amount, payTo, asset, maxTimeoutSeconds, and scheme-specific `extra` fields).',
    ),
  )
    .array()
    .describe('Payment requirements the server accepts, one per supported rail.'),
  'extensions?': type({ '[string]': 'unknown' }).describe(
    'Optional x402 protocol extensions (e.g. Bazaar or AgentKit discovery metadata).',
  ),
  '+': 'reject',
}).describe(
  'x402 payment challenge: the standard error envelope extended with x402 payment metadata.',
)

export type X402PaymentChallenge = typeof X402PaymentChallengeSchema.infer

export const ContentsResponseSchema = type({
  'requestId?': type('string').describe('Unique identifier for the request.'),
  'results?': type(SearchResultOutputSchema).array(),
  'statuses?': type(
    type({
      id: type('string').describe('The URL or document ID that was requested.'),
      status: type("'success' | 'error'").describe('Status of the content fetch operation.'),
      'source?': type("'cached' | 'crawled'").describe(
        'Where the returned content was sourced from.',
      ),
      'error?': type(
        type({
          'tag?': type('string').describe('Specific error type.'),
          'httpStatusCode?': type('number.integer >= 100 & number.integer <= 599 | null').describe(
            'The corresponding HTTP status code.',
          ),
          '+': 'reject',
        }),
      )
        .or('null')
        .describe('Error details, only present when status is "error".'),
      '+': 'reject',
    }),
  )
    .array()
    .describe('Status information for each requested URL or document ID.'),
  'costDollars?': CostDollarsOutputSchema,
  'searchTime?': type('number').describe(
    'Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency.',
  ),
  'context?': type('string').describe(
    'Deprecated. Use `results[].highlights` or `results[].text` instead. Combined context string from search results.',
  ),
  '+': 'reject',
})

export type ContentsResponse = typeof ContentsResponseSchema.infer

export const AnswerResponseSchema = type({
  'requestId?': type('string').describe('Unique identifier for the request.'),
  answer: type('string')
    .or(type({ '[string]': JsonValueSchema }))
    .describe(
      'The generated answer based on search results. Returns a string by default, or a structured object matching the provided outputSchema.',
    ),
  'citations?': type(
    type({
      title: type('string').describe('The title of the search result.'),
      url: type('string.url').describe('The URL of the search result.'),
      'publishedDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
      ),
      'author?': type('string | null').describe('If available, the author of the content.'),
      'id?': type('string').describe(
        'The temporary ID for the document. Useful for the /contents endpoint.',
      ),
      'image?': type('string.url').describe(
        'The URL of an image associated with the search result, if available.',
      ),
      'favicon?': type('string.url').describe(
        "The URL of the favicon for the search result's domain.",
      ),
      'text?': type('string').describe(
        'The full text content of each source. Only present when text contents are requested.',
      ),
      '+': 'reject',
    }),
  )
    .array()
    .describe('Search results used to generate the answer.'),
  'costDollars?': CostDollarsOutputSchema,
  '+': 'reject',
})

export type AnswerResponse = typeof AnswerResponseSchema.infer

export const FindSimilarResultSchema = type({
  title: type('string').describe('The title of the search result.'),
  url: type('string.url').describe('The URL of the search result.'),
  'publishedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.'),
  'author?': type('string | null').describe('If available, the author of the content.'),
  'id?': type('string').describe(
    'The temporary ID for the document. Useful for the /contents endpoint.',
  ),
  'image?': type('string.url').describe(
    'The URL of an image associated with the search result, if available.',
  ),
  'favicon?': type('string.url').describe("The URL of the favicon for the search result's domain."),
  'text?': type('string').describe('The full content text of the search result.'),
  'highlights?': type('string[]').describe(
    'Array of highlights extracted from the search result content.',
  ),
  'highlightScores?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe('Array of cosine similarity scores for each highlighted snippet.'),
  'summary?': type('string').describe('Summary of the webpage.'),
  'subpages?': type(
    type({
      title: type('string').describe('The title of the search result.'),
      url: type('string.url').describe('The URL of the search result.'),
      'publishedDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
      ),
      'author?': type('string | null').describe('If available, the author of the content.'),
      'id?': type('string').describe(
        'The temporary ID for the document. Useful for the /contents endpoint.',
      ),
      'image?': type('string.url').describe(
        'The URL of an image associated with the search result, if available.',
      ),
      'favicon?': type('string.url').describe(
        "The URL of the favicon for the search result's domain.",
      ),
      '+': 'reject',
    }),
  )
    .array()
    .describe('Array of subpages for the search result.'),
  'entities?': type(
    type(
      type(type(SearchCompanyEntityOutputSchema).and({ type: "'company'" })).or(
        type(SearchPersonEntityOutputSchema).and({ type: "'person'" }),
      ),
    ).or(type(SearchPublicationEntityOutputSchema).and({ type: "'publication'" })),
  )
    .array()
    .describe(
      'Structured entity data for company, person, publication, or product search results. Returned for supported entity-backed categories and for product listing pages.',
    ),
  'extras?': type({
    'links?': type('string[]').describe('Array of links from the search result.'),
    'imageLinks?': type('string[]').describe('Array of image URLs from the search result.'),
    'richImageLinks?': type(
      type({
        url: type('string').describe('The URL of the image.'),
        'alt?': type('string').describe('The alt text of the image, when the page provides one.'),
        '+': 'reject',
      }),
    )
      .array()
      .describe('Array of images with their alt text, in the order the images appear on the page.'),
    'richLinks?': type(
      type({
        url: type('string').describe('The URL of the link.'),
        'anchor?': type('string').describe(
          'The anchor text of the link, when the page provides one.',
        ),
        '+': 'reject',
      }),
    )
      .array()
      .describe('Array of links with their anchor text, in the order they appear on the page.'),
    'codeBlocks?': type(
      type({
        text: type('string').describe('The contents of the code block.'),
        source: type('string').describe('The language the code block is annotated with, if any.'),
        '+': 'reject',
      }),
    )
      .array()
      .describe('Array of code blocks from the search result.'),
    '+': 'reject',
  }).describe(
    'Results from extras. Each field is returned only when requested via contents.extras.',
  ),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Similarity score between the source url and the result. Higher values mean more similar; the scale is not normalized, so compare scores only within a single response.',
    ),
  '+': 'reject',
})

export type FindSimilarResult = typeof FindSimilarResultSchema.infer

export const FindSimilarResponseSchema = type({
  'requestId?': type('string').describe('Unique identifier for the request.'),
  'results?': type(FindSimilarResultSchema)
    .array()
    .describe('A list of search results containing title, URL, published date, and author.'),
  'costDollars?': CostDollarsOutputSchema,
  'searchTime?': type('number').describe(
    'Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency.',
  ),
  'context?': type('string').describe(
    'Deprecated. Use `results[].highlights` or `results[].text` instead. Combined context string from search results.',
  ),
  '+': 'reject',
})

export type FindSimilarResponse = typeof FindSimilarResponseSchema.infer

export const SummaryWithMaxTokensOptionsOutputSchema = type({
  'query?': type(type('string').describe('Custom query for the LLM-generated summary.')).or('null'),
  'maxTokens?': type('number.integer >= 1').describe(
    'Deprecated. Maximum tokens for the generated summary.',
  ),
  '+': 'reject',
})

export type SummaryWithMaxTokensOptionsOutput = typeof SummaryWithMaxTokensOptionsOutputSchema.infer

export const SearchMonitorContentsOutputSchema = type({
  'text?': type(
    type('boolean').describe(
      'If true, returns full page text with default settings. If false, disables text return.',
    ),
  )
    .or(
      type({
        'maxCharacters?': type(
          type('number.integer >= 1 & number.integer <= 1000000').describe(
            'Maximum character limit for the full page text. Useful for controlling response size and API costs.',
          ),
        ).or('null'),
        'includeHtmlTags?': type(
          type('boolean').describe(
            'If true, include lightweight HTML tags in returned text instead of plain markdown-style text.',
          ),
        ).or('null'),
        'verbosity?': type(
          type("'compact' | 'standard' | 'full'").describe(
            'Controls text rendering verbosity. compact focuses on main content, standard includes more surrounding page context, and full requests the most complete rendered text. Some pages may produce identical standard and full output.',
          ),
        ).or('null'),
        'includeSections?': type(
          type("'header' | 'navigation' | 'banner' | 'body' | 'sidebar' | 'footer' | 'metadata'")
            .array()
            .describe(
              'Best-effort. Only include content classified into these semantic page sections. Section classification may be unavailable or incomplete for some pages; validate output if strict filtering is required.',
            ),
        ).or('null'),
        'excludeSections?': type(
          type("'header' | 'navigation' | 'banner' | 'body' | 'sidebar' | 'footer' | 'metadata'")
            .array()
            .describe(
              'Exclude content classified into these semantic page sections. Section classification is best-effort.',
            ),
        ).or('null'),
        '+': 'reject',
      }).describe(
        'Advanced options for controlling text extraction. Use this when you need to limit text length or include HTML structure. Set `maxAgeHours: 0` to apply `includeHtmlTags`, `verbosity`, and section filters to freshly fetched content.',
      ),
    )
    .describe('Text extraction options for each result.'),
  'highlights?': type(
    type('boolean').describe(
      'If true, returns highlights with default settings. If false, disables highlights.',
    ),
  )
    .or(
      type({
        'query?': type(
          type('string').describe('Custom query that guides which highlights the LLM picks.'),
        ).or('null'),
        'verbosity?': type(
          type("'low' | 'medium' | 'high'").describe(
            'Preset highlight length: `low`, `medium`, and `high` allocate progressively larger token budgets for the returned highlights. With highlights.dynamic, the preset sets a single shared budget across the whole result set instead of a per-URL budget. Exact budgets are tuned by Exa and may change. Not compatible with maxCharacters or numSentences. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `verbosity` without it are rejected.',
          ),
        ).or('null'),
        'dynamic?': type(
          type('boolean').describe(
            'Enable Dynamic Highlights (research preview): considers all results together and allocates a single shared context budget across the result set instead of a per-document budget. Not compatible with maxCharacters. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `dynamic` without it are rejected.',
          ),
        ).or('null'),
        'maxCharacters?': type(
          type('number.integer >= 1 & number.integer <= 1000000').describe(
            'Maximum number of characters to return for highlights. Controls the total length of highlight text returned per URL. Not compatible with highlights.dynamic.',
          ),
        ).or('null'),
        'numSentences?': type(
          type('number.integer >= 1').describe(
            'Deprecated. Use `maxCharacters` instead. Currently mapped to a character budget of about 1333 characters per sentence. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
          ),
        ).or('null'),
        'highlightsPerUrl?': type(
          type('number.integer >= 1').describe(
            'Deprecated. Currently ignored. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
          ),
        ).or('null'),
        '+': 'reject',
      }).describe(
        'Advanced options for steering highlight extraction. Pass highlights: true for the highest-quality default; supply this object only when you need to guide selection with your own query.',
      ),
    )
    .describe('Text snippets the LLM identifies as most relevant from each page.'),
  'summary?': type('boolean')
    .or(SummaryWithMaxTokensOptionsOutputSchema)
    .describe(
      'Return an LLM-generated summary. Pass `true` for defaults, or an object with `query`.',
    ),
  'extras?': type({
    'links?': type(
      type('number.integer >= 0 & number.integer <= 1000').describe(
        'Number of URLs to return from each webpage.',
      ),
    ).or('null'),
    'imageLinks?': type(
      type('number.integer >= 0 & number.integer <= 1000').describe(
        'Number of images to return for each result.',
      ),
    ).or('null'),
    'richImageLinks?': type(
      type('number.integer >= 0 & number.integer <= 1000').describe(
        'Number of rich image links to return for each result.',
      ),
    ).or('null'),
    'richLinks?': type(
      type('number.integer >= 0 & number.integer <= 1000').describe(
        'Deprecated. Number of rich links to return for each result.',
      ),
    ).or('null'),
    'codeBlocks?': type(
      type('number.integer >= 0 & number.integer <= 1000').describe(
        'Deprecated. Number of code blocks to return for each result.',
      ),
    ).or('null'),
    '+': 'reject',
  }).describe('Extra parameters to pass.'),
  'livecrawl?': type("'never' | 'always' | 'fallback' | 'preferred' | 'auto'").describe(
    'Crawl strategy for fetching page content',
  ),
  'livecrawlTimeout?': type('number.integer > 0 & number.integer <= 90000').describe(
    'The timeout for livecrawling in milliseconds.',
  ),
  'maxAgeHours?': type('number.integer >= -1 & number.integer <= 720').describe(
    'Maximum age of cached content, in hours, up to 720. Cached content younger than this is used, and older pages are fetched fresh. `0` always fetches fresh content and `-1` always uses the cache. When omitted, cached content is used when available and pages without it are fetched live.',
  ),
  'filterEmptyResults?': type('boolean').describe('Filter out results with no content'),
  'subpages?': type('number.integer >= 0 & number.integer <= 100').describe(
    'The number of subpages to crawl. The actual number crawled may be limited by system constraints.',
  ),
  'subpageTarget?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  )
    .or(
      type(
        type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        ).array(),
      ).and(type('0 <= unknown[] <= 100')),
    )
    .describe(
      'Term to find specific subpages of search results. Can be a single string or an array of strings.',
    ),
  'context?': type(
    type('boolean').describe(
      'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
    ),
  )
    .or(
      type({
        'maxCharacters?': type('number.integer >= 1 & number.integer <= 1000000').describe(
          'Maximum character limit for the context string.',
        ),
        '+': 'reject',
      }).describe(
        'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
      ),
    )
    .describe(
      'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
    ),
  '+': 'reject',
}).describe('Content extraction options applied to each search result. All fields are optional.')

export type SearchMonitorContentsOutput = typeof SearchMonitorContentsOutputSchema.infer

export const SearchMonitorSearchOutputSchema = type({
  query: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The query string for the search.'),
  'numResults?': type('number.integer >= 1 & number.integer <= 100').describe(
    'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
  ),
  'includeDomains?': type('string[]').describe('Restrict search results to these domains.'),
  'excludeDomains?': type('string[]').describe('Exclude these domains from search results.'),
  'contents?': SearchMonitorContentsOutputSchema,
  '+': 'reject',
})

export type SearchMonitorSearchOutput = typeof SearchMonitorSearchOutputSchema.infer

export const SearchMonitorTriggerOutputSchema = type({
  type: type("'interval'").describe('The type of trigger. Currently only `interval` is supported.'),
  period: type('string').describe(
    'A duration string specifying how often the monitor runs (e.g., "1h", "6h", "1d", "7d"). Single-unit only. Minimum interval is 1 hour. The schedule is anchored to the monitor\'s creation time (e.g., a daily monitor created at 2:30 PM runs daily around 2:30 PM).',
  ),
  '+': 'reject',
})

export type SearchMonitorTriggerOutput = typeof SearchMonitorTriggerOutputSchema.infer

export const OutputSchemaTextOutputSchema = type({
  type: "'text'",
  'description?': 'string',
  '+': 'reject',
})

export type OutputSchemaTextOutput = typeof OutputSchemaTextOutputSchema.infer

export const SearchMonitorOutputSchemaOutputSchema = type(
  type(type(OutputSchemaTextOutputSchema).and({ type: "'text'" }))
    .or(type(OutputSchemaObjectSchema).and({ type: "'object'" }))
    .describe(
      'JSON schema for synthesized output. Supported root types are "text" and "object". When provided, the response includes an output object whose content matches this schema. Works with every search type and adds about 2 seconds of synthesis latency on top of the selected search type. Object schemas are limited to 10 properties in total (nested and array items properties count toward the limit) and 2 levels of nesting, and every array must define items.',
    ),
)
  .or('null')
  .describe(
    'Controls the format of the run output. Defaults to `{ "type": "text" }` if not specified. When `type` is `"text"`, the output is a plain text summary. When `type` is `"object"`, the output is structured JSON. If no `properties` are specified with `"object"` type, a schema is inferred automatically; otherwise the output adheres to the provided schema.',
  )

export type SearchMonitorOutputSchemaOutput = typeof SearchMonitorOutputSchemaOutputSchema.infer

export const SearchMonitorWebhookOutputSchema = type({
  url: type('string.url').describe(
    'The HTTPS URL to receive webhook events. Must not point to localhost or private IP ranges.',
  ),
  'events?': type(
    "'monitor.created' | 'monitor.updated' | 'monitor.deleted' | 'monitor.run.created' | 'monitor.run.completed'",
  )
    .array()
    .describe('Which events to subscribe to. Defaults to all events if not specified.'),
  '+': 'reject',
})

export type SearchMonitorWebhookOutput = typeof SearchMonitorWebhookOutputSchema.infer

export const CreateSearchMonitorResponseSchema = type({
  id: type('string').describe('The unique identifier for the monitor'),
  name: type('string | null').describe('An optional display name'),
  status: type("'active' | 'paused' | 'disabled'").describe(
    'The status of the monitor. `active` monitors run on schedule and can be triggered manually. `paused` monitors can only be triggered manually. `disabled` monitors are auto-disabled after 10 consecutive authentication failures.',
  ),
  search: SearchMonitorSearchOutputSchema,
  trigger: type(SearchMonitorTriggerOutputSchema)
    .or('null')
    .describe('The interval-based schedule for automatic runs. Null if no schedule is set.'),
  outputSchema: SearchMonitorOutputSchemaOutputSchema,
  metadata: type(
    type({ '[string]': 'string' }).describe(
      'Caller-provided key-value metadata for your own tracking.',
    ),
  )
    .or('null')
    .describe(
      'Optional key-value metadata for your own tracking. Echoed back in webhook deliveries so you can route updates to systems like Slack.',
    ),
  webhook: SearchMonitorWebhookOutputSchema,
  nextRunAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the next scheduled run will occur. Null if no trigger is set.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the monitor was created'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the monitor was last updated'),
  webhookSecret: type('string').describe(
    'The secret used to verify webhook signatures. This is only returned once at creation time. Store it securely.',
  ),
  '+': 'reject',
})

export type CreateSearchMonitorResponse = typeof CreateSearchMonitorResponseSchema.infer

export const SearchMonitorSchema = type({
  id: type('string').describe('The unique identifier for the monitor'),
  name: type('string | null').describe('An optional display name'),
  status: type("'active' | 'paused' | 'disabled'").describe(
    'The status of the monitor. `active` monitors run on schedule and can be triggered manually. `paused` monitors can only be triggered manually. `disabled` monitors are auto-disabled after 10 consecutive authentication failures.',
  ),
  search: SearchMonitorSearchOutputSchema,
  trigger: type(SearchMonitorTriggerOutputSchema)
    .or('null')
    .describe('The interval-based schedule for automatic runs. Null if no schedule is set.'),
  outputSchema: SearchMonitorOutputSchemaOutputSchema,
  metadata: type(
    type({ '[string]': 'string' }).describe(
      'Caller-provided key-value metadata for your own tracking.',
    ),
  )
    .or('null')
    .describe(
      'Optional key-value metadata for your own tracking. Echoed back in webhook deliveries so you can route updates to systems like Slack.',
    ),
  webhook: SearchMonitorWebhookOutputSchema,
  nextRunAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the next scheduled run will occur. Null if no trigger is set.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the monitor was created'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the monitor was last updated'),
  '+': 'reject',
})

export type SearchMonitor = typeof SearchMonitorSchema.infer

export const ListSearchMonitorsResponseSchema = type({
  data: type(SearchMonitorSchema).array().describe('The list of monitors'),
  hasMore: type('boolean').describe('Whether there are more results'),
  'nextCursor?': type('string | null').describe('Cursor for the next page'),
  '+': 'reject',
})

export type ListSearchMonitorsResponse = typeof ListSearchMonitorsResponseSchema.infer

export const BatchMonitorsResponseSchema = type({
  action: type("'delete' | 'pause' | 'unpause'").describe('The action that was performed'),
  affected: type('number.integer').describe('The number of monitors affected by the action'),
  ids: type('string[]').describe('The IDs of the monitors that were affected'),
  dry_run: type('boolean').describe('Whether this was a dry run'),
  has_more: type('boolean').describe(
    'Whether there are more monitors matching the filter. If `true`, repeat the request to process the next batch.',
  ),
  '+': 'reject',
})

export type BatchMonitorsResponse = typeof BatchMonitorsResponseSchema.infer

export const TriggerSearchMonitorResponseSchema = type({
  triggered: type('boolean').describe('Whether the monitor was successfully triggered'),
  '+': 'reject',
})

export type TriggerSearchMonitorResponse = typeof TriggerSearchMonitorResponseSchema.infer

export const SearchMonitorRunOutputSchema = type({
  'results?': type(type(type({ '[string]': JsonValueSchema })).array())
    .or('null')
    .describe('The search results'),
  'content?': type(JsonValueSchema)
    .or('null')
    .describe('Synthesized content from the search results. Shape depends on `outputSchema.type`.'),
  'grounding?': type(
    type(
      type({
        field: type('string').describe('The output field this citation applies to'),
        citations: type(
          type({
            url: type('string.url').describe('Source URL.'),
            title: type('string').describe('Source title.'),
            '+': 'reject',
          }),
        ).array(),
        confidence: type("'low' | 'medium' | 'high'").describe(
          'Model-reported reliability for this field.',
        ),
        '+': 'reject',
      }),
    ).array(),
  )
    .or('null')
    .describe('Field-level citations with confidence levels'),
  '+': 'reject',
})

export type SearchMonitorRunOutput = typeof SearchMonitorRunOutputSchema.infer

export const SearchMonitorRunSchema = type({
  id: type('string').describe('The unique identifier for the run'),
  monitorId: type('string').describe('The monitor this run belongs to'),
  status: type("'pending' | 'running' | 'completed' | 'failed' | 'cancelled'").describe(
    'The status of the run',
  ),
  output: type(SearchMonitorRunOutputSchema)
    .or('null')
    .describe('The output of the run. Null until the run completes.'),
  failReason: type(
    "'api_key_invalid' | 'insufficient_credits' | 'invalid_params' | 'rate_limited' | 'source_not_available' | 'forbidden' | 'search_unavailable' | 'search_failed' | 'internal_error' | null",
  ).describe(
    'The reason the run failed. Null unless status is `failed`. `source_not_available` means the search requested a domain Exa cannot return (remove it from the search), and `forbidden` means the request was otherwise not permitted.',
  ),
  startedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the run started executing'),
  completedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the run completed successfully'),
  failedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the run failed'),
  cancelledAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the run was cancelled'),
  durationMs: type('number.integer | null').describe('Total execution time in milliseconds'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the run was created'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the run was last updated'),
  '+': 'reject',
})

export type SearchMonitorRun = typeof SearchMonitorRunSchema.infer

export const ListSearchMonitorRunsResponseSchema = type({
  data: type(SearchMonitorRunSchema).array().describe('The list of runs'),
  hasMore: type('boolean').describe('Whether there are more results'),
  'nextCursor?': type('string | null').describe('Cursor for the next page'),
  '+': 'reject',
})

export type ListSearchMonitorRunsResponse = typeof ListSearchMonitorRunsResponseSchema.infer

export const AgentRunStatusSchema = type(
  "'queued' | 'running' | 'completed' | 'failed' | 'cancelled'",
)

export type AgentRunStatus = typeof AgentRunStatusSchema.infer

export const AgentStopReasonSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(type("'schema_satisfied'").describe('The agent finished the task.')).or(
                type("'budget_reached'").describe('The run reached `budget.maxCostDollars`.'),
              ),
            ).or(
              type("'time_limit_reached'").describe('The run reached `budget.maxDurationSeconds`.'),
            ),
          ).or(
            type("'iteration_limit_reached'").describe(
              'The run reached its maximum number of agent steps.',
            ),
          ),
        ).or(type("'token_limit_reached'").describe('The run reached its limit on model tokens.')),
      ).or(type("'stopped'").describe('You stopped the run.')),
    ).or(type("'error'").describe('The run failed.')),
  ).or(type("'cancelled'").describe('The run was cancelled.')),
).or('string')

export type AgentStopReason = typeof AgentStopReasonSchema.infer

export const AgentDataSourceOutputSchema = type({
  provider: AgentDataSourceProviderSchema.describe(
    'Exa Connect data provider to enable for the run. All provider tools are available by default.',
  ),
  '+': 'reject',
})

export type AgentDataSourceOutput = typeof AgentDataSourceOutputSchema.infer

export const AgentBudgetOutputSchema = type({
  'maxCostDollars?': type('number').describe(
    'Maximum amount this run can spend in US dollars. Accepts $1–$100 and applies only to `auto` and `ultra`; when omitted, the default cap is $5 for `auto` and $20 for `ultra`.',
  ),
  'maxDurationSeconds?': type('number.integer').describe(
    'Soft wall-clock ceiling for the run in seconds. Accepts 300–10,800 (5 minutes to 3 hours) and applies only to `ultra`. As the run approaches the limit, the agent stops starting new work and returns what it has found with `stopReason: "time_limit_reached"`.',
  ),
  '+': 'reject',
}).describe(
  'Optional per-run spending and duration limits for the metered `auto` and `ultra` efforts. Runs that finish early may cost less than the limit.',
)

export type AgentBudgetOutput = typeof AgentBudgetOutputSchema.infer

export const AgentRunRequestSchema = type({
  'query?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Natural-language question or instructions for the request.'),
  'systemPrompt?': type('string').describe(
    'Additional instructions that guide generated output or agent behavior. Use this for source preferences, novelty constraints, duplication constraints, or other behavior guidance.',
  ),
  'effort?': AgentEffortSchema,
  'input?': type({
    'data?': type(type({ '[string]': JsonValueSchema }).describe('A JSON object record.'))
      .array()
      .describe('Records the agent should process or enrich.'),
    'exclusion?': type(type({ '[string]': JsonValueSchema }).describe('A JSON object record.'))
      .array()
      .describe('Records or entities the agent should avoid returning.'),
    '+': 'reject',
  }),
  'outputSchema?': type(
    type({ '[string]': JsonValueSchema }).describe(
      'JSON Schema for validated structured output in `output.structured`. Fields unsupported by evidence may be returned as `null`. Supports draft-07, 2019-09, and 2020-12 via `$schema`.',
    ),
  ).or('null'),
  'previousRunId?': AgentRunIdSchema,
  'metadata?': type({ '[string]': 'string' }).describe(
    'Caller-provided key-value metadata for your own tracking.',
  ),
  'dataSources?': type(AgentDataSourceOutputSchema)
    .array()
    .describe('Exa Connect data providers configured for the run.'),
  'budget?': AgentBudgetOutputSchema,
})
  .narrow((data) =>
    Object.entries(data).every(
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
        ].includes(key) || JsonValueSchema.allows(value),
    ),
  )
  .describe('Canonicalized request fields stored with the run.')

export type AgentRunRequest = typeof AgentRunRequestSchema.infer

export const AgentCitationSchema = type({
  url: type('string.url').describe('Source URL.'),
  'title?': type('string').describe('Source title.'),
  '+': 'reject',
})

export type AgentCitation = typeof AgentCitationSchema.infer

export const AgentGroundingSchema = type({
  field: type('string').describe('Output field the citations support.'),
  citations: type(AgentCitationSchema).array(),
  'confidence?': type(
    type("'low' | 'medium' | 'high'").describe('Model-reported reliability for this field.'),
  ).or('null'),
  '+': 'reject',
})

export type AgentGrounding = typeof AgentGroundingSchema.infer

export const AgentRunOutputSchema = type({
  text: type('string').describe('Natural-language answer or summary.'),
  structured: type(JsonValueSchema)
    .or('null')
    .describe(
      'JSON shaped by `outputSchema`; fields unsupported by evidence may be `null`. `null` when no schema was provided.',
    ),
  grounding: type(AgentGroundingSchema)
    .array()
    .describe('Field-level citations emitted by the run.'),
  '+': 'reject',
})

export type AgentRunOutput = typeof AgentRunOutputSchema.infer

export const AgentDataSourceUsageSchema = type({ '[string]': 'number.integer >= 0' }).describe(
  'Per-provider tool call counts for Exa Connect data sources used during the run. Keys are provider names (e.g. `fiber`, `similarweb`). Only providers with non-zero usage are included.',
)

export type AgentDataSourceUsage = typeof AgentDataSourceUsageSchema.infer

export const AgentUsageSchema = type({
  agentComputeUnits: 'number >= 0',
  searches: 'number >= 0',
  emails: 'number >= 0',
  phoneNumbers: 'number >= 0',
  'dataSources?': AgentDataSourceUsageSchema,
  '+': 'reject',
}).describe(
  "Billed usage for the run. When an `auto` or `ultra` run's metered cost exceeds `budget.maxCostDollars`, the run is billed the budget and each quantity except `dataSources` is scaled down in proportion, so quantities can be fractional.",
)

export type AgentUsage = typeof AgentUsageSchema.infer

export const AgentDataSourceCostSchema = type({ '[string]': 'number >= 0' }).describe(
  'Per-provider cost in dollars for Exa Connect data sources used during the run. Keys are provider names (e.g. `fiber`, `similarweb`). Only providers with non-zero usage are included.',
)

export type AgentDataSourceCost = typeof AgentDataSourceCostSchema.infer

export const AgentCostDollarsSchema = type({
  total: 'number >= 0',
  agentCompute: 'number >= 0',
  search: 'number >= 0',
  emails: 'number >= 0',
  phoneNumbers: 'number >= 0',
  'dataSources?': AgentDataSourceCostSchema,
  '+': 'reject',
})

export type AgentCostDollars = typeof AgentCostDollarsSchema.infer

export const AgentRunSchema = type({
  id: AgentRunIdSchema,
  object: "'agent_run'",
  status: AgentRunStatusSchema,
  stopReason: type(AgentStopReasonSchema)
    .or('null')
    .describe(
      'Why the run stopped. `null` while the run is queued or running. Every reason except `error` and `cancelled` means the run completed and returned what it found. Clients should accept values not listed here.',
    ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the run was created'),
  completedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  request: type(AgentRunRequestSchema).or('null'),
  output: AgentRunOutputSchema,
  usage: AgentUsageSchema,
  costDollars: AgentCostDollarsSchema,
  '+': 'reject',
})

export type AgentRun = typeof AgentRunSchema.infer

export const AgentErrorSchema = type({
  type: "'INVALID_REQUEST' | 'AUTHENTICATION_ERROR' | 'RATE_LIMIT_ERROR' | 'NOT_FOUND' | 'SERVER_ERROR'",
  code: "'INVALID_REQUEST' | 'TEAM_NOT_FOUND' | 'RUN_NOT_FOUND' | 'PREVIOUS_RUN_NOT_FOUND' | 'PREVIOUS_RUN_NOT_COMPLETED' | 'CONCURRENCY_LIMIT_REACHED' | 'INVALID_OUTPUT_SCHEMA' | 'INVALID_DATA_SOURCE' | 'TIMEOUT' | 'SERVER_ERROR'",
  message: 'string',
}).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) => ['type', 'code', 'message'].includes(key) || JsonValueSchema.allows(value),
  ),
)

export type AgentError = typeof AgentErrorSchema.infer

export const AgentErrorResponseSchema = type({ error: AgentErrorSchema, '+': 'reject' })

export type AgentErrorResponse = typeof AgentErrorResponseSchema.infer

export const AgentRunListSchema = type({
  object: "'list'",
  data: type(AgentRunSchema).array(),
  hasMore: type('boolean').describe('Whether there are more results'),
  nextCursor: type(AgentRunIdSchema).or('null'),
  '+': 'reject',
})

export type AgentRunList = typeof AgentRunListSchema.infer

export const DeleteAgentRunResponseSchema = type({
  id: AgentRunIdSchema,
  object: "'agent_run.deleted'",
  deleted: 'true',
  '+': 'reject',
})

export type DeleteAgentRunResponse = typeof DeleteAgentRunResponseSchema.infer

export const AgentRunEventSchema = type({
  id: type('string').describe('Event ID within the run.'),
  event:
    "'agent_run.created' | 'agent_run.started' | 'agent_run.completed' | 'agent_run.failed' | 'agent_run.cancelled'",
  data: JsonValueSchema,
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the event was created'),
  '+': 'reject',
})

export type AgentRunEvent = typeof AgentRunEventSchema.infer

export const AgentRunEventListSchema = type({
  object: "'list'",
  data: type(AgentRunEventSchema).array(),
  hasMore: type('boolean').describe('Whether there are more results'),
  nextCursor: 'string | null',
  '+': 'reject',
})

export type AgentRunEventList = typeof AgentRunEventListSchema.infer

export const BatchStatusSchema = type(
  "'in_progress' | 'completed' | 'cancelling' | 'cancelled' | 'expired'",
).describe('Lifecycle status of the batch.')

export type BatchStatus = typeof BatchStatusSchema.infer

export const BatchRequestCountsSchema = type({
  total: type('number.integer >= 0').describe('Total requests in the batch.'),
  completed: type('number.integer >= 0').describe('Requests that have completed successfully.'),
  failed: type('number.integer >= 0').describe('Requests that have failed.'),
  '+': 'reject',
})

export type BatchRequestCounts = typeof BatchRequestCountsSchema.infer

export const BatchSchema = type({
  id: type('string').describe('Batch ID. New batch IDs are returned with the `batch_` prefix.'),
  object: type("'batch'").describe('The object type, always `batch`.'),
  status: BatchStatusSchema,
  requestCounts: BatchRequestCountsSchema,
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the batch was created.'),
  expiresAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the batch expires, or `null` if it does not expire.'),
  endedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the batch reached a terminal status, or `null` while it is still running.'),
  resultsUrl: type('string | null').describe(
    'Short-lived download URL for the batch results file (JSONL), or `null` until the batch completes. Fetch it directly, without an API key. Retrieve the batch again for a fresh URL after it expires.',
  ),
  metadata: type({ '[string]': 'string' }).describe(
    'Caller-provided key-value metadata for your own tracking.',
  ),
  '+': 'reject',
})

export type Batch = typeof BatchSchema.infer

export const BatchListSchema = type({
  object: type("'list'").describe('The object type, always `list`.'),
  data: type(BatchSchema).array().describe('The page of batches, newest first.'),
  hasMore: type('boolean').describe('Whether there are more results'),
  nextCursor: type('string | null').describe('Cursor for the next page'),
  '+': 'reject',
})

export type BatchList = typeof BatchListSchema.infer

export const DeletedBatchSchema = type({
  id: type('string').describe('ID of the deleted batch.'),
  object: type("'batch.deleted'").describe('The object type, always `batch.deleted`.'),
  deleted: type('true').describe('Always `true` for a successful delete.'),
  '+': 'reject',
})

export type DeletedBatch = typeof DeletedBatchSchema.infer

export const WebsetsTeamInfoSchema = type({
  object: type("'team'").describe('The object type, always `"team"`.'),
  id: type('string').describe('Unique identifier for the team.'),
  name: type('string').describe('Name of the team.'),
  concurrency: type({
    active: type('number.integer').describe('Number of requests currently being processed.'),
    queued: type('number.integer').describe('Number of requests currently queued.'),
    '+': 'reject',
  }).describe('Current concurrency usage.'),
  limits: type({
    maxConcurrent: type('number.integer | null').describe(
      'Maximum number of concurrent requests allowed. Null means unlimited.',
    ),
    maxQueued: type('number.integer | null').describe(
      'Maximum number of queued requests allowed. Null means unlimited.',
    ),
    '+': 'reject',
  }).describe('Concurrency limits for the team.'),
  '+': 'reject',
})

export type WebsetsTeamInfo = typeof WebsetsTeamInfoSchema.infer

export const AnswerStreamCitationsChunkOutputSchema = type({
  citations: type(
    type({
      title: type('string').describe('The title of the search result.'),
      url: type('string.url').describe('The URL of the search result.'),
      'publishedDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
      ),
      'author?': type('string | null').describe('If available, the author of the content.'),
      'id?': type('string').describe(
        'The temporary ID for the document. Useful for the /contents endpoint.',
      ),
      'image?': type('string.url').describe(
        'The URL of an image associated with the search result, if available.',
      ),
      'favicon?': type('string.url').describe(
        "The URL of the favicon for the search result's domain.",
      ),
      'text?': type('string').describe(
        'The full text content of each source. Only present when text contents are requested.',
      ),
      '+': 'reject',
    }),
  )
    .array()
    .describe('Search results cited by the final streamed answer.'),
  '+': 'reject',
})

export type AnswerStreamCitationsChunkOutput = typeof AnswerStreamCitationsChunkOutputSchema.infer

export const AnswerStreamCostChunkOutputSchema = type({
  costDollars: CostDollarsOutputSchema,
  'requestId?': type('string').describe('Unique identifier for the request.'),
  '+': 'reject',
})

export type AnswerStreamCostChunkOutput = typeof AnswerStreamCostChunkOutputSchema.infer

export const AnswerStreamErrorChunkOutputSchema = type({
  tag: "'ERROR'",
  payload: type({
    error: type({ code: 'number.integer', message: 'string', '+': 'reject' }),
    'requestId?': type('string').describe('Unique identifier for the request.'),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type AnswerStreamErrorChunkOutput = typeof AnswerStreamErrorChunkOutputSchema.infer

export const AnswerStreamChunkSchema = type(
  type(type(AnswerStreamTextDeltaChunkSchema).or(AnswerStreamCitationsChunkOutputSchema)).or(
    AnswerStreamCostChunkOutputSchema,
  ),
)
  .or(AnswerStreamErrorChunkOutputSchema)
  .describe(
    'Schema for each JSON payload emitted in an `/answer` server-sent event stream. Each event is emitted as `data: <json>`.',
  )

export type AnswerStreamChunk = typeof AnswerStreamChunkSchema.infer

export const SearchStreamTextDeltaChunkOutputSchema = type({
  'requestId?': type('string').describe('Unique identifier for the request.'),
  type: "'text-delta'",
  delta: 'string',
  'choices?': type(
    type({
      index: 'number.integer >= 0',
      delta: type({
        'role?': "'assistant'",
        'content?': 'string',
        'citations?': type(
          type({
            url: type('string.url').describe('Source URL.'),
            title: type('string').describe('Source title.'),
            id: 'string',
            '+': 'reject',
          }),
        ).array(),
        '+': 'reject',
      }),
      finish_reason: "'stop' | null",
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
})

export type SearchStreamTextDeltaChunkOutput = typeof SearchStreamTextDeltaChunkOutputSchema.infer

export const SearchStreamGroundingChunkOutputSchema = type({
  'requestId?': type('string').describe('Unique identifier for the request.'),
  type: "'grounding'",
  grounding: type(
    type({
      field: type('string').describe(
        'Field path in output.content, for example content or companies[0].funding.',
      ),
      citations: type(
        type({
          url: type('string.url').describe('Source URL.'),
          title: type('string').describe('Source title.'),
          '+': 'reject',
        }),
      )
        .array()
        .describe('Sources supporting this output field.'),
      confidence: type("'low' | 'medium' | 'high'").describe(
        'Model-reported reliability for this field.',
      ),
      '+': 'reject',
    }),
  )
    .array()
    .describe('Field-level grounding for synthesized output.'),
  'citations?': type(
    type({
      url: type('string.url').describe('Source URL.'),
      title: type('string').describe('Source title.'),
      id: 'string',
      '+': 'reject',
    }),
  ).array(),
  'choices?': type(
    type({
      index: 'number.integer >= 0',
      delta: type({
        'role?': "'assistant'",
        'content?': 'string',
        'citations?': type(
          type({
            url: type('string.url').describe('Source URL.'),
            title: type('string').describe('Source title.'),
            id: 'string',
            '+': 'reject',
          }),
        ).array(),
        '+': 'reject',
      }),
      finish_reason: "'stop' | null",
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
})

export type SearchStreamGroundingChunkOutput = typeof SearchStreamGroundingChunkOutputSchema.infer

export const SearchStreamResultsChunkOutputSchema = type({
  'requestId?': type('string').describe('Unique identifier for the request.'),
  type: "'results'",
  results: type(SearchResultOutputSchema).array(),
  'warnings?': type(SearchWarningOutputSchema)
    .array()
    .describe(
      'Warnings about the request, such as a field that has no effect. Log them; do not pass them to a model. Omitted when there are none.',
    ),
  'notices?': type(SearchNoticeOutputSchema)
    .array()
    .describe(
      'Notices about how the results were produced. Pass them to your model with the results. Omitted when there are none.',
    ),
  '+': 'reject',
})

export type SearchStreamResultsChunkOutput = typeof SearchStreamResultsChunkOutputSchema.infer

export const SearchStreamResetChunkOutputSchema = type({
  'requestId?': type('string').describe('Unique identifier for the request.'),
  type: "'stream-reset'",
  streamReset: 'true',
  '+': 'reject',
})

export type SearchStreamResetChunkOutput = typeof SearchStreamResetChunkOutputSchema.infer

export const SearchStreamDoneChunkOutputSchema = type({
  'requestId?': type('string').describe('Unique identifier for the request.'),
  type: "'done'",
  output: type(SearchSynthesisOutputOutputSchema).or('null'),
  searchTime: type('number').describe(
    'Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency.',
  ),
  'costDollars?': CostDollarsOutputSchema,
  'choices?': type(
    type({
      index: 'number.integer >= 0',
      delta: type({
        'role?': "'assistant'",
        'content?': 'string',
        'citations?': type(
          type({
            url: type('string.url').describe('Source URL.'),
            title: type('string').describe('Source title.'),
            id: 'string',
            '+': 'reject',
          }),
        ).array(),
        '+': 'reject',
      }),
      finish_reason: "'stop' | null",
      '+': 'reject',
    }),
  ).array(),
  '+': 'reject',
})

export type SearchStreamDoneChunkOutput = typeof SearchStreamDoneChunkOutputSchema.infer

export const SearchStreamErrorChunkOutputSchema = type({
  'requestId?': type('string').describe('Unique identifier for the request.'),
  type: "'error'",
  error: type({ message: 'string', '+': 'reject' }),
  '+': 'reject',
})

export type SearchStreamErrorChunkOutput = typeof SearchStreamErrorChunkOutputSchema.infer

export const SearchStreamChunkSchema = type(
  type(
    type(
      type(
        type(type(SearchStreamTextDeltaChunkOutputSchema).and({ type: "'text-delta'" })).or(
          type(SearchStreamGroundingChunkOutputSchema).and({ type: "'grounding'" }),
        ),
      ).or(type(SearchStreamResultsChunkOutputSchema).and({ type: "'results'" })),
    ).or(type(SearchStreamResetChunkOutputSchema).and({ type: "'stream-reset'" })),
  ).or(type(SearchStreamDoneChunkOutputSchema).and({ type: "'done'" })),
)
  .or(type(SearchStreamErrorChunkOutputSchema).and({ type: "'error'" }))
  .describe(
    'Schema for each JSON payload emitted in a `/search` server-sent event stream. Each event is emitted as `data: <json>` and the stream terminates with `data: [DONE]`, which is not represented by this JSON schema.',
  )

export type SearchStreamChunk = typeof SearchStreamChunkSchema.infer

export const CompanyEntitySchema = type({ type: "'company'" })

export type CompanyEntity = typeof CompanyEntitySchema.infer

export const PersonEntitySchema = type({ type: "'person'" })

export type PersonEntity = typeof PersonEntitySchema.infer

export const ArticleEntitySchema = type({ type: "'article'" })

export type ArticleEntity = typeof ArticleEntitySchema.infer

export const ResearchPaperEntitySchema = type({ type: "'research_paper'" })

export type ResearchPaperEntity = typeof ResearchPaperEntitySchema.infer

export const CustomEntitySchema = type({
  description: type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
  type: "'custom'",
})

export type CustomEntity = typeof CustomEntitySchema.infer

export const EntitySchema = type(
  type(type(type(CompanyEntitySchema).or(PersonEntitySchema)).or(ArticleEntitySchema)).or(
    ResearchPaperEntitySchema,
  ),
).or(CustomEntitySchema)

export type Entity = typeof EntitySchema.infer

export const CreateCriterionParametersSchema = type({
  description: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('The description of the criterion'),
})

export type CreateCriterionParameters = typeof CreateCriterionParametersSchema.infer

export const WebsetEnrichmentFormatSchema = type(
  "'text' | 'date' | 'number' | 'options' | 'email' | 'phone' | 'url'",
)

export type WebsetEnrichmentFormat = typeof WebsetEnrichmentFormatSchema.infer

export const CreateEnrichmentParametersSchema = type({
  description: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe(
      'Provide a description of the enrichment task you want to perform to each Webset Item.',
    ),
  'format?': WebsetEnrichmentFormatSchema.describe(
    'Format of the enrichment response.\n\nWe automatically select the best format based on the description. If you want to explicitly specify the format, you can do so here.',
  ),
  'options?': type(
    type(type({ label: type('string').describe('The label of the option') })).array(),
  )
    .and(type('1 <= unknown[] <= 150'))
    .describe(
      'When the format is options, the different options for the enrichment agent to choose from.',
    ),
  'metadata?': type({
    '[string]': type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  }).describe('Set of key-value pairs you want to associate with this object.'),
})

export type CreateEnrichmentParameters = typeof CreateEnrichmentParametersSchema.infer

export const CreateWebsetParametersSchema = type({
  'title?': type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .or('null')
    .describe(
      'Optional name that appears anywhere the Webset is displayed. Leave empty to have Exa generate one automatically.',
    ),
  'search?': type({
    query: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
      .describe(
        'Natural language search query describing what you are looking for.\n\nBe specific and descriptive about your requirements, characteristics, and any constraints that help narrow down the results.\n\nAny URLs provided will be crawled and used as additional context for the search.',
      ),
    'count?': type('number >= 1').describe(
      'Number of Items the Webset will attempt to find.\n\nThe actual number of Items found may be less than this number depending on the search complexity.',
    ),
    'entity?': EntitySchema.describe(
      'Entity the Webset returns results for. Detected from the query when omitted.',
    ),
    'criteria?': type(type(CreateCriterionParametersSchema).array())
      .and(type('1 <= unknown[] <= 5'))
      .describe('Criteria every Item is evaluated against. Generated from the query when omitted.'),
    'maxPeoplePerCompany?': type('number.integer >= 1').describe(
      'Optional soft cap for people searches. When set, the search will try to include at most this many matching people from the same current employer company.',
    ),
    'recall?': type('boolean').describe(
      "Whether to estimate how many relevant results exist for this search. The estimate is returned in the search's `recall` field.",
    ),
    'exclude?': type(
      type({
        source: "'import' | 'webset'",
        id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The ID of the source to exclude.'),
      }),
    )
      .array()
      .describe("Imports or Websets whose items are left out of this search's results."),
    'scope?': type(
      type({
        source: "'import' | 'webset'",
        id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The ID of the source to search.'),
        'relationship?': type({
          definition: type('string').describe(
            'What the relationship of the entities you hope to find is relative to the entities contained in the provided source.',
          ),
          limit: 'number >= 1 & number <= 10',
        }),
      }),
    )
      .array()
      .describe(
        'Limit the search to specific sources (existing imports or websets). Any results found within these sources matching the search criteria will be included in the Webset.',
      ),
  }).describe('Create initial search for the Webset.'),
  'import?': type(
    type({
      source: "'import' | 'webset'",
      id: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The ID of the source to import.'),
      'evaluate?': type('boolean').describe(
        'When true, items from this import will be evaluated against the search criteria. Requires a search to be provided.',
      ),
    }),
  )
    .array()
    .describe('Import data from existing Websets and Imports into this Webset.'),
  'enrichments?': type(CreateEnrichmentParametersSchema)
    .array()
    .describe('Enrichments that extract additional data from each Item added to the Webset.'),
  'exclude?': type(
    type({
      source: "'import' | 'webset'",
      id: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The ID of the source to exclude.'),
    }),
  )
    .array()
    .describe(
      'Global exclusion sources (existing imports or websets) that apply to all operations within this Webset. Any results found within these sources will be omitted across all search and import operations.',
    ),
  'externalId?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe(
      'The external identifier for the webset.\n\nYou can use this to reference the Webset by your own internal identifiers.',
    ),
  'metadata?': type({
    '[string]': type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  }).describe('Set of key-value pairs you want to associate with this object.'),
})

export type CreateWebsetParameters = typeof CreateWebsetParametersSchema.infer

export const UpdateWebsetRequestSchema = type({
  'metadata?': type(
    type({
      '[string]': type('string').narrow(
        (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
      ),
    }),
  )
    .or('null')
    .describe('Set of key-value pairs you want to associate with this object.'),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Optional name that appears anywhere the Webset is displayed.'),
})

export type UpdateWebsetRequest = typeof UpdateWebsetRequestSchema.infer

export const WebsetSearchBehaviorSchema = type("'override' | 'append'")

export type WebsetSearchBehavior = typeof WebsetSearchBehaviorSchema.infer

export const CreateWebsetSearchParametersSchema = type({
  count: type('number >= 1').describe(
    'Number of Items the Search will attempt to find.\n\nThe actual number of Items found may be less than this number depending on the query complexity.',
  ),
  query: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe(
      'Natural language search query describing what you are looking for.\n\nBe specific and descriptive about your requirements, characteristics, and any constraints that help narrow down the results.\n\nAny URLs provided will be crawled and used as additional context for the search.',
    ),
  'entity?': EntitySchema.describe(
    'Entity the search returns results for. Detected from the query when omitted.',
  ),
  'criteria?': type(type(CreateCriterionParametersSchema).array())
    .and(type('1 <= unknown[] <= 5'))
    .describe('Criteria every Item is evaluated against. Generated from the query when omitted.'),
  'maxPeoplePerCompany?': type('number.integer >= 1').describe(
    'Optional soft cap for people searches. When set, the search will try to include at most this many matching people from the same current employer company.',
  ),
  'exclude?': type(
    type({
      source: "'import' | 'webset'",
      id: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The ID of the source to exclude.'),
    }),
  )
    .array()
    .describe("Imports or Websets whose items are left out of this search's results."),
  'scope?': type(
    type({
      source: "'import' | 'webset'",
      id: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The ID of the source to search.'),
      'relationship?': type({
        definition: type('string').describe(
          'What the relationship of the entities you hope to find is relative to the entities contained in the provided source.',
        ),
        limit: 'number >= 1 & number <= 10',
      }),
    }),
  )
    .array()
    .describe(
      'Limit the search to specific sources (existing imports). Any results found within these sources matching the search criteria will be included in the Webset.',
    ),
  'recall?': type('boolean').describe(
    "Whether to estimate how many relevant results exist for this search. The estimate is returned in the search's `recall` field.",
  ),
  'behavior?': WebsetSearchBehaviorSchema.describe(
    'How this search interacts with existing items in the Webset:\n\n- **override**: Replace existing items and evaluate all items against new criteria\n- **append**: Add new items to existing ones, keeping items that match the new criteria',
  ),
  'metadata?': type({
    '[string]': type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  }).describe('Set of key-value pairs you want to associate with this object.'),
})

export type CreateWebsetSearchParameters = typeof CreateWebsetSearchParametersSchema.infer

export const UpdateEnrichmentParametersSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe(
      'Provide a description of the enrichment task you want to perform to each Webset Item.',
    ),
  'format?': WebsetEnrichmentFormatSchema.describe(
    'Format of the enrichment response.\n\nWe automatically select the best format based on the description. If you want to explicitly specify the format, you can do so here.',
  ),
  'options?': type(
    type(type({ label: type('string').describe('The label of the option') })).array(),
  )
    .and(type('1 <= unknown[] <= 150'))
    .describe(
      'When the format is options, the different options for the enrichment agent to choose from.',
    ),
  'metadata?': type(
    type({
      '[string]': type('string').narrow(
        (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
      ),
    }),
  )
    .or('null')
    .describe('Set of key-value pairs you want to associate with this object.'),
})

export type UpdateEnrichmentParameters = typeof UpdateEnrichmentParametersSchema.infer

export const PreviewWebsetParametersSchema = type({
  search: type({
    query: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
      .describe(
        'Natural language search query describing what you are looking for.\n\nBe specific and descriptive about your requirements, characteristics, and any constraints that help narrow down the results.',
      ),
    'entity?': EntitySchema.describe('Entity to search for. Detected from the query when omitted.'),
    'count?': type('number >= 1 & number <= 10').describe(
      'When query parameter search=true, the number of preview items to return.',
    ),
  }),
})

export type PreviewWebsetParameters = typeof PreviewWebsetParametersSchema.infer

export const MonitorCadenceSchema = type({
  cron: type('string').describe(
    'Cron expression for monitor cadence (must be a valid Unix cron with 5 fields). The schedule must trigger at most once per day.',
  ),
  'timezone?': type('string').describe('IANA timezone (e.g., "America/New_York")'),
})

export type MonitorCadence = typeof MonitorCadenceSchema.infer

export const MonitorBehaviorSchema = type({
  config: type({
    'query?': type('string')
      .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
      .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
      .describe('The query to search for. By default, the query from the last search is used.'),
    'criteria?': type(
      type(
        type({
          description: type('string')
            .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            ),
        }),
      ).array(),
    )
      .and(type('unknown[] <= 5'))
      .describe(
        'The criteria to search for. By default, the criteria from the last search is used.',
      ),
    'entity?': EntitySchema.describe(
      'The entity to search for. By default, the entity from the last search/import is used.',
    ),
    count: type('number > 0').describe('The maximum number of results to find'),
    'behavior?': WebsetSearchBehaviorSchema.describe(
      'The behaviour of the Search when it is added to a Webset.',
    ),
  }).describe('Search parameters for each Monitor run.'),
  type: type("'search'").describe(
    'Configure the Monitor to find new Items matching your search criteria',
  ),
})

export type MonitorBehavior = typeof MonitorBehaviorSchema.infer

export const CreateMonitorParametersSchema = type({
  websetId: type('string').describe('The id of the Webset'),
  cadence: MonitorCadenceSchema.describe('How often the monitor will run'),
  behavior: MonitorBehaviorSchema.describe('Behavior to perform when monitor runs'),
  'metadata?': type({ '[string]': 'string' }),
})

export type CreateMonitorParameters = typeof CreateMonitorParametersSchema.infer

export const UpdateMonitorSchema = type({
  'metadata?': type({ '[string]': 'string' }),
  'status?': type("'enabled' | 'disabled'").describe('The status of the monitor.'),
  'cadence?': MonitorCadenceSchema,
  'behavior?': MonitorBehaviorSchema,
})

export type UpdateMonitor = typeof UpdateMonitorSchema.infer

export const CreateImportParametersSchema = type({
  size: type('number <= 50000000').describe(
    'The size of the file in bytes. Maximum size is 50 MB.',
  ),
  count: type('number').describe('The number of records to import'),
  'title?': type('string').describe('The title of the import'),
  format: type("'csv'").describe(
    'The file format. The CSV must include a column that identifies each entity, or the import fails.',
  ),
  'metadata?': type({
    '[string]': type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  }).describe('Set of key-value pairs you want to associate with this object.'),
  entity: EntitySchema.describe('The type of entity each row describes.'),
  'csv?': type({
    'identifier?': type('number.integer >= 0').describe(
      'Column containing the key identifier for the entity (e.g. URL, Name, etc.). If not provided, we will try to infer it from the file.',
    ),
  }).describe('When format is `csv`, these are the specific import parameters.'),
})

export type CreateImportParameters = typeof CreateImportParametersSchema.infer

export const UpdateImportSchema = type({
  'metadata?': type({ '[string]': 'string' }),
  'title?': 'string',
})

export type UpdateImport = typeof UpdateImportSchema.infer

export const EventTypeSchema = type.enumerated(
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
)

export type EventType = typeof EventTypeSchema.infer

export const CreateWebhookParametersSchema = type({
  events: type(type(EventTypeSchema).array())
    .and(type('1 <= unknown[] <= 19'))
    .describe('The events to trigger the webhook'),
  url: type('string.url').describe('The URL to send the webhook to'),
  'metadata?': type({
    '[string]': type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  }).describe('Set of key-value pairs you want to associate with this object.'),
})

export type CreateWebhookParameters = typeof CreateWebhookParametersSchema.infer

export const UpdateWebhookParametersSchema = type({
  'events?': type(type(EventTypeSchema).array())
    .and(type('1 <= unknown[] <= 19'))
    .describe('The events to trigger the webhook'),
  'url?': type('string.url').describe('The URL to send the webhook to'),
  'metadata?': type({
    '[string]': type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  }).describe('Set of key-value pairs you want to associate with this object.'),
})

export type UpdateWebhookParameters = typeof UpdateWebhookParametersSchema.infer

export const WebsetSearchCanceledReasonSchema = type(
  "'webset_deleted' | 'webset_canceled' | 'out_of_credits'",
)

export type WebsetSearchCanceledReason = typeof WebsetSearchCanceledReasonSchema.infer

export const WebsetSearchSchema = type({
  id: type('string').describe('The unique identifier for the search'),
  object: type("'webset_search'").describe('The type of object'),
  websetId: type('string').describe('The unique identifier for the Webset this search belongs to'),
  status: type("'created' | 'pending' | 'running' | 'completed' | 'canceled'").describe(
    'The status of the search',
  ),
  query: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
    .describe('The query used to create the search.'),
  entity: type(EntitySchema)
    .or('null')
    .describe(
      'The entity the search will return results for.\n\nWhen no entity is provided during creation, we will automatically select the best entity based on the query.',
    ),
  criteria: type(
    type({
      description: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe('The description of the criterion'),
      successRate: type('number >= 0 & number <= 100').describe(
        'Value between 0 and 100 representing the percentage of results that meet the criterion.',
      ),
    }),
  )
    .array()
    .describe(
      'The criteria the search will use to evaluate the results. If not provided, we will automatically generate them for you.',
    ),
  count: type('number >= 1').describe(
    'The number of results the search will attempt to find. The actual number of results may be less than this number depending on the search complexity.',
  ),
  maxPeoplePerCompany: type('number.integer >= 1 | null').describe(
    'The soft cap requested for matching people from the same current employer company, or null when no cap was requested.',
  ),
  'behavior?': WebsetSearchBehaviorSchema.describe(
    "The behavior of the search when it is added to a Webset.\n\n- `override`: the search will replace the existing Items found in the Webset and evaluate them against the new criteria. Any Items that don't match the new criteria will be discarded.\n- `append`: the search will add the new Items found to the existing Webset. Any Items that don't match the new criteria will be discarded.",
  ),
  exclude: type(type({ source: "'import' | 'webset'", id: 'string' }))
    .array()
    .describe(
      'Sources (existing imports or websets) used to omit certain results to be found during the search.',
    ),
  scope: type(
    type({
      source: "'import' | 'webset'",
      id: 'string',
      'relationship?': type({
        definition: type('string').describe(
          'What the relationship of the entities you hope to find is relative to the entities contained in the provided source.',
        ),
        limit: 'number >= 1 & number <= 10',
      }),
    }),
  )
    .array()
    .describe('Sources the search is limited to. Empty when the search covers the whole web.'),
  progress: type({
    found: type('number').describe('The number of results found so far'),
    analyzed: type('number').describe('The number of results analyzed so far'),
    completion: type('number >= 0 & number <= 100').describe(
      'The completion percentage of the search',
    ),
    timeLeft: type('number | null').describe(
      'The estimated time remaining in seconds, null if unknown',
    ),
  }).describe('The progress of the search'),
  recall: type(
    type({
      expected: type({
        total: type('number').describe('The estimated total number of potential matches'),
        confidence: type("'high' | 'medium' | 'low'").describe('The confidence in the estimate'),
        bounds: type({
          min: type('number').describe('The minimum estimated total number of potential matches'),
          max: type('number').describe('The maximum estimated total number of potential matches'),
        }),
      }),
      reasoning: type('string').describe('The reasoning for the estimate'),
    }),
  )
    .or('null')
    .describe('Recall metrics for the search, null if not yet computed or requested.'),
  'metadata?': type({
    '[string]': type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  }).describe('Set of key-value pairs you want to associate with this object.'),
  canceledAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time the search was canceled'),
  canceledReason: type(WebsetSearchCanceledReasonSchema)
    .or('null')
    .describe('The reason the search was canceled'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the search was created'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the search was updated'),
})

export type WebsetSearch = typeof WebsetSearchSchema.infer

export const ImportSchema = type({
  id: type('string').describe('The unique identifier for the Import'),
  object: type("'import'").describe('The type of object'),
  status: type("'pending' | 'processing' | 'completed' | 'failed' | 'canceled'").describe(
    'The status of the Import',
  ),
  format: type("'csv' | 'webset'").describe('The format of the import.'),
  entity: type(EntitySchema).or('null').describe('The type of entity the import contains.'),
  title: type('string').describe('The title of the import'),
  count: type('number').describe('The number of entities in the import'),
  metadata: type({
    '[string]': type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  }).describe('Set of key-value pairs you want to associate with this object.'),
  failedReason: type(
    "'invalid_format' | 'invalid_file_content' | 'missing_identifier' | null",
  ).describe('The reason the import failed'),
  failedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the import failed'),
  failedMessage: type('string | null').describe('A human readable message of the import failure'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the import was created'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the import was last updated'),
})

export type Import = typeof ImportSchema.infer

export const WebsetEnrichmentSchema = type({
  id: type('string').describe('The unique identifier for the enrichment'),
  object: type("'webset_enrichment'").describe('The type of object'),
  status: type("'pending' | 'canceled' | 'completed'").describe('The status of the enrichment'),
  websetId: type('string').describe(
    'The unique identifier for the Webset this enrichment belongs to.',
  ),
  title: type('string | null').describe(
    'The title of the enrichment.\n\nThis will be automatically generated based on the description and format.',
  ),
  description: type('string').describe(
    'The description of the enrichment task provided during the creation of the enrichment.',
  ),
  format: type(WebsetEnrichmentFormatSchema)
    .or('null')
    .describe('The format of the enrichment response.'),
  options: type(type(type({ label: type('string').describe('The label of the option') })).array())
    .or('null')
    .describe(
      'When the format is options, the different options for the enrichment agent to choose from.',
    ),
  instructions: type('string | null').describe(
    'The instructions for the enrichment Agent.\n\nThis will be automatically generated based on the description and format.',
  ),
  'metadata?': type({
    '[string]': type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  }).describe('The metadata of the enrichment'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the enrichment was created'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the enrichment was updated'),
})

export type WebsetEnrichment = typeof WebsetEnrichmentSchema.infer

export const MonitorRunSchema = type({
  id: type('string').describe('The unique identifier for the Monitor Run'),
  object: type("'monitor_run'").describe('The type of object'),
  monitorId: type('string').describe('The monitor that the run is associated with'),
  status: type("'created' | 'running' | 'completed' | 'canceled' | 'failed'").describe(
    'The status of the Monitor Run',
  ),
  completedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the run completed'),
  failedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the run failed'),
  failedReason: type('string | null').describe('The reason the run failed'),
  canceledAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the run was canceled'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the run was created'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the run was last updated'),
  type: type("'search' | 'refresh'").describe('The type of the Monitor Run'),
})

export type MonitorRun = typeof MonitorRunSchema.infer

export const MonitorSchema = type({
  id: type('string').describe('The unique identifier for the Monitor'),
  object: type("'monitor'").describe('The type of object'),
  status: type("'enabled' | 'disabled'").describe('The status of the Monitor'),
  websetId: type('string').describe('The id of the Webset the Monitor belongs to'),
  cadence: MonitorCadenceSchema.describe('How often the monitor will run'),
  behavior: MonitorBehaviorSchema.describe('Behavior to perform when monitor runs'),
  lastRun: type(MonitorRunSchema).or('null').describe('The last run of the monitor'),
  nextRunAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date and time when the next run will occur in'),
  metadata: type({
    '[string]': type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  }).describe('Set of key-value pairs you want to associate with this object.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the monitor was created'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the monitor was last updated'),
})

export type Monitor = typeof MonitorSchema.infer

export const WebsetSchema = type({
  id: type('string').describe('The unique identifier for the webset'),
  object: type("'webset'").describe('The type of object'),
  status: type("'idle' | 'pending' | 'running' | 'paused'").describe('The status of the webset'),
  externalId: type('string | null').describe('The external identifier for the webset'),
  title: type('string | null').describe('The title of the webset'),
  searches: type(WebsetSearchSchema)
    .array()
    .describe('The searches that have been performed on the webset.'),
  imports: type(ImportSchema).array().describe('Imports that have been performed on the webset.'),
  enrichments: type(WebsetEnrichmentSchema)
    .array()
    .describe('The Enrichments to apply to the Webset Items.'),
  monitors: type(MonitorSchema).array().describe('The Monitors for the Webset.'),
  'excludes?': type(type({ source: "'import' | 'webset'", id: 'string' }))
    .array()
    .describe(
      'The Excludes sources (existing imports or websets) that apply to all operations within this Webset. Any results found within these sources will be omitted across all search and import operations.',
    ),
  'metadata?': type({
    '[string]': type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  }).describe('Set of key-value pairs you want to associate with this object.'),
  dashboardUrl: type('string.url').describe('The URL to view the webset in the Exa dashboard'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the webset was created'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the webset was updated'),
})

export type Webset = typeof WebsetSchema.infer

export const ListWebsetsResponseSchema = type({
  data: type(WebsetSchema).array().describe('The list of websets'),
  hasMore: type('boolean').describe('Whether there are more results to paginate through'),
  nextCursor: type('string | null').describe(
    'The cursor to paginate through the next set of results',
  ),
})

export type ListWebsetsResponse = typeof ListWebsetsResponseSchema.infer

export const WebsetItemPersonPropertiesSchema = type({
  url: type('string.url').describe('The URL of the person profile'),
  description: type('string').describe('Short description of the relevance of the person'),
  person: type({
    name: type('string').describe('The name of the person'),
    location: type('string | null').describe('The location of the person'),
    position: type('string | null').describe('The current work position of the person'),
    company: type(
      type({
        name: type('string').describe('The name of the company'),
        location: type('string | null').describe(
          'The location the person is working at the company',
        ),
      }),
    ).or('null'),
    pictureUrl: type('string.url | null').describe('The image URL of the person'),
    workHistory: type(
      type({
        title: type('string | null').describe('Job title or position'),
        location: type('string | null').describe('Work location'),
        dates: type(
          type({
            from: type('string | null').describe('Start date'),
            to: type('string | null').describe('End date'),
          }),
        )
          .or('null')
          .describe('Employment dates'),
        company: type(
          type({
            id: type('string | null').describe('Entity ID of the company'),
            name: type('string | null').describe('Company name'),
            linkedinUrl: type('string | null').describe('LinkedIn URL of the company'),
          }),
        ).or('null'),
      }),
    )
      .array()
      .describe('The work history of the person'),
    educationHistory: type(
      type({
        degree: type('string | null').describe('Degree obtained'),
        dates: type(
          type({
            from: type('string | null').describe('Start date'),
            to: type('string | null').describe('End date'),
          }),
        )
          .or('null')
          .describe('Education dates'),
        institution: type(
          type({
            id: type('string | null').describe('Entity ID of the institution'),
            name: type('string | null').describe('Institution name'),
            linkedinUrl: type('string | null').describe('LinkedIn URL of the institution'),
          }),
        ).or('null'),
      }),
    )
      .array()
      .describe('The education history of the person'),
  }),
  type: "'person'",
})

export type WebsetItemPersonProperties = typeof WebsetItemPersonPropertiesSchema.infer

export const WebsetItemCompanyPropertiesSchema = type({
  url: type('string.url').describe('The URL of the company website'),
  description: type('string').describe('Short description of the relevance of the company'),
  content: type('string | null').describe('The text content of the company website'),
  company: type({
    name: type('string').describe('The name of the company'),
    location: type('string | null').describe('The main location of the company'),
    employees: type('number.integer | null').describe('The number of employees of the company'),
    industry: type('string | null').describe('The industry of the company'),
    about: type('string | null').describe('A short description of the company'),
    logoUrl: type('string.url | null').describe('The logo URL of the company'),
    foundedYear: type('number | null').describe('The year the company was founded'),
    headquarters: type(
      type({
        address: type('string | null').describe('The street address of the headquarters'),
        city: type('string | null').describe('The city of the headquarters'),
        state: type('string | null').describe('The state or region of the headquarters'),
        postalCode: type('string | null').describe('The postal code of the headquarters'),
        country: type('string | null').describe('The country of the headquarters'),
        countryCode: type('string | null').describe('The ISO country code of the headquarters'),
      }),
    )
      .or('null')
      .describe('The structured headquarters address of the company'),
    financials: type(
      type({
        revenueAnnual: type('number | null').describe('The annual revenue of the company (USD)'),
        fundingTotal: type('number | null').describe(
          'The total funding raised by the company (USD)',
        ),
        fundingLatestRound: type(
          type({
            name: type('string | null').describe('The name of the funding round (e.g. Series A)'),
            date: type('string | null').describe('The date of the funding round'),
            amount: type('number | null').describe('The amount raised in the funding round (USD)'),
          }),
        )
          .or('null')
          .describe('The latest funding round'),
      }),
    )
      .or('null')
      .describe('Financial information about the company'),
    webTraffic: type(
      type({
        visitsMonthly: type('number | null').describe('The estimated monthly website visits'),
        uniqueVisitors: type('number | null').describe('The estimated monthly unique visitors'),
      }),
    )
      .or('null')
      .describe('Web traffic metrics for the company'),
  }),
  type: "'company'",
})

export type WebsetItemCompanyProperties = typeof WebsetItemCompanyPropertiesSchema.infer

export const WebsetItemArticlePropertiesSchema = type({
  url: type('string.url').describe('The URL of the article'),
  description: type('string').describe('Short description of the relevance of the article'),
  content: type('string | null').describe('The text content for the article'),
  article: type({
    title: type('string | null').describe('The title of the article'),
    author: type('string | null').describe('The author(s) of the article'),
    publishedAt: type('string | null').describe('The date and time the article was published'),
  }),
  type: "'article'",
})

export type WebsetItemArticleProperties = typeof WebsetItemArticlePropertiesSchema.infer

export const WebsetItemResearchPaperPropertiesSchema = type({
  url: type('string.url').describe('The URL of the research paper'),
  description: type('string').describe('Short description of the relevance of the research paper'),
  content: type('string | null').describe('The text content of the research paper'),
  researchPaper: type({
    title: type('string | null').describe('The title of the research paper'),
    author: type('string | null').describe('The author(s) of the research paper'),
    publishedAt: type('string | null').describe(
      'The date and time the research paper was published',
    ),
  }),
  type: "'research_paper'",
})

export type WebsetItemResearchPaperProperties = typeof WebsetItemResearchPaperPropertiesSchema.infer

export const WebsetItemCustomPropertiesSchema = type({
  url: type('string.url').describe('The URL of the Item'),
  description: type('string').describe('Short description of the Item'),
  content: type('string | null').describe('The text content of the Item'),
  custom: type({
    title: type('string | null').describe('The title of the website'),
    author: type('string | null').describe('The author(s) of the website'),
    publishedAt: type('string | null').describe('The date and time the website was published'),
  }),
  type: "'custom'",
})

export type WebsetItemCustomProperties = typeof WebsetItemCustomPropertiesSchema.infer

export const WebsetItemEvaluationSchema = type({
  criterion: type('string').describe('The description of the criterion'),
  reasoning: type('string').describe('The reasoning for the result of the evaluation'),
  satisfied: type("'yes' | 'no' | 'unclear'").describe('The satisfaction of the criterion'),
  'references?': type(
    type({
      title: type('string | null').describe('The title of the reference'),
      snippet: type('string | null').describe('The relevant snippet of the reference content'),
      url: type('string.url').describe('The URL of the reference'),
    }),
  )
    .array()
    .describe('The references used to generate the result.'),
})

export type WebsetItemEvaluation = typeof WebsetItemEvaluationSchema.infer

export const EnrichmentResultSchema = type({
  object: type("'enrichment_result'").describe('The type of object'),
  status: type("'pending' | 'completed' | 'canceled'").describe(
    'The status of the enrichment result.',
  ),
  format: WebsetEnrichmentFormatSchema,
  result: type('string[] | null').describe('The result of the enrichment.'),
  reasoning: type('string | null').describe('The reasoning for the result when an Agent is used.'),
  references: type(
    type({
      title: type('string | null').describe('The title of the reference'),
      snippet: type('string | null').describe('The relevant snippet of the reference content'),
      url: type('string.url').describe('The URL of the reference'),
    }),
  )
    .array()
    .describe('The references used to generate the result.'),
  enrichmentId: type('string').describe('The id of the Enrichment that generated the result'),
})

export type EnrichmentResult = typeof EnrichmentResultSchema.infer

export const WebsetItemSchema = type({
  id: type('string').describe('The unique identifier for the Webset Item'),
  object: type("'webset_item'").describe('The type of object'),
  source: type("'search' | 'import'").describe('The source of the Item'),
  sourceId: type('string').describe('The unique identifier for the source'),
  'sourceEntityId?': type('string').describe(
    'The original identifier used to resolve this item (e.g., email, name, or URL). Only relevant when the source is import.',
  ),
  'scopeId?': type('string').describe(
    'The import that sourced this item, when the item came from a scoped search with evaluate enabled on the import.',
  ),
  websetId: type('string').describe('The unique identifier for the Webset this Item belongs to.'),
  properties: type(
    type(
      type(type(WebsetItemPersonPropertiesSchema).or(WebsetItemCompanyPropertiesSchema)).or(
        WebsetItemArticlePropertiesSchema,
      ),
    ).or(WebsetItemResearchPaperPropertiesSchema),
  )
    .or(WebsetItemCustomPropertiesSchema)
    .describe('The properties of the Item'),
  evaluations: type(WebsetItemEvaluationSchema)
    .array()
    .describe('The criteria evaluations of the item'),
  enrichments: type(type(EnrichmentResultSchema).array())
    .or('null')
    .describe('The enrichments results of the Webset item'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the item was created'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the item was last updated'),
})

export type WebsetItem = typeof WebsetItemSchema.infer

export const GetWebsetResponseSchema = type(WebsetSchema).and(
  type({
    'items?': type(WebsetItemSchema)
      .array()
      .describe(
        'When expand query parameter contains `items`, this will contain the items in the webset',
      ),
  }),
)

export type GetWebsetResponse = typeof GetWebsetResponseSchema.infer

export const ListWebsetItemResponseSchema = type({
  data: type(WebsetItemSchema).array().describe('The list of webset items'),
  hasMore: type('boolean').describe('Whether there are more Items to paginate through'),
  nextCursor: type('string | null').describe(
    'The cursor to paginate through the next set of Items',
  ),
})

export type ListWebsetItemResponse = typeof ListWebsetItemResponseSchema.infer

export const WebsetItemPreviewSchema = type({
  id: type('string').describe('The unique identifier for the preview item'),
  properties: type(
    type(
      type(type(WebsetItemPersonPropertiesSchema).or(WebsetItemCompanyPropertiesSchema)).or(
        WebsetItemArticlePropertiesSchema,
      ),
    ).or(WebsetItemResearchPaperPropertiesSchema),
  )
    .or(WebsetItemCustomPropertiesSchema)
    .describe('The properties of the preview item'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the preview was created'),
})

export type WebsetItemPreview = typeof WebsetItemPreviewSchema.infer

export const PreviewWebsetResponseSchema = type({
  search: type({
    entity: type(
      type(type(type(CompanyEntitySchema).or(PersonEntitySchema)).or(ArticleEntitySchema)).or(
        ResearchPaperEntitySchema,
      ),
    )
      .or(CustomEntitySchema)
      .describe('Detected entity from the query.'),
    criteria: type(type({ description: 'string' }))
      .array()
      .describe('Detected criteria from the query.'),
  }),
  enrichments: type(
    type({
      description: type('string').describe('Description of the enrichment.'),
      format: type("'text' | 'date' | 'number' | 'options' | 'email' | 'phone' | 'url'").describe(
        'Format of the enrichment.',
      ),
      'options?': type(type({ label: type('string').describe('Label of the option.') }))
        .array()
        .describe('When format is options, the options detected from the query.'),
    }),
  )
    .array()
    .describe('Detected enrichments from the query.'),
  items: type(WebsetItemPreviewSchema)
    .array()
    .describe('Preview items matching the search criteria.'),
})

export type PreviewWebsetResponse = typeof PreviewWebsetResponseSchema.infer

export const ListMonitorsResponseSchema = type({
  data: type(MonitorSchema).array().describe('The list of monitors'),
  hasMore: type('boolean').describe('Whether there are more results to paginate through'),
  nextCursor: type('string | null').describe(
    'The cursor to paginate through the next set of results',
  ),
})

export type ListMonitorsResponse = typeof ListMonitorsResponseSchema.infer

export const ListMonitorRunsResponseSchema = type({
  data: type(MonitorRunSchema).array().describe('The list of monitor runs'),
  hasMore: type('boolean').describe('Whether there are more results to paginate through'),
  nextCursor: type('string | null').describe(
    'The cursor to paginate through the next set of results',
  ),
})

export type ListMonitorRunsResponse = typeof ListMonitorRunsResponseSchema.infer

export const CreateImportResponseSchema = type({
  id: type('string').describe('The unique identifier for the Import'),
  object: type("'import'").describe('The type of object'),
  status: type("'pending' | 'processing' | 'completed' | 'failed' | 'canceled'").describe(
    'The status of the Import',
  ),
  format: type("'csv' | 'webset'").describe('The format of the import.'),
  entity: type(EntitySchema).or('null').describe('The type of entity the import contains.'),
  title: type('string').describe('The title of the import'),
  count: type('number').describe('The number of entities in the import'),
  metadata: type({
    '[string]': type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  }).describe('Set of key-value pairs you want to associate with this object.'),
  failedReason: type(
    "'invalid_format' | 'invalid_file_content' | 'missing_identifier' | null",
  ).describe('The reason the import failed'),
  failedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the import failed'),
  failedMessage: type('string | null').describe('A human readable message of the import failure'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the import was created'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the import was last updated'),
  uploadUrl: type('string').describe('The URL to upload the file to'),
  uploadValidUntil: type('string').describe(
    'The date and time until the upload URL is valid. The upload URL will be valid for 1 hour.',
  ),
}).describe('An Import with the URL to upload your file to.')

export type CreateImportResponse = typeof CreateImportResponseSchema.infer

export const ListImportsResponseSchema = type({
  data: type(ImportSchema).array().describe('The list of imports'),
  hasMore: type('boolean').describe('Whether there are more results to paginate through'),
  nextCursor: type('string | null').describe(
    'The cursor to paginate through the next set of results',
  ),
})

export type ListImportsResponse = typeof ListImportsResponseSchema.infer

export const WebhookSchema = type({
  id: type('string').describe('The unique identifier for the webhook'),
  object: type("'webhook'").describe('The type of object'),
  status: type("'active' | 'inactive'").describe('The status of the webhook'),
  events: type(type(EventTypeSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('The events to trigger the webhook'),
  url: type('string.url').describe('The URL to send the webhook to'),
  secret: type('string | null').describe(
    'The secret to verify the webhook signature. Only returned on Webhook creation.',
  ),
  'metadata?': type({
    '[string]': type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  }).describe('The metadata of the webhook'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the webhook was created'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the webhook was last updated'),
})

export type Webhook = typeof WebhookSchema.infer

export const ListWebhooksResponseSchema = type({
  data: type(WebhookSchema).array().describe('The list of webhooks'),
  hasMore: type('boolean').describe('Whether there are more results to paginate through'),
  nextCursor: type('string | null').describe(
    'The cursor to paginate through the next set of results',
  ),
})

export type ListWebhooksResponse = typeof ListWebhooksResponseSchema.infer

export const WebhookAttemptSchema = type({
  id: type('string').describe('The unique identifier for the webhook attempt'),
  object: type("'webhook_attempt'").describe('The type of object'),
  eventId: type('string').describe('The unique identifier for the event'),
  eventType: EventTypeSchema.describe('The type of event'),
  webhookId: type('string').describe('The unique identifier for the webhook'),
  url: type('string').describe('The URL that was used during the attempt'),
  successful: type('boolean').describe('Whether the attempt was successful'),
  responseHeaders: type({ '[string]': 'string' }).describe('The headers of the response'),
  responseBody: type('string | null').describe('The body of the response'),
  responseStatusCode: type('number').describe('The status code of the response'),
  attempt: type('number').describe('The attempt number of the webhook'),
  attemptedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the webhook attempt was made'),
})

export type WebhookAttempt = typeof WebhookAttemptSchema.infer

export const ListWebhookAttemptsResponseSchema = type({
  data: type(WebhookAttemptSchema).array().describe('The list of webhook attempts'),
  hasMore: type('boolean').describe('Whether there are more results to paginate through'),
  nextCursor: type('string | null').describe(
    'The cursor to paginate through the next set of results',
  ),
})

export type ListWebhookAttemptsResponse = typeof ListWebhookAttemptsResponseSchema.infer

export const EventSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type({
                                  id: type('string').describe(
                                    'The unique identifier for the event',
                                  ),
                                  object: type("'event'").describe('The type of object'),
                                  data: WebsetSchema,
                                  createdAt: type(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ).describe('The date and time the event was created'),
                                  type: type("'webset.created'").describe('The type of event'),
                                }),
                              ).or(
                                type({
                                  id: type('string').describe(
                                    'The unique identifier for the event',
                                  ),
                                  object: type("'event'").describe('The type of object'),
                                  data: WebsetSchema,
                                  createdAt: type(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ).describe('The date and time the event was created'),
                                  type: type("'webset.deleted'").describe('The type of event'),
                                }),
                              ),
                            ).or(
                              type({
                                id: type('string').describe('The unique identifier for the event'),
                                object: type("'event'").describe('The type of object'),
                                data: WebsetSchema,
                                createdAt: type(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ).describe('The date and time the event was created'),
                                type: type("'webset.idle'").describe('The type of event'),
                              }),
                            ),
                          ).or(
                            type({
                              id: type('string').describe('The unique identifier for the event'),
                              object: type("'event'").describe('The type of object'),
                              data: WebsetSchema,
                              createdAt: type(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ).describe('The date and time the event was created'),
                              type: type("'webset.paused'").describe('The type of event'),
                            }),
                          ),
                        ).or(
                          type({
                            id: type('string').describe('The unique identifier for the event'),
                            object: type("'event'").describe('The type of object'),
                            data: WebsetItemSchema,
                            createdAt: type(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ).describe('The date and time the event was created'),
                            type: type("'webset.item.created'").describe('The type of event'),
                          }),
                        ),
                      ).or(
                        type({
                          id: type('string').describe('The unique identifier for the event'),
                          object: type("'event'").describe('The type of object'),
                          data: WebsetItemSchema,
                          createdAt: type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe('The date and time the event was created'),
                          type: type("'webset.item.enriched'").describe('The type of event'),
                        }),
                      ),
                    ).or(
                      type({
                        id: type('string').describe('The unique identifier for the event'),
                        object: type("'event'").describe('The type of object'),
                        data: WebsetSearchSchema,
                        createdAt: type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ).describe('The date and time the event was created'),
                        type: type("'webset.search.created'").describe('The type of event'),
                      }),
                    ),
                  ).or(
                    type({
                      id: type('string').describe('The unique identifier for the event'),
                      object: type("'event'").describe('The type of object'),
                      data: WebsetSearchSchema,
                      createdAt: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('The date and time the event was created'),
                      type: type("'webset.search.updated'").describe('The type of event'),
                    }),
                  ),
                ).or(
                  type({
                    id: type('string').describe('The unique identifier for the event'),
                    object: type("'event'").describe('The type of object'),
                    data: WebsetSearchSchema,
                    createdAt: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('The date and time the event was created'),
                    type: type("'webset.search.canceled'").describe('The type of event'),
                  }),
                ),
              ).or(
                type({
                  id: type('string').describe('The unique identifier for the event'),
                  object: type("'event'").describe('The type of object'),
                  data: WebsetSearchSchema,
                  createdAt: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('The date and time the event was created'),
                  type: type("'webset.search.completed'").describe('The type of event'),
                }),
              ),
            ).or(
              type({
                id: type('string').describe('The unique identifier for the event'),
                object: type("'event'").describe('The type of object'),
                data: ImportSchema,
                createdAt: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('The date and time the event was created'),
                type: type("'import.created'").describe('The type of event'),
              }),
            ),
          ).or(
            type({
              id: type('string').describe('The unique identifier for the event'),
              object: type("'event'").describe('The type of object'),
              data: ImportSchema,
              createdAt: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('The date and time the event was created'),
              type: type("'import.completed'").describe('The type of event'),
            }),
          ),
        ).or(
          type({
            id: type('string').describe('The unique identifier for the event'),
            object: type("'event'").describe('The type of object'),
            data: MonitorSchema,
            createdAt: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date and time the event was created'),
            type: type("'monitor.created'").describe('The type of event'),
          }),
        ),
      ).or(
        type({
          id: type('string').describe('The unique identifier for the event'),
          object: type("'event'").describe('The type of object'),
          data: MonitorSchema,
          createdAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The date and time the event was created'),
          type: type("'monitor.updated'").describe('The type of event'),
        }),
      ),
    ).or(
      type({
        id: type('string').describe('The unique identifier for the event'),
        object: type("'event'").describe('The type of object'),
        data: MonitorSchema,
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time the event was created'),
        type: type("'monitor.deleted'").describe('The type of event'),
      }),
    ),
  ).or(
    type({
      id: type('string').describe('The unique identifier for the event'),
      object: type("'event'").describe('The type of object'),
      data: MonitorRunSchema,
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time the event was created'),
      type: type("'monitor.run.created'").describe('The type of event'),
    }),
  ),
).or(
  type({
    id: type('string').describe('The unique identifier for the event'),
    object: type("'event'").describe('The type of object'),
    data: MonitorRunSchema,
    createdAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date and time the event was created'),
    type: type("'monitor.run.completed'").describe('The type of event'),
  }),
)

export type Event = typeof EventSchema.infer

export const ListEventsResponseSchema = type({
  data: type(EventSchema).array().describe('The list of events'),
  hasMore: type('boolean').describe('Whether there are more results to paginate through'),
  nextCursor: type('string | null').describe(
    'The cursor to paginate through the next set of results',
  ),
})

export type ListEventsResponse = typeof ListEventsResponseSchema.infer

export const AcceptHeaderParamsSchema = type("'application/json' | 'text/event-stream'").describe(
  'Set to `text/event-stream` to receive server-sent events.',
)
export const ExaBetaHeaderParamsSchema = type('string').describe(
  'Comma-separated beta feature tokens for opting into experimental features.',
)
export const LastEventIdParamsSchema = type('string').describe(
  'For SSE replay, return only events after this event ID.',
)
export const BatchesBetaHeaderParamsSchema = type("'batches-2026-06-06'").describe(
  'Required beta token for the Batch API.',
)

export const XRequestIdHeaderSchema = type('string')
export const XExaQueuedHeaderSchema = type("'true' | 'false'")
export const XExaQueueMsHeaderSchema = type('string')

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
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const UnauthorizedResponseResponse = {
  description: 'The API key is missing or invalid.',
  headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const ForbiddenResponseResponse = {
  description:
    'The team is not permitted to use this endpoint (`TEAM_BLOCKED`), or the feature is not enabled for it (`FEATURE_DISABLED`).',
  headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const TooManyRequestsResponseResponse = {
  description: 'A rate limit for this API key, team, or network was exceeded.',
  headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const InternalServerErrorResponseResponse = {
  description: 'An unexpected error occurred while processing the request.',
  headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const ServiceUnavailableResponseResponse = {
  description:
    'Exa is temporarily over capacity or unavailable. The request was not processed; retry with exponential backoff.',
  headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const PaymentRequiredResponseResponse = {
  description: 'The team is out of credits or a spending budget has been exceeded.',
  headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const NotFoundResponseResponse = {
  description: 'The requested resource does not exist.',
  headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const ConflictResponseResponse = {
  description: 'The request conflicts with the current state of the resource.',
  headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
  content: { 'application/json': { schema: ErrorResponseSchema } },
}

export const postSearchHandler = defineHandler({
  json: { '~standard': SearchRequestSchema['~standard'] },
  response: { '~standard': SearchResponseSchema['~standard'] },
})

export const postContentsHandler = defineHandler({
  json: { '~standard': ContentsRequestSchema['~standard'] },
  response: { '~standard': ContentsResponseSchema['~standard'] },
})

export const postAnswerHandler = defineHandler({
  json: { '~standard': AnswerRequestSchema['~standard'] },
  response: { '~standard': AnswerResponseSchema['~standard'] },
})

export const postFindSimilarHandler = defineHandler({
  json: { '~standard': FindSimilarRequestSchema['~standard'] },
  response: { '~standard': FindSimilarResponseSchema['~standard'] },
})

export const getMonitorsHandler = defineHandler({
  query: {
    '~standard': type({
      'status?': type("'active' | 'paused' | 'disabled'").describe('Filter monitors by status'),
      'cursor?': type('string').describe('Pagination cursor from a previous response'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Number of results per page'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
        .describe('Filter monitors by name (case-insensitive substring match)'),
      'metadata?': type({ '[string]': 'string' }).describe(
        'Filter monitors by metadata key-value pairs (exact match, AND semantics). Use bracket notation: `metadata[key]=value`.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListSearchMonitorsResponseSchema['~standard'] },
})

export const postMonitorsHandler = defineHandler({
  json: { '~standard': CreateSearchMonitorParametersSchema['~standard'] },
  response: { '~standard': CreateSearchMonitorResponseSchema['~standard'] },
})

export const postMonitorsBatchHandler = defineHandler({
  json: { '~standard': BatchMonitorsRequestSchema['~standard'] },
  response: { '~standard': BatchMonitorsResponseSchema['~standard'] },
})

export const getMonitorsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('The monitor ID') })['~standard'] },
  response: { '~standard': SearchMonitorSchema['~standard'] },
})

export const deleteMonitorsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('The monitor ID') })['~standard'] },
  response: { '~standard': SearchMonitorSchema['~standard'] },
})

export const patchMonitorsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('The monitor ID') })['~standard'] },
  json: { '~standard': UpdateSearchMonitorParametersSchema['~standard'] },
  response: { '~standard': SearchMonitorSchema['~standard'] },
})

export const postMonitorsIdTriggerHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('The monitor ID') })['~standard'] },
  response: { '~standard': TriggerSearchMonitorResponseSchema['~standard'] },
})

export const getMonitorsIdRunsHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('The monitor ID') })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Pagination cursor from a previous response'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Number of results per page'),
    })['~standard'],
  },
  response: { '~standard': ListSearchMonitorRunsResponseSchema['~standard'] },
})

export const getMonitorsIdRunsRunIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').describe('The monitor ID'),
      runId: type('string').describe('The run ID'),
    })['~standard'],
  },
  response: { '~standard': SearchMonitorRunSchema['~standard'] },
})

export const getAgentRunsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Number of results per page'),
      'cursor?': AgentRunIdSchema.describe(
        'Cursor for pagination. Use the `nextCursor` value from the previous run list response.',
      ),
    })['~standard'],
  },
  response: { '~standard': AgentRunListSchema['~standard'] },
})

export const postAgentRunsHandler = defineHandler({
  header: {
    '~standard': type({
      'accept?': type("'application/json' | 'text/event-stream'").describe(
        'Set to `text/event-stream` to receive server-sent events.',
      ),
      'exa-beta?': type('string').describe(
        'Comma-separated beta feature tokens for opting into experimental features.',
      ),
    })['~standard'],
  },
  json: { '~standard': CreateAgentRunRequestSchema['~standard'] },
  response: { '~standard': AgentRunSchema['~standard'] },
})

export const getAgentRunsIdHandler = defineHandler({
  param: { '~standard': type({ id: AgentRunIdSchema.describe('Agent run ID.') })['~standard'] },
  response: { '~standard': AgentRunSchema['~standard'] },
})

export const deleteAgentRunsIdHandler = defineHandler({
  param: { '~standard': type({ id: AgentRunIdSchema.describe('Agent run ID.') })['~standard'] },
  response: { '~standard': DeleteAgentRunResponseSchema['~standard'] },
})

export const postAgentRunsIdCancelHandler = defineHandler({
  param: { '~standard': type({ id: AgentRunIdSchema.describe('Agent run ID.') })['~standard'] },
  response: { '~standard': AgentRunSchema['~standard'] },
})

export const postAgentRunsIdStopHandler = defineHandler({
  param: { '~standard': type({ id: AgentRunIdSchema.describe('Agent run ID.') })['~standard'] },
  response: { '~standard': AgentRunSchema['~standard'] },
})

export const getAgentRunsIdEventsHandler = defineHandler({
  param: { '~standard': type({ id: AgentRunIdSchema.describe('Agent run ID.') })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Number of results per page'),
      'cursor?': type('string').describe(
        'Cursor for pagination. Use the `nextCursor` value from the previous event list response.',
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'accept?': type("'application/json' | 'text/event-stream'").describe(
        'Set to `text/event-stream` to receive server-sent events.',
      ),
      'last-event-id?': type('string').describe(
        'For SSE replay, return only events after this event ID.',
      ),
    })['~standard'],
  },
  response: { '~standard': AgentRunEventListSchema['~standard'] },
})

export const getBatchesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').describe('Pagination cursor from a previous response'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1')
        .describe(
          'Maximum number of batches to return per page. Defaults to 100 when omitted; there is no upper bound.',
        ),
      'status?': type("'completed'").describe(
        'Return only completed batches, ordered by expiry. Send it on every page request when paginating.',
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'exa-beta': type("'batches-2026-06-06'").describe('Required beta token for the Batch API.'),
    })['~standard'],
  },
  response: { '~standard': BatchListSchema['~standard'] },
})

export const postBatchesHandler = defineHandler({
  header: {
    '~standard': type({
      'exa-beta': type("'batches-2026-06-06'").describe('Required beta token for the Batch API.'),
    })['~standard'],
  },
  json: { '~standard': CreateBatchRequestSchema['~standard'] },
  response: { '~standard': BatchSchema['~standard'] },
})

export const getBatchesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Batch ID.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'exa-beta': type("'batches-2026-06-06'").describe('Required beta token for the Batch API.'),
    })['~standard'],
  },
  response: { '~standard': BatchSchema['~standard'] },
})

export const deleteBatchesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Batch ID.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'exa-beta': type("'batches-2026-06-06'").describe('Required beta token for the Batch API.'),
    })['~standard'],
  },
  response: { '~standard': DeletedBatchSchema['~standard'] },
})

export const postBatchesIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Batch ID.'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'exa-beta': type("'batches-2026-06-06'").describe('Required beta token for the Batch API.'),
    })['~standard'],
  },
  response: { '~standard': BatchSchema['~standard'] },
})

export const getV0TeamsMeHandler = defineHandler({
  response: { '~standard': WebsetsTeamInfoSchema['~standard'] },
})

export const getV0WebsetsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1 & number <= 100'),
      'search?': type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    })['~standard'],
  },
  response: { '~standard': ListWebsetsResponseSchema['~standard'] },
})

export const postV0WebsetsHandler = defineHandler({
  json: { '~standard': CreateWebsetParametersSchema['~standard'] },
  response: { '~standard': WebsetSchema['~standard'] },
})

export const getV0WebsetsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'expand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'items'[]"),
    })['~standard'],
  },
  response: { '~standard': GetWebsetResponseSchema['~standard'] },
})

export const postV0WebsetsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': UpdateWebsetRequestSchema['~standard'] },
  response: { '~standard': WebsetSchema['~standard'] },
})

export const deleteV0WebsetsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': WebsetSchema['~standard'] },
})

export const postV0WebsetsIdCancelHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': WebsetSchema['~standard'] },
})

export const postV0WebsetsWebsetSearchesHandler = defineHandler({
  param: { '~standard': type({ webset: 'string' })['~standard'] },
  json: { '~standard': CreateWebsetSearchParametersSchema['~standard'] },
  response: { '~standard': WebsetSearchSchema['~standard'] },
})

export const getV0WebsetsWebsetSearchesIdHandler = defineHandler({
  param: { '~standard': type({ webset: 'string', id: 'string' })['~standard'] },
  response: { '~standard': WebsetSearchSchema['~standard'] },
})

export const postV0WebsetsWebsetSearchesIdCancelHandler = defineHandler({
  param: { '~standard': type({ webset: 'string', id: 'string' })['~standard'] },
  response: { '~standard': WebsetSearchSchema['~standard'] },
})

export const postV0WebsetsWebsetEnrichmentsHandler = defineHandler({
  param: { '~standard': type({ webset: 'string' })['~standard'] },
  json: { '~standard': CreateEnrichmentParametersSchema['~standard'] },
  response: { '~standard': WebsetEnrichmentSchema['~standard'] },
})

export const getV0WebsetsWebsetEnrichmentsIdHandler = defineHandler({
  param: { '~standard': type({ webset: 'string', id: 'string' })['~standard'] },
  response: { '~standard': WebsetEnrichmentSchema['~standard'] },
})

export const deleteV0WebsetsWebsetEnrichmentsIdHandler = defineHandler({
  param: { '~standard': type({ webset: 'string', id: 'string' })['~standard'] },
  response: { '~standard': WebsetEnrichmentSchema['~standard'] },
})

export const patchV0WebsetsWebsetEnrichmentsIdHandler = defineHandler({
  param: { '~standard': type({ webset: 'string', id: 'string' })['~standard'] },
  json: { '~standard': UpdateEnrichmentParametersSchema['~standard'] },
})

export const postV0WebsetsWebsetEnrichmentsIdCancelHandler = defineHandler({
  param: { '~standard': type({ webset: 'string', id: 'string' })['~standard'] },
  response: { '~standard': WebsetEnrichmentSchema['~standard'] },
})

export const getV0WebsetsWebsetItemsIdHandler = defineHandler({
  param: { '~standard': type({ webset: 'string', id: 'string' })['~standard'] },
  response: { '~standard': WebsetItemSchema['~standard'] },
})

export const deleteV0WebsetsWebsetItemsIdHandler = defineHandler({
  param: { '~standard': type({ webset: 'string', id: 'string' })['~standard'] },
  response: { '~standard': WebsetItemSchema['~standard'] },
})

export const getV0WebsetsWebsetItemsHandler = defineHandler({
  param: { '~standard': type({ webset: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sourceId?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListWebsetItemResponseSchema['~standard'] },
})

export const postV0WebsetsPreviewHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': PreviewWebsetParametersSchema['~standard'] },
  response: { '~standard': PreviewWebsetResponseSchema['~standard'] },
})

export const getV0MonitorsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'websetId?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListMonitorsResponseSchema['~standard'] },
})

export const postV0MonitorsHandler = defineHandler({
  json: { '~standard': CreateMonitorParametersSchema['~standard'] },
  response: { '~standard': MonitorSchema['~standard'] },
})

export const getV0MonitorsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': MonitorSchema['~standard'] },
})

export const deleteV0MonitorsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': MonitorSchema['~standard'] },
})

export const patchV0MonitorsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': UpdateMonitorSchema['~standard'] },
  response: { '~standard': MonitorSchema['~standard'] },
})

export const getV0MonitorsMonitorRunsHandler = defineHandler({
  param: { '~standard': type({ monitor: 'string' })['~standard'] },
  response: { '~standard': ListMonitorRunsResponseSchema['~standard'] },
})

export const getV0MonitorsMonitorRunsIdHandler = defineHandler({
  param: { '~standard': type({ monitor: 'string', id: 'string' })['~standard'] },
  response: { '~standard': MonitorRunSchema['~standard'] },
})

export const getV0ImportsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': ListImportsResponseSchema['~standard'] },
})

export const postV0ImportsHandler = defineHandler({
  json: { '~standard': CreateImportParametersSchema['~standard'] },
  response: { '~standard': CreateImportResponseSchema['~standard'] },
})

export const getV0ImportsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ImportSchema['~standard'] },
})

export const deleteV0ImportsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ImportSchema['~standard'] },
})

export const patchV0ImportsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': UpdateImportSchema['~standard'] },
  response: { '~standard': ImportSchema['~standard'] },
})

export const getV0WebhooksHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': ListWebhooksResponseSchema['~standard'] },
})

export const postV0WebhooksHandler = defineHandler({
  json: { '~standard': CreateWebhookParametersSchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const getV0WebhooksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const deleteV0WebhooksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const patchV0WebhooksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': UpdateWebhookParametersSchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const getV0WebhooksIdAttemptsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'eventType?': EventTypeSchema,
      'successful?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ListWebhookAttemptsResponseSchema['~standard'] },
})

export const getV0EventsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': ListEventsResponseSchema['~standard'] },
})

export const getV0EventsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EventSchema['~standard'] },
})
