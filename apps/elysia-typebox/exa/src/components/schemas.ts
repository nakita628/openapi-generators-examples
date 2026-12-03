import { t } from 'elysia'

export const JsonValueSchema = t.Recursive((Self) =>
  t.Union(
    [t.Null(), t.Boolean(), t.Number(), t.String(), t.Array(Self), t.Record(t.String(), Self)],
    { description: 'Any JSON value.' },
  ),
)

export const ContentsOptionsSchema = t.Object({
  text: t.Optional(
    t.Union([
      t.Union(
        [
          t.Boolean({
            title: 'Simple text retrieval',
            description:
              'If true, returns full page text with default settings. If false, disables text return.',
            default: false,
          }),
          t.Object(
            {
              maxCharacters: t.Optional(
                t.Union([
                  t.Integer({
                    minimum: 1,
                    maximum: 1000000,
                    description:
                      'Maximum character limit for the full page text. Useful for controlling response size and API costs.',
                  }),
                  t.Null(),
                ]),
              ),
              includeHtmlTags: t.Optional(
                t.Union([
                  t.Boolean({
                    description:
                      'If true, include lightweight HTML tags in returned text instead of plain markdown-style text.',
                    default: false,
                  }),
                  t.Null(),
                ]),
              ),
              verbosity: t.Optional(
                t.Union([
                  t.UnionEnum(['compact', 'standard', 'full'], {
                    description:
                      'Controls text rendering verbosity. compact focuses on main content, standard includes more surrounding page context, and full requests the most complete rendered text. Some pages may produce identical standard and full output.',
                    default: 'compact',
                  }),
                  t.Null(),
                ]),
              ),
              includeSections: t.Optional(
                t.Union([
                  t.Array(
                    t.UnionEnum(
                      ['header', 'navigation', 'banner', 'body', 'sidebar', 'footer', 'metadata'],
                      { default: undefined },
                    ),
                    {
                      description:
                        'Best-effort. Only include content classified into these semantic page sections. Section classification may be unavailable or incomplete for some pages; validate output if strict filtering is required.',
                    },
                  ),
                  t.Null(),
                ]),
              ),
              excludeSections: t.Optional(
                t.Union([
                  t.Array(
                    t.UnionEnum(
                      ['header', 'navigation', 'banner', 'body', 'sidebar', 'footer', 'metadata'],
                      { default: undefined },
                    ),
                    {
                      description:
                        'Exclude content classified into these semantic page sections. Section classification is best-effort.',
                    },
                  ),
                  t.Null(),
                ]),
              ),
            },
            {
              title: 'Advanced text options',
              description:
                'Advanced options for controlling text extraction. Use this when you need to limit text length or include HTML structure. Set `maxAgeHours: 0` to apply `includeHtmlTags`, `verbosity`, and section filters to freshly fetched content.',
            },
          ),
        ],
        { description: 'Text extraction options for each result.' },
      ),
      t.Null(),
    ]),
  ),
  highlights: t.Optional(
    t.Union([
      t.Union(
        [
          t.Boolean({
            title: 'Simple highlights retrieval',
            description:
              'If true, returns highlights with default settings. If false, disables highlights.',
            default: false,
          }),
          t.Object(
            {
              query: t.Optional(
                t.Union([
                  t.String({
                    description: 'Custom query that guides which highlights the LLM picks.',
                  }),
                  t.Null(),
                ]),
              ),
              verbosity: t.Optional(
                t.Union([
                  t.UnionEnum(['low', 'medium', 'high'], {
                    description:
                      'Preset highlight length: `low`, `medium`, and `high` allocate progressively larger token budgets for the returned highlights. With highlights.dynamic, the preset sets a single shared budget across the whole result set instead of a per-URL budget. Exact budgets are tuned by Exa and may change. Not compatible with maxCharacters or numSentences. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `verbosity` without it are rejected.',
                    default: undefined,
                  }),
                  t.Null(),
                ]),
              ),
              dynamic: t.Optional(
                t.Union([
                  t.Boolean({
                    description:
                      'Enable Dynamic Highlights (research preview): considers all results together and allocates a single shared context budget across the result set instead of a per-document budget. Not compatible with maxCharacters. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `dynamic` without it are rejected.',
                  }),
                  t.Null(),
                ]),
              ),
              maxCharacters: t.Optional(
                t.Union([
                  t.Integer({
                    minimum: 1,
                    maximum: 1000000,
                    description:
                      'Maximum number of characters to return for highlights. Controls the total length of highlight text returned per URL. Not compatible with highlights.dynamic.',
                  }),
                  t.Null(),
                ]),
              ),
              numSentences: t.Optional(
                t.Union([
                  t.Integer({
                    minimum: 1,
                    maximum: 9007199254740991,
                    description:
                      'Deprecated. Use `maxCharacters` instead. Currently mapped to a character budget of about 1333 characters per sentence. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
                    deprecated: true,
                  }),
                  t.Null(),
                ]),
              ),
              highlightsPerUrl: t.Optional(
                t.Union([
                  t.Integer({
                    minimum: 1,
                    maximum: 9007199254740991,
                    description:
                      'Deprecated. Currently ignored. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
                    deprecated: true,
                  }),
                  t.Null(),
                ]),
              ),
            },
            {
              title: 'Advanced highlights options',
              description:
                'Advanced options for steering highlight extraction. Pass highlights: true for the highest-quality default; supply this object only when you need to guide selection with your own query.',
            },
          ),
        ],
        { description: 'Text snippets the LLM identifies as most relevant from each page.' },
      ),
      t.Null(),
    ]),
  ),
  summary: t.Optional(
    t.Union([
      t.Object(
        {
          query: t.Optional(
            t.Union([
              t.String({ description: 'Custom query for the LLM-generated summary.' }),
              t.Null(),
            ]),
          ),
          schema: t.Optional(
            t.Union([
              t.Record(t.String(), JsonValueSchema, {
                description:
                  'JSON schema for structured output from summary. See https://json-schema.org/overview/what-is-jsonschema for JSON Schema documentation.',
              }),
              t.Null(),
            ]),
          ),
        },
        { description: 'Summary of the webpage.' },
      ),
      t.Null(),
    ]),
  ),
  extras: t.Optional(
    t.Union([
      t.Object(
        {
          links: t.Optional(
            t.Union([
              t.Integer({
                minimum: 0,
                maximum: 1000,
                description: 'Number of URLs to return from each webpage.',
                default: 0,
              }),
              t.Null(),
            ]),
          ),
          imageLinks: t.Optional(
            t.Union([
              t.Integer({
                minimum: 0,
                maximum: 1000,
                description: 'Number of images to return for each result.',
                default: 0,
              }),
              t.Null(),
            ]),
          ),
          richImageLinks: t.Optional(
            t.Union([
              t.Integer({
                minimum: 0,
                maximum: 1000,
                description: 'Number of rich image links to return for each result.',
                default: 0,
              }),
              t.Null(),
            ]),
          ),
          richLinks: t.Optional(
            t.Union([
              t.Integer({
                minimum: 0,
                maximum: 1000,
                description: 'Deprecated. Number of rich links to return for each result.',
                default: 0,
                deprecated: true,
              }),
              t.Null(),
            ]),
          ),
          codeBlocks: t.Optional(
            t.Union([
              t.Integer({
                minimum: 0,
                maximum: 1000,
                description: 'Deprecated. Number of code blocks to return for each result.',
                default: 0,
                deprecated: true,
              }),
              t.Null(),
            ]),
          ),
        },
        { description: 'Extra parameters to pass.' },
      ),
      t.Null(),
    ]),
  ),
  livecrawlTimeout: t.Optional(
    t.Union([
      t.Integer({
        maximum: 90000,
        exclusiveMinimum: 0,
        description: 'The timeout for livecrawling in milliseconds.',
        default: 10000,
      }),
      t.Null(),
    ]),
  ),
  maxAgeHours: t.Optional(
    t.Union([
      t.Integer({
        minimum: -1,
        maximum: 720,
        description:
          'Maximum age of cached content, in hours, up to 720. Cached content younger than this is used, and older pages are fetched fresh. `0` always fetches fresh content and `-1` always uses the cache. When omitted, cached content is used when available and pages without it are fetched live.',
      }),
      t.Null(),
    ]),
  ),
  snapshotAsOf: t.Optional(
    t.Union([
      t.Union(
        [
          t.Date({ description: 'ISO 8601 date-time.' }),
          t.Date({ description: 'ISO 8601 date (`YYYY-MM-DD`), interpreted as midnight UTC.' }),
        ],
        {
          description:
            'Return the newest stored version of each page as of this instant. Accepts an ISO 8601 date-time (`2026-01-15T00:00:00Z`) or a date-only value (`2026-01-15`), which is interpreted as midnight UTC. Historical requests are served from stored versions only and never fetch the live page.',
        },
      ),
      t.Null(),
    ]),
  ),
  context: t.Optional(
    t.Union([
      t.Union(
        [
          t.Boolean({
            description:
              'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
            deprecated: true,
          }),
          t.Object(
            {
              maxCharacters: t.Optional(
                t.Integer({
                  minimum: 1,
                  maximum: 1000000,
                  description: 'Maximum character limit for the context string.',
                }),
              ),
            },
            {
              description:
                'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
              deprecated: true,
            },
          ),
        ],
        {
          description:
            'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
          deprecated: true,
        },
      ),
      t.Null(),
    ]),
  ),
  livecrawl: t.Optional(
    t.Union([
      t.UnionEnum(['never', 'always', 'fallback', 'preferred'], {
        description:
          'Deprecated. Use `maxAgeHours` instead. Does not guarantee freshly fetched content. Cannot be combined with `maxAgeHours`.',
        deprecated: true,
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  crawledBeforeDate: t.Optional(
    t.Union([t.String(), t.Null()], {
      description:
        'Deprecated. Use `snapshotAsOf` instead. Alias of snapshotAsOf with identical behavior.',
      deprecated: true,
    }),
  ),
  subpages: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 100,
        description:
          'Deprecated. The number of subpages to crawl for each result. The actual number crawled may be limited by system constraints. To crawl subpages, send the result URLs to `/contents` with `subpages`.',
        default: 0,
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  subpageTarget: t.Optional(
    t.Union([
      t.Union(
        [
          t.String({ minLength: 1, maxLength: 100 }),
          t.Array(t.String({ minLength: 1, maxLength: 100 }), { minItems: 0, maxItems: 100 }),
        ],
        {
          description:
            'Deprecated. Term to find specific subpages of search results. Can be a single string or an array of strings. To target subpages, send the result URLs to `/contents` with `subpageTarget`.',
          deprecated: true,
        },
      ),
      t.Null(),
    ]),
  ),
})

export const OutputSchemaTextSchema = t.Object({
  type: t.Literal('text'),
  description: t.Optional(t.String()),
})

export const OutputSchemaObjectSchema = t.Object(
  {
    type: t.Literal('object'),
    description: t.Optional(t.String()),
    properties: t.Optional(t.Record(t.String(), JsonValueSchema)),
    required: t.Optional(t.Array(t.String())),
    additionalProperties: t.Optional(t.Boolean()),
  },
  { additionalProperties: JsonValueSchema },
)

export const SearchRequestSchema = t.Object({
  includeDomains: t.Optional(
    t.Union([
      t.Array(t.String(), {
        maxItems: 1200,
        description:
          'List of domains or domain paths to include in the search. Each entry can be a hostname (for example, `example.com`), a hostname with a path prefix (for example, `example.com/docs`), or a wildcard subdomain (for example, `*.example.com`). If specified, results will only come from the matching domains or paths. Use this parameter for domain or path filtering instead of adding a `site:` operator to the query.',
      }),
      t.Null(),
    ]),
  ),
  excludeDomains: t.Optional(
    t.Union([
      t.Array(t.String(), {
        maxItems: 1200,
        description:
          'List of domains or domain paths to exclude from search results. Each entry can be a hostname (for example, `example.com`), a hostname with a path prefix (for example, `example.com/docs`), or a wildcard subdomain (for example, `*.example.com`). If specified, no results will be returned from the matching domains or paths. Use this parameter for domain or path filtering instead of adding a `site:` operator to the query.',
      }),
      t.Null(),
    ]),
  ),
  startPublishedDate: t.Optional(
    t.Union([
      t.Date({
        description:
          'Only links with a published date after this will be returned. Must be specified in ISO 8601 format.',
      }),
      t.Null(),
    ]),
  ),
  endPublishedDate: t.Optional(
    t.Union([
      t.Date({
        description:
          'Only links with a published date before this will be returned. Must be specified in ISO 8601 format.',
      }),
      t.Null(),
    ]),
  ),
  numResults: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
        default: 10,
      }),
      t.Null(),
    ]),
  ),
  moderation: t.Optional(
    t.Union([
      t.Boolean({
        description: 'Enable content moderation to filter unsafe content from search results.',
        default: false,
      }),
      t.Null(),
    ]),
  ),
  contents: t.Optional(t.Union([ContentsOptionsSchema, t.Null()])),
  query: t.String({ minLength: 1, description: 'The query string for the search.' }),
  additionalQueries: t.Optional(
    t.Union([
      t.Array(t.String(), {
        minItems: 1,
        maxItems: 10,
        description:
          'Additional query variations for deep-search variants. Only works with a deep-search type. When provided, these queries are used alongside the main query for broader results.',
      }),
      t.Null(),
    ]),
  ),
  type: t.Optional(
    t.Union(
      [
        t.Literal('auto', {
          title: 'auto',
          description:
            'The default. A balanced mode that optimizes for both quality and speed and is recommended for most applications.',
        }),
        t.Literal('lite', {
          title: 'lite',
          description:
            'Low-cost, low-latency search for real-time and interactive experiences such as chat, voice agents, and autocomplete. Accepts only `query` (a single string), `objective`, `userIdentifier`, `metadata`, `category`, `numResults`, `contents.highlights`, `contents.text`, `contents.snapshotAsOf`, `userLocation`, `includeDomains`, `excludeDomains`, `startPublishedDate`, `endPublishedDate`, `moderation`, and `compliance`; a request that sets any other parameter is rejected. Serves cached content only; it never fetches live, so the freshness options are rejected.',
        }),
        t.Literal('deep-lite', {
          title: 'deep-lite',
          description:
            'Performs lightweight research with synthesized results and a consistent 4-second latency, lower than full deep search.',
        }),
        t.Literal('deep', {
          title: 'deep',
          description: 'Conducts comprehensive multi-step research with synthesis.',
        }),
        t.Literal('instant', {
          title: 'instant',
          description:
            'Legacy. Use `lite` instead. Runs a minimum-latency search that trades some search depth for speed. Unlike `lite`, it accepts every search parameter.',
        }),
        t.Literal('fast', {
          title: 'fast',
          description:
            'Legacy. Use `lite` instead. Runs a reduced-latency search for user-facing and interactive workflows. Unlike `lite`, it accepts every search parameter.',
        }),
        t.Literal('deep-reasoning', {
          title: 'deep-reasoning',
          description:
            'Legacy. Use `deep` instead. Runs `deep` with stronger reasoning at each step, for complex analysis and decision-making tasks. For agentic, multi-step research, use the Agent API.',
        }),
        t.String({ title: 'Other values' }),
        t.Null(),
      ],
      {
        description:
          'The search mode to use. Defaults to `auto`, a balanced mode recommended for most applications.\n\n- `auto`: The default. A balanced mode that optimizes for both quality and speed and is recommended for most applications.\n- `lite`: Low-cost, low-latency search for real-time and interactive experiences such as chat, voice agents, and autocomplete. Accepts only `query` (a single string), `objective`, `userIdentifier`, `metadata`, `category`, `numResults`, `contents.highlights`, `contents.text`, `contents.snapshotAsOf`, `userLocation`, `includeDomains`, `excludeDomains`, `startPublishedDate`, `endPublishedDate`, `moderation`, and `compliance`; a request that sets any other parameter is rejected. Serves cached content only; it never fetches live, so the freshness options are rejected.\n- `deep-lite`: Performs lightweight research with synthesized results and a consistent 4-second latency, lower than full deep search.\n- `deep`: Conducts comprehensive multi-step research with synthesis.\n- `instant`: Legacy. Use `lite` instead. Runs a minimum-latency search that trades some search depth for speed. Unlike `lite`, it accepts every search parameter.\n- `fast`: Legacy. Use `lite` instead. Runs a reduced-latency search for user-facing and interactive workflows. Unlike `lite`, it accepts every search parameter.\n- `deep-reasoning`: Legacy. Use `deep` instead. Runs `deep` with stronger reasoning at each step, for complex analysis and decision-making tasks. For agentic, multi-step research, use the Agent API.',
        default: 'auto',
      },
    ),
  ),
  category: t.Optional(
    t.Union([
      t.UnionEnum(
        ['company', 'publication', 'news', 'personal site', 'financial report', 'people'],
        {
          description:
            'A data category to focus on. Other strings are accepted and used as category hints. `people` and `company` return higher-quality people profiles and company pages. `publication` returns scholarly publications such as research papers, preprints, and journal articles, with metadata like authors, venue, and citations. `company` and `people` do not support `startPublishedDate` or `endPublishedDate`, and `people` also does not support `excludeDomains`. Requests that set an unsupported filter return a 400 error.',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
  ),
  userLocation: t.Optional(
    t.Union([
      t.Union(
        [
          t.String({
            description: 'The two-letter ISO 3166-1 country code of the user, e.g. `US`.',
          }),
          t.Object(
            {
              country: t.String({
                description: 'The two-letter ISO 3166-1 country code of the user, e.g. `US`.',
              }),
            },
            {
              additionalProperties: false,
              description: "The user's country only. Equivalent to the string form.",
            },
          ),
          t.Object(
            {
              country: t.Optional(
                t.String({
                  description: 'The two-letter ISO 3166-1 country code of the user, e.g. `US`.',
                }),
              ),
              latitude: t.Number({
                minimum: -90,
                maximum: 90,
                description: "The user's latitude in decimal degrees.",
              }),
              longitude: t.Number({
                minimum: -180,
                maximum: 180,
                description: "The user's longitude in decimal degrees.",
              }),
            },
            {
              additionalProperties: false,
              description: "The user's coordinates, with an optional country.",
            },
          ),
        ],
        {
          description:
            'The end user\'s location, as a two-letter ISO 3166-1 country code (e.g. `US`) or an object with `country`, a `latitude` and `longitude` pair, or both. The country localizes results. Coordinates are used only for queries that name no place but depend on where the user is, such as "coffee near me". They do not set a country, so send `country` with them to localize results. Send only the precision your use case needs.',
        },
      ),
      t.Null(),
    ]),
  ),
  compliance: t.Optional(
    t.Union([
      t.Literal('hipaa', {
        description:
          'Enterprise-only compliance mode. Set to `hipaa` for HIPAA mode. Requires cache-only retrieval with supported parameters. See the HIPAA docs for details.',
      }),
      t.Null(),
    ]),
  ),
  outputSchema: t.Optional(
    t.Union([
      t.Union([OutputSchemaTextSchema, OutputSchemaObjectSchema], {
        description:
          'JSON schema for synthesized output. Supported root types are "text" and "object". When provided, the response includes an output object whose content matches this schema. Works with every search type and adds about 2 seconds of synthesis latency on top of the selected search type. Object schemas are limited to 10 properties in total (nested and array items properties count toward the limit) and 2 levels of nesting, and every array must define items.',
      }),
      t.Null(),
    ]),
  ),
  objective: t.Optional(
    t.Union([t.String({ maxLength: 4096 }), t.Null()], {
      description:
        'The broader goal this search serves: the task the caller is working on, beyond the query itself. When exposing this field to an agent as a tool parameter, describe it as: "Goal for this search turn; say which documents should rank first, which should be excluded, and what specific facts or figures to pull from them."',
    }),
  ),
  userIdentifier: t.Optional(
    t.Union([t.String({ pattern: '^[A-Za-z0-9_-]+$', minLength: 1, maxLength: 64 }), t.Null()], {
      example: '7f3a9c52-1d4e-4b8a-9e60-2c5d8a1f0b37',
      description:
        'An opaque ID your platform assigns to the end user this request is made for, such as a UUID. Lets Exa attribute usage to that end user rather than your whole team. Must not contain personal information such as an email address, phone number, username, or name. Hash such values before sending them. 1 to 64 characters: letters, digits, underscores, and hyphens. Retained even when your team has Zero Data Retention enabled. Does not affect results.',
    }),
  ),
  systemPrompt: t.Optional(
    t.Union([
      t.String({
        description:
          'Additional instructions that guide generated output or agent behavior. Use this for source preferences, novelty constraints, duplication constraints, or other behavior guidance.',
      }),
      t.Null(),
    ]),
  ),
  stream: t.Optional(
    t.Union([
      t.Boolean({
        description:
          'Requests server-sent events for synthesized output streaming. Streaming is currently used only when outputSchema is provided; otherwise the endpoint returns the normal JSON search response.',
        default: false,
      }),
      t.Null(),
    ]),
  ),
  startCrawlDate: t.Optional(
    t.Union([
      t.Date({
        description:
          "Deprecated. Ignored by the API. Setting it adds an `IGNORED_FIELD` warning to the response's `warnings`.",
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  endCrawlDate: t.Optional(
    t.Union([
      t.Date({
        description:
          "Deprecated. Ignored by the API. Setting it adds an `IGNORED_FIELD` warning to the response's `warnings`.",
        deprecated: true,
      }),
      t.Null(),
    ]),
  ),
  includeText: t.Optional(
    t.Union([t.Array(t.String({ maxLength: 4096 }), { maxItems: 50 }), t.Null()], {
      description:
        'Deprecated. List of strings that must be present in the webpage text of results. Matching is approximate (word-level rather than exact phrase), so a multi-word entry can match pages where its words appear separately. Up to 50 strings, each up to 4096 characters.',
      deprecated: true,
    }),
  ),
  excludeText: t.Optional(
    t.Union([t.Array(t.String({ maxLength: 4096 }), { maxItems: 50 }), t.Null()], {
      description:
        'Deprecated. List of strings that must not be present in the webpage text of results. Matching is approximate (word-level rather than exact phrase). Up to 50 strings, each up to 4096 characters.',
      deprecated: true,
    }),
  ),
  context: t.Optional(
    t.Union([
      t.Union(
        [
          t.Boolean({
            description:
              'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
            deprecated: true,
          }),
          t.Object(
            {
              maxCharacters: t.Optional(
                t.Integer({
                  minimum: 1,
                  maximum: 1000000,
                  description: 'Maximum character limit for the context string.',
                }),
              ),
            },
            {
              description:
                'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
              deprecated: true,
            },
          ),
        ],
        {
          description:
            'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
          deprecated: true,
        },
      ),
      t.Null(),
    ]),
  ),
})

export const ContentsRequestSchema = t.Union([t.Unknown(), t.Unknown()], {
  description: 'Provide either `ids` or `urls`, but not both.',
})

export const AnswerRequestSchema = t.Object({
  query: t.String({
    minLength: 1,
    description: 'Natural-language question or instructions for the request.',
  }),
  stream: t.Optional(
    t.Boolean({
      description: 'If true, the response is returned as a server-sent events (SSE) stream.',
      default: false,
    }),
  ),
  text: t.Optional(
    t.Boolean({
      title: 'Simple text retrieval',
      description:
        'If true, returns full page text with default settings. If false, disables text return.',
      default: false,
    }),
  ),
  model: t.Optional(
    t.UnionEnum(['exa', 'exa-pro', 'exa-research', 'exa-fast'], {
      description: 'The model used to generate the answer.',
      default: 'exa',
    }),
  ),
  systemPrompt: t.Optional(
    t.String({
      description:
        'Additional instructions that guide generated output or agent behavior. Use this for source preferences, novelty constraints, duplication constraints, or other behavior guidance.',
    }),
  ),
  userLocation: t.Optional(
    t.Union([
      t.Union(
        [
          t.String({
            description: 'The two-letter ISO 3166-1 country code of the user, e.g. `US`.',
          }),
          t.Object(
            {
              country: t.String({
                description: 'The two-letter ISO 3166-1 country code of the user, e.g. `US`.',
              }),
            },
            {
              additionalProperties: false,
              description: "The user's country only. Equivalent to the string form.",
            },
          ),
          t.Object(
            {
              country: t.Optional(
                t.String({
                  description: 'The two-letter ISO 3166-1 country code of the user, e.g. `US`.',
                }),
              ),
              latitude: t.Number({
                minimum: -90,
                maximum: 90,
                description: "The user's latitude in decimal degrees.",
              }),
              longitude: t.Number({
                minimum: -180,
                maximum: 180,
                description: "The user's longitude in decimal degrees.",
              }),
            },
            {
              additionalProperties: false,
              description: "The user's coordinates, with an optional country.",
            },
          ),
        ],
        {
          description:
            'The end user\'s location, as a two-letter ISO 3166-1 country code (e.g. `US`) or an object with `country`, a `latitude` and `longitude` pair, or both. The country localizes results. Coordinates are used only for queries that name no place but depend on where the user is, such as "coffee near me". They do not set a country, so send `country` with them to localize results. Send only the precision your use case needs.',
        },
      ),
      t.Null(),
    ]),
  ),
  outputSchema: t.Optional(
    t.Object(
      {
        type: t.Optional(t.String({ description: 'The root schema type (typically "object").' })),
        properties: t.Optional(
          t.Record(t.String(), JsonValueSchema, {
            description:
              'An object where each key is a property name and each value is a JSON Schema describing that property (with `type`, `description`, etc).',
          }),
        ),
        required: t.Optional(
          t.Array(t.String(), { description: 'List of required property names.' }),
        ),
        description: t.Optional(t.String({ description: 'A description of the schema.' })),
        additionalProperties: t.Optional(
          t.Boolean({
            description: 'Whether to allow properties not listed in `properties`.',
            default: false,
          }),
        ),
      },
      {
        additionalProperties: JsonValueSchema,
        description:
          'A [JSON Schema Draft 7](https://json-schema.org/draft-07) specification for the desired answer structure. When provided, the answer is returned as a structured object matching the schema instead of a plain string.',
      },
    ),
  ),
  userIdentifier: t.Optional(
    t.Union([t.String({ pattern: '^[A-Za-z0-9_-]+$', minLength: 1, maxLength: 64 }), t.Null()], {
      example: '7f3a9c52-1d4e-4b8a-9e60-2c5d8a1f0b37',
      description:
        'An opaque ID your platform assigns to the end user this request is made for, such as a UUID. Lets Exa attribute usage to that end user rather than your whole team. Must not contain personal information such as an email address, phone number, username, or name. Hash such values before sending them. 1 to 64 characters: letters, digits, underscores, and hyphens. Retained even when your team has Zero Data Retention enabled. Does not affect results.',
    }),
  ),
})

export const FindSimilarRequestSchema = t.Object({
  includeDomains: t.Optional(
    t.Union([
      t.Array(t.String(), {
        maxItems: 1200,
        description:
          'List of domains or domain paths to include in the search. Each entry can be a hostname (for example, `example.com`), a hostname with a path prefix (for example, `example.com/docs`), or a wildcard subdomain (for example, `*.example.com`). If specified, results will only come from the matching domains or paths. Use this parameter for domain or path filtering instead of adding a `site:` operator to the query.',
      }),
      t.Null(),
    ]),
  ),
  excludeDomains: t.Optional(
    t.Union([
      t.Array(t.String(), {
        maxItems: 1200,
        description:
          'List of domains or domain paths to exclude from search results. Each entry can be a hostname (for example, `example.com`), a hostname with a path prefix (for example, `example.com/docs`), or a wildcard subdomain (for example, `*.example.com`). If specified, no results will be returned from the matching domains or paths. Use this parameter for domain or path filtering instead of adding a `site:` operator to the query.',
      }),
      t.Null(),
    ]),
  ),
  startPublishedDate: t.Optional(
    t.Union([
      t.Date({
        description:
          'Only links with a published date after this will be returned. Must be specified in ISO 8601 format.',
      }),
      t.Null(),
    ]),
  ),
  endPublishedDate: t.Optional(
    t.Union([
      t.Date({
        description:
          'Only links with a published date before this will be returned. Must be specified in ISO 8601 format.',
      }),
      t.Null(),
    ]),
  ),
  numResults: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
        default: 10,
      }),
      t.Null(),
    ]),
  ),
  contents: t.Optional(t.Union([ContentsOptionsSchema, t.Null()])),
  url: t.String({
    minLength: 3,
    description: 'The url for which you would like to find similar links.',
  }),
  category: t.Optional(
    t.Union([
      t.UnionEnum(
        ['company', 'publication', 'news', 'personal site', 'financial report', 'people'],
        {
          description:
            'A data category to focus on. Other strings are accepted and used as category hints. `people` and `company` return higher-quality people profiles and company pages. `publication` returns scholarly publications such as research papers, preprints, and journal articles, with metadata like authors, venue, and citations. With `company` or `people`, domain, URL, published-date, and text filters are ignored.',
          default: undefined,
        },
      ),
      t.Null(),
    ]),
  ),
  excludeSourceDomain: t.Optional(
    t.Union([
      t.Boolean({
        description: 'If true, results from the same domain as the source url are excluded.',
      }),
      t.Null(),
    ]),
  ),
  startCrawlDate: t.Optional(
    t.Union([
      t.Date({ description: 'Deprecated. Ignored by the API.', deprecated: true }),
      t.Null(),
    ]),
  ),
  endCrawlDate: t.Optional(
    t.Union([
      t.Date({ description: 'Deprecated. Ignored by the API.', deprecated: true }),
      t.Null(),
    ]),
  ),
  includeText: t.Optional(
    t.Union([t.Array(t.String({ maxLength: 4096 }), { maxItems: 50 }), t.Null()], {
      description:
        'Deprecated. List of strings that must be present in the webpage text of results. Matching is approximate (word-level rather than exact phrase), so a multi-word entry can match pages where its words appear separately. Up to 50 strings, each up to 4096 characters. Ignored for the `company` and `people` categories.',
      deprecated: true,
    }),
  ),
  excludeText: t.Optional(
    t.Union([t.Array(t.String({ maxLength: 4096 }), { maxItems: 50 }), t.Null()], {
      description:
        'Deprecated. List of strings that must not be present in the webpage text of results. Matching is approximate (word-level rather than exact phrase). Up to 50 strings, each up to 4096 characters. Ignored for the `company` and `people` categories.',
      deprecated: true,
    }),
  ),
})

export const SummaryWithMaxTokensOptionsSchema = t.Object({
  query: t.Optional(
    t.Union([t.String({ description: 'Custom query for the LLM-generated summary.' }), t.Null()]),
  ),
  maxTokens: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Deprecated. Maximum tokens for the generated summary.',
      deprecated: true,
    }),
  ),
})

export const SearchMonitorContentsSchema = t.Object(
  {
    text: t.Optional(
      t.Union(
        [
          t.Boolean({
            title: 'Simple text retrieval',
            description:
              'If true, returns full page text with default settings. If false, disables text return.',
            default: false,
          }),
          t.Object(
            {
              maxCharacters: t.Optional(
                t.Union([
                  t.Integer({
                    minimum: 1,
                    maximum: 1000000,
                    description:
                      'Maximum character limit for the full page text. Useful for controlling response size and API costs.',
                  }),
                  t.Null(),
                ]),
              ),
              includeHtmlTags: t.Optional(
                t.Union([
                  t.Boolean({
                    description:
                      'If true, include lightweight HTML tags in returned text instead of plain markdown-style text.',
                    default: false,
                  }),
                  t.Null(),
                ]),
              ),
              verbosity: t.Optional(
                t.Union([
                  t.UnionEnum(['compact', 'standard', 'full'], {
                    description:
                      'Controls text rendering verbosity. compact focuses on main content, standard includes more surrounding page context, and full requests the most complete rendered text. Some pages may produce identical standard and full output.',
                    default: 'compact',
                  }),
                  t.Null(),
                ]),
              ),
              includeSections: t.Optional(
                t.Union([
                  t.Array(
                    t.UnionEnum(
                      ['header', 'navigation', 'banner', 'body', 'sidebar', 'footer', 'metadata'],
                      { default: undefined },
                    ),
                    {
                      description:
                        'Best-effort. Only include content classified into these semantic page sections. Section classification may be unavailable or incomplete for some pages; validate output if strict filtering is required.',
                    },
                  ),
                  t.Null(),
                ]),
              ),
              excludeSections: t.Optional(
                t.Union([
                  t.Array(
                    t.UnionEnum(
                      ['header', 'navigation', 'banner', 'body', 'sidebar', 'footer', 'metadata'],
                      { default: undefined },
                    ),
                    {
                      description:
                        'Exclude content classified into these semantic page sections. Section classification is best-effort.',
                    },
                  ),
                  t.Null(),
                ]),
              ),
            },
            {
              title: 'Advanced text options',
              description:
                'Advanced options for controlling text extraction. Use this when you need to limit text length or include HTML structure. Set `maxAgeHours: 0` to apply `includeHtmlTags`, `verbosity`, and section filters to freshly fetched content.',
            },
          ),
        ],
        { description: 'Text extraction options for each result.' },
      ),
    ),
    highlights: t.Optional(
      t.Union(
        [
          t.Boolean({
            title: 'Simple highlights retrieval',
            description:
              'If true, returns highlights with default settings. If false, disables highlights.',
            default: false,
          }),
          t.Object(
            {
              query: t.Optional(
                t.Union([
                  t.String({
                    description: 'Custom query that guides which highlights the LLM picks.',
                  }),
                  t.Null(),
                ]),
              ),
              verbosity: t.Optional(
                t.Union([
                  t.UnionEnum(['low', 'medium', 'high'], {
                    description:
                      'Preset highlight length: `low`, `medium`, and `high` allocate progressively larger token budgets for the returned highlights. With highlights.dynamic, the preset sets a single shared budget across the whole result set instead of a per-URL budget. Exact budgets are tuned by Exa and may change. Not compatible with maxCharacters or numSentences. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `verbosity` without it are rejected.',
                    default: undefined,
                  }),
                  t.Null(),
                ]),
              ),
              dynamic: t.Optional(
                t.Union([
                  t.Boolean({
                    description:
                      'Enable Dynamic Highlights (research preview): considers all results together and allocates a single shared context budget across the result set instead of a per-document budget. Not compatible with maxCharacters. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `dynamic` without it are rejected.',
                  }),
                  t.Null(),
                ]),
              ),
              maxCharacters: t.Optional(
                t.Union([
                  t.Integer({
                    minimum: 1,
                    maximum: 1000000,
                    description:
                      'Maximum number of characters to return for highlights. Controls the total length of highlight text returned per URL. Not compatible with highlights.dynamic.',
                  }),
                  t.Null(),
                ]),
              ),
              numSentences: t.Optional(
                t.Union([
                  t.Integer({
                    minimum: 1,
                    maximum: 9007199254740991,
                    description:
                      'Deprecated. Use `maxCharacters` instead. Currently mapped to a character budget of about 1333 characters per sentence. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
                    deprecated: true,
                  }),
                  t.Null(),
                ]),
              ),
              highlightsPerUrl: t.Optional(
                t.Union([
                  t.Integer({
                    minimum: 1,
                    maximum: 9007199254740991,
                    description:
                      'Deprecated. Currently ignored. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
                    deprecated: true,
                  }),
                  t.Null(),
                ]),
              ),
            },
            {
              title: 'Advanced highlights options',
              description:
                'Advanced options for steering highlight extraction. Pass highlights: true for the highest-quality default; supply this object only when you need to guide selection with your own query.',
            },
          ),
        ],
        { description: 'Text snippets the LLM identifies as most relevant from each page.' },
      ),
    ),
    summary: t.Optional(
      t.Union([t.Boolean(), SummaryWithMaxTokensOptionsSchema], {
        description:
          'Return an LLM-generated summary. Pass `true` for defaults, or an object with `query`.',
      }),
    ),
    extras: t.Optional(
      t.Object(
        {
          links: t.Optional(
            t.Union([
              t.Integer({
                minimum: 0,
                maximum: 1000,
                description: 'Number of URLs to return from each webpage.',
                default: 0,
              }),
              t.Null(),
            ]),
          ),
          imageLinks: t.Optional(
            t.Union([
              t.Integer({
                minimum: 0,
                maximum: 1000,
                description: 'Number of images to return for each result.',
                default: 0,
              }),
              t.Null(),
            ]),
          ),
          richImageLinks: t.Optional(
            t.Union([
              t.Integer({
                minimum: 0,
                maximum: 1000,
                description: 'Number of rich image links to return for each result.',
                default: 0,
              }),
              t.Null(),
            ]),
          ),
          richLinks: t.Optional(
            t.Union([
              t.Integer({
                minimum: 0,
                maximum: 1000,
                description: 'Deprecated. Number of rich links to return for each result.',
                default: 0,
                deprecated: true,
              }),
              t.Null(),
            ]),
          ),
          codeBlocks: t.Optional(
            t.Union([
              t.Integer({
                minimum: 0,
                maximum: 1000,
                description: 'Deprecated. Number of code blocks to return for each result.',
                default: 0,
                deprecated: true,
              }),
              t.Null(),
            ]),
          ),
        },
        { description: 'Extra parameters to pass.' },
      ),
    ),
    livecrawl: t.Optional(
      t.Union(
        [
          t.UnionEnum(['never', 'always', 'fallback', 'preferred'], { default: undefined }),
          t.Literal('auto'),
        ],
        { description: 'Crawl strategy for fetching page content' },
      ),
    ),
    livecrawlTimeout: t.Optional(
      t.Integer({
        maximum: 90000,
        exclusiveMinimum: 0,
        description: 'The timeout for livecrawling in milliseconds.',
        default: 10000,
      }),
    ),
    maxAgeHours: t.Optional(
      t.Integer({
        minimum: -1,
        maximum: 720,
        description:
          'Maximum age of cached content, in hours, up to 720. Cached content younger than this is used, and older pages are fetched fresh. `0` always fetches fresh content and `-1` always uses the cache. When omitted, cached content is used when available and pages without it are fetched live.',
      }),
    ),
    filterEmptyResults: t.Optional(
      t.Boolean({ description: 'Filter out results with no content' }),
    ),
    subpages: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 100,
        description:
          'The number of subpages to crawl. The actual number crawled may be limited by system constraints.',
        default: 0,
      }),
    ),
    subpageTarget: t.Optional(
      t.Union(
        [
          t.String({ minLength: 1, maxLength: 100 }),
          t.Array(t.String({ minLength: 1, maxLength: 100 }), { minItems: 0, maxItems: 100 }),
        ],
        {
          description:
            'Term to find specific subpages of search results. Can be a single string or an array of strings.',
        },
      ),
    ),
    context: t.Optional(
      t.Union(
        [
          t.Boolean({
            description:
              'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
            deprecated: true,
          }),
          t.Object(
            {
              maxCharacters: t.Optional(
                t.Integer({
                  minimum: 1,
                  maximum: 1000000,
                  description: 'Maximum character limit for the context string.',
                }),
              ),
            },
            {
              description:
                'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
              deprecated: true,
            },
          ),
        ],
        {
          description:
            'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
          deprecated: true,
        },
      ),
    ),
  },
  {
    description:
      'Content extraction options applied to each search result. All fields are optional.',
  },
)

export const SearchMonitorSearchSchema = t.Object({
  query: t.String({ minLength: 1, description: 'The query string for the search.' }),
  numResults: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 100,
      description:
        'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
      default: 10,
    }),
  ),
  includeDomains: t.Optional(
    t.Array(t.String(), { description: 'Restrict search results to these domains.' }),
  ),
  excludeDomains: t.Optional(
    t.Array(t.String(), { description: 'Exclude these domains from search results.' }),
  ),
  contents: t.Optional(SearchMonitorContentsSchema),
})

export const SearchMonitorTriggerSchema = t.Object({
  type: t.Literal('interval', {
    description: 'The type of trigger. Currently only `interval` is supported.',
    default: 'interval',
  }),
  period: t.String({
    description:
      'A duration string specifying how often the monitor runs (e.g., "1h", "6h", "1d", "7d"). Single-unit only. Minimum interval is 1 hour. The schedule is anchored to the monitor\'s creation time (e.g., a daily monitor created at 2:30 PM runs daily around 2:30 PM).',
  }),
})

export const SearchMonitorOutputSchemaSchema = t.Union(
  [
    t.Union([OutputSchemaTextSchema, OutputSchemaObjectSchema], {
      description:
        'JSON schema for synthesized output. Supported root types are "text" and "object". When provided, the response includes an output object whose content matches this schema. Works with every search type and adds about 2 seconds of synthesis latency on top of the selected search type. Object schemas are limited to 10 properties in total (nested and array items properties count toward the limit) and 2 levels of nesting, and every array must define items.',
    }),
    t.Null(),
  ],
  {
    description:
      'Controls the format of the run output. Defaults to `{ "type": "text" }` if not specified. When `type` is `"text"`, the output is a plain text summary. When `type` is `"object"`, the output is structured JSON. If no `properties` are specified with `"object"` type, a schema is inferred automatically; otherwise the output adheres to the provided schema.',
  },
)

export const SearchMonitorWebhookSchema = t.Object({
  url: t.String({
    format: 'uri',
    description:
      'The HTTPS URL to receive webhook events. Must not point to localhost or private IP ranges.',
  }),
  events: t.Optional(
    t.Array(
      t.UnionEnum(
        [
          'monitor.created',
          'monitor.updated',
          'monitor.deleted',
          'monitor.run.created',
          'monitor.run.completed',
        ],
        { default: undefined },
      ),
      { description: 'Which events to subscribe to. Defaults to all events if not specified.' },
    ),
  ),
})

export const CreateSearchMonitorParametersSchema = t.Object({
  name: t.Optional(t.String({ description: 'An optional name for the monitor' })),
  search: SearchMonitorSearchSchema,
  trigger: t.Optional(SearchMonitorTriggerSchema),
  outputSchema: t.Optional(SearchMonitorOutputSchemaSchema),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        'Optional key-value metadata. Echoed back in webhook deliveries so you can route updates to systems like Slack.',
    }),
  ),
  webhook: SearchMonitorWebhookSchema,
})

export const BatchMonitorsRequestSchema = t.Object({
  action: t.UnionEnum(['delete', 'pause', 'unpause'], {
    description:
      'The action to perform on matching monitors. `delete` permanently removes them, `pause` sets their status to paused, and `unpause` sets their status to active.',
    default: undefined,
  }),
  filter: t.Object(
    {
      name: t.Optional(
        t.String({
          maxLength: 250,
          description: 'Filter by name (case-insensitive substring match)',
        }),
      ),
      status: t.Optional(
        t.UnionEnum(['active', 'paused', 'disabled'], {
          description: 'Filter by monitor status',
          default: undefined,
        }),
      ),
      metadata: t.Optional(
        t.Record(t.String(), t.String({ maxLength: 1000 }), {
          description: 'Filter by metadata key-value pairs (exact match, AND semantics)',
        }),
      ),
    },
    {
      description:
        'At least one filter field must be provided to prevent accidental bulk operations.',
    },
  ),
  dry_run: t.Optional(
    t.Boolean({
      description:
        'When `true`, returns the monitors that would be affected without performing the action. Defaults to `true`.',
      default: true,
    }),
  ),
  limit: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 500,
      description:
        'Maximum number of monitors to process in a single request. Defaults to 50, maximum 500.',
      default: 50,
    }),
  ),
})

export const UpdateSearchMonitorParametersSchema = t.Object({
  name: t.Optional(t.Union([t.String(), t.Null()], { description: 'Update the monitor name' })),
  status: t.Optional(
    t.UnionEnum(['active', 'paused'], {
      description: 'Update the monitor status (can only set to `active` or `paused`)',
      default: undefined,
    }),
  ),
  search: t.Optional(
    t.Object(
      {
        query: t.Optional(
          t.String({ minLength: 1, description: 'The query string for the search.' }),
        ),
        numResults: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 100,
            description:
              'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
            default: 10,
          }),
        ),
        includeDomains: t.Optional(
          t.Array(t.String(), { description: 'Restrict search results to these domains.' }),
        ),
        excludeDomains: t.Optional(
          t.Array(t.String(), { description: 'Exclude these domains from search results.' }),
        ),
        contents: t.Optional(SearchMonitorContentsSchema),
      },
      { description: 'Partial search params to merge. All fields are optional for updates.' },
    ),
  ),
  trigger: t.Optional(
    t.Union(
      [
        t.Object({
          type: t.Optional(
            t.Literal('interval', {
              description: 'The type of trigger. Currently only `interval` is supported.',
              default: 'interval',
            }),
          ),
          period: t.Optional(
            t.String({
              description:
                'A duration string specifying how often the monitor runs (e.g., "1h", "6h", "1d", "7d"). Single-unit only. Minimum interval is 1 hour.',
            }),
          ),
        }),
        t.Null(),
      ],
      { description: 'Update the schedule. Set to null to remove the schedule.' },
    ),
  ),
  outputSchema: t.Optional(SearchMonitorOutputSchemaSchema),
  metadata: t.Optional(
    t.Union(
      [
        t.Record(t.String(), t.String(), {
          description: 'Caller-provided key-value metadata for your own tracking.',
        }),
        t.Null(),
      ],
      {
        description:
          'Update metadata. Set to null to remove. Echoed back in webhook deliveries so you can route updates to systems like Slack.',
      },
    ),
  ),
  webhook: t.Optional(
    t.Object(
      {
        url: t.Optional(
          t.String({
            format: 'uri',
            description:
              'The HTTPS URL to receive webhook events. Must not point to localhost or private IP ranges.',
          }),
        ),
        events: t.Optional(
          t.Array(
            t.UnionEnum(
              [
                'monitor.created',
                'monitor.updated',
                'monitor.deleted',
                'monitor.run.created',
                'monitor.run.completed',
              ],
              { default: undefined },
            ),
            {
              description: 'Which events to subscribe to. Defaults to all events if not specified.',
            },
          ),
        ),
      },
      { description: 'Partial webhook params to merge. All fields are optional for updates.' },
    ),
  ),
})

export const AgentEffortSchema = t.UnionEnum(
  ['minimal', 'low', 'medium', 'high', 'xhigh', 'auto', 'ultra'],
  {
    description:
      'Cost and reasoning effort preference for the run. `auto` lets Exa choose the appropriate effort. `ultra` is the highest-effort tier for work where completeness and thoroughness matter more than latency or cost, including large list building, deep multi-source research, and criteria that are hard to verify.',
    default: 'auto',
  },
)

export const AgentRunIdSchema = t.String({
  pattern: '^[A-Za-z0-9_.:-]+$',
  minLength: 1,
  maxLength: 200,
  description: 'Agent run ID. New run IDs are returned with the `agent_run_` prefix.',
})

export const AgentDataSourceProviderSchema = t.String({
  minLength: 1,
  description:
    'Identifier of an Exa Connect data provider, such as `fiber` or `financial_datasets`. A team can use the self-serve providers and any provider enabled for it; requesting any other provider returns a 400.',
})

export const AgentDataSourceSchema = t.Object({ provider: AgentDataSourceProviderSchema })

export const AgentBudgetSchema = t.Object(
  {
    maxCostDollars: t.Optional(
      t.Number({
        description:
          'Maximum amount this run can spend in US dollars. Accepts $1–$100 and applies only to `auto` and `ultra`; when omitted, the default cap is $5 for `auto` and $20 for `ultra`.',
      }),
    ),
    maxDurationSeconds: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Soft wall-clock ceiling for the run in seconds. Accepts 300–10,800 (5 minutes to 3 hours) and applies only to `ultra`. As the run approaches the limit, the agent stops starting new work and returns what it has found with `stopReason: "time_limit_reached"`.',
      }),
    ),
  },
  {
    description:
      'Optional per-run spending and duration limits for the metered `auto` and `ultra` efforts. Runs that finish early may cost less than the limit.',
  },
)

export const CreateAgentRunRequestSchema = t.Object({
  query: t.String({
    minLength: 1,
    description: 'Natural-language question or instructions for the request.',
  }),
  systemPrompt: t.Optional(
    t.String({
      description:
        'Additional instructions that guide generated output or agent behavior. Use this for source preferences, novelty constraints, duplication constraints, or other behavior guidance.',
    }),
  ),
  effort: t.Optional(AgentEffortSchema),
  input: t.Optional(
    t.Object(
      {
        data: t.Optional(
          t.Array(t.Record(t.String(), JsonValueSchema, { description: 'A JSON object record.' }), {
            description: 'Records the agent should process or enrich.',
          }),
        ),
        exclusion: t.Optional(
          t.Array(t.Record(t.String(), JsonValueSchema, { description: 'A JSON object record.' }), {
            description: 'Records or entities the agent should avoid returning.',
          }),
        ),
      },
      { description: 'Records to process and records or entities to exclude from the answer.' },
    ),
  ),
  outputSchema: t.Optional(
    t.Union([
      t.Record(t.String(), JsonValueSchema, {
        description:
          'JSON Schema for validated structured output in `output.structured`. Fields unsupported by evidence may be returned as `null`. Supports draft-07, 2019-09, and 2020-12 via `$schema`.',
      }),
      t.Null(),
    ]),
  ),
  previousRunId: t.Optional(AgentRunIdSchema),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      description: 'Caller-provided metadata stored with the run.',
    }),
  ),
  dataSources: t.Optional(
    t.Array(AgentDataSourceSchema, {
      maxItems: 5,
      description:
        "Exa Connect data providers to enable for the run. Each entry enables all of that provider's tools.",
    }),
  ),
  budget: t.Optional(AgentBudgetSchema),
  userIdentifier: t.Optional(
    t.Union([t.String({ pattern: '^[A-Za-z0-9_-]+$', minLength: 1, maxLength: 64 }), t.Null()], {
      example: '7f3a9c52-1d4e-4b8a-9e60-2c5d8a1f0b37',
      description:
        'An opaque ID your platform assigns to the end user this request is made for, such as a UUID. Lets Exa attribute usage to that end user rather than your whole team. Must not contain personal information such as an email address, phone number, username, or name. Hash such values before sending them. 1 to 64 characters: letters, digits, underscores, and hyphens. Retained even when your team has Zero Data Retention enabled. Does not affect results.',
    }),
  ),
})

export const BatchRequestItemSchema = t.Object({
  customId: t.String({
    minLength: 1,
    maxLength: 64,
    description:
      'Your unique handle for this request; keys the result and must be unique in the batch.',
  }),
  method: t.Literal('POST', {
    description: 'HTTP method of the batched request. POST-only in v1.',
  }),
  url: t.UnionEnum(['/search', '/agent/runs'], {
    description: 'Target API route for the request.',
    default: undefined,
  }),
  body: t.Record(t.String(), JsonValueSchema, {
    description:
      'Request body for the target route. Must be a JSON object; `stream: true` is not allowed.',
  }),
})

export const CreateBatchRequestSchema = t.Object({
  requests: t.Array(BatchRequestItemSchema, {
    minItems: 1,
    description: 'The requests to enqueue. Each `customId` must be unique within the batch.',
  }),
  metadata: t.Optional(
    t.Record(t.String(), t.String(), {
      description: 'Caller-provided metadata stored with the batch.',
    }),
  ),
})

export const AnswerStreamTextDeltaChunkSchema = t.Object(
  {
    choices: t.Array(
      t.Object(
        {
          index: t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
            description: 'Index of this streamed choice.',
          }),
          delta: t.Object(
            {
              role: t.Optional(t.Literal('assistant')),
              content: t.Optional(t.String()),
              refusal: t.Optional(t.Union([t.String(), t.Null()])),
            },
            {
              additionalProperties: JsonValueSchema,
              description: 'Incremental answer content emitted by the model.',
            },
          ),
          finish_reason: t.Optional(
            t.Union([t.String(), t.Null()], {
              description: 'Reason this streamed choice finished, when present.',
            }),
          ),
        },
        { additionalProperties: JsonValueSchema },
      ),
      { description: 'Streamed completion choices in the OpenAI chat completions format.' },
    ),
  },
  { additionalProperties: JsonValueSchema },
)

export const SearchCompanyEntityOutputSchema = t.Object(
  {
    id: t.String({ description: 'Stable company entity identifier.' }),
    type: t.Literal('company', { description: 'Entity discriminator.' }),
    version: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Entity schema version.',
    }),
    properties: t.Object(
      {
        name: t.Union([t.String(), t.Null()], { description: 'Company name.' }),
        foundedYear: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
          description: 'Year the company was founded.',
        }),
        description: t.Union([t.String(), t.Null()], { description: 'Short company description.' }),
        workforce: t.Union(
          [
            t.Object(
              {
                total: t.Union([t.Number(), t.Null()], {
                  description: 'Total estimated employee count.',
                }),
              },
              { additionalProperties: false },
            ),
            t.Null(),
          ],
          { description: 'Company workforce information.' },
        ),
        headquarters: t.Union(
          [
            t.Object(
              {
                address: t.Union([t.String(), t.Null()], {
                  description: 'Company headquarters street address.',
                }),
                city: t.Union([t.String(), t.Null()], {
                  description: 'Company headquarters city.',
                }),
                postalCode: t.Union([t.String(), t.Null()], {
                  description: 'Company headquarters postal code.',
                }),
                country: t.Union([t.String(), t.Null()], {
                  description: 'Company headquarters country.',
                }),
              },
              { additionalProperties: false },
            ),
            t.Null(),
          ],
          { description: 'Company headquarters information.' },
        ),
        financials: t.Union(
          [
            t.Object(
              {
                revenueAnnual: t.Union([t.Number(), t.Null()], {
                  description: 'Estimated annual revenue in USD.',
                }),
                fundingTotal: t.Union([t.Number(), t.Null()], {
                  description: 'Total funding raised in USD.',
                }),
                fundingLatestRound: t.Union(
                  [
                    t.Object(
                      {
                        name: t.Union([t.String(), t.Null()], {
                          description: 'Funding round name.',
                        }),
                        date: t.Union([t.String(), t.Null()], {
                          description: 'Funding round date.',
                        }),
                        amount: t.Union([t.Number(), t.Null()], {
                          description: 'Funding round amount in USD.',
                        }),
                      },
                      { additionalProperties: false },
                    ),
                    t.Null(),
                  ],
                  { description: 'Most recent funding round, when available.' },
                ),
              },
              { additionalProperties: false },
            ),
            t.Null(),
          ],
          { description: 'Company financial information.' },
        ),
        webTraffic: t.Union(
          [
            t.Object(
              {
                visitsMonthly: t.Union([t.Number(), t.Null()], {
                  description: 'Estimated monthly website visits.',
                }),
                countryRank: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
                  description:
                    "Estimated website traffic rank within the company's primary country.",
                }),
                avgDurationSeconds: t.Union([t.Number(), t.Null()], {
                  description: 'Estimated average visit duration, in seconds.',
                }),
                history: t.Array(
                  t.Object(
                    {
                      value: t.Number({ description: 'Estimated monthly visits for this period.' }),
                      dateFrom: t.String({
                        description: 'Start month for this value, formatted as YYYY-MM.',
                      }),
                      dateTo: t.String({
                        description: 'End month for this value, formatted as YYYY-MM.',
                      }),
                    },
                    { additionalProperties: false },
                  ),
                  { description: 'Historical monthly website visits.' },
                ),
              },
              { additionalProperties: false },
            ),
            t.Null(),
          ],
          { description: 'Company web traffic information.' },
        ),
        research: t.Union(
          [
            t.Object(
              {
                worksCount: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
                  description: 'Number of works with an affiliated author.',
                }),
                citationCount: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
                  description: 'Lifetime citation count.',
                }),
                areas: t.Array(t.String(), {
                  description: 'Ranked research areas, most active first.',
                }),
                notableWorks: t.Array(
                  t.Object(
                    {
                      title: t.Union([t.String(), t.Null()], { description: 'Publication title.' }),
                      year: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
                        description: 'Publication year.',
                      }),
                      venue: t.Union([t.String(), t.Null()], { description: 'Publication venue.' }),
                      citationCount: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
                        description: 'Number of works citing this publication.',
                      }),
                      doi: t.Union([t.String(), t.Null()], {
                        description: 'Digital Object Identifier.',
                      }),
                      id: t.Union([t.String(), t.Null()], {
                        description: 'Resolved publication entity identifier, when available.',
                      }),
                      type: t.Union(
                        [
                          t.UnionEnum(
                            [
                              'article',
                              'book',
                              'book-chapter',
                              'dataset',
                              'dissertation',
                              'preprint',
                              'report',
                              'review',
                            ],
                            { default: undefined },
                          ),
                          t.Null(),
                        ],
                        { description: 'Publication type.' },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                  { description: 'Most-cited notable works.' },
                ),
                topResearchers: t.Array(
                  t.Object(
                    {
                      person: t.Union(
                        [
                          t.Object(
                            {
                              name: t.Union([t.String(), t.Null()], {
                                description: 'Referenced person name.',
                              }),
                              id: t.Union([t.String(), t.Null()], {
                                description: 'Referenced person entity identifier.',
                              }),
                            },
                            { additionalProperties: false },
                          ),
                          t.Null(),
                        ],
                        { description: 'Referenced researcher.' },
                      ),
                      worksCount: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
                        description: 'Number of works produced at the organization.',
                      }),
                      citationCount: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
                        description: 'Number of citations for works produced at the organization.',
                      }),
                    },
                    { additionalProperties: false },
                  ),
                  { description: 'Researchers ordered by works produced at the organization.' },
                ),
              },
              { additionalProperties: false },
            ),
            t.Null(),
          ],
          { description: 'Company research information.' },
        ),
      },
      { additionalProperties: false, description: 'Company-specific entity fields.' },
    ),
  },
  { additionalProperties: false },
)

export const SearchPersonEntityOutputSchema = t.Object(
  {
    id: t.String({ description: 'Stable person entity identifier.' }),
    type: t.Literal('person', { description: 'Entity discriminator.' }),
    version: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Entity schema version.',
    }),
    properties: t.Object(
      {
        name: t.Union([t.String(), t.Null()], { description: 'Person name.' }),
        firstName: t.Union([t.String(), t.Null()], { description: 'Person first name.' }),
        lastName: t.Union([t.String(), t.Null()], { description: 'Person last name.' }),
        location: t.Union([t.String(), t.Null()], { description: 'Person location.' }),
        workHistory: t.Array(
          t.Object(
            {
              title: t.Union([t.String(), t.Null()], { description: 'Role title.' }),
              location: t.Union([t.String(), t.Null()], { description: 'Role location.' }),
              dates: t.Union(
                [
                  t.Object(
                    {
                      from: t.Union([t.String(), t.Null()], {
                        description: 'Start date for the date range.',
                      }),
                      to: t.Union([t.String(), t.Null()], {
                        description: 'End date for the date range.',
                      }),
                    },
                    { additionalProperties: false },
                  ),
                  t.Null(),
                ],
                { description: 'Role date range.' },
              ),
              company: t.Union(
                [
                  t.Object(
                    {
                      id: t.Union([t.String(), t.Null()], {
                        description: 'Referenced company identifier.',
                      }),
                      name: t.Union([t.String(), t.Null()], {
                        description: 'Referenced company name.',
                      }),
                    },
                    { additionalProperties: false },
                  ),
                  t.Null(),
                ],
                { description: 'Company for this role.' },
              ),
            },
            { additionalProperties: false },
          ),
          { description: 'Known professional roles for this person.' },
        ),
        educationHistory: t.Array(
          t.Object(
            {
              degree: t.Union([t.String(), t.Null()], { description: 'Degree or credential.' }),
              dates: t.Union(
                [
                  t.Object(
                    {
                      from: t.Union([t.String(), t.Null()], {
                        description: 'Start date for the date range.',
                      }),
                      to: t.Union([t.String(), t.Null()], {
                        description: 'End date for the date range.',
                      }),
                    },
                    { additionalProperties: false },
                  ),
                  t.Null(),
                ],
                { description: 'Education date range.' },
              ),
              institution: t.Union(
                [
                  t.Object(
                    {
                      id: t.Union([t.String(), t.Null()], {
                        description: 'Referenced institution identifier.',
                      }),
                      name: t.Union([t.String(), t.Null()], {
                        description: 'Referenced institution name.',
                      }),
                    },
                    { additionalProperties: false },
                  ),
                  t.Null(),
                ],
                { description: 'Education institution.' },
              ),
            },
            { additionalProperties: false },
          ),
          { description: 'Known education history for this person.' },
        ),
        research: t.Union(
          [
            t.Object(
              {
                worksCount: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
                  description: 'Lifetime number of works.',
                }),
                citationCount: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
                  description: 'Lifetime citation count.',
                }),
                hIndex: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
                  description: 'Research h-index.',
                }),
                firstPublicationYear: t.Union(
                  [t.Integer({ maximum: 9007199254740991 }), t.Null()],
                  { description: 'Year of the first publication.' },
                ),
                latestPublicationYear: t.Union(
                  [t.Integer({ maximum: 9007199254740991 }), t.Null()],
                  { description: 'Year of the latest publication.' },
                ),
                areas: t.Array(t.String(), {
                  description: 'Ranked research areas, most active first.',
                }),
                notableWorks: t.Array(
                  t.Object(
                    {
                      title: t.Union([t.String(), t.Null()], { description: 'Publication title.' }),
                      year: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
                        description: 'Publication year.',
                      }),
                      venue: t.Union([t.String(), t.Null()], { description: 'Publication venue.' }),
                      citationCount: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
                        description: 'Number of works citing this publication.',
                      }),
                      doi: t.Union([t.String(), t.Null()], {
                        description: 'Digital Object Identifier.',
                      }),
                      id: t.Union([t.String(), t.Null()], {
                        description: 'Resolved publication entity identifier, when available.',
                      }),
                      type: t.Union(
                        [
                          t.UnionEnum(
                            [
                              'article',
                              'book',
                              'book-chapter',
                              'dataset',
                              'dissertation',
                              'preprint',
                              'report',
                              'review',
                            ],
                            { default: undefined },
                          ),
                          t.Null(),
                        ],
                        { description: 'Publication type.' },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                  { description: 'Most-cited notable works.' },
                ),
              },
              { additionalProperties: false },
            ),
            t.Null(),
          ],
          { description: 'Person research information.' },
        ),
      },
      { additionalProperties: false, description: 'Person-specific entity fields.' },
    ),
  },
  { additionalProperties: false },
)

export const SearchPublicationEntityOutputSchema = t.Object(
  {
    id: t.String({ description: 'Stable publication entity identifier.' }),
    type: t.Literal('publication', { description: 'Entity discriminator.' }),
    version: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Entity schema version.',
    }),
    properties: t.Object(
      {
        title: t.Union([t.String(), t.Null()], { description: 'Publication title.' }),
        year: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
          description: 'Publication year.',
        }),
        date: t.Union([t.String(), t.Null()], { description: 'Publication date.' }),
        type: t.Union(
          [
            t.UnionEnum(
              [
                'article',
                'book',
                'book-chapter',
                'dataset',
                'dissertation',
                'preprint',
                'report',
                'review',
              ],
              { default: undefined },
            ),
            t.Null(),
          ],
          { description: 'Publication type.' },
        ),
        language: t.Union([t.String(), t.Null()], { description: 'Publication language.' }),
        citationCount: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
          description: 'Number of works citing this publication (incoming references).',
        }),
        authors: t.Array(
          t.Object(
            {
              name: t.Union([t.String(), t.Null()], { description: 'Author display name.' }),
              id: t.Union([t.String(), t.Null()], {
                description: 'Resolved person entity identifier, when available.',
              }),
            },
            { additionalProperties: false },
          ),
          { description: 'Ordered list of authors.' },
        ),
        referenceCount: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
          description: 'Number of works this publication cites (outgoing references).',
        }),
        abstract: t.Union([t.String(), t.Null()], { description: 'Publication abstract text.' }),
        doi: t.Union([t.String(), t.Null()], {
          description: 'Bare DOI identifier (e.g. 10.1234/abcd).',
        }),
      },
      { additionalProperties: false, description: 'Publication-specific entity fields.' },
    ),
  },
  { additionalProperties: false },
)

export const SearchResultOutputSchema = t.Object(
  {
    title: t.String({ description: 'The title of the search result.' }),
    url: t.String({ format: 'uri', description: 'The URL of the search result.' }),
    publishedDate: t.Optional(
      t.Date({
        description:
          'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
      }),
    ),
    author: t.Optional(
      t.Union([t.String(), t.Null()], { description: 'If available, the author of the content.' }),
    ),
    id: t.Optional(
      t.String({
        description: 'The temporary ID for the document. Useful for the /contents endpoint.',
      }),
    ),
    image: t.Optional(
      t.String({
        format: 'uri',
        description: 'The URL of an image associated with the search result, if available.',
      }),
    ),
    favicon: t.Optional(
      t.String({
        format: 'uri',
        description: "The URL of the favicon for the search result's domain.",
      }),
    ),
    text: t.Optional(t.String({ description: 'The full content text of the search result.' })),
    highlights: t.Optional(
      t.Array(t.String(), {
        description: 'Array of highlights extracted from the search result content.',
      }),
    ),
    highlightScores: t.Optional(
      t.Array(t.Number({ format: 'float' }), {
        description: 'Array of cosine similarity scores for each highlighted snippet.',
      }),
    ),
    summary: t.Optional(t.String({ description: 'Summary of the webpage.' })),
    subpages: t.Optional(
      t.Array(
        t.Object(
          {
            title: t.String({ description: 'The title of the search result.' }),
            url: t.String({ format: 'uri', description: 'The URL of the search result.' }),
            publishedDate: t.Optional(
              t.Date({
                description:
                  'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
              }),
            ),
            author: t.Optional(
              t.Union([t.String(), t.Null()], {
                description: 'If available, the author of the content.',
              }),
            ),
            id: t.Optional(
              t.String({
                description:
                  'The temporary ID for the document. Useful for the /contents endpoint.',
              }),
            ),
            image: t.Optional(
              t.String({
                format: 'uri',
                description: 'The URL of an image associated with the search result, if available.',
              }),
            ),
            favicon: t.Optional(
              t.String({
                format: 'uri',
                description: "The URL of the favicon for the search result's domain.",
              }),
            ),
          },
          { additionalProperties: false },
        ),
        { description: 'Array of subpages for the search result.' },
      ),
    ),
    entities: t.Optional(
      t.Array(
        t.Union([
          SearchCompanyEntityOutputSchema,
          SearchPersonEntityOutputSchema,
          SearchPublicationEntityOutputSchema,
        ]),
        {
          description:
            'Structured entity data for company, person, publication, or product search results. Returned for supported entity-backed categories and for product listing pages.',
        },
      ),
    ),
    extras: t.Optional(
      t.Object(
        {
          links: t.Optional(
            t.Array(t.String(), { description: 'Array of links from the search result.' }),
          ),
          imageLinks: t.Optional(
            t.Array(t.String(), { description: 'Array of image URLs from the search result.' }),
          ),
          richImageLinks: t.Optional(
            t.Array(
              t.Object(
                {
                  url: t.String({ description: 'The URL of the image.' }),
                  alt: t.Optional(
                    t.String({
                      description: 'The alt text of the image, when the page provides one.',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
              {
                description:
                  'Array of images with their alt text, in the order the images appear on the page.',
              },
            ),
          ),
          richLinks: t.Optional(
            t.Array(
              t.Object(
                {
                  url: t.String({ description: 'The URL of the link.' }),
                  anchor: t.Optional(
                    t.String({
                      description: 'The anchor text of the link, when the page provides one.',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
              {
                description:
                  'Array of links with their anchor text, in the order they appear on the page.',
              },
            ),
          ),
          codeBlocks: t.Optional(
            t.Array(
              t.Object(
                {
                  text: t.String({ description: 'The contents of the code block.' }),
                  source: t.String({
                    description: 'The language the code block is annotated with, if any.',
                  }),
                },
                { additionalProperties: false },
              ),
              { description: 'Array of code blocks from the search result.' },
            ),
          ),
        },
        {
          additionalProperties: false,
          description:
            'Results from extras. Each field is returned only when requested via contents.extras.',
        },
      ),
    ),
  },
  { additionalProperties: false },
)

export const CostDollarsOutputSchema = t.Object(
  {
    total: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Estimated total dollar cost for the completed request. This response value is not an invoice record.',
      }),
    ),
    search: t.Optional(
      t.Object(
        {
          neural: t.Optional(
            t.Number({ format: 'float', description: 'Cost of neural search operations.' }),
          ),
          keyword: t.Optional(
            t.Number({ format: 'float', description: 'Cost of keyword search operations.' }),
          ),
        },
        {
          additionalProperties: false,
          description:
            'Estimated search cost by retrieval mode. Some search types report their cost only in `total`.',
        },
      ),
    ),
    summary: t.Optional(
      t.Number({
        format: 'float',
        description: 'Cost of synthesized summary generation for search requests.',
      }),
    ),
    contents: t.Optional(
      t.Object(
        {
          text: t.Optional(t.Number({ format: 'float', description: 'Cost of text extraction.' })),
          highlights: t.Optional(
            t.Number({ format: 'float', description: 'Cost of highlight extraction.' }),
          ),
          summary: t.Optional(
            t.Number({ format: 'float', description: 'Cost of per-result summary generation.' }),
          ),
        },
        {
          additionalProperties: false,
          description:
            'Estimated cost breakdown for standalone content retrieval (text, highlights, and summaries billed outside the bundled search price).',
        },
      ),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Estimated dollar cost of the request. Which fields appear depends on the endpoint.',
  },
)

export const SearchWarningOutputSchema = t.Object(
  {
    code: t.String({
      example: 'IGNORED_FIELD',
      description:
        'Machine-readable warning code, UPPER_SNAKE. `IGNORED_FIELD`: the field at `path` is accepted and has no effect. Codes are an open set: tolerate codes you do not recognize.',
    }),
    path: t.String({
      example: '/startCrawlDate',
      description: 'JSON Pointer to the request field the warning is about.',
    }),
    message: t.String({
      description: 'Human-readable and complete on its own: what to change in the request.',
    }),
  },
  {
    additionalProperties: false,
    description:
      'A note about the request itself, for whoever maintains the code that builds it. Log it; do not pass it to a model. A warning never changes the status code or the results.',
  },
)

export const SearchNoticeOutputSchema = t.Object(
  {
    code: t.String({
      example: 'RESTRICTIONS_RELAXED',
      description:
        'Machine-readable notice code, UPPER_SNAKE. `RESTRICTIONS_RELAXED`: the `site:` or exact-phrase restrictions written in the query matched nothing, so the results come from a search with them removed; filters set in the request body were kept. Codes are an open set: tolerate codes you do not recognize.',
    }),
    path: t.String({
      example: '/query',
      description: 'JSON Pointer to the request field the notice is about.',
    }),
    message: t.String({
      description: 'Human-readable and complete on its own; written to be shown to a model.',
    }),
    details: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Optional extra context for a harness or model. An open object: no schema is promised for its keys, and it never carries information that `message` lacks.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'A note about how the results were produced, written to be passed to a model with the results.',
  },
)

export const SearchSynthesisOutputOutputSchema = t.Object(
  {
    content: t.Union([t.String(), t.Record(t.String(), JsonValueSchema)], {
      description:
        'Synthesized content. String by default, or object when outputSchema is provided.',
    }),
    grounding: t.Array(
      t.Object(
        {
          field: t.String({
            description:
              'Field path in output.content, for example content or companies[0].funding.',
          }),
          citations: t.Array(
            t.Object(
              {
                url: t.String({ format: 'uri', description: 'Source URL.' }),
                title: t.String({ description: 'Source title.' }),
              },
              { additionalProperties: false },
            ),
            { description: 'Sources supporting this output field.' },
          ),
          confidence: t.UnionEnum(['low', 'medium', 'high'], {
            description: 'Model-reported reliability for this field.',
            default: undefined,
          }),
        },
        { additionalProperties: false },
      ),
      { description: 'Field-level grounding for synthesized output.' },
    ),
  },
  {
    additionalProperties: false,
    description: 'Synthesized output. Returned when outputSchema is provided.',
  },
)

export const SearchSynthesisResponseSchema = t.Object(
  {
    requestId: t.Optional(t.String({ description: 'Unique identifier for the request.' })),
    results: t.Array(SearchResultOutputSchema, {
      description: 'A list of search results containing title, URL, published date, and author.',
    }),
    costDollars: t.Optional(CostDollarsOutputSchema),
    searchTime: t.Optional(
      t.Number({
        description:
          'Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency.',
      }),
    ),
    warnings: t.Optional(
      t.Array(SearchWarningOutputSchema, {
        description:
          'Warnings about the request, such as a field that has no effect. Log them; do not pass them to a model. Omitted when there are none.',
      }),
    ),
    notices: t.Optional(
      t.Array(SearchNoticeOutputSchema, {
        description:
          'Notices about how the results were produced. Pass them to your model with the results. Omitted when there are none.',
      }),
    ),
    output: SearchSynthesisOutputOutputSchema,
    resolvedSearchType: t.Optional(
      t.String({
        description: 'Deprecated. May be an empty string. Do not branch on this value.',
        deprecated: true,
      }),
    ),
    context: t.Optional(
      t.String({
        description:
          'Deprecated. Use `results[].highlights` or `results[].text` instead. Combined context string from search results.',
        deprecated: true,
      }),
    ),
  },
  { additionalProperties: false },
)

export const SearchResultsResponseSchema = t.Object(
  {
    requestId: t.Optional(t.String({ description: 'Unique identifier for the request.' })),
    results: t.Array(SearchResultOutputSchema, {
      description: 'A list of search results containing title, URL, published date, and author.',
    }),
    costDollars: t.Optional(CostDollarsOutputSchema),
    searchTime: t.Optional(
      t.Number({
        description:
          'Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency.',
      }),
    ),
    warnings: t.Optional(
      t.Array(SearchWarningOutputSchema, {
        description:
          'Warnings about the request, such as a field that has no effect. Log them; do not pass them to a model. Omitted when there are none.',
      }),
    ),
    notices: t.Optional(
      t.Array(SearchNoticeOutputSchema, {
        description:
          'Notices about how the results were produced. Pass them to your model with the results. Omitted when there are none.',
      }),
    ),
    resolvedSearchType: t.Optional(
      t.String({
        description: 'Deprecated. May be an empty string. Do not branch on this value.',
        deprecated: true,
      }),
    ),
    context: t.Optional(
      t.String({
        description:
          'Deprecated. Use `results[].highlights` or `results[].text` instead. Combined context string from search results.',
        deprecated: true,
      }),
    ),
  },
  { additionalProperties: false },
)

export const SearchResponseSchema = t.Union([
  SearchSynthesisResponseSchema,
  SearchResultsResponseSchema,
])

export const ErrorResponseSchema = t.Object(
  {
    requestId: t.String({ description: 'Unique identifier for the request.' }),
    error: t.String({ description: 'Human-readable message describing the error.' }),
    tag: t.String({
      description:
        "Machine-readable error tag identifying the failure. The set of tags is open-ended: new tags may be added at any time, so treat unrecognized tags as a generic error of the response's HTTP status. Known tags are listed as examples.",
    }),
  },
  {
    additionalProperties: false,
    description: 'Standard error envelope returned by the Exa API for failed requests.',
  },
)

export const X402PaymentChallengeSchema = t.Object(
  {
    requestId: t.String({ description: 'Unique identifier for the request.' }),
    error: t.String({ description: 'Human-readable message describing the error.' }),
    tag: t.String({
      description:
        "Machine-readable error tag identifying the failure. The set of tags is open-ended: new tags may be added at any time, so treat unrecognized tags as a generic error of the response's HTTP status. Known tags are listed as examples.",
    }),
    x402Version: t.Number({
      description: 'Version of the x402 protocol used to build this challenge.',
    }),
    resource: t.Object(
      {
        url: t.String({ description: 'URL of the priced resource being requested.' }),
        description: t.String({ description: 'Human-readable resource description.' }),
        mimeType: t.String({ description: 'MIME type of the priced resource.' }),
      },
      {
        additionalProperties: false,
        description: 'The priced resource this challenge applies to.',
      },
    ),
    accepts: t.Array(
      t.Record(t.String(), t.Unknown(), {
        description:
          'An accepted x402 payment requirement (scheme, network, amount, payTo, asset, maxTimeoutSeconds, and scheme-specific `extra` fields).',
      }),
      { description: 'Payment requirements the server accepts, one per supported rail.' },
    ),
    extensions: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Optional x402 protocol extensions (e.g. Bazaar or AgentKit discovery metadata).',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'x402 payment challenge: the standard error envelope extended with x402 payment metadata.',
  },
)

export const ContentsResponseSchema = t.Object(
  {
    requestId: t.Optional(t.String({ description: 'Unique identifier for the request.' })),
    results: t.Optional(t.Array(SearchResultOutputSchema)),
    statuses: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.String({ description: 'The URL or document ID that was requested.' }),
            status: t.UnionEnum(['success', 'error'], {
              description: 'Status of the content fetch operation.',
              default: undefined,
            }),
            source: t.Optional(
              t.UnionEnum(['cached', 'crawled'], {
                description: 'Where the returned content was sourced from.',
                default: undefined,
              }),
            ),
            error: t.Optional(
              t.Union(
                [
                  t.Object(
                    {
                      tag: t.Optional(t.String({ description: 'Specific error type.' })),
                      httpStatusCode: t.Optional(
                        t.Union([t.Integer({ minimum: 100, maximum: 599 }), t.Null()], {
                          description: 'The corresponding HTTP status code.',
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                  t.Null(),
                ],
                { description: 'Error details, only present when status is "error".' },
              ),
            ),
          },
          { additionalProperties: false },
        ),
        { description: 'Status information for each requested URL or document ID.' },
      ),
    ),
    costDollars: t.Optional(CostDollarsOutputSchema),
    searchTime: t.Optional(
      t.Number({
        description:
          'Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency.',
      }),
    ),
    context: t.Optional(
      t.String({
        description:
          'Deprecated. Use `results[].highlights` or `results[].text` instead. Combined context string from search results.',
        deprecated: true,
      }),
    ),
  },
  { additionalProperties: false },
)

export const AnswerResponseSchema = t.Object(
  {
    requestId: t.Optional(t.String({ description: 'Unique identifier for the request.' })),
    answer: t.Union([t.String(), t.Record(t.String(), JsonValueSchema)], {
      description:
        'The generated answer based on search results. Returns a string by default, or a structured object matching the provided outputSchema.',
    }),
    citations: t.Optional(
      t.Array(
        t.Object(
          {
            title: t.String({ description: 'The title of the search result.' }),
            url: t.String({ format: 'uri', description: 'The URL of the search result.' }),
            publishedDate: t.Optional(
              t.Date({
                description:
                  'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
              }),
            ),
            author: t.Optional(
              t.Union([t.String(), t.Null()], {
                description: 'If available, the author of the content.',
              }),
            ),
            id: t.Optional(
              t.String({
                description:
                  'The temporary ID for the document. Useful for the /contents endpoint.',
              }),
            ),
            image: t.Optional(
              t.String({
                format: 'uri',
                description: 'The URL of an image associated with the search result, if available.',
              }),
            ),
            favicon: t.Optional(
              t.String({
                format: 'uri',
                description: "The URL of the favicon for the search result's domain.",
              }),
            ),
            text: t.Optional(
              t.String({
                description:
                  'The full text content of each source. Only present when text contents are requested.',
              }),
            ),
          },
          { additionalProperties: false },
        ),
        { description: 'Search results used to generate the answer.' },
      ),
    ),
    costDollars: t.Optional(CostDollarsOutputSchema),
  },
  { additionalProperties: false },
)

export const FindSimilarResultSchema = t.Object(
  {
    title: t.String({ description: 'The title of the search result.' }),
    url: t.String({ format: 'uri', description: 'The URL of the search result.' }),
    publishedDate: t.Optional(
      t.Date({
        description:
          'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
      }),
    ),
    author: t.Optional(
      t.Union([t.String(), t.Null()], { description: 'If available, the author of the content.' }),
    ),
    id: t.Optional(
      t.String({
        description: 'The temporary ID for the document. Useful for the /contents endpoint.',
      }),
    ),
    image: t.Optional(
      t.String({
        format: 'uri',
        description: 'The URL of an image associated with the search result, if available.',
      }),
    ),
    favicon: t.Optional(
      t.String({
        format: 'uri',
        description: "The URL of the favicon for the search result's domain.",
      }),
    ),
    text: t.Optional(t.String({ description: 'The full content text of the search result.' })),
    highlights: t.Optional(
      t.Array(t.String(), {
        description: 'Array of highlights extracted from the search result content.',
      }),
    ),
    highlightScores: t.Optional(
      t.Array(t.Number({ format: 'float' }), {
        description: 'Array of cosine similarity scores for each highlighted snippet.',
      }),
    ),
    summary: t.Optional(t.String({ description: 'Summary of the webpage.' })),
    subpages: t.Optional(
      t.Array(
        t.Object(
          {
            title: t.String({ description: 'The title of the search result.' }),
            url: t.String({ format: 'uri', description: 'The URL of the search result.' }),
            publishedDate: t.Optional(
              t.Date({
                description:
                  'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
              }),
            ),
            author: t.Optional(
              t.Union([t.String(), t.Null()], {
                description: 'If available, the author of the content.',
              }),
            ),
            id: t.Optional(
              t.String({
                description:
                  'The temporary ID for the document. Useful for the /contents endpoint.',
              }),
            ),
            image: t.Optional(
              t.String({
                format: 'uri',
                description: 'The URL of an image associated with the search result, if available.',
              }),
            ),
            favicon: t.Optional(
              t.String({
                format: 'uri',
                description: "The URL of the favicon for the search result's domain.",
              }),
            ),
          },
          { additionalProperties: false },
        ),
        { description: 'Array of subpages for the search result.' },
      ),
    ),
    entities: t.Optional(
      t.Array(
        t.Union([
          SearchCompanyEntityOutputSchema,
          SearchPersonEntityOutputSchema,
          SearchPublicationEntityOutputSchema,
        ]),
        {
          description:
            'Structured entity data for company, person, publication, or product search results. Returned for supported entity-backed categories and for product listing pages.',
        },
      ),
    ),
    extras: t.Optional(
      t.Object(
        {
          links: t.Optional(
            t.Array(t.String(), { description: 'Array of links from the search result.' }),
          ),
          imageLinks: t.Optional(
            t.Array(t.String(), { description: 'Array of image URLs from the search result.' }),
          ),
          richImageLinks: t.Optional(
            t.Array(
              t.Object(
                {
                  url: t.String({ description: 'The URL of the image.' }),
                  alt: t.Optional(
                    t.String({
                      description: 'The alt text of the image, when the page provides one.',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
              {
                description:
                  'Array of images with their alt text, in the order the images appear on the page.',
              },
            ),
          ),
          richLinks: t.Optional(
            t.Array(
              t.Object(
                {
                  url: t.String({ description: 'The URL of the link.' }),
                  anchor: t.Optional(
                    t.String({
                      description: 'The anchor text of the link, when the page provides one.',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
              {
                description:
                  'Array of links with their anchor text, in the order they appear on the page.',
              },
            ),
          ),
          codeBlocks: t.Optional(
            t.Array(
              t.Object(
                {
                  text: t.String({ description: 'The contents of the code block.' }),
                  source: t.String({
                    description: 'The language the code block is annotated with, if any.',
                  }),
                },
                { additionalProperties: false },
              ),
              { description: 'Array of code blocks from the search result.' },
            ),
          ),
        },
        {
          additionalProperties: false,
          description:
            'Results from extras. Each field is returned only when requested via contents.extras.',
        },
      ),
    ),
    score: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Similarity score between the source url and the result. Higher values mean more similar; the scale is not normalized, so compare scores only within a single response.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const FindSimilarResponseSchema = t.Object(
  {
    requestId: t.Optional(t.String({ description: 'Unique identifier for the request.' })),
    results: t.Optional(
      t.Array(FindSimilarResultSchema, {
        description: 'A list of search results containing title, URL, published date, and author.',
      }),
    ),
    costDollars: t.Optional(CostDollarsOutputSchema),
    searchTime: t.Optional(
      t.Number({
        description:
          'Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency.',
      }),
    ),
    context: t.Optional(
      t.String({
        description:
          'Deprecated. Use `results[].highlights` or `results[].text` instead. Combined context string from search results.',
        deprecated: true,
      }),
    ),
  },
  { additionalProperties: false },
)

export const SummaryWithMaxTokensOptionsOutputSchema = t.Object(
  {
    query: t.Optional(
      t.Union([t.String({ description: 'Custom query for the LLM-generated summary.' }), t.Null()]),
    ),
    maxTokens: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Deprecated. Maximum tokens for the generated summary.',
        deprecated: true,
      }),
    ),
  },
  { additionalProperties: false },
)

export const SearchMonitorContentsOutputSchema = t.Object(
  {
    text: t.Optional(
      t.Union(
        [
          t.Boolean({
            title: 'Simple text retrieval',
            description:
              'If true, returns full page text with default settings. If false, disables text return.',
            default: false,
          }),
          t.Object(
            {
              maxCharacters: t.Optional(
                t.Union([
                  t.Integer({
                    minimum: 1,
                    maximum: 1000000,
                    description:
                      'Maximum character limit for the full page text. Useful for controlling response size and API costs.',
                  }),
                  t.Null(),
                ]),
              ),
              includeHtmlTags: t.Optional(
                t.Union([
                  t.Boolean({
                    description:
                      'If true, include lightweight HTML tags in returned text instead of plain markdown-style text.',
                    default: false,
                  }),
                  t.Null(),
                ]),
              ),
              verbosity: t.Optional(
                t.Union([
                  t.UnionEnum(['compact', 'standard', 'full'], {
                    description:
                      'Controls text rendering verbosity. compact focuses on main content, standard includes more surrounding page context, and full requests the most complete rendered text. Some pages may produce identical standard and full output.',
                    default: 'compact',
                  }),
                  t.Null(),
                ]),
              ),
              includeSections: t.Optional(
                t.Union([
                  t.Array(
                    t.UnionEnum(
                      ['header', 'navigation', 'banner', 'body', 'sidebar', 'footer', 'metadata'],
                      { default: undefined },
                    ),
                    {
                      description:
                        'Best-effort. Only include content classified into these semantic page sections. Section classification may be unavailable or incomplete for some pages; validate output if strict filtering is required.',
                    },
                  ),
                  t.Null(),
                ]),
              ),
              excludeSections: t.Optional(
                t.Union([
                  t.Array(
                    t.UnionEnum(
                      ['header', 'navigation', 'banner', 'body', 'sidebar', 'footer', 'metadata'],
                      { default: undefined },
                    ),
                    {
                      description:
                        'Exclude content classified into these semantic page sections. Section classification is best-effort.',
                    },
                  ),
                  t.Null(),
                ]),
              ),
            },
            {
              additionalProperties: false,
              title: 'Advanced text options',
              description:
                'Advanced options for controlling text extraction. Use this when you need to limit text length or include HTML structure. Set `maxAgeHours: 0` to apply `includeHtmlTags`, `verbosity`, and section filters to freshly fetched content.',
            },
          ),
        ],
        { description: 'Text extraction options for each result.' },
      ),
    ),
    highlights: t.Optional(
      t.Union(
        [
          t.Boolean({
            title: 'Simple highlights retrieval',
            description:
              'If true, returns highlights with default settings. If false, disables highlights.',
            default: false,
          }),
          t.Object(
            {
              query: t.Optional(
                t.Union([
                  t.String({
                    description: 'Custom query that guides which highlights the LLM picks.',
                  }),
                  t.Null(),
                ]),
              ),
              verbosity: t.Optional(
                t.Union([
                  t.UnionEnum(['low', 'medium', 'high'], {
                    description:
                      'Preset highlight length: `low`, `medium`, and `high` allocate progressively larger token budgets for the returned highlights. With highlights.dynamic, the preset sets a single shared budget across the whole result set instead of a per-URL budget. Exact budgets are tuned by Exa and may change. Not compatible with maxCharacters or numSentences. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `verbosity` without it are rejected.',
                    default: undefined,
                  }),
                  t.Null(),
                ]),
              ),
              dynamic: t.Optional(
                t.Union([
                  t.Boolean({
                    description:
                      'Enable Dynamic Highlights (research preview): considers all results together and allocates a single shared context budget across the result set instead of a per-document budget. Not compatible with maxCharacters. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `dynamic` without it are rejected.',
                  }),
                  t.Null(),
                ]),
              ),
              maxCharacters: t.Optional(
                t.Union([
                  t.Integer({
                    minimum: 1,
                    maximum: 1000000,
                    description:
                      'Maximum number of characters to return for highlights. Controls the total length of highlight text returned per URL. Not compatible with highlights.dynamic.',
                  }),
                  t.Null(),
                ]),
              ),
              numSentences: t.Optional(
                t.Union([
                  t.Integer({
                    minimum: 1,
                    maximum: 9007199254740991,
                    description:
                      'Deprecated. Use `maxCharacters` instead. Currently mapped to a character budget of about 1333 characters per sentence. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
                    deprecated: true,
                  }),
                  t.Null(),
                ]),
              ),
              highlightsPerUrl: t.Optional(
                t.Union([
                  t.Integer({
                    minimum: 1,
                    maximum: 9007199254740991,
                    description:
                      'Deprecated. Currently ignored. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
                    deprecated: true,
                  }),
                  t.Null(),
                ]),
              ),
            },
            {
              additionalProperties: false,
              title: 'Advanced highlights options',
              description:
                'Advanced options for steering highlight extraction. Pass highlights: true for the highest-quality default; supply this object only when you need to guide selection with your own query.',
            },
          ),
        ],
        { description: 'Text snippets the LLM identifies as most relevant from each page.' },
      ),
    ),
    summary: t.Optional(
      t.Union([t.Boolean(), SummaryWithMaxTokensOptionsOutputSchema], {
        description:
          'Return an LLM-generated summary. Pass `true` for defaults, or an object with `query`.',
      }),
    ),
    extras: t.Optional(
      t.Object(
        {
          links: t.Optional(
            t.Union([
              t.Integer({
                minimum: 0,
                maximum: 1000,
                description: 'Number of URLs to return from each webpage.',
                default: 0,
              }),
              t.Null(),
            ]),
          ),
          imageLinks: t.Optional(
            t.Union([
              t.Integer({
                minimum: 0,
                maximum: 1000,
                description: 'Number of images to return for each result.',
                default: 0,
              }),
              t.Null(),
            ]),
          ),
          richImageLinks: t.Optional(
            t.Union([
              t.Integer({
                minimum: 0,
                maximum: 1000,
                description: 'Number of rich image links to return for each result.',
                default: 0,
              }),
              t.Null(),
            ]),
          ),
          richLinks: t.Optional(
            t.Union([
              t.Integer({
                minimum: 0,
                maximum: 1000,
                description: 'Deprecated. Number of rich links to return for each result.',
                default: 0,
                deprecated: true,
              }),
              t.Null(),
            ]),
          ),
          codeBlocks: t.Optional(
            t.Union([
              t.Integer({
                minimum: 0,
                maximum: 1000,
                description: 'Deprecated. Number of code blocks to return for each result.',
                default: 0,
                deprecated: true,
              }),
              t.Null(),
            ]),
          ),
        },
        { additionalProperties: false, description: 'Extra parameters to pass.' },
      ),
    ),
    livecrawl: t.Optional(
      t.Union(
        [
          t.UnionEnum(['never', 'always', 'fallback', 'preferred'], { default: undefined }),
          t.Literal('auto'),
        ],
        { description: 'Crawl strategy for fetching page content' },
      ),
    ),
    livecrawlTimeout: t.Optional(
      t.Integer({
        maximum: 90000,
        exclusiveMinimum: 0,
        description: 'The timeout for livecrawling in milliseconds.',
        default: 10000,
      }),
    ),
    maxAgeHours: t.Optional(
      t.Integer({
        minimum: -1,
        maximum: 720,
        description:
          'Maximum age of cached content, in hours, up to 720. Cached content younger than this is used, and older pages are fetched fresh. `0` always fetches fresh content and `-1` always uses the cache. When omitted, cached content is used when available and pages without it are fetched live.',
      }),
    ),
    filterEmptyResults: t.Optional(
      t.Boolean({ description: 'Filter out results with no content' }),
    ),
    subpages: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 100,
        description:
          'The number of subpages to crawl. The actual number crawled may be limited by system constraints.',
        default: 0,
      }),
    ),
    subpageTarget: t.Optional(
      t.Union(
        [
          t.String({ minLength: 1, maxLength: 100 }),
          t.Array(t.String({ minLength: 1, maxLength: 100 }), { minItems: 0, maxItems: 100 }),
        ],
        {
          description:
            'Term to find specific subpages of search results. Can be a single string or an array of strings.',
        },
      ),
    ),
    context: t.Optional(
      t.Union(
        [
          t.Boolean({
            description:
              'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
            deprecated: true,
          }),
          t.Object(
            {
              maxCharacters: t.Optional(
                t.Integer({
                  minimum: 1,
                  maximum: 1000000,
                  description: 'Maximum character limit for the context string.',
                }),
              ),
            },
            {
              additionalProperties: false,
              description:
                'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
              deprecated: true,
            },
          ),
        ],
        {
          description:
            'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
          deprecated: true,
        },
      ),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Content extraction options applied to each search result. All fields are optional.',
  },
)

export const SearchMonitorSearchOutputSchema = t.Object(
  {
    query: t.String({ minLength: 1, description: 'The query string for the search.' }),
    numResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
        default: 10,
      }),
    ),
    includeDomains: t.Optional(
      t.Array(t.String(), { description: 'Restrict search results to these domains.' }),
    ),
    excludeDomains: t.Optional(
      t.Array(t.String(), { description: 'Exclude these domains from search results.' }),
    ),
    contents: t.Optional(SearchMonitorContentsOutputSchema),
  },
  { additionalProperties: false },
)

export const SearchMonitorTriggerOutputSchema = t.Object(
  {
    type: t.Literal('interval', {
      description: 'The type of trigger. Currently only `interval` is supported.',
      default: 'interval',
    }),
    period: t.String({
      description:
        'A duration string specifying how often the monitor runs (e.g., "1h", "6h", "1d", "7d"). Single-unit only. Minimum interval is 1 hour. The schedule is anchored to the monitor\'s creation time (e.g., a daily monitor created at 2:30 PM runs daily around 2:30 PM).',
    }),
  },
  { additionalProperties: false },
)

export const OutputSchemaTextOutputSchema = t.Object(
  { type: t.Literal('text'), description: t.Optional(t.String()) },
  { additionalProperties: false },
)

export const SearchMonitorOutputSchemaOutputSchema = t.Union(
  [
    t.Union([OutputSchemaTextOutputSchema, OutputSchemaObjectSchema], {
      description:
        'JSON schema for synthesized output. Supported root types are "text" and "object". When provided, the response includes an output object whose content matches this schema. Works with every search type and adds about 2 seconds of synthesis latency on top of the selected search type. Object schemas are limited to 10 properties in total (nested and array items properties count toward the limit) and 2 levels of nesting, and every array must define items.',
    }),
    t.Null(),
  ],
  {
    description:
      'Controls the format of the run output. Defaults to `{ "type": "text" }` if not specified. When `type` is `"text"`, the output is a plain text summary. When `type` is `"object"`, the output is structured JSON. If no `properties` are specified with `"object"` type, a schema is inferred automatically; otherwise the output adheres to the provided schema.',
  },
)

export const SearchMonitorWebhookOutputSchema = t.Object(
  {
    url: t.String({
      format: 'uri',
      description:
        'The HTTPS URL to receive webhook events. Must not point to localhost or private IP ranges.',
    }),
    events: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'monitor.created',
            'monitor.updated',
            'monitor.deleted',
            'monitor.run.created',
            'monitor.run.completed',
          ],
          { default: undefined },
        ),
        { description: 'Which events to subscribe to. Defaults to all events if not specified.' },
      ),
    ),
  },
  { additionalProperties: false },
)

export const CreateSearchMonitorResponseSchema = t.Object(
  {
    id: t.String({ description: 'The unique identifier for the monitor' }),
    name: t.Union([t.String(), t.Null()], { description: 'An optional display name' }),
    status: t.UnionEnum(['active', 'paused', 'disabled'], {
      description:
        'The status of the monitor. `active` monitors run on schedule and can be triggered manually. `paused` monitors can only be triggered manually. `disabled` monitors are auto-disabled after 10 consecutive authentication failures.',
      default: undefined,
    }),
    search: SearchMonitorSearchOutputSchema,
    trigger: t.Union([SearchMonitorTriggerOutputSchema, t.Null()], {
      description: 'The interval-based schedule for automatic runs. Null if no schedule is set.',
    }),
    outputSchema: SearchMonitorOutputSchemaOutputSchema,
    metadata: t.Union(
      [
        t.Record(t.String(), t.String(), {
          description: 'Caller-provided key-value metadata for your own tracking.',
        }),
        t.Null(),
      ],
      {
        description:
          'Optional key-value metadata for your own tracking. Echoed back in webhook deliveries so you can route updates to systems like Slack.',
      },
    ),
    webhook: SearchMonitorWebhookOutputSchema,
    nextRunAt: t.Union([t.Date(), t.Null()], {
      description: 'When the next scheduled run will occur. Null if no trigger is set.',
    }),
    createdAt: t.Date({ description: 'When the monitor was created' }),
    updatedAt: t.Date({ description: 'When the monitor was last updated' }),
    webhookSecret: t.String({
      description:
        'The secret used to verify webhook signatures. This is only returned once at creation time. Store it securely.',
    }),
  },
  { additionalProperties: false },
)

export const SearchMonitorSchema = t.Object(
  {
    id: t.String({ description: 'The unique identifier for the monitor' }),
    name: t.Union([t.String(), t.Null()], { description: 'An optional display name' }),
    status: t.UnionEnum(['active', 'paused', 'disabled'], {
      description:
        'The status of the monitor. `active` monitors run on schedule and can be triggered manually. `paused` monitors can only be triggered manually. `disabled` monitors are auto-disabled after 10 consecutive authentication failures.',
      default: undefined,
    }),
    search: SearchMonitorSearchOutputSchema,
    trigger: t.Union([SearchMonitorTriggerOutputSchema, t.Null()], {
      description: 'The interval-based schedule for automatic runs. Null if no schedule is set.',
    }),
    outputSchema: SearchMonitorOutputSchemaOutputSchema,
    metadata: t.Union(
      [
        t.Record(t.String(), t.String(), {
          description: 'Caller-provided key-value metadata for your own tracking.',
        }),
        t.Null(),
      ],
      {
        description:
          'Optional key-value metadata for your own tracking. Echoed back in webhook deliveries so you can route updates to systems like Slack.',
      },
    ),
    webhook: SearchMonitorWebhookOutputSchema,
    nextRunAt: t.Union([t.Date(), t.Null()], {
      description: 'When the next scheduled run will occur. Null if no trigger is set.',
    }),
    createdAt: t.Date({ description: 'When the monitor was created' }),
    updatedAt: t.Date({ description: 'When the monitor was last updated' }),
  },
  { additionalProperties: false },
)

export const ListSearchMonitorsResponseSchema = t.Object(
  {
    data: t.Array(SearchMonitorSchema, { description: 'The list of monitors' }),
    hasMore: t.Boolean({ description: 'Whether there are more results' }),
    nextCursor: t.Optional(
      t.Union([t.String(), t.Null()], { description: 'Cursor for the next page' }),
    ),
  },
  { additionalProperties: false },
)

export const BatchMonitorsResponseSchema = t.Object(
  {
    action: t.UnionEnum(['delete', 'pause', 'unpause'], {
      description: 'The action that was performed',
      default: undefined,
    }),
    affected: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of monitors affected by the action',
    }),
    ids: t.Array(t.String(), { description: 'The IDs of the monitors that were affected' }),
    dry_run: t.Boolean({ description: 'Whether this was a dry run' }),
    has_more: t.Boolean({
      description:
        'Whether there are more monitors matching the filter. If `true`, repeat the request to process the next batch.',
    }),
  },
  { additionalProperties: false },
)

export const TriggerSearchMonitorResponseSchema = t.Object(
  { triggered: t.Boolean({ description: 'Whether the monitor was successfully triggered' }) },
  { additionalProperties: false },
)

export const SearchMonitorRunOutputSchema = t.Object(
  {
    results: t.Optional(
      t.Union([t.Array(t.Record(t.String(), JsonValueSchema)), t.Null()], {
        description: 'The search results',
      }),
    ),
    content: t.Optional(
      t.Union([JsonValueSchema, t.Null()], {
        description:
          'Synthesized content from the search results. Shape depends on `outputSchema.type`.',
      }),
    ),
    grounding: t.Optional(
      t.Union(
        [
          t.Array(
            t.Object(
              {
                field: t.String({ description: 'The output field this citation applies to' }),
                citations: t.Array(
                  t.Object(
                    {
                      url: t.String({ format: 'uri', description: 'Source URL.' }),
                      title: t.String({ description: 'Source title.' }),
                    },
                    { additionalProperties: false },
                  ),
                ),
                confidence: t.UnionEnum(['low', 'medium', 'high'], {
                  description: 'Model-reported reliability for this field.',
                  default: undefined,
                }),
              },
              { additionalProperties: false },
            ),
          ),
          t.Null(),
        ],
        { description: 'Field-level citations with confidence levels' },
      ),
    ),
  },
  { additionalProperties: false },
)

export const SearchMonitorRunSchema = t.Object(
  {
    id: t.String({ description: 'The unique identifier for the run' }),
    monitorId: t.String({ description: 'The monitor this run belongs to' }),
    status: t.UnionEnum(['pending', 'running', 'completed', 'failed', 'cancelled'], {
      description: 'The status of the run',
      default: undefined,
    }),
    output: t.Union([SearchMonitorRunOutputSchema, t.Null()], {
      description: 'The output of the run. Null until the run completes.',
    }),
    failReason: t.Union(
      [
        t.UnionEnum(
          [
            'api_key_invalid',
            'insufficient_credits',
            'invalid_params',
            'rate_limited',
            'source_not_available',
            'forbidden',
            'search_unavailable',
            'search_failed',
            'internal_error',
          ],
          { default: undefined },
        ),
        t.Null(),
      ],
      {
        description:
          'The reason the run failed. Null unless status is `failed`. `source_not_available` means the search requested a domain Exa cannot return (remove it from the search), and `forbidden` means the request was otherwise not permitted.',
      },
    ),
    startedAt: t.Union([t.Date(), t.Null()], { description: 'When the run started executing' }),
    completedAt: t.Union([t.Date(), t.Null()], {
      description: 'When the run completed successfully',
    }),
    failedAt: t.Union([t.Date(), t.Null()], { description: 'When the run failed' }),
    cancelledAt: t.Union([t.Date(), t.Null()], { description: 'When the run was cancelled' }),
    durationMs: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
      description: 'Total execution time in milliseconds',
    }),
    createdAt: t.Date({ description: 'When the run was created' }),
    updatedAt: t.Date({ description: 'When the run was last updated' }),
  },
  { additionalProperties: false },
)

export const ListSearchMonitorRunsResponseSchema = t.Object(
  {
    data: t.Array(SearchMonitorRunSchema, { description: 'The list of runs' }),
    hasMore: t.Boolean({ description: 'Whether there are more results' }),
    nextCursor: t.Optional(
      t.Union([t.String(), t.Null()], { description: 'Cursor for the next page' }),
    ),
  },
  { additionalProperties: false },
)

export const AgentRunStatusSchema = t.UnionEnum(
  ['queued', 'running', 'completed', 'failed', 'cancelled'],
  { default: undefined },
)

export const AgentStopReasonSchema = t.Union([
  t.Literal('schema_satisfied', { description: 'The agent finished the task.' }),
  t.Literal('budget_reached', { description: 'The run reached `budget.maxCostDollars`.' }),
  t.Literal('time_limit_reached', { description: 'The run reached `budget.maxDurationSeconds`.' }),
  t.Literal('iteration_limit_reached', {
    description: 'The run reached its maximum number of agent steps.',
  }),
  t.Literal('token_limit_reached', { description: 'The run reached its limit on model tokens.' }),
  t.Literal('stopped', { description: 'You stopped the run.' }),
  t.Literal('error', { description: 'The run failed.' }),
  t.Literal('cancelled', { description: 'The run was cancelled.' }),
  t.String(),
])

export const AgentDataSourceOutputSchema = t.Object(
  { provider: AgentDataSourceProviderSchema },
  { additionalProperties: false },
)

export const AgentBudgetOutputSchema = t.Object(
  {
    maxCostDollars: t.Optional(
      t.Number({
        description:
          'Maximum amount this run can spend in US dollars. Accepts $1–$100 and applies only to `auto` and `ultra`; when omitted, the default cap is $5 for `auto` and $20 for `ultra`.',
      }),
    ),
    maxDurationSeconds: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Soft wall-clock ceiling for the run in seconds. Accepts 300–10,800 (5 minutes to 3 hours) and applies only to `ultra`. As the run approaches the limit, the agent stops starting new work and returns what it has found with `stopReason: "time_limit_reached"`.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Optional per-run spending and duration limits for the metered `auto` and `ultra` efforts. Runs that finish early may cost less than the limit.',
  },
)

export const AgentRunRequestSchema = t.Object(
  {
    query: t.Optional(
      t.String({
        minLength: 1,
        description: 'Natural-language question or instructions for the request.',
      }),
    ),
    systemPrompt: t.Optional(
      t.String({
        description:
          'Additional instructions that guide generated output or agent behavior. Use this for source preferences, novelty constraints, duplication constraints, or other behavior guidance.',
      }),
    ),
    effort: t.Optional(AgentEffortSchema),
    input: t.Optional(
      t.Object(
        {
          data: t.Optional(
            t.Array(
              t.Record(t.String(), JsonValueSchema, { description: 'A JSON object record.' }),
              { description: 'Records the agent should process or enrich.' },
            ),
          ),
          exclusion: t.Optional(
            t.Array(
              t.Record(t.String(), JsonValueSchema, { description: 'A JSON object record.' }),
              { description: 'Records or entities the agent should avoid returning.' },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    outputSchema: t.Optional(
      t.Union([
        t.Record(t.String(), JsonValueSchema, {
          description:
            'JSON Schema for validated structured output in `output.structured`. Fields unsupported by evidence may be returned as `null`. Supports draft-07, 2019-09, and 2020-12 via `$schema`.',
        }),
        t.Null(),
      ]),
    ),
    previousRunId: t.Optional(AgentRunIdSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Caller-provided key-value metadata for your own tracking.',
      }),
    ),
    dataSources: t.Optional(
      t.Array(AgentDataSourceOutputSchema, {
        description: 'Exa Connect data providers configured for the run.',
      }),
    ),
    budget: t.Optional(AgentBudgetOutputSchema),
  },
  {
    additionalProperties: JsonValueSchema,
    description: 'Canonicalized request fields stored with the run.',
  },
)

export const AgentCitationSchema = t.Object(
  {
    url: t.String({ format: 'uri', description: 'Source URL.' }),
    title: t.Optional(t.String({ description: 'Source title.' })),
  },
  { additionalProperties: false },
)

export const AgentGroundingSchema = t.Object(
  {
    field: t.String({ description: 'Output field the citations support.' }),
    citations: t.Array(AgentCitationSchema),
    confidence: t.Optional(
      t.Union([
        t.UnionEnum(['low', 'medium', 'high'], {
          description: 'Model-reported reliability for this field.',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const AgentRunOutputSchema = t.Object(
  {
    text: t.String({ description: 'Natural-language answer or summary.' }),
    structured: t.Union([JsonValueSchema, t.Null()], {
      description:
        'JSON shaped by `outputSchema`; fields unsupported by evidence may be `null`. `null` when no schema was provided.',
    }),
    grounding: t.Array(AgentGroundingSchema, {
      description: 'Field-level citations emitted by the run.',
    }),
  },
  { additionalProperties: false },
)

export const AgentDataSourceUsageSchema = t.Record(
  t.String(),
  t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  {
    description:
      'Per-provider tool call counts for Exa Connect data sources used during the run. Keys are provider names (e.g. `fiber`, `similarweb`). Only providers with non-zero usage are included.',
  },
)

export const AgentUsageSchema = t.Object(
  {
    agentComputeUnits: t.Number({ minimum: 0 }),
    searches: t.Number({ minimum: 0 }),
    emails: t.Number({ minimum: 0 }),
    phoneNumbers: t.Number({ minimum: 0 }),
    dataSources: t.Optional(AgentDataSourceUsageSchema),
  },
  {
    additionalProperties: false,
    description:
      "Billed usage for the run. When an `auto` or `ultra` run's metered cost exceeds `budget.maxCostDollars`, the run is billed the budget and each quantity except `dataSources` is scaled down in proportion, so quantities can be fractional.",
  },
)

export const AgentDataSourceCostSchema = t.Record(t.String(), t.Number({ minimum: 0 }), {
  description:
    'Per-provider cost in dollars for Exa Connect data sources used during the run. Keys are provider names (e.g. `fiber`, `similarweb`). Only providers with non-zero usage are included.',
})

export const AgentCostDollarsSchema = t.Object(
  {
    total: t.Number({ minimum: 0 }),
    agentCompute: t.Number({ minimum: 0 }),
    search: t.Number({ minimum: 0 }),
    emails: t.Number({ minimum: 0 }),
    phoneNumbers: t.Number({ minimum: 0 }),
    dataSources: t.Optional(AgentDataSourceCostSchema),
  },
  { additionalProperties: false },
)

export const AgentRunSchema = t.Object(
  {
    id: AgentRunIdSchema,
    object: t.Literal('agent_run'),
    status: AgentRunStatusSchema,
    stopReason: t.Union([AgentStopReasonSchema, t.Null()], {
      description:
        'Why the run stopped. `null` while the run is queued or running. Every reason except `error` and `cancelled` means the run completed and returned what it found. Clients should accept values not listed here.',
    }),
    createdAt: t.Date({ description: 'When the run was created' }),
    completedAt: t.Union([t.Date(), t.Null()]),
    request: t.Union([AgentRunRequestSchema, t.Null()]),
    output: AgentRunOutputSchema,
    usage: AgentUsageSchema,
    costDollars: AgentCostDollarsSchema,
  },
  { additionalProperties: false },
)

export const AgentErrorSchema = t.Object(
  {
    type: t.UnionEnum(
      ['INVALID_REQUEST', 'AUTHENTICATION_ERROR', 'RATE_LIMIT_ERROR', 'NOT_FOUND', 'SERVER_ERROR'],
      { default: undefined },
    ),
    code: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
    message: t.String(),
  },
  { additionalProperties: JsonValueSchema },
)

export const AgentErrorResponseSchema = t.Object(
  { error: AgentErrorSchema },
  { additionalProperties: false },
)

export const AgentRunListSchema = t.Object(
  {
    object: t.Literal('list'),
    data: t.Array(AgentRunSchema),
    hasMore: t.Boolean({ description: 'Whether there are more results' }),
    nextCursor: t.Union([AgentRunIdSchema, t.Null()]),
  },
  { additionalProperties: false },
)

export const DeleteAgentRunResponseSchema = t.Object(
  { id: AgentRunIdSchema, object: t.Literal('agent_run.deleted'), deleted: t.Literal(true) },
  { additionalProperties: false },
)

export const AgentRunEventSchema = t.Object(
  {
    id: t.String({ description: 'Event ID within the run.' }),
    event: t.UnionEnum(
      [
        'agent_run.created',
        'agent_run.started',
        'agent_run.completed',
        'agent_run.failed',
        'agent_run.cancelled',
      ],
      { default: undefined },
    ),
    data: JsonValueSchema,
    createdAt: t.Date({ description: 'When the event was created' }),
  },
  { additionalProperties: false },
)

export const AgentRunEventListSchema = t.Object(
  {
    object: t.Literal('list'),
    data: t.Array(AgentRunEventSchema),
    hasMore: t.Boolean({ description: 'Whether there are more results' }),
    nextCursor: t.Union([t.String(), t.Null()]),
  },
  { additionalProperties: false },
)

export const BatchStatusSchema = t.UnionEnum(
  ['in_progress', 'completed', 'cancelling', 'cancelled', 'expired'],
  { description: 'Lifecycle status of the batch.', default: undefined },
)

export const BatchRequestCountsSchema = t.Object(
  {
    total: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Total requests in the batch.',
    }),
    completed: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Requests that have completed successfully.',
    }),
    failed: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Requests that have failed.',
    }),
  },
  { additionalProperties: false },
)

export const BatchSchema = t.Object(
  {
    id: t.String({ description: 'Batch ID. New batch IDs are returned with the `batch_` prefix.' }),
    object: t.Literal('batch', { description: 'The object type, always `batch`.' }),
    status: BatchStatusSchema,
    requestCounts: BatchRequestCountsSchema,
    createdAt: t.Date({ description: 'When the batch was created.' }),
    expiresAt: t.Union([t.Date(), t.Null()], {
      description: 'When the batch expires, or `null` if it does not expire.',
    }),
    endedAt: t.Union([t.Date(), t.Null()], {
      description: 'When the batch reached a terminal status, or `null` while it is still running.',
    }),
    resultsUrl: t.Union([t.String(), t.Null()], {
      description:
        'Short-lived download URL for the batch results file (JSONL), or `null` until the batch completes. Fetch it directly, without an API key. Retrieve the batch again for a fresh URL after it expires.',
    }),
    metadata: t.Record(t.String(), t.String(), {
      description: 'Caller-provided key-value metadata for your own tracking.',
    }),
  },
  { additionalProperties: false },
)

export const BatchListSchema = t.Object(
  {
    object: t.Literal('list', { description: 'The object type, always `list`.' }),
    data: t.Array(BatchSchema, { description: 'The page of batches, newest first.' }),
    hasMore: t.Boolean({ description: 'Whether there are more results' }),
    nextCursor: t.Union([t.String(), t.Null()], { description: 'Cursor for the next page' }),
  },
  { additionalProperties: false },
)

export const DeletedBatchSchema = t.Object(
  {
    id: t.String({ description: 'ID of the deleted batch.' }),
    object: t.Literal('batch.deleted', { description: 'The object type, always `batch.deleted`.' }),
    deleted: t.Literal(true, { description: 'Always `true` for a successful delete.' }),
  },
  { additionalProperties: false },
)

export const WebsetsTeamInfoSchema = t.Object(
  {
    object: t.Literal('team', { description: 'The object type, always `"team"`.' }),
    id: t.String({ description: 'Unique identifier for the team.' }),
    name: t.String({ description: 'Name of the team.' }),
    concurrency: t.Object(
      {
        active: t.Integer({
          maximum: 9007199254740991,
          description: 'Number of requests currently being processed.',
        }),
        queued: t.Integer({
          maximum: 9007199254740991,
          description: 'Number of requests currently queued.',
        }),
      },
      { additionalProperties: false, description: 'Current concurrency usage.' },
    ),
    limits: t.Object(
      {
        maxConcurrent: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
          description: 'Maximum number of concurrent requests allowed. Null means unlimited.',
        }),
        maxQueued: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
          description: 'Maximum number of queued requests allowed. Null means unlimited.',
        }),
      },
      { additionalProperties: false, description: 'Concurrency limits for the team.' },
    ),
  },
  { additionalProperties: false },
)

export const AnswerStreamCitationsChunkOutputSchema = t.Object(
  {
    citations: t.Array(
      t.Object(
        {
          title: t.String({ description: 'The title of the search result.' }),
          url: t.String({ format: 'uri', description: 'The URL of the search result.' }),
          publishedDate: t.Optional(
            t.Date({
              description:
                'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
            }),
          ),
          author: t.Optional(
            t.Union([t.String(), t.Null()], {
              description: 'If available, the author of the content.',
            }),
          ),
          id: t.Optional(
            t.String({
              description: 'The temporary ID for the document. Useful for the /contents endpoint.',
            }),
          ),
          image: t.Optional(
            t.String({
              format: 'uri',
              description: 'The URL of an image associated with the search result, if available.',
            }),
          ),
          favicon: t.Optional(
            t.String({
              format: 'uri',
              description: "The URL of the favicon for the search result's domain.",
            }),
          ),
          text: t.Optional(
            t.String({
              description:
                'The full text content of each source. Only present when text contents are requested.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
      { description: 'Search results cited by the final streamed answer.' },
    ),
  },
  { additionalProperties: false },
)

export const AnswerStreamCostChunkOutputSchema = t.Object(
  {
    costDollars: CostDollarsOutputSchema,
    requestId: t.Optional(t.String({ description: 'Unique identifier for the request.' })),
  },
  { additionalProperties: false },
)

export const AnswerStreamErrorChunkOutputSchema = t.Object(
  {
    tag: t.Literal('ERROR'),
    payload: t.Object(
      {
        error: t.Object(
          { code: t.Integer({ maximum: 9007199254740991 }), message: t.String() },
          { additionalProperties: false },
        ),
        requestId: t.Optional(t.String({ description: 'Unique identifier for the request.' })),
      },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const AnswerStreamChunkSchema = t.Union(
  [
    AnswerStreamTextDeltaChunkSchema,
    AnswerStreamCitationsChunkOutputSchema,
    AnswerStreamCostChunkOutputSchema,
    AnswerStreamErrorChunkOutputSchema,
  ],
  {
    description:
      'Schema for each JSON payload emitted in an `/answer` server-sent event stream. Each event is emitted as `data: <json>`.',
  },
)

export const SearchStreamTextDeltaChunkOutputSchema = t.Object(
  {
    requestId: t.Optional(t.String({ description: 'Unique identifier for the request.' })),
    type: t.Literal('text-delta'),
    delta: t.String(),
    choices: t.Optional(
      t.Array(
        t.Object(
          {
            index: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
            delta: t.Object(
              {
                role: t.Optional(t.Literal('assistant')),
                content: t.Optional(t.String()),
                citations: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        url: t.String({ format: 'uri', description: 'Source URL.' }),
                        title: t.String({ description: 'Source title.' }),
                        id: t.String(),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                ),
              },
              { additionalProperties: false },
            ),
            finish_reason: t.Union([t.Literal('stop'), t.Null()]),
          },
          { additionalProperties: false },
        ),
      ),
    ),
  },
  { additionalProperties: false },
)

export const SearchStreamGroundingChunkOutputSchema = t.Object(
  {
    requestId: t.Optional(t.String({ description: 'Unique identifier for the request.' })),
    type: t.Literal('grounding'),
    grounding: t.Array(
      t.Object(
        {
          field: t.String({
            description:
              'Field path in output.content, for example content or companies[0].funding.',
          }),
          citations: t.Array(
            t.Object(
              {
                url: t.String({ format: 'uri', description: 'Source URL.' }),
                title: t.String({ description: 'Source title.' }),
              },
              { additionalProperties: false },
            ),
            { description: 'Sources supporting this output field.' },
          ),
          confidence: t.UnionEnum(['low', 'medium', 'high'], {
            description: 'Model-reported reliability for this field.',
            default: undefined,
          }),
        },
        { additionalProperties: false },
      ),
      { description: 'Field-level grounding for synthesized output.' },
    ),
    citations: t.Optional(
      t.Array(
        t.Object(
          {
            url: t.String({ format: 'uri', description: 'Source URL.' }),
            title: t.String({ description: 'Source title.' }),
            id: t.String(),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    choices: t.Optional(
      t.Array(
        t.Object(
          {
            index: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
            delta: t.Object(
              {
                role: t.Optional(t.Literal('assistant')),
                content: t.Optional(t.String()),
                citations: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        url: t.String({ format: 'uri', description: 'Source URL.' }),
                        title: t.String({ description: 'Source title.' }),
                        id: t.String(),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                ),
              },
              { additionalProperties: false },
            ),
            finish_reason: t.Union([t.Literal('stop'), t.Null()]),
          },
          { additionalProperties: false },
        ),
      ),
    ),
  },
  { additionalProperties: false },
)

export const SearchStreamResultsChunkOutputSchema = t.Object(
  {
    requestId: t.Optional(t.String({ description: 'Unique identifier for the request.' })),
    type: t.Literal('results'),
    results: t.Array(SearchResultOutputSchema),
    warnings: t.Optional(
      t.Array(SearchWarningOutputSchema, {
        description:
          'Warnings about the request, such as a field that has no effect. Log them; do not pass them to a model. Omitted when there are none.',
      }),
    ),
    notices: t.Optional(
      t.Array(SearchNoticeOutputSchema, {
        description:
          'Notices about how the results were produced. Pass them to your model with the results. Omitted when there are none.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const SearchStreamResetChunkOutputSchema = t.Object(
  {
    requestId: t.Optional(t.String({ description: 'Unique identifier for the request.' })),
    type: t.Literal('stream-reset'),
    streamReset: t.Literal(true),
  },
  { additionalProperties: false },
)

export const SearchStreamDoneChunkOutputSchema = t.Object(
  {
    requestId: t.Optional(t.String({ description: 'Unique identifier for the request.' })),
    type: t.Literal('done'),
    output: t.Union([SearchSynthesisOutputOutputSchema, t.Null()]),
    searchTime: t.Number({
      description:
        'Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency.',
    }),
    costDollars: t.Optional(CostDollarsOutputSchema),
    choices: t.Optional(
      t.Array(
        t.Object(
          {
            index: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
            delta: t.Object(
              {
                role: t.Optional(t.Literal('assistant')),
                content: t.Optional(t.String()),
                citations: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        url: t.String({ format: 'uri', description: 'Source URL.' }),
                        title: t.String({ description: 'Source title.' }),
                        id: t.String(),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                ),
              },
              { additionalProperties: false },
            ),
            finish_reason: t.Union([t.Literal('stop'), t.Null()]),
          },
          { additionalProperties: false },
        ),
      ),
    ),
  },
  { additionalProperties: false },
)

export const SearchStreamErrorChunkOutputSchema = t.Object(
  {
    requestId: t.Optional(t.String({ description: 'Unique identifier for the request.' })),
    type: t.Literal('error'),
    error: t.Object({ message: t.String() }, { additionalProperties: false }),
  },
  { additionalProperties: false },
)

export const SearchStreamChunkSchema = t.Union(
  [
    SearchStreamTextDeltaChunkOutputSchema,
    SearchStreamGroundingChunkOutputSchema,
    SearchStreamResultsChunkOutputSchema,
    SearchStreamResetChunkOutputSchema,
    SearchStreamDoneChunkOutputSchema,
    SearchStreamErrorChunkOutputSchema,
  ],
  {
    description:
      'Schema for each JSON payload emitted in a `/search` server-sent event stream. Each event is emitted as `data: <json>` and the stream terminates with `data: [DONE]`, which is not represented by this JSON schema.',
  },
)

export const CompanyEntitySchema = t.Object(
  { type: t.Literal('company', { default: 'company' }) },
  { title: 'Company' },
)

export const PersonEntitySchema = t.Object(
  { type: t.Literal('person', { default: 'person' }) },
  { title: 'Person' },
)

export const ArticleEntitySchema = t.Object(
  { type: t.Literal('article', { default: 'article' }) },
  { title: 'Article' },
)

export const ResearchPaperEntitySchema = t.Object(
  { type: t.Literal('research_paper', { default: 'research_paper' }) },
  { title: 'Research Paper' },
)

export const CustomEntitySchema = t.Object(
  {
    description: t.String({ minLength: 2, maxLength: 200 }),
    type: t.Literal('custom', { default: 'custom' }),
  },
  { title: 'Custom' },
)

export const EntitySchema = t.Union([
  CompanyEntitySchema,
  PersonEntitySchema,
  ArticleEntitySchema,
  ResearchPaperEntitySchema,
  CustomEntitySchema,
])

export const CreateCriterionParametersSchema = t.Object({
  description: t.String({
    minLength: 1,
    maxLength: 1000,
    description: 'The description of the criterion',
  }),
})

export const WebsetEnrichmentFormatSchema = t.UnionEnum(
  ['text', 'date', 'number', 'options', 'email', 'phone', 'url'],
  { default: undefined },
)

export const CreateEnrichmentParametersSchema = t.Object({
  description: t.String({
    minLength: 1,
    maxLength: 5000,
    description:
      'Provide a description of the enrichment task you want to perform to each Webset Item.',
  }),
  format: t.Optional(WebsetEnrichmentFormatSchema),
  options: t.Optional(
    t.Array(t.Object({ label: t.String({ description: 'The label of the option' }) }), {
      minItems: 1,
      maxItems: 150,
      description:
        'When the format is options, the different options for the enrichment agent to choose from.',
    }),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.String({ maxLength: 1000 }), {
      description: 'Set of key-value pairs you want to associate with this object.',
    }),
  ),
})

export const CreateWebsetParametersSchema = t.Object(
  {
    title: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          examples: ['Leading climate tech startups'],
          description:
            'Optional name that appears anywhere the Webset is displayed. Leave empty to have Exa generate one automatically.',
        }),
        t.Null(),
      ]),
    ),
    search: t.Optional(
      t.Object(
        {
          query: t.String({
            minLength: 1,
            maxLength: 5000,
            examples: [
              'Marketing agencies based in the US, that focus on consumer products.',
              'AI startups in Europe that raised Series A funding in 2024',
              'SaaS companies with 50-200 employees in the fintech space',
            ],
            description:
              'Natural language search query describing what you are looking for.\n\nBe specific and descriptive about your requirements, characteristics, and any constraints that help narrow down the results.\n\nAny URLs provided will be crawled and used as additional context for the search.',
          }),
          count: t.Optional(
            t.Number({
              minimum: 1,
              description:
                'Number of Items the Webset will attempt to find.\n\nThe actual number of Items found may be less than this number depending on the search complexity.',
              default: 10,
            }),
          ),
          entity: t.Optional(EntitySchema),
          criteria: t.Optional(
            t.Array(CreateCriterionParametersSchema, {
              minItems: 1,
              maxItems: 5,
              description:
                'Criteria every Item is evaluated against. Generated from the query when omitted.',
            }),
          ),
          maxPeoplePerCompany: t.Optional(
            t.Integer({
              minimum: 1,
              maximum: 9007199254740991,
              description:
                'Optional soft cap for people searches. When set, the search will try to include at most this many matching people from the same current employer company.',
            }),
          ),
          recall: t.Optional(
            t.Boolean({
              description:
                "Whether to estimate how many relevant results exist for this search. The estimate is returned in the search's `recall` field.",
            }),
          ),
          exclude: t.Optional(
            t.Array(
              t.Object({
                source: t.UnionEnum(['import', 'webset'], { default: undefined }),
                id: t.String({ minLength: 1, description: 'The ID of the source to exclude.' }),
              }),
              {
                description:
                  "Imports or Websets whose items are left out of this search's results.",
              },
            ),
          ),
          scope: t.Optional(
            t.Array(
              t.Object({
                source: t.UnionEnum(['import', 'webset'], { default: undefined }),
                id: t.String({ minLength: 1, description: 'The ID of the source to search.' }),
                relationship: t.Optional(
                  t.Object({
                    definition: t.String({
                      description:
                        'What the relationship of the entities you hope to find is relative to the entities contained in the provided source.',
                    }),
                    limit: t.Number({ minimum: 1, maximum: 10 }),
                  }),
                ),
              }),
              {
                description:
                  'Limit the search to specific sources (existing imports or websets). Any results found within these sources matching the search criteria will be included in the Webset.',
              },
            ),
          ),
        },
        { description: 'Create initial search for the Webset.' },
      ),
    ),
    import: t.Optional(
      t.Array(
        t.Object({
          source: t.UnionEnum(['import', 'webset'], { default: undefined }),
          id: t.String({ minLength: 1, description: 'The ID of the source to import.' }),
          evaluate: t.Optional(
            t.Boolean({
              description:
                'When true, items from this import will be evaluated against the search criteria. Requires a search to be provided.',
            }),
          ),
        }),
        { description: 'Import data from existing Websets and Imports into this Webset.' },
      ),
    ),
    enrichments: t.Optional(
      t.Array(CreateEnrichmentParametersSchema, {
        description: 'Enrichments that extract additional data from each Item added to the Webset.',
      }),
    ),
    exclude: t.Optional(
      t.Array(
        t.Object({
          source: t.UnionEnum(['import', 'webset'], { default: undefined }),
          id: t.String({ minLength: 1, description: 'The ID of the source to exclude.' }),
        }),
        {
          description:
            'Global exclusion sources (existing imports or websets) that apply to all operations within this Webset. Any results found within these sources will be omitted across all search and import operations.',
        },
      ),
    ),
    externalId: t.Optional(
      t.String({
        maxLength: 300,
        description:
          'The external identifier for the webset.\n\nYou can use this to reference the Webset by your own internal identifiers.',
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String({ maxLength: 1000 }), {
        description: 'Set of key-value pairs you want to associate with this object.',
      }),
    ),
  },
  {
    examples: [
      {
        search: {
          query: 'Marketing agencies based in the US, that focus on consumer products.',
          count: 10,
        },
      },
    ],
  },
)

export const UpdateWebsetRequestSchema = t.Object({
  metadata: t.Optional(
    t.Union([
      t.Record(t.String(), t.String({ maxLength: 1000 }), {
        description: 'Set of key-value pairs you want to associate with this object.',
      }),
      t.Null(),
    ]),
  ),
  title: t.Optional(
    t.String({
      minLength: 1,
      examples: ['Leading climate tech startups'],
      description: 'Optional name that appears anywhere the Webset is displayed.',
    }),
  ),
})

export const WebsetSearchBehaviorSchema = t.UnionEnum(['override', 'append'], {
  default: undefined,
})

export const CreateWebsetSearchParametersSchema = t.Object({
  count: t.Number({
    minimum: 1,
    description:
      'Number of Items the Search will attempt to find.\n\nThe actual number of Items found may be less than this number depending on the query complexity.',
  }),
  query: t.String({
    minLength: 1,
    maxLength: 5000,
    examples: [
      'Marketing agencies based in the US, that focus on consumer products. Get brands worked with and city',
      'AI startups in Europe that raised Series A funding in 2024',
      'SaaS companies with 50-200 employees in the fintech space',
    ],
    description:
      'Natural language search query describing what you are looking for.\n\nBe specific and descriptive about your requirements, characteristics, and any constraints that help narrow down the results.\n\nAny URLs provided will be crawled and used as additional context for the search.',
  }),
  entity: t.Optional(EntitySchema),
  criteria: t.Optional(
    t.Array(CreateCriterionParametersSchema, {
      minItems: 1,
      maxItems: 5,
      description:
        'Criteria every Item is evaluated against. Generated from the query when omitted.',
    }),
  ),
  maxPeoplePerCompany: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description:
        'Optional soft cap for people searches. When set, the search will try to include at most this many matching people from the same current employer company.',
    }),
  ),
  exclude: t.Optional(
    t.Array(
      t.Object({
        source: t.UnionEnum(['import', 'webset'], { default: undefined }),
        id: t.String({ minLength: 1, description: 'The ID of the source to exclude.' }),
      }),
      { description: "Imports or Websets whose items are left out of this search's results." },
    ),
  ),
  scope: t.Optional(
    t.Array(
      t.Object({
        source: t.UnionEnum(['import', 'webset'], { default: undefined }),
        id: t.String({ minLength: 1, description: 'The ID of the source to search.' }),
        relationship: t.Optional(
          t.Object({
            definition: t.String({
              description:
                'What the relationship of the entities you hope to find is relative to the entities contained in the provided source.',
            }),
            limit: t.Number({ minimum: 1, maximum: 10 }),
          }),
        ),
      }),
      {
        description:
          'Limit the search to specific sources (existing imports). Any results found within these sources matching the search criteria will be included in the Webset.',
      },
    ),
  ),
  recall: t.Optional(
    t.Boolean({
      description:
        "Whether to estimate how many relevant results exist for this search. The estimate is returned in the search's `recall` field.",
    }),
  ),
  behavior: t.Optional(WebsetSearchBehaviorSchema),
  metadata: t.Optional(
    t.Record(t.String(), t.String({ maxLength: 1000 }), {
      description: 'Set of key-value pairs you want to associate with this object.',
    }),
  ),
})

export const UpdateEnrichmentParametersSchema = t.Object({
  description: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 5000,
      description:
        'Provide a description of the enrichment task you want to perform to each Webset Item.',
    }),
  ),
  format: t.Optional(WebsetEnrichmentFormatSchema),
  options: t.Optional(
    t.Array(t.Object({ label: t.String({ description: 'The label of the option' }) }), {
      minItems: 1,
      maxItems: 150,
      description:
        'When the format is options, the different options for the enrichment agent to choose from.',
    }),
  ),
  metadata: t.Optional(
    t.Union([
      t.Record(t.String(), t.String({ maxLength: 1000 }), {
        description: 'Set of key-value pairs you want to associate with this object.',
      }),
      t.Null(),
    ]),
  ),
})

export const PreviewWebsetParametersSchema = t.Object({
  search: t.Object({
    query: t.String({
      minLength: 1,
      maxLength: 5000,
      examples: [
        'Marketing agencies based in the US, that focus on consumer products. Get brands worked with and city',
        'AI startups in Europe that raised Series A funding in 2024',
        'SaaS companies with 50-200 employees in the fintech space',
      ],
      description:
        'Natural language search query describing what you are looking for.\n\nBe specific and descriptive about your requirements, characteristics, and any constraints that help narrow down the results.',
    }),
    entity: t.Optional(EntitySchema),
    count: t.Optional(
      t.Number({
        minimum: 1,
        maximum: 10,
        description: 'When query parameter search=true, the number of preview items to return.',
        default: 10,
      }),
    ),
  }),
})

export const MonitorCadenceSchema = t.Object({
  cron: t.String({
    description:
      'Cron expression for monitor cadence (must be a valid Unix cron with 5 fields). The schedule must trigger at most once per day.',
  }),
  timezone: t.Optional(
    t.String({ description: 'IANA timezone (e.g., "America/New_York")', default: 'Etc/UTC' }),
  ),
})

export const MonitorBehaviorSchema = t.Object({
  config: t.Object(
    {
      query: t.Optional(
        t.String({
          minLength: 2,
          maxLength: 10000,
          description:
            'The query to search for. By default, the query from the last search is used.',
        }),
      ),
      criteria: t.Optional(
        t.Array(t.Object({ description: t.String({ minLength: 2, maxLength: 1000 }) }), {
          maxItems: 5,
          description:
            'The criteria to search for. By default, the criteria from the last search is used.',
        }),
      ),
      entity: t.Optional(EntitySchema),
      count: t.Number({
        exclusiveMinimum: 0,
        description: 'The maximum number of results to find',
      }),
      behavior: t.Optional(WebsetSearchBehaviorSchema),
    },
    { description: 'Search parameters for each Monitor run.' },
  ),
  type: t.Literal('search', {
    description: 'Configure the Monitor to find new Items matching your search criteria',
    default: 'search',
  }),
})

export const CreateMonitorParametersSchema = t.Object({
  websetId: t.String({ description: 'The id of the Webset' }),
  cadence: MonitorCadenceSchema,
  behavior: MonitorBehaviorSchema,
  metadata: t.Optional(t.Record(t.String(), t.String())),
})

export const UpdateMonitorSchema = t.Object({
  metadata: t.Optional(t.Record(t.String(), t.String())),
  status: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description: 'The status of the monitor.',
      default: undefined,
    }),
  ),
  cadence: t.Optional(MonitorCadenceSchema),
  behavior: t.Optional(MonitorBehaviorSchema),
})

export const CreateImportParametersSchema = t.Object({
  size: t.Number({
    maximum: 50000000,
    description: 'The size of the file in bytes. Maximum size is 50 MB.',
  }),
  count: t.Number({ description: 'The number of records to import' }),
  title: t.Optional(t.String({ description: 'The title of the import' })),
  format: t.Literal('csv', {
    description:
      'The file format. The CSV must include a column that identifies each entity, or the import fails.',
  }),
  metadata: t.Optional(
    t.Record(t.String(), t.String({ maxLength: 1000 }), {
      description: 'Set of key-value pairs you want to associate with this object.',
    }),
  ),
  entity: EntitySchema,
  csv: t.Optional(
    t.Object(
      {
        identifier: t.Optional(
          t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
            description:
              'Column containing the key identifier for the entity (e.g. URL, Name, etc.). If not provided, we will try to infer it from the file.',
          }),
        ),
      },
      { description: 'When format is `csv`, these are the specific import parameters.' },
    ),
  ),
})

export const UpdateImportSchema = t.Object({
  metadata: t.Optional(t.Record(t.String(), t.String())),
  title: t.Optional(t.String()),
})

export const EventTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const CreateWebhookParametersSchema = t.Object({
  events: t.Array(EventTypeSchema, {
    minItems: 1,
    maxItems: 19,
    description: 'The events to trigger the webhook',
  }),
  url: t.String({ format: 'uri', description: 'The URL to send the webhook to' }),
  metadata: t.Optional(
    t.Record(t.String(), t.String({ maxLength: 1000 }), {
      description: 'Set of key-value pairs you want to associate with this object.',
    }),
  ),
})

export const UpdateWebhookParametersSchema = t.Object({
  events: t.Optional(
    t.Array(EventTypeSchema, {
      minItems: 1,
      maxItems: 19,
      description: 'The events to trigger the webhook',
    }),
  ),
  url: t.Optional(t.String({ format: 'uri', description: 'The URL to send the webhook to' })),
  metadata: t.Optional(
    t.Record(t.String(), t.String({ maxLength: 1000 }), {
      description: 'Set of key-value pairs you want to associate with this object.',
    }),
  ),
})

export const WebsetSearchCanceledReasonSchema = t.UnionEnum(
  ['webset_deleted', 'webset_canceled', 'out_of_credits'],
  { default: undefined },
)

export const WebsetSearchSchema = t.Object({
  id: t.String({ description: 'The unique identifier for the search' }),
  object: t.Literal('webset_search', {
    description: 'The type of object',
    default: 'webset_search',
  }),
  websetId: t.String({
    description: 'The unique identifier for the Webset this search belongs to',
  }),
  status: t.UnionEnum(['created', 'pending', 'running', 'completed', 'canceled'], {
    title: 'WebsetSearchStatus',
    description: 'The status of the search',
    default: undefined,
  }),
  query: t.String({
    minLength: 1,
    maxLength: 5000,
    description: 'The query used to create the search.',
  }),
  entity: EntitySchema,
  criteria: t.Array(
    t.Object({
      description: t.String({
        minLength: 1,
        maxLength: 1000,
        description: 'The description of the criterion',
      }),
      successRate: t.Number({
        minimum: 0,
        maximum: 100,
        description:
          'Value between 0 and 100 representing the percentage of results that meet the criterion.',
      }),
    }),
    {
      description:
        'The criteria the search will use to evaluate the results. If not provided, we will automatically generate them for you.',
    },
  ),
  count: t.Number({
    minimum: 1,
    description:
      'The number of results the search will attempt to find. The actual number of results may be less than this number depending on the search complexity.',
  }),
  maxPeoplePerCompany: t.Union([
    t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description:
        'The soft cap requested for matching people from the same current employer company, or null when no cap was requested.',
    }),
    t.Null(),
  ]),
  behavior: t.Optional(WebsetSearchBehaviorSchema),
  exclude: t.Array(
    t.Object({ source: t.UnionEnum(['import', 'webset'], { default: undefined }), id: t.String() }),
    {
      description:
        'Sources (existing imports or websets) used to omit certain results to be found during the search.',
    },
  ),
  scope: t.Array(
    t.Object({
      source: t.UnionEnum(['import', 'webset'], { default: undefined }),
      id: t.String(),
      relationship: t.Optional(
        t.Object({
          definition: t.String({
            description:
              'What the relationship of the entities you hope to find is relative to the entities contained in the provided source.',
          }),
          limit: t.Number({ minimum: 1, maximum: 10 }),
        }),
      ),
    }),
    {
      description: 'Sources the search is limited to. Empty when the search covers the whole web.',
    },
  ),
  progress: t.Object(
    {
      found: t.Number({ description: 'The number of results found so far' }),
      analyzed: t.Number({ description: 'The number of results analyzed so far' }),
      completion: t.Number({
        minimum: 0,
        maximum: 100,
        description: 'The completion percentage of the search',
      }),
      timeLeft: t.Union([
        t.Number({ description: 'The estimated time remaining in seconds, null if unknown' }),
        t.Null(),
      ]),
    },
    { description: 'The progress of the search' },
  ),
  recall: t.Union([
    t.Object(
      {
        expected: t.Object({
          total: t.Number({ description: 'The estimated total number of potential matches' }),
          confidence: t.UnionEnum(['high', 'medium', 'low'], {
            description: 'The confidence in the estimate',
            default: undefined,
          }),
          bounds: t.Object({
            min: t.Number({
              description: 'The minimum estimated total number of potential matches',
            }),
            max: t.Number({
              description: 'The maximum estimated total number of potential matches',
            }),
          }),
        }),
        reasoning: t.String({ description: 'The reasoning for the estimate' }),
      },
      { description: 'Recall metrics for the search, null if not yet computed or requested.' },
    ),
    t.Null(),
  ]),
  metadata: t.Optional(
    t.Record(t.String(), t.String({ maxLength: 1000 }), {
      description: 'Set of key-value pairs you want to associate with this object.',
      default: {},
    }),
  ),
  canceledAt: t.Union([
    t.Date({ description: 'The date and time the search was canceled' }),
    t.Null(),
  ]),
  canceledReason: WebsetSearchCanceledReasonSchema,
  createdAt: t.Date({ description: 'The date and time the search was created' }),
  updatedAt: t.Date({ description: 'The date and time the search was updated' }),
})

export const ImportSchema = t.Object({
  id: t.String({ description: 'The unique identifier for the Import' }),
  object: t.Literal('import', { description: 'The type of object' }),
  status: t.UnionEnum(['pending', 'processing', 'completed', 'failed', 'canceled'], {
    description: 'The status of the Import',
    default: undefined,
  }),
  format: t.UnionEnum(['csv', 'webset'], {
    description: 'The format of the import.',
    default: undefined,
  }),
  entity: EntitySchema,
  title: t.String({ description: 'The title of the import' }),
  count: t.Number({ description: 'The number of entities in the import' }),
  metadata: t.Record(t.String(), t.String({ maxLength: 1000 }), {
    description: 'Set of key-value pairs you want to associate with this object.',
  }),
  failedReason: t.Union([
    t.UnionEnum(['invalid_format', 'invalid_file_content', 'missing_identifier'], {
      description: 'The reason the import failed',
      default: undefined,
    }),
    t.Null(),
  ]),
  failedAt: t.Union([t.Date({ description: 'When the import failed' }), t.Null()]),
  failedMessage: t.Union([
    t.String({ description: 'A human readable message of the import failure' }),
    t.Null(),
  ]),
  createdAt: t.Date({ description: 'When the import was created' }),
  updatedAt: t.Date({ description: 'When the import was last updated' }),
})

export const WebsetEnrichmentSchema = t.Object({
  id: t.String({ description: 'The unique identifier for the enrichment' }),
  object: t.Literal('webset_enrichment', {
    description: 'The type of object',
    default: 'webset_enrichment',
  }),
  status: t.UnionEnum(['pending', 'canceled', 'completed'], {
    title: 'WebsetEnrichmentStatus',
    description: 'The status of the enrichment',
    default: undefined,
  }),
  websetId: t.String({
    description: 'The unique identifier for the Webset this enrichment belongs to.',
  }),
  title: t.Union([
    t.String({
      description:
        'The title of the enrichment.\n\nThis will be automatically generated based on the description and format.',
    }),
    t.Null(),
  ]),
  description: t.String({
    description:
      'The description of the enrichment task provided during the creation of the enrichment.',
  }),
  format: WebsetEnrichmentFormatSchema,
  options: t.Union([
    t.Array(t.Object({ label: t.String({ description: 'The label of the option' }) }), {
      title: 'WebsetEnrichmentOptions',
      description:
        'When the format is options, the different options for the enrichment agent to choose from.',
    }),
    t.Null(),
  ]),
  instructions: t.Union([
    t.String({
      description:
        'The instructions for the enrichment Agent.\n\nThis will be automatically generated based on the description and format.',
    }),
    t.Null(),
  ]),
  metadata: t.Optional(
    t.Record(t.String(), t.String({ maxLength: 1000 }), {
      description: 'The metadata of the enrichment',
      default: {},
    }),
  ),
  createdAt: t.Date({ description: 'The date and time the enrichment was created' }),
  updatedAt: t.Date({ description: 'The date and time the enrichment was updated' }),
})

export const MonitorRunSchema = t.Object({
  id: t.String({ description: 'The unique identifier for the Monitor Run' }),
  object: t.Literal('monitor_run', { description: 'The type of object' }),
  monitorId: t.String({ description: 'The monitor that the run is associated with' }),
  status: t.UnionEnum(['created', 'running', 'completed', 'canceled', 'failed'], {
    description: 'The status of the Monitor Run',
    default: undefined,
  }),
  completedAt: t.Union([t.Date({ description: 'When the run completed' }), t.Null()]),
  failedAt: t.Union([t.Date({ description: 'When the run failed' }), t.Null()]),
  failedReason: t.Union([t.String({ description: 'The reason the run failed' }), t.Null()]),
  canceledAt: t.Union([t.Date({ description: 'When the run was canceled' }), t.Null()]),
  createdAt: t.Date({ description: 'When the run was created' }),
  updatedAt: t.Date({ description: 'When the run was last updated' }),
  type: t.UnionEnum(['search', 'refresh'], {
    description: 'The type of the Monitor Run',
    default: undefined,
  }),
})

export const MonitorSchema = t.Object({
  id: t.String({ description: 'The unique identifier for the Monitor' }),
  object: t.Literal('monitor', { description: 'The type of object' }),
  status: t.UnionEnum(['enabled', 'disabled'], {
    description: 'The status of the Monitor',
    default: undefined,
  }),
  websetId: t.String({ description: 'The id of the Webset the Monitor belongs to' }),
  cadence: MonitorCadenceSchema,
  behavior: MonitorBehaviorSchema,
  lastRun: MonitorRunSchema,
  nextRunAt: t.Union([
    t.Date({ description: 'Date and time when the next run will occur in' }),
    t.Null(),
  ]),
  metadata: t.Record(t.String(), t.String({ maxLength: 1000 }), {
    description: 'Set of key-value pairs you want to associate with this object.',
  }),
  createdAt: t.Date({ description: 'When the monitor was created' }),
  updatedAt: t.Date({ description: 'When the monitor was last updated' }),
})

export const WebsetSchema = t.Object({
  id: t.String({ description: 'The unique identifier for the webset' }),
  object: t.Literal('webset', { description: 'The type of object', default: 'webset' }),
  status: t.UnionEnum(['idle', 'pending', 'running', 'paused'], {
    title: 'WebsetStatus',
    description: 'The status of the webset',
    default: undefined,
  }),
  externalId: t.Union([
    t.String({ description: 'The external identifier for the webset' }),
    t.Null(),
  ]),
  title: t.Union([t.String({ description: 'The title of the webset' }), t.Null()]),
  searches: t.Array(WebsetSearchSchema, {
    description: 'The searches that have been performed on the webset.',
  }),
  imports: t.Array(ImportSchema, {
    description: 'Imports that have been performed on the webset.',
  }),
  enrichments: t.Array(WebsetEnrichmentSchema, {
    description: 'The Enrichments to apply to the Webset Items.',
  }),
  monitors: t.Array(MonitorSchema, { description: 'The Monitors for the Webset.' }),
  excludes: t.Optional(
    t.Array(
      t.Object({
        source: t.UnionEnum(['import', 'webset'], { default: undefined }),
        id: t.String(),
      }),
      {
        description:
          'The Excludes sources (existing imports or websets) that apply to all operations within this Webset. Any results found within these sources will be omitted across all search and import operations.',
      },
    ),
  ),
  metadata: t.Optional(
    t.Record(t.String(), t.String({ maxLength: 1000 }), {
      description: 'Set of key-value pairs you want to associate with this object.',
      default: {},
    }),
  ),
  dashboardUrl: t.String({
    format: 'uri',
    description: 'The URL to view the webset in the Exa dashboard',
  }),
  createdAt: t.Date({ description: 'The date and time the webset was created' }),
  updatedAt: t.Date({ description: 'The date and time the webset was updated' }),
})

export const ListWebsetsResponseSchema = t.Object({
  data: t.Array(WebsetSchema, { description: 'The list of websets' }),
  hasMore: t.Boolean({ description: 'Whether there are more results to paginate through' }),
  nextCursor: t.Union([
    t.String({ description: 'The cursor to paginate through the next set of results' }),
    t.Null(),
  ]),
})

export const WebsetItemPersonPropertiesSchema = t.Object(
  {
    url: t.String({ format: 'uri', description: 'The URL of the person profile' }),
    description: t.String({ description: 'Short description of the relevance of the person' }),
    person: t.Object(
      {
        name: t.String({ description: 'The name of the person' }),
        location: t.Union([t.String({ description: 'The location of the person' }), t.Null()]),
        position: t.Union([
          t.String({ description: 'The current work position of the person' }),
          t.Null(),
        ]),
        company: t.Union([
          t.Object(
            {
              name: t.String({ description: 'The name of the company' }),
              location: t.Union([
                t.String({ description: 'The location the person is working at the company' }),
                t.Null(),
              ]),
            },
            { title: 'WebsetItemPersonCompanyPropertiesFields' },
          ),
          t.Null(),
        ]),
        pictureUrl: t.Union([
          t.String({ format: 'uri', description: 'The image URL of the person' }),
          t.Null(),
        ]),
        workHistory: t.Array(
          t.Object(
            {
              title: t.Union([t.String({ description: 'Job title or position' }), t.Null()]),
              location: t.Union([t.String({ description: 'Work location' }), t.Null()]),
              dates: t.Union([
                t.Object(
                  {
                    from: t.Union([t.String({ description: 'Start date' }), t.Null()]),
                    to: t.Union([t.String({ description: 'End date' }), t.Null()]),
                  },
                  { title: 'WebsetItemPersonDateRange', description: 'Employment dates' },
                ),
                t.Null(),
              ]),
              company: t.Union([
                t.Object(
                  {
                    id: t.Union([t.String({ description: 'Entity ID of the company' }), t.Null()]),
                    name: t.Union([t.String({ description: 'Company name' }), t.Null()]),
                    linkedinUrl: t.Union([
                      t.String({ description: 'LinkedIn URL of the company' }),
                      t.Null(),
                    ]),
                  },
                  { title: 'WebsetItemPersonWorkHistoryCompanyRef' },
                ),
                t.Null(),
              ]),
            },
            { title: 'WebsetItemPersonWorkHistoryEntry' },
          ),
          { description: 'The work history of the person' },
        ),
        educationHistory: t.Array(
          t.Object(
            {
              degree: t.Union([t.String({ description: 'Degree obtained' }), t.Null()]),
              dates: t.Union([
                t.Object(
                  {
                    from: t.Union([t.String({ description: 'Start date' }), t.Null()]),
                    to: t.Union([t.String({ description: 'End date' }), t.Null()]),
                  },
                  { title: 'WebsetItemPersonDateRange', description: 'Education dates' },
                ),
                t.Null(),
              ]),
              institution: t.Union([
                t.Object(
                  {
                    id: t.Union([
                      t.String({ description: 'Entity ID of the institution' }),
                      t.Null(),
                    ]),
                    name: t.Union([t.String({ description: 'Institution name' }), t.Null()]),
                    linkedinUrl: t.Union([
                      t.String({ description: 'LinkedIn URL of the institution' }),
                      t.Null(),
                    ]),
                  },
                  { title: 'WebsetItemPersonEducationInstitutionRef' },
                ),
                t.Null(),
              ]),
            },
            { title: 'WebsetItemPersonEducationHistoryEntry' },
          ),
          { description: 'The education history of the person' },
        ),
      },
      { title: 'WebsetItemPersonPropertiesFields' },
    ),
    type: t.Literal('person', { default: 'person' }),
  },
  { title: 'Person' },
)

export const WebsetItemCompanyPropertiesSchema = t.Object(
  {
    url: t.String({ format: 'uri', description: 'The URL of the company website' }),
    description: t.String({ description: 'Short description of the relevance of the company' }),
    content: t.Union([
      t.String({ description: 'The text content of the company website' }),
      t.Null(),
    ]),
    company: t.Object(
      {
        name: t.String({ description: 'The name of the company' }),
        location: t.Union([
          t.String({ description: 'The main location of the company' }),
          t.Null(),
        ]),
        employees: t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of employees of the company',
          }),
          t.Null(),
        ]),
        industry: t.Union([t.String({ description: 'The industry of the company' }), t.Null()]),
        about: t.Union([t.String({ description: 'A short description of the company' }), t.Null()]),
        logoUrl: t.Union([
          t.String({ format: 'uri', description: 'The logo URL of the company' }),
          t.Null(),
        ]),
        foundedYear: t.Union([
          t.Number({ description: 'The year the company was founded' }),
          t.Null(),
        ]),
        headquarters: t.Union([
          t.Object(
            {
              address: t.Union([
                t.String({ description: 'The street address of the headquarters' }),
                t.Null(),
              ]),
              city: t.Union([t.String({ description: 'The city of the headquarters' }), t.Null()]),
              state: t.Union([
                t.String({ description: 'The state or region of the headquarters' }),
                t.Null(),
              ]),
              postalCode: t.Union([
                t.String({ description: 'The postal code of the headquarters' }),
                t.Null(),
              ]),
              country: t.Union([
                t.String({ description: 'The country of the headquarters' }),
                t.Null(),
              ]),
              countryCode: t.Union([
                t.String({ description: 'The ISO country code of the headquarters' }),
                t.Null(),
              ]),
            },
            {
              title: 'WebsetItemCompanyHeadquarters',
              description: 'The structured headquarters address of the company',
            },
          ),
          t.Null(),
        ]),
        financials: t.Union([
          t.Object(
            {
              revenueAnnual: t.Union([
                t.Number({ description: 'The annual revenue of the company (USD)' }),
                t.Null(),
              ]),
              fundingTotal: t.Union([
                t.Number({ description: 'The total funding raised by the company (USD)' }),
                t.Null(),
              ]),
              fundingLatestRound: t.Union([
                t.Object(
                  {
                    name: t.Union([
                      t.String({ description: 'The name of the funding round (e.g. Series A)' }),
                      t.Null(),
                    ]),
                    date: t.Union([
                      t.String({ description: 'The date of the funding round' }),
                      t.Null(),
                    ]),
                    amount: t.Union([
                      t.Number({ description: 'The amount raised in the funding round (USD)' }),
                      t.Null(),
                    ]),
                  },
                  {
                    title: 'WebsetItemCompanyFundingRound',
                    description: 'The latest funding round',
                  },
                ),
                t.Null(),
              ]),
            },
            {
              title: 'WebsetItemCompanyFinancials',
              description: 'Financial information about the company',
            },
          ),
          t.Null(),
        ]),
        webTraffic: t.Union([
          t.Object(
            {
              visitsMonthly: t.Union([
                t.Number({ description: 'The estimated monthly website visits' }),
                t.Null(),
              ]),
              uniqueVisitors: t.Union([
                t.Number({ description: 'The estimated monthly unique visitors' }),
                t.Null(),
              ]),
            },
            {
              title: 'WebsetItemCompanyWebTraffic',
              description: 'Web traffic metrics for the company',
            },
          ),
          t.Null(),
        ]),
      },
      { title: 'WebsetItemCompanyPropertiesFields' },
    ),
    type: t.Literal('company', { default: 'company' }),
  },
  { title: 'Company' },
)

export const WebsetItemArticlePropertiesSchema = t.Object(
  {
    url: t.String({ format: 'uri', description: 'The URL of the article' }),
    description: t.String({ description: 'Short description of the relevance of the article' }),
    content: t.Union([t.String({ description: 'The text content for the article' }), t.Null()]),
    article: t.Object(
      {
        title: t.Union([t.String({ description: 'The title of the article' }), t.Null()]),
        author: t.Union([t.String({ description: 'The author(s) of the article' }), t.Null()]),
        publishedAt: t.Union([
          t.String({ description: 'The date and time the article was published' }),
          t.Null(),
        ]),
      },
      { title: 'WebsetItemArticlePropertiesFields' },
    ),
    type: t.Literal('article', { default: 'article' }),
  },
  { title: 'Article' },
)

export const WebsetItemResearchPaperPropertiesSchema = t.Object(
  {
    url: t.String({ format: 'uri', description: 'The URL of the research paper' }),
    description: t.String({
      description: 'Short description of the relevance of the research paper',
    }),
    content: t.Union([
      t.String({ description: 'The text content of the research paper' }),
      t.Null(),
    ]),
    researchPaper: t.Object(
      {
        title: t.Union([t.String({ description: 'The title of the research paper' }), t.Null()]),
        author: t.Union([
          t.String({ description: 'The author(s) of the research paper' }),
          t.Null(),
        ]),
        publishedAt: t.Union([
          t.String({ description: 'The date and time the research paper was published' }),
          t.Null(),
        ]),
      },
      { title: 'WebsetItemResearchPaperPropertiesFields' },
    ),
    type: t.Literal('research_paper', { default: 'research_paper' }),
  },
  { title: 'Research Paper' },
)

export const WebsetItemCustomPropertiesSchema = t.Object(
  {
    url: t.String({ format: 'uri', description: 'The URL of the Item' }),
    description: t.String({ description: 'Short description of the Item' }),
    content: t.Union([t.String({ description: 'The text content of the Item' }), t.Null()]),
    custom: t.Object(
      {
        title: t.Union([t.String({ description: 'The title of the website' }), t.Null()]),
        author: t.Union([t.String({ description: 'The author(s) of the website' }), t.Null()]),
        publishedAt: t.Union([
          t.String({ description: 'The date and time the website was published' }),
          t.Null(),
        ]),
      },
      { title: 'WebsetItemCustomPropertiesFields' },
    ),
    type: t.Literal('custom', { default: 'custom' }),
  },
  { title: 'Custom' },
)

export const WebsetItemEvaluationSchema = t.Object({
  criterion: t.String({ description: 'The description of the criterion' }),
  reasoning: t.String({ description: 'The reasoning for the result of the evaluation' }),
  satisfied: t.UnionEnum(['yes', 'no', 'unclear'], {
    description: 'The satisfaction of the criterion',
    default: undefined,
  }),
  references: t.Optional(
    t.Array(
      t.Object({
        title: t.Union([t.String({ description: 'The title of the reference' }), t.Null()]),
        snippet: t.Union([
          t.String({ description: 'The relevant snippet of the reference content' }),
          t.Null(),
        ]),
        url: t.String({ format: 'uri', description: 'The URL of the reference' }),
      }),
      { description: 'The references used to generate the result.', default: [] },
    ),
  ),
})

export const EnrichmentResultSchema = t.Object({
  object: t.Literal('enrichment_result', {
    description: 'The type of object',
    default: 'enrichment_result',
  }),
  status: t.UnionEnum(['pending', 'completed', 'canceled'], {
    description: 'The status of the enrichment result.',
    default: undefined,
  }),
  format: WebsetEnrichmentFormatSchema,
  result: t.Union([
    t.Array(t.String(), { description: 'The result of the enrichment.' }),
    t.Null(),
  ]),
  reasoning: t.Union([
    t.String({ description: 'The reasoning for the result when an Agent is used.' }),
    t.Null(),
  ]),
  references: t.Array(
    t.Object({
      title: t.Union([t.String({ description: 'The title of the reference' }), t.Null()]),
      snippet: t.Union([
        t.String({ description: 'The relevant snippet of the reference content' }),
        t.Null(),
      ]),
      url: t.String({ format: 'uri', description: 'The URL of the reference' }),
    }),
    { description: 'The references used to generate the result.' },
  ),
  enrichmentId: t.String({ description: 'The id of the Enrichment that generated the result' }),
})

export const WebsetItemSchema = t.Object({
  id: t.String({ description: 'The unique identifier for the Webset Item' }),
  object: t.Literal('webset_item', { description: 'The type of object', default: 'webset_item' }),
  source: t.UnionEnum(['search', 'import'], {
    description: 'The source of the Item',
    default: undefined,
  }),
  sourceId: t.String({ description: 'The unique identifier for the source' }),
  sourceEntityId: t.Optional(
    t.String({
      description:
        'The original identifier used to resolve this item (e.g., email, name, or URL). Only relevant when the source is import.',
    }),
  ),
  scopeId: t.Optional(
    t.String({
      description:
        'The import that sourced this item, when the item came from a scoped search with evaluate enabled on the import.',
    }),
  ),
  websetId: t.String({ description: 'The unique identifier for the Webset this Item belongs to.' }),
  properties: t.Union(
    [
      WebsetItemPersonPropertiesSchema,
      WebsetItemCompanyPropertiesSchema,
      WebsetItemArticlePropertiesSchema,
      WebsetItemResearchPaperPropertiesSchema,
      WebsetItemCustomPropertiesSchema,
    ],
    { description: 'The properties of the Item' },
  ),
  evaluations: t.Array(WebsetItemEvaluationSchema, {
    description: 'The criteria evaluations of the item',
  }),
  enrichments: t.Union([
    t.Array(EnrichmentResultSchema, { description: 'The enrichments results of the Webset item' }),
    t.Null(),
  ]),
  createdAt: t.Date({ description: 'The date and time the item was created' }),
  updatedAt: t.Date({ description: 'The date and time the item was last updated' }),
})

export const GetWebsetResponseSchema = t.Intersect([
  WebsetSchema,
  t.Object({
    items: t.Optional(
      t.Array(WebsetItemSchema, {
        description:
          'When expand query parameter contains `items`, this will contain the items in the webset',
      }),
    ),
  }),
])

export const ListWebsetItemResponseSchema = t.Object({
  data: t.Array(WebsetItemSchema, { description: 'The list of webset items' }),
  hasMore: t.Boolean({ description: 'Whether there are more Items to paginate through' }),
  nextCursor: t.Union([
    t.String({ description: 'The cursor to paginate through the next set of Items' }),
    t.Null(),
  ]),
})

export const WebsetItemPreviewSchema = t.Object({
  id: t.String({ description: 'The unique identifier for the preview item' }),
  properties: t.Union(
    [
      WebsetItemPersonPropertiesSchema,
      WebsetItemCompanyPropertiesSchema,
      WebsetItemArticlePropertiesSchema,
      WebsetItemResearchPaperPropertiesSchema,
      WebsetItemCustomPropertiesSchema,
    ],
    { description: 'The properties of the preview item' },
  ),
  createdAt: t.Date({ description: 'The date and time the preview was created' }),
})

export const PreviewWebsetResponseSchema = t.Object({
  search: t.Object({
    entity: t.Union(
      [
        CompanyEntitySchema,
        PersonEntitySchema,
        ArticleEntitySchema,
        ResearchPaperEntitySchema,
        CustomEntitySchema,
      ],
      { description: 'Detected entity from the query.' },
    ),
    criteria: t.Array(t.Object({ description: t.String() }), {
      description: 'Detected criteria from the query.',
    }),
  }),
  enrichments: t.Array(
    t.Object({
      description: t.String({ description: 'Description of the enrichment.' }),
      format: t.UnionEnum(['text', 'date', 'number', 'options', 'email', 'phone', 'url'], {
        description: 'Format of the enrichment.',
        default: undefined,
      }),
      options: t.Optional(
        t.Array(t.Object({ label: t.String({ description: 'Label of the option.' }) }), {
          description: 'When format is options, the options detected from the query.',
        }),
      ),
    }),
    { description: 'Detected enrichments from the query.' },
  ),
  items: t.Array(WebsetItemPreviewSchema, {
    description: 'Preview items matching the search criteria.',
  }),
})

export const ListMonitorsResponseSchema = t.Object({
  data: t.Array(MonitorSchema, { description: 'The list of monitors' }),
  hasMore: t.Boolean({ description: 'Whether there are more results to paginate through' }),
  nextCursor: t.Union([
    t.String({ description: 'The cursor to paginate through the next set of results' }),
    t.Null(),
  ]),
})

export const ListMonitorRunsResponseSchema = t.Object({
  data: t.Array(MonitorRunSchema, { description: 'The list of monitor runs' }),
  hasMore: t.Boolean({ description: 'Whether there are more results to paginate through' }),
  nextCursor: t.Union([
    t.String({ description: 'The cursor to paginate through the next set of results' }),
    t.Null(),
  ]),
})

export const CreateImportResponseSchema = t.Object(
  {
    id: t.String({ description: 'The unique identifier for the Import' }),
    object: t.Literal('import', { description: 'The type of object' }),
    status: t.UnionEnum(['pending', 'processing', 'completed', 'failed', 'canceled'], {
      description: 'The status of the Import',
      default: undefined,
    }),
    format: t.UnionEnum(['csv', 'webset'], {
      description: 'The format of the import.',
      default: undefined,
    }),
    entity: EntitySchema,
    title: t.String({ description: 'The title of the import' }),
    count: t.Number({ description: 'The number of entities in the import' }),
    metadata: t.Record(t.String(), t.String({ maxLength: 1000 }), {
      description: 'Set of key-value pairs you want to associate with this object.',
    }),
    failedReason: t.Union([
      t.UnionEnum(['invalid_format', 'invalid_file_content', 'missing_identifier'], {
        description: 'The reason the import failed',
        default: undefined,
      }),
      t.Null(),
    ]),
    failedAt: t.Union([t.Date({ description: 'When the import failed' }), t.Null()]),
    failedMessage: t.Union([
      t.String({ description: 'A human readable message of the import failure' }),
      t.Null(),
    ]),
    createdAt: t.Date({ description: 'When the import was created' }),
    updatedAt: t.Date({ description: 'When the import was last updated' }),
    uploadUrl: t.String({ description: 'The URL to upload the file to' }),
    uploadValidUntil: t.String({
      description:
        'The date and time until the upload URL is valid. The upload URL will be valid for 1 hour.',
    }),
  },
  { description: 'An Import with the URL to upload your file to.' },
)

export const ListImportsResponseSchema = t.Object({
  data: t.Array(ImportSchema, { description: 'The list of imports' }),
  hasMore: t.Boolean({ description: 'Whether there are more results to paginate through' }),
  nextCursor: t.Union([
    t.String({ description: 'The cursor to paginate through the next set of results' }),
    t.Null(),
  ]),
})

export const WebhookSchema = t.Object({
  id: t.String({ description: 'The unique identifier for the webhook' }),
  object: t.Literal('webhook', { description: 'The type of object', default: 'webhook' }),
  status: t.UnionEnum(['active', 'inactive'], {
    title: 'WebhookStatus',
    description: 'The status of the webhook',
    default: undefined,
  }),
  events: t.Array(EventTypeSchema, {
    minItems: 1,
    description: 'The events to trigger the webhook',
  }),
  url: t.String({ format: 'uri', description: 'The URL to send the webhook to' }),
  secret: t.Union([
    t.String({
      description: 'The secret to verify the webhook signature. Only returned on Webhook creation.',
    }),
    t.Null(),
  ]),
  metadata: t.Optional(
    t.Record(t.String(), t.String({ maxLength: 1000 }), {
      description: 'The metadata of the webhook',
      default: {},
    }),
  ),
  createdAt: t.Date({ description: 'The date and time the webhook was created' }),
  updatedAt: t.Date({ description: 'The date and time the webhook was last updated' }),
})

export const ListWebhooksResponseSchema = t.Object({
  data: t.Array(WebhookSchema, { description: 'The list of webhooks' }),
  hasMore: t.Boolean({ description: 'Whether there are more results to paginate through' }),
  nextCursor: t.Union([
    t.String({ description: 'The cursor to paginate through the next set of results' }),
    t.Null(),
  ]),
})

export const WebhookAttemptSchema = t.Object({
  id: t.String({ description: 'The unique identifier for the webhook attempt' }),
  object: t.Literal('webhook_attempt', {
    description: 'The type of object',
    default: 'webhook_attempt',
  }),
  eventId: t.String({ description: 'The unique identifier for the event' }),
  eventType: EventTypeSchema,
  webhookId: t.String({ description: 'The unique identifier for the webhook' }),
  url: t.String({ description: 'The URL that was used during the attempt' }),
  successful: t.Boolean({ description: 'Whether the attempt was successful' }),
  responseHeaders: t.Record(t.String(), t.String(), { description: 'The headers of the response' }),
  responseBody: t.Union([t.String({ description: 'The body of the response' }), t.Null()]),
  responseStatusCode: t.Number({ description: 'The status code of the response' }),
  attempt: t.Number({ description: 'The attempt number of the webhook' }),
  attemptedAt: t.Date({ description: 'The date and time the webhook attempt was made' }),
})

export const ListWebhookAttemptsResponseSchema = t.Object({
  data: t.Array(WebhookAttemptSchema, { description: 'The list of webhook attempts' }),
  hasMore: t.Boolean({ description: 'Whether there are more results to paginate through' }),
  nextCursor: t.Union([
    t.String({ description: 'The cursor to paginate through the next set of results' }),
    t.Null(),
  ]),
})

export const EventSchema = t.Union(
  [
    t.Object(
      {
        id: t.String({ description: 'The unique identifier for the event' }),
        object: t.Literal('event', { description: 'The type of object', default: 'event' }),
        data: WebsetSchema,
        createdAt: t.Date({ description: 'The date and time the event was created' }),
        type: t.Literal('webset.created', {
          description: 'The type of event',
          default: 'webset.created',
        }),
      },
      { title: 'WebsetCreatedEvent' },
    ),
    t.Object(
      {
        id: t.String({ description: 'The unique identifier for the event' }),
        object: t.Literal('event', { description: 'The type of object', default: 'event' }),
        data: WebsetSchema,
        createdAt: t.Date({ description: 'The date and time the event was created' }),
        type: t.Literal('webset.deleted', {
          description: 'The type of event',
          default: 'webset.deleted',
        }),
      },
      { title: 'WebsetDeletedEvent' },
    ),
    t.Object(
      {
        id: t.String({ description: 'The unique identifier for the event' }),
        object: t.Literal('event', { description: 'The type of object', default: 'event' }),
        data: WebsetSchema,
        createdAt: t.Date({ description: 'The date and time the event was created' }),
        type: t.Literal('webset.idle', {
          description: 'The type of event',
          default: 'webset.idle',
        }),
      },
      { title: 'WebsetIdleEvent' },
    ),
    t.Object(
      {
        id: t.String({ description: 'The unique identifier for the event' }),
        object: t.Literal('event', { description: 'The type of object', default: 'event' }),
        data: WebsetSchema,
        createdAt: t.Date({ description: 'The date and time the event was created' }),
        type: t.Literal('webset.paused', {
          description: 'The type of event',
          default: 'webset.paused',
        }),
      },
      { title: 'WebsetPausedEvent' },
    ),
    t.Object(
      {
        id: t.String({ description: 'The unique identifier for the event' }),
        object: t.Literal('event', { description: 'The type of object', default: 'event' }),
        data: WebsetItemSchema,
        createdAt: t.Date({ description: 'The date and time the event was created' }),
        type: t.Literal('webset.item.created', {
          description: 'The type of event',
          default: 'webset.item.created',
        }),
      },
      { title: 'WebsetItemCreatedEvent' },
    ),
    t.Object(
      {
        id: t.String({ description: 'The unique identifier for the event' }),
        object: t.Literal('event', { description: 'The type of object', default: 'event' }),
        data: WebsetItemSchema,
        createdAt: t.Date({ description: 'The date and time the event was created' }),
        type: t.Literal('webset.item.enriched', {
          description: 'The type of event',
          default: 'webset.item.enriched',
        }),
      },
      { title: 'WebsetItemEnrichedEvent' },
    ),
    t.Object(
      {
        id: t.String({ description: 'The unique identifier for the event' }),
        object: t.Literal('event', { description: 'The type of object', default: 'event' }),
        data: WebsetSearchSchema,
        createdAt: t.Date({ description: 'The date and time the event was created' }),
        type: t.Literal('webset.search.created', {
          description: 'The type of event',
          default: 'webset.search.created',
        }),
      },
      { title: 'WebsetSearchCreatedEvent' },
    ),
    t.Object(
      {
        id: t.String({ description: 'The unique identifier for the event' }),
        object: t.Literal('event', { description: 'The type of object', default: 'event' }),
        data: WebsetSearchSchema,
        createdAt: t.Date({ description: 'The date and time the event was created' }),
        type: t.Literal('webset.search.updated', {
          description: 'The type of event',
          default: 'webset.search.updated',
        }),
      },
      { title: 'WebsetSearchUpdatedEvent' },
    ),
    t.Object(
      {
        id: t.String({ description: 'The unique identifier for the event' }),
        object: t.Literal('event', { description: 'The type of object', default: 'event' }),
        data: WebsetSearchSchema,
        createdAt: t.Date({ description: 'The date and time the event was created' }),
        type: t.Literal('webset.search.canceled', {
          description: 'The type of event',
          default: 'webset.search.canceled',
        }),
      },
      { title: 'WebsetSearchCanceledEvent' },
    ),
    t.Object(
      {
        id: t.String({ description: 'The unique identifier for the event' }),
        object: t.Literal('event', { description: 'The type of object', default: 'event' }),
        data: WebsetSearchSchema,
        createdAt: t.Date({ description: 'The date and time the event was created' }),
        type: t.Literal('webset.search.completed', {
          description: 'The type of event',
          default: 'webset.search.completed',
        }),
      },
      { title: 'WebsetSearchCompletedEvent' },
    ),
    t.Object(
      {
        id: t.String({ description: 'The unique identifier for the event' }),
        object: t.Literal('event', { description: 'The type of object', default: 'event' }),
        data: ImportSchema,
        createdAt: t.Date({ description: 'The date and time the event was created' }),
        type: t.Literal('import.created', {
          description: 'The type of event',
          default: 'import.created',
        }),
      },
      { title: 'ImportCreatedEvent' },
    ),
    t.Object(
      {
        id: t.String({ description: 'The unique identifier for the event' }),
        object: t.Literal('event', { description: 'The type of object', default: 'event' }),
        data: ImportSchema,
        createdAt: t.Date({ description: 'The date and time the event was created' }),
        type: t.Literal('import.completed', {
          description: 'The type of event',
          default: 'import.completed',
        }),
      },
      { title: 'ImportCompletedEvent' },
    ),
    t.Object(
      {
        id: t.String({ description: 'The unique identifier for the event' }),
        object: t.Literal('event', { description: 'The type of object', default: 'event' }),
        data: MonitorSchema,
        createdAt: t.Date({ description: 'The date and time the event was created' }),
        type: t.Literal('monitor.created', {
          description: 'The type of event',
          default: 'monitor.created',
        }),
      },
      { title: 'MonitorCreatedEvent' },
    ),
    t.Object(
      {
        id: t.String({ description: 'The unique identifier for the event' }),
        object: t.Literal('event', { description: 'The type of object', default: 'event' }),
        data: MonitorSchema,
        createdAt: t.Date({ description: 'The date and time the event was created' }),
        type: t.Literal('monitor.updated', {
          description: 'The type of event',
          default: 'monitor.updated',
        }),
      },
      { title: 'MonitorUpdatedEvent' },
    ),
    t.Object(
      {
        id: t.String({ description: 'The unique identifier for the event' }),
        object: t.Literal('event', { description: 'The type of object', default: 'event' }),
        data: MonitorSchema,
        createdAt: t.Date({ description: 'The date and time the event was created' }),
        type: t.Literal('monitor.deleted', {
          description: 'The type of event',
          default: 'monitor.deleted',
        }),
      },
      { title: 'MonitorDeletedEvent' },
    ),
    t.Object(
      {
        id: t.String({ description: 'The unique identifier for the event' }),
        object: t.Literal('event', { description: 'The type of object', default: 'event' }),
        data: MonitorRunSchema,
        createdAt: t.Date({ description: 'The date and time the event was created' }),
        type: t.Literal('monitor.run.created', {
          description: 'The type of event',
          default: 'monitor.run.created',
        }),
      },
      { title: 'MonitorRunCreatedEvent' },
    ),
    t.Object(
      {
        id: t.String({ description: 'The unique identifier for the event' }),
        object: t.Literal('event', { description: 'The type of object', default: 'event' }),
        data: MonitorRunSchema,
        createdAt: t.Date({ description: 'The date and time the event was created' }),
        type: t.Literal('monitor.run.completed', {
          description: 'The type of event',
          default: 'monitor.run.completed',
        }),
      },
      { title: 'MonitorRunCompletedEvent' },
    ),
  ],
  { title: 'Event' },
)

export const ListEventsResponseSchema = t.Object({
  data: t.Array(EventSchema, { description: 'The list of events' }),
  hasMore: t.Boolean({ description: 'Whether there are more results to paginate through' }),
  nextCursor: t.Union([
    t.String({ description: 'The cursor to paginate through the next set of results' }),
    t.Null(),
  ]),
})
