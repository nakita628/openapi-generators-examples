import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

type JsonValueType =
  | null
  | boolean
  | number
  | string
  | readonly JsonValueType[]
  | { [key: string]: JsonValueType }

export const JsonValueSchema: Schema.Codec<JsonValueType, unknown> = Schema.Union([
  Schema.Null,
  Schema.Boolean,
  Schema.Number,
  Schema.String,
  Schema.Array(Schema.suspend(() => JsonValueSchema)),
  Schema.Record(
    Schema.String,
    Schema.suspend(() => JsonValueSchema),
  ),
]).annotate({ description: 'Any JSON value.' })

export type JsonValue = Schema.Schema.Type<typeof JsonValueSchema>

export const ContentsOptionsSchema = Schema.Struct({
  text: Schema.Union([
    Schema.Union([
      Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description:
          'If true, returns full page text with default settings. If false, disables text return.',
      }),
      Schema.Struct({
        maxCharacters: Schema.optionalKey(
          Schema.Union([
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000000),
            ).annotate({
              description:
                'Maximum character limit for the full page text. Useful for controlling response size and API costs.',
            }),
            Schema.Null,
          ]),
        ),
        includeHtmlTags: Schema.Union([
          Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'If true, include lightweight HTML tags in returned text instead of plain markdown-style text.',
          }),
          Schema.Null,
        ]),
        verbosity: Schema.Union([
          Schema.Literals(['compact', 'standard', 'full'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('compact')))
            .annotate({
              description:
                'Controls text rendering verbosity. compact focuses on main content, standard includes more surrounding page context, and full requests the most complete rendered text. Some pages may produce identical standard and full output.',
            }),
          Schema.Null,
        ]),
        includeSections: Schema.optionalKey(
          Schema.Union([
            Schema.Array(
              Schema.Literals([
                'header',
                'navigation',
                'banner',
                'body',
                'sidebar',
                'footer',
                'metadata',
              ]),
            ).annotate({
              description:
                'Best-effort. Only include content classified into these semantic page sections. Section classification may be unavailable or incomplete for some pages; validate output if strict filtering is required.',
            }),
            Schema.Null,
          ]),
        ),
        excludeSections: Schema.optionalKey(
          Schema.Union([
            Schema.Array(
              Schema.Literals([
                'header',
                'navigation',
                'banner',
                'body',
                'sidebar',
                'footer',
                'metadata',
              ]),
            ).annotate({
              description:
                'Exclude content classified into these semantic page sections. Section classification is best-effort.',
            }),
            Schema.Null,
          ]),
        ),
      }).annotate({
        description:
          'Advanced options for controlling text extraction. Use this when you need to limit text length or include HTML structure. Set `maxAgeHours: 0` to apply `includeHtmlTags`, `verbosity`, and section filters to freshly fetched content.',
      }),
    ]).annotate({ description: 'Text extraction options for each result.' }),
    Schema.Null,
  ]),
  highlights: Schema.Union([
    Schema.Union([
      Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description:
          'If true, returns highlights with default settings. If false, disables highlights.',
      }),
      Schema.Struct({
        query: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: 'Custom query that guides which highlights the LLM picks.',
            }),
            Schema.Null,
          ]),
        ),
        verbosity: Schema.optionalKey(
          Schema.Union([
            Schema.Literals(['low', 'medium', 'high']).annotate({
              description:
                'Preset highlight length: `low`, `medium`, and `high` allocate progressively larger token budgets for the returned highlights. With highlights.dynamic, the preset sets a single shared budget across the whole result set instead of a per-URL budget. Exact budgets are tuned by Exa and may change. Not compatible with maxCharacters or numSentences. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `verbosity` without it are rejected.',
            }),
            Schema.Null,
          ]),
        ),
        dynamic: Schema.optionalKey(
          Schema.Union([
            Schema.Boolean.annotate({
              description:
                'Enable Dynamic Highlights (research preview): considers all results together and allocates a single shared context budget across the result set instead of a per-document budget. Not compatible with maxCharacters. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `dynamic` without it are rejected.',
            }),
            Schema.Null,
          ]),
        ),
        maxCharacters: Schema.optionalKey(
          Schema.Union([
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000000),
            ).annotate({
              description:
                'Maximum number of characters to return for highlights. Controls the total length of highlight text returned per URL. Not compatible with highlights.dynamic.',
            }),
            Schema.Null,
          ]),
        ),
        numSentences: Schema.optionalKey(
          Schema.Union([
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                'Deprecated. Use `maxCharacters` instead. Currently mapped to a character budget of about 1333 characters per sentence. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
              jsonSchemaDeprecated: true,
            }),
            Schema.Null,
          ]),
        ),
        highlightsPerUrl: Schema.optionalKey(
          Schema.Union([
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description:
                'Deprecated. Currently ignored. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
              jsonSchemaDeprecated: true,
            }),
            Schema.Null,
          ]),
        ),
      }).annotate({
        description:
          'Advanced options for steering highlight extraction. Pass highlights: true for the highest-quality default; supply this object only when you need to guide selection with your own query.',
      }),
    ]).annotate({
      description: 'Text snippets the LLM identifies as most relevant from each page.',
    }),
    Schema.Null,
  ]),
  summary: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        query: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({ description: 'Custom query for the LLM-generated summary.' }),
            Schema.Null,
          ]),
        ),
        schema: Schema.optionalKey(
          Schema.Union([
            Schema.Record(Schema.String, JsonValueSchema).annotate({
              description:
                'JSON schema for structured output from summary. See https://json-schema.org/overview/what-is-jsonschema for JSON Schema documentation.',
            }),
            Schema.Null,
          ]),
        ),
      }).annotate({ description: 'Summary of the webpage.' }),
      Schema.Null,
    ]),
  ),
  extras: Schema.Union([
    Schema.Struct({
      links: Schema.Union([
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1000),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
          .annotate({ description: 'Number of URLs to return from each webpage.' }),
        Schema.Null,
      ]),
      imageLinks: Schema.Union([
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1000),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
          .annotate({ description: 'Number of images to return for each result.' }),
        Schema.Null,
      ]),
      richImageLinks: Schema.Union([
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1000),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
          .annotate({ description: 'Number of rich image links to return for each result.' }),
        Schema.Null,
      ]),
      richLinks: Schema.Union([
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1000),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
          .annotate({
            description: 'Deprecated. Number of rich links to return for each result.',
            jsonSchemaDeprecated: true,
          }),
        Schema.Null,
      ]),
      codeBlocks: Schema.Union([
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1000),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
          .annotate({
            description: 'Deprecated. Number of code blocks to return for each result.',
            jsonSchemaDeprecated: true,
          }),
        Schema.Null,
      ]),
    }).annotate({ description: 'Extra parameters to pass.' }),
    Schema.Null,
  ]),
  livecrawlTimeout: Schema.Union([
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0), Schema.isLessThanOrEqualTo(90000))
      .pipe(Schema.withDecodingDefault(Effect.succeed(10000)))
      .annotate({ description: 'The timeout for livecrawling in milliseconds.' }),
    Schema.Null,
  ]),
  maxAgeHours: Schema.optionalKey(
    Schema.Union([
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(720),
      ).annotate({
        description:
          'Maximum age of cached content, in hours, up to 720. Cached content younger than this is used, and older pages are fetched fresh. `0` always fetches fresh content and `-1` always uses the cache. When omitted, cached content is used when available and pages without it are fetched live.',
      }),
      Schema.Null,
    ]),
  ),
  snapshotAsOf: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'ISO 8601 date-time.' }),
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'ISO 8601 date (`YYYY-MM-DD`), interpreted as midnight UTC.' }),
      ]).annotate({
        description:
          'Return the newest stored version of each page as of this instant. Accepts an ISO 8601 date-time (`2026-01-15T00:00:00Z`) or a date-only value (`2026-01-15`), which is interpreted as midnight UTC. Historical requests are served from stored versions only and never fetch the live page.',
      }),
      Schema.Null,
    ]),
  ),
  context: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        Schema.Boolean.annotate({
          description:
            'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
          jsonSchemaDeprecated: true,
        }),
        Schema.Struct({
          maxCharacters: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000000),
            ).annotate({ description: 'Maximum character limit for the context string.' }),
          ),
        }).annotate({
          description:
            'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
          jsonSchemaDeprecated: true,
        }),
      ]).annotate({
        description:
          'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
        jsonSchemaDeprecated: true,
      }),
      Schema.Null,
    ]),
  ),
  livecrawl: Schema.optionalKey(
    Schema.Union([
      Schema.Literals(['never', 'always', 'fallback', 'preferred']).annotate({
        description:
          'Deprecated. Use `maxAgeHours` instead. Does not guarantee freshly fetched content. Cannot be combined with `maxAgeHours`.',
        jsonSchemaDeprecated: true,
      }),
      Schema.Null,
    ]),
  ),
  crawledBeforeDate: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'Deprecated. Use `snapshotAsOf` instead. Alias of snapshotAsOf with identical behavior.',
      jsonSchemaDeprecated: true,
    }),
  ),
  subpages: Schema.Union([
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
      .annotate({
        description:
          'Deprecated. The number of subpages to crawl for each result. The actual number crawled may be limited by system constraints. To crawl subpages, send the result URLs to `/contents` with `subpages`.',
        jsonSchemaDeprecated: true,
      }),
    Schema.Null,
  ]),
  subpageTarget: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
        Schema.Array(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
        ).check(Schema.isMinLength(0), Schema.isMaxLength(100)),
      ]).annotate({
        description:
          'Deprecated. Term to find specific subpages of search results. Can be a single string or an array of strings. To target subpages, send the result URLs to `/contents` with `subpageTarget`.',
        jsonSchemaDeprecated: true,
      }),
      Schema.Null,
    ]),
  ),
})

export type ContentsOptions = Schema.Schema.Type<typeof ContentsOptionsSchema>

export const OutputSchemaTextSchema = Schema.Struct({
  type: Schema.Literal('text'),
  description: Schema.optionalKey(Schema.String),
})

export type OutputSchemaText = Schema.Schema.Type<typeof OutputSchemaTextSchema>

export const OutputSchemaObjectSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('object'),
    description: Schema.optionalKey(Schema.String),
    properties: Schema.optionalKey(Schema.Record(Schema.String, JsonValueSchema)),
    required: Schema.optionalKey(Schema.Array(Schema.String)),
    additionalProperties: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['type', 'description', 'properties', 'required', 'additionalProperties'].includes(key) ||
        Schema.is(Schema.toEncoded(JsonValueSchema))(value),
    ),
  ),
)

export type OutputSchemaObject = Schema.Schema.Type<typeof OutputSchemaObjectSchema>

export const SearchRequestSchema = Schema.Struct({
  includeDomains: Schema.optionalKey(
    Schema.Union([
      Schema.Array(Schema.String)
        .check(Schema.isMaxLength(1200))
        .annotate({
          description:
            'List of domains or domain paths to include in the search. Each entry can be a hostname (for example, `example.com`), a hostname with a path prefix (for example, `example.com/docs`), or a wildcard subdomain (for example, `*.example.com`). If specified, results will only come from the matching domains or paths. Use this parameter for domain or path filtering instead of adding a `site:` operator to the query.',
        }),
      Schema.Null,
    ]),
  ),
  excludeDomains: Schema.optionalKey(
    Schema.Union([
      Schema.Array(Schema.String)
        .check(Schema.isMaxLength(1200))
        .annotate({
          description:
            'List of domains or domain paths to exclude from search results. Each entry can be a hostname (for example, `example.com`), a hostname with a path prefix (for example, `example.com/docs`), or a wildcard subdomain (for example, `*.example.com`). If specified, no results will be returned from the matching domains or paths. Use this parameter for domain or path filtering instead of adding a `site:` operator to the query.',
        }),
      Schema.Null,
    ]),
  ),
  startPublishedDate: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Only links with a published date after this will be returned. Must be specified in ISO 8601 format.',
      }),
      Schema.Null,
    ]),
  ),
  endPublishedDate: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Only links with a published date before this will be returned. Must be specified in ISO 8601 format.',
      }),
      Schema.Null,
    ]),
  ),
  numResults: Schema.Union([
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
      .annotate({
        description:
          'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
      }),
    Schema.Null,
  ]),
  moderation: Schema.Union([
    Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Enable content moderation to filter unsafe content from search results.',
    }),
    Schema.Null,
  ]),
  contents: Schema.optionalKey(
    Schema.Union([
      ContentsOptionsSchema.annotate({
        description:
          'Content options for text, highlights, summary, extras, and freshness controls.',
      }),
      Schema.Null,
    ]),
  ),
  query: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The query string for the search.' }),
  additionalQueries: Schema.optionalKey(
    Schema.Union([
      Schema.Array(Schema.String)
        .check(Schema.isMinLength(1), Schema.isMaxLength(10))
        .annotate({
          description:
            'Additional query variations for deep-search variants. Only works with a deep-search type. When provided, these queries are used alongside the main query for broader results.',
        }),
      Schema.Null,
    ]),
  ),
  type: Schema.Union([
    Schema.Literal('auto').annotate({
      description:
        'The default. A balanced mode that optimizes for both quality and speed and is recommended for most applications.',
    }),
    Schema.Literal('lite').annotate({
      description:
        'Low-cost, low-latency search for real-time and interactive experiences such as chat, voice agents, and autocomplete. Accepts only `query` (a single string), `objective`, `userIdentifier`, `metadata`, `category`, `numResults`, `contents.highlights`, `contents.text`, `contents.snapshotAsOf`, `userLocation`, `includeDomains`, `excludeDomains`, `startPublishedDate`, `endPublishedDate`, `moderation`, and `compliance`; a request that sets any other parameter is rejected. Serves cached content only; it never fetches live, so the freshness options are rejected.',
    }),
    Schema.Literal('deep-lite').annotate({
      description:
        'Performs lightweight research with synthesized results and a consistent 4-second latency, lower than full deep search.',
    }),
    Schema.Literal('deep').annotate({
      description: 'Conducts comprehensive multi-step research with synthesis.',
    }),
    Schema.Literal('instant').annotate({
      description:
        'Legacy. Use `lite` instead. Runs a minimum-latency search that trades some search depth for speed. Unlike `lite`, it accepts every search parameter.',
    }),
    Schema.Literal('fast').annotate({
      description:
        'Legacy. Use `lite` instead. Runs a reduced-latency search for user-facing and interactive workflows. Unlike `lite`, it accepts every search parameter.',
    }),
    Schema.Literal('deep-reasoning').annotate({
      description:
        'Legacy. Use `deep` instead. Runs `deep` with stronger reasoning at each step, for complex analysis and decision-making tasks. For agentic, multi-step research, use the Agent API.',
    }),
    Schema.String,
    Schema.Null,
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed('auto')))
    .annotate({
      description:
        'The search mode to use. Defaults to `auto`, a balanced mode recommended for most applications.\n\n- `auto`: The default. A balanced mode that optimizes for both quality and speed and is recommended for most applications.\n- `lite`: Low-cost, low-latency search for real-time and interactive experiences such as chat, voice agents, and autocomplete. Accepts only `query` (a single string), `objective`, `userIdentifier`, `metadata`, `category`, `numResults`, `contents.highlights`, `contents.text`, `contents.snapshotAsOf`, `userLocation`, `includeDomains`, `excludeDomains`, `startPublishedDate`, `endPublishedDate`, `moderation`, and `compliance`; a request that sets any other parameter is rejected. Serves cached content only; it never fetches live, so the freshness options are rejected.\n- `deep-lite`: Performs lightweight research with synthesized results and a consistent 4-second latency, lower than full deep search.\n- `deep`: Conducts comprehensive multi-step research with synthesis.\n- `instant`: Legacy. Use `lite` instead. Runs a minimum-latency search that trades some search depth for speed. Unlike `lite`, it accepts every search parameter.\n- `fast`: Legacy. Use `lite` instead. Runs a reduced-latency search for user-facing and interactive workflows. Unlike `lite`, it accepts every search parameter.\n- `deep-reasoning`: Legacy. Use `deep` instead. Runs `deep` with stronger reasoning at each step, for complex analysis and decision-making tasks. For agentic, multi-step research, use the Agent API.',
    }),
  category: Schema.optionalKey(
    Schema.Union([
      Schema.Literals([
        'company',
        'publication',
        'news',
        'personal site',
        'financial report',
        'people',
      ]).annotate({
        description:
          'A data category to focus on. Other strings are accepted and used as category hints. `people` and `company` return higher-quality people profiles and company pages. `publication` returns scholarly publications such as research papers, preprints, and journal articles, with metadata like authors, venue, and citations. `company` and `people` do not support `startPublishedDate` or `endPublishedDate`, and `people` also does not support `excludeDomains`. Requests that set an unsupported filter return a 400 error.',
      }),
      Schema.Null,
    ]),
  ),
  userLocation: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        Schema.String.annotate({
          description: 'The two-letter ISO 3166-1 country code of the user, e.g. `US`.',
        }),
        Schema.StructWithRest(
          Schema.Struct({
            country: Schema.String.annotate({
              description: 'The two-letter ISO 3166-1 country code of the user, e.g. `US`.',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['country'].includes(key)),
            ),
          )
          .annotate({ description: "The user's country only. Equivalent to the string form." }),
        Schema.StructWithRest(
          Schema.Struct({
            country: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The two-letter ISO 3166-1 country code of the user, e.g. `US`.',
              }),
            ),
            latitude: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(-90),
              Schema.isLessThanOrEqualTo(90),
            ).annotate({ description: "The user's latitude in decimal degrees." }),
            longitude: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(-180),
              Schema.isLessThanOrEqualTo(180),
            ).annotate({ description: "The user's longitude in decimal degrees." }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['country', 'latitude', 'longitude'].includes(key)),
            ),
          )
          .annotate({ description: "The user's coordinates, with an optional country." }),
      ]).annotate({
        description:
          'The end user\'s location, as a two-letter ISO 3166-1 country code (e.g. `US`) or an object with `country`, a `latitude` and `longitude` pair, or both. The country localizes results. Coordinates are used only for queries that name no place but depend on where the user is, such as "coffee near me". They do not set a country, so send `country` with them to localize results. Send only the precision your use case needs.',
      }),
      Schema.Null,
    ]),
  ),
  compliance: Schema.optionalKey(
    Schema.Union([
      Schema.Literal('hipaa').annotate({
        description:
          'Enterprise-only compliance mode. Set to `hipaa` for HIPAA mode. Requires cache-only retrieval with supported parameters. See the HIPAA docs for details.',
      }),
      Schema.Null,
    ]),
  ),
  outputSchema: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        (() => {
          const M0 = OutputSchemaTextSchema
          const M1 = Schema.Struct({ type: Schema.Literal('text') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
        (() => {
          const M0 = OutputSchemaObjectSchema
          const M1 = Schema.Struct({ type: Schema.Literal('object') })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ]).annotate({
        description:
          'JSON schema for synthesized output. Supported root types are "text" and "object". When provided, the response includes an output object whose content matches this schema. Works with every search type and adds about 2 seconds of synthesis latency on top of the selected search type. Object schemas are limited to 10 properties in total (nested and array items properties count toward the limit) and 2 levels of nesting, and every array must define items.',
      }),
      Schema.Null,
    ]),
  ),
  objective: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ),
      Schema.Null,
    ]).annotate({
      description:
        'The broader goal this search serves: the task the caller is working on, beyond the query itself. When exposing this field to an agent as a tool parameter, describe it as: "Goal for this search turn; say which documents should rank first, which should be excluded, and what specific facts or figures to pull from them."',
    }),
  ),
  userIdentifier: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.isPattern(/^[A-Za-z0-9_-]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
      Schema.Null,
    ]).annotate({
      description:
        'An opaque ID your platform assigns to the end user this request is made for, such as a UUID. Lets Exa attribute usage to that end user rather than your whole team. Must not contain personal information such as an email address, phone number, username, or name. Hash such values before sending them. 1 to 64 characters: letters, digits, underscores, and hyphens. Retained even when your team has Zero Data Retention enabled. Does not affect results.',
      jsonSchemaExamples: ['7f3a9c52-1d4e-4b8a-9e60-2c5d8a1f0b37'],
    }),
  ),
  systemPrompt: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({
        description:
          'Additional instructions that guide generated output or agent behavior. Use this for source preferences, novelty constraints, duplication constraints, or other behavior guidance.',
      }),
      Schema.Null,
    ]),
  ),
  stream: Schema.Union([
    Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Requests server-sent events for synthesized output streaming. Streaming is currently used only when outputSchema is provided; otherwise the endpoint returns the normal JSON search response.',
    }),
    Schema.Null,
  ]),
  startCrawlDate: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          "Deprecated. Ignored by the API. Setting it adds an `IGNORED_FIELD` warning to the response's `warnings`.",
        jsonSchemaDeprecated: true,
      }),
      Schema.Null,
    ]),
  ),
  endCrawlDate: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          "Deprecated. Ignored by the API. Setting it adds an `IGNORED_FIELD` warning to the response's `warnings`.",
        jsonSchemaDeprecated: true,
      }),
      Schema.Null,
    ]),
  ),
  includeText: Schema.optionalKey(
    Schema.Union([
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ).check(Schema.isMaxLength(50)),
      Schema.Null,
    ]).annotate({
      description:
        'Deprecated. List of strings that must be present in the webpage text of results. Matching is approximate (word-level rather than exact phrase), so a multi-word entry can match pages where its words appear separately. Up to 50 strings, each up to 4096 characters.',
      jsonSchemaDeprecated: true,
    }),
  ),
  excludeText: Schema.optionalKey(
    Schema.Union([
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ).check(Schema.isMaxLength(50)),
      Schema.Null,
    ]).annotate({
      description:
        'Deprecated. List of strings that must not be present in the webpage text of results. Matching is approximate (word-level rather than exact phrase). Up to 50 strings, each up to 4096 characters.',
      jsonSchemaDeprecated: true,
    }),
  ),
  context: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        Schema.Boolean.annotate({
          description:
            'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
          jsonSchemaDeprecated: true,
        }),
        Schema.Struct({
          maxCharacters: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000000),
            ).annotate({ description: 'Maximum character limit for the context string.' }),
          ),
        }).annotate({
          description:
            'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
          jsonSchemaDeprecated: true,
        }),
      ]).annotate({
        description:
          'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
        jsonSchemaDeprecated: true,
      }),
      Schema.Null,
    ]),
  ),
})

export type SearchRequest = Schema.Schema.Type<typeof SearchRequestSchema>

export const ContentsRequestSchema = Schema.Union([Schema.Unknown, Schema.Unknown]).annotate({
  description: 'Provide either `ids` or `urls`, but not both.',
})

export type ContentsRequest = Schema.Schema.Type<typeof ContentsRequestSchema>

export const AnswerRequestSchema = Schema.Struct({
  query: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Natural-language question or instructions for the request.' }),
  stream: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'If true, the response is returned as a server-sent events (SSE) stream.',
  }),
  text: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'If true, returns full page text with default settings. If false, disables text return.',
  }),
  model: Schema.Literals(['exa', 'exa-pro', 'exa-research', 'exa-fast'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('exa')))
    .annotate({ description: 'The model used to generate the answer.' }),
  systemPrompt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Additional instructions that guide generated output or agent behavior. Use this for source preferences, novelty constraints, duplication constraints, or other behavior guidance.',
    }),
  ),
  userLocation: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        Schema.String.annotate({
          description: 'The two-letter ISO 3166-1 country code of the user, e.g. `US`.',
        }),
        Schema.StructWithRest(
          Schema.Struct({
            country: Schema.String.annotate({
              description: 'The two-letter ISO 3166-1 country code of the user, e.g. `US`.',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['country'].includes(key)),
            ),
          )
          .annotate({ description: "The user's country only. Equivalent to the string form." }),
        Schema.StructWithRest(
          Schema.Struct({
            country: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The two-letter ISO 3166-1 country code of the user, e.g. `US`.',
              }),
            ),
            latitude: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(-90),
              Schema.isLessThanOrEqualTo(90),
            ).annotate({ description: "The user's latitude in decimal degrees." }),
            longitude: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(-180),
              Schema.isLessThanOrEqualTo(180),
            ).annotate({ description: "The user's longitude in decimal degrees." }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['country', 'latitude', 'longitude'].includes(key)),
            ),
          )
          .annotate({ description: "The user's coordinates, with an optional country." }),
      ]).annotate({
        description:
          'The end user\'s location, as a two-letter ISO 3166-1 country code (e.g. `US`) or an object with `country`, a `latitude` and `longitude` pair, or both. The country localizes results. Coordinates are used only for queries that name no place but depend on where the user is, such as "coffee near me". They do not set a country, so send `country` with them to localize results. Send only the precision your use case needs.',
      }),
      Schema.Null,
    ]),
  ),
  outputSchema: Schema.StructWithRest(
    Schema.Struct({
      type: Schema.optionalKey(
        Schema.String.annotate({ description: 'The root schema type (typically "object").' }),
      ),
      properties: Schema.optionalKey(
        Schema.Record(Schema.String, JsonValueSchema).annotate({
          description:
            'An object where each key is a property name and each value is a JSON Schema describing that property (with `type`, `description`, etc).',
        }),
      ),
      required: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'List of required property names.' }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'A description of the schema.' }),
      ),
      additionalProperties: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({ description: 'Whether to allow properties not listed in `properties`.' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['type', 'properties', 'required', 'description', 'additionalProperties'].includes(
              key,
            ) || Schema.is(Schema.toEncoded(JsonValueSchema))(value),
        ),
      ),
    )
    .annotate({
      description:
        'A [JSON Schema Draft 7](https://json-schema.org/draft-07) specification for the desired answer structure. When provided, the answer is returned as a structured object matching the schema instead of a plain string.',
    }),
  userIdentifier: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.isPattern(/^[A-Za-z0-9_-]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
      Schema.Null,
    ]).annotate({
      description:
        'An opaque ID your platform assigns to the end user this request is made for, such as a UUID. Lets Exa attribute usage to that end user rather than your whole team. Must not contain personal information such as an email address, phone number, username, or name. Hash such values before sending them. 1 to 64 characters: letters, digits, underscores, and hyphens. Retained even when your team has Zero Data Retention enabled. Does not affect results.',
      jsonSchemaExamples: ['7f3a9c52-1d4e-4b8a-9e60-2c5d8a1f0b37'],
    }),
  ),
})

export type AnswerRequest = Schema.Schema.Type<typeof AnswerRequestSchema>

export const FindSimilarRequestSchema = Schema.Struct({
  includeDomains: Schema.optionalKey(
    Schema.Union([
      Schema.Array(Schema.String)
        .check(Schema.isMaxLength(1200))
        .annotate({
          description:
            'List of domains or domain paths to include in the search. Each entry can be a hostname (for example, `example.com`), a hostname with a path prefix (for example, `example.com/docs`), or a wildcard subdomain (for example, `*.example.com`). If specified, results will only come from the matching domains or paths. Use this parameter for domain or path filtering instead of adding a `site:` operator to the query.',
        }),
      Schema.Null,
    ]),
  ),
  excludeDomains: Schema.optionalKey(
    Schema.Union([
      Schema.Array(Schema.String)
        .check(Schema.isMaxLength(1200))
        .annotate({
          description:
            'List of domains or domain paths to exclude from search results. Each entry can be a hostname (for example, `example.com`), a hostname with a path prefix (for example, `example.com/docs`), or a wildcard subdomain (for example, `*.example.com`). If specified, no results will be returned from the matching domains or paths. Use this parameter for domain or path filtering instead of adding a `site:` operator to the query.',
        }),
      Schema.Null,
    ]),
  ),
  startPublishedDate: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Only links with a published date after this will be returned. Must be specified in ISO 8601 format.',
      }),
      Schema.Null,
    ]),
  ),
  endPublishedDate: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'Only links with a published date before this will be returned. Must be specified in ISO 8601 format.',
      }),
      Schema.Null,
    ]),
  ),
  numResults: Schema.Union([
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
      .annotate({
        description:
          'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
      }),
    Schema.Null,
  ]),
  contents: Schema.optionalKey(
    Schema.Union([
      ContentsOptionsSchema.annotate({
        description:
          'Content options for text, highlights, summary, extras, and freshness controls.',
      }),
      Schema.Null,
    ]),
  ),
  url: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
  ).annotate({ description: 'The url for which you would like to find similar links.' }),
  category: Schema.optionalKey(
    Schema.Union([
      Schema.Literals([
        'company',
        'publication',
        'news',
        'personal site',
        'financial report',
        'people',
      ]).annotate({
        description:
          'A data category to focus on. Other strings are accepted and used as category hints. `people` and `company` return higher-quality people profiles and company pages. `publication` returns scholarly publications such as research papers, preprints, and journal articles, with metadata like authors, venue, and citations. With `company` or `people`, domain, URL, published-date, and text filters are ignored.',
      }),
      Schema.Null,
    ]),
  ),
  excludeSourceDomain: Schema.optionalKey(
    Schema.Union([
      Schema.Boolean.annotate({
        description: 'If true, results from the same domain as the source url are excluded.',
      }),
      Schema.Null,
    ]),
  ),
  startCrawlDate: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Deprecated. Ignored by the API.', jsonSchemaDeprecated: true }),
      Schema.Null,
    ]),
  ),
  endCrawlDate: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Deprecated. Ignored by the API.', jsonSchemaDeprecated: true }),
      Schema.Null,
    ]),
  ),
  includeText: Schema.optionalKey(
    Schema.Union([
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ).check(Schema.isMaxLength(50)),
      Schema.Null,
    ]).annotate({
      description:
        'Deprecated. List of strings that must be present in the webpage text of results. Matching is approximate (word-level rather than exact phrase), so a multi-word entry can match pages where its words appear separately. Up to 50 strings, each up to 4096 characters. Ignored for the `company` and `people` categories.',
      jsonSchemaDeprecated: true,
    }),
  ),
  excludeText: Schema.optionalKey(
    Schema.Union([
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 4096, {
            expected: 'a string of at most 4096 characters',
          }),
        ),
      ).check(Schema.isMaxLength(50)),
      Schema.Null,
    ]).annotate({
      description:
        'Deprecated. List of strings that must not be present in the webpage text of results. Matching is approximate (word-level rather than exact phrase). Up to 50 strings, each up to 4096 characters. Ignored for the `company` and `people` categories.',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type FindSimilarRequest = Schema.Schema.Type<typeof FindSimilarRequestSchema>

export const SummaryWithMaxTokensOptionsSchema = Schema.Struct({
  query: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({ description: 'Custom query for the LLM-generated summary.' }),
      Schema.Null,
    ]),
  ),
  maxTokens: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Deprecated. Maximum tokens for the generated summary.',
      jsonSchemaDeprecated: true,
    }),
  ),
})

export type SummaryWithMaxTokensOptions = Schema.Schema.Type<
  typeof SummaryWithMaxTokensOptionsSchema
>

export const SearchMonitorContentsSchema = Schema.Struct({
  text: Schema.Union([
    Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'If true, returns full page text with default settings. If false, disables text return.',
    }),
    Schema.Struct({
      maxCharacters: Schema.optionalKey(
        Schema.Union([
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000000),
          ).annotate({
            description:
              'Maximum character limit for the full page text. Useful for controlling response size and API costs.',
          }),
          Schema.Null,
        ]),
      ),
      includeHtmlTags: Schema.Union([
        Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
          description:
            'If true, include lightweight HTML tags in returned text instead of plain markdown-style text.',
        }),
        Schema.Null,
      ]),
      verbosity: Schema.Union([
        Schema.Literals(['compact', 'standard', 'full'])
          .pipe(Schema.withDecodingDefault(Effect.succeed('compact')))
          .annotate({
            description:
              'Controls text rendering verbosity. compact focuses on main content, standard includes more surrounding page context, and full requests the most complete rendered text. Some pages may produce identical standard and full output.',
          }),
        Schema.Null,
      ]),
      includeSections: Schema.optionalKey(
        Schema.Union([
          Schema.Array(
            Schema.Literals([
              'header',
              'navigation',
              'banner',
              'body',
              'sidebar',
              'footer',
              'metadata',
            ]),
          ).annotate({
            description:
              'Best-effort. Only include content classified into these semantic page sections. Section classification may be unavailable or incomplete for some pages; validate output if strict filtering is required.',
          }),
          Schema.Null,
        ]),
      ),
      excludeSections: Schema.optionalKey(
        Schema.Union([
          Schema.Array(
            Schema.Literals([
              'header',
              'navigation',
              'banner',
              'body',
              'sidebar',
              'footer',
              'metadata',
            ]),
          ).annotate({
            description:
              'Exclude content classified into these semantic page sections. Section classification is best-effort.',
          }),
          Schema.Null,
        ]),
      ),
    }).annotate({
      description:
        'Advanced options for controlling text extraction. Use this when you need to limit text length or include HTML structure. Set `maxAgeHours: 0` to apply `includeHtmlTags`, `verbosity`, and section filters to freshly fetched content.',
    }),
  ]).annotate({ description: 'Text extraction options for each result.' }),
  highlights: Schema.Union([
    Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'If true, returns highlights with default settings. If false, disables highlights.',
    }),
    Schema.Struct({
      query: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description: 'Custom query that guides which highlights the LLM picks.',
          }),
          Schema.Null,
        ]),
      ),
      verbosity: Schema.optionalKey(
        Schema.Union([
          Schema.Literals(['low', 'medium', 'high']).annotate({
            description:
              'Preset highlight length: `low`, `medium`, and `high` allocate progressively larger token budgets for the returned highlights. With highlights.dynamic, the preset sets a single shared budget across the whole result set instead of a per-URL budget. Exact budgets are tuned by Exa and may change. Not compatible with maxCharacters or numSentences. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `verbosity` without it are rejected.',
          }),
          Schema.Null,
        ]),
      ),
      dynamic: Schema.optionalKey(
        Schema.Union([
          Schema.Boolean.annotate({
            description:
              'Enable Dynamic Highlights (research preview): considers all results together and allocates a single shared context budget across the result set instead of a per-document budget. Not compatible with maxCharacters. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `dynamic` without it are rejected.',
          }),
          Schema.Null,
        ]),
      ),
      maxCharacters: Schema.optionalKey(
        Schema.Union([
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000000),
          ).annotate({
            description:
              'Maximum number of characters to return for highlights. Controls the total length of highlight text returned per URL. Not compatible with highlights.dynamic.',
          }),
          Schema.Null,
        ]),
      ),
      numSentences: Schema.optionalKey(
        Schema.Union([
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
            description:
              'Deprecated. Use `maxCharacters` instead. Currently mapped to a character budget of about 1333 characters per sentence. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
            jsonSchemaDeprecated: true,
          }),
          Schema.Null,
        ]),
      ),
      highlightsPerUrl: Schema.optionalKey(
        Schema.Union([
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
            description:
              'Deprecated. Currently ignored. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
            jsonSchemaDeprecated: true,
          }),
          Schema.Null,
        ]),
      ),
    }).annotate({
      description:
        'Advanced options for steering highlight extraction. Pass highlights: true for the highest-quality default; supply this object only when you need to guide selection with your own query.',
    }),
  ]).annotate({ description: 'Text snippets the LLM identifies as most relevant from each page.' }),
  summary: Schema.optionalKey(
    Schema.Union([Schema.Boolean, SummaryWithMaxTokensOptionsSchema]).annotate({
      description:
        'Return an LLM-generated summary. Pass `true` for defaults, or an object with `query`.',
    }),
  ),
  extras: Schema.Struct({
    links: Schema.Union([
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(1000),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
        .annotate({ description: 'Number of URLs to return from each webpage.' }),
      Schema.Null,
    ]),
    imageLinks: Schema.Union([
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(1000),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
        .annotate({ description: 'Number of images to return for each result.' }),
      Schema.Null,
    ]),
    richImageLinks: Schema.Union([
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(1000),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
        .annotate({ description: 'Number of rich image links to return for each result.' }),
      Schema.Null,
    ]),
    richLinks: Schema.Union([
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(1000),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
        .annotate({
          description: 'Deprecated. Number of rich links to return for each result.',
          jsonSchemaDeprecated: true,
        }),
      Schema.Null,
    ]),
    codeBlocks: Schema.Union([
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(1000),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
        .annotate({
          description: 'Deprecated. Number of code blocks to return for each result.',
          jsonSchemaDeprecated: true,
        }),
      Schema.Null,
    ]),
  }).annotate({ description: 'Extra parameters to pass.' }),
  livecrawl: Schema.optionalKey(
    Schema.Union([
      Schema.Literals(['never', 'always', 'fallback', 'preferred']),
      Schema.Literal('auto'),
    ]).annotate({ description: 'Crawl strategy for fetching page content' }),
  ),
  livecrawlTimeout: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThan(0),
    Schema.isLessThanOrEqualTo(90000),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(10000)))
    .annotate({ description: 'The timeout for livecrawling in milliseconds.' }),
  maxAgeHours: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(-1),
      Schema.isLessThanOrEqualTo(720),
    ).annotate({
      description:
        'Maximum age of cached content, in hours, up to 720. Cached content younger than this is used, and older pages are fetched fresh. `0` always fetches fresh content and `-1` always uses the cache. When omitted, cached content is used when available and pages without it are fetched live.',
    }),
  ),
  filterEmptyResults: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Filter out results with no content' }),
  ),
  subpages: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(100),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description:
        'The number of subpages to crawl. The actual number crawled may be limited by system constraints.',
    }),
  subpageTarget: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ).check(Schema.isMinLength(0), Schema.isMaxLength(100)),
    ]).annotate({
      description:
        'Term to find specific subpages of search results. Can be a single string or an array of strings.',
    }),
  ),
  context: Schema.optionalKey(
    Schema.Union([
      Schema.Boolean.annotate({
        description:
          'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
        jsonSchemaDeprecated: true,
      }),
      Schema.Struct({
        maxCharacters: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000000),
          ).annotate({ description: 'Maximum character limit for the context string.' }),
        ),
      }).annotate({
        description:
          'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
        jsonSchemaDeprecated: true,
      }),
    ]).annotate({
      description:
        'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({
  description: 'Content extraction options applied to each search result. All fields are optional.',
})

export type SearchMonitorContents = Schema.Schema.Type<typeof SearchMonitorContentsSchema>

export const SearchMonitorSearchSchema = Schema.Struct({
  query: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The query string for the search.' }),
  numResults: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(100),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
    .annotate({
      description:
        'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
    }),
  includeDomains: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Restrict search results to these domains.',
    }),
  ),
  excludeDomains: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Exclude these domains from search results.',
    }),
  ),
  contents: Schema.optionalKey(SearchMonitorContentsSchema),
})

export type SearchMonitorSearch = Schema.Schema.Type<typeof SearchMonitorSearchSchema>

export const SearchMonitorTriggerSchema = Schema.Struct({
  type: Schema.Literal('interval')
    .pipe(Schema.withDecodingDefault(Effect.succeed('interval')))
    .annotate({ description: 'The type of trigger. Currently only `interval` is supported.' }),
  period: Schema.String.annotate({
    description:
      'A duration string specifying how often the monitor runs (e.g., "1h", "6h", "1d", "7d"). Single-unit only. Minimum interval is 1 hour. The schedule is anchored to the monitor\'s creation time (e.g., a daily monitor created at 2:30 PM runs daily around 2:30 PM).',
  }),
})

export type SearchMonitorTrigger = Schema.Schema.Type<typeof SearchMonitorTriggerSchema>

export const SearchMonitorOutputSchemaSchema = Schema.Union([
  Schema.Union([
    (() => {
      const M0 = OutputSchemaTextSchema
      const M1 = Schema.Struct({ type: Schema.Literal('text') })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
    (() => {
      const M0 = OutputSchemaObjectSchema
      const M1 = Schema.Struct({ type: Schema.Literal('object') })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ]).annotate({
    description:
      'JSON schema for synthesized output. Supported root types are "text" and "object". When provided, the response includes an output object whose content matches this schema. Works with every search type and adds about 2 seconds of synthesis latency on top of the selected search type. Object schemas are limited to 10 properties in total (nested and array items properties count toward the limit) and 2 levels of nesting, and every array must define items.',
  }),
  Schema.Null,
]).annotate({
  description:
    'Controls the format of the run output. Defaults to `{ "type": "text" }` if not specified. When `type` is `"text"`, the output is a plain text summary. When `type` is `"object"`, the output is structured JSON. If no `properties` are specified with `"object"` type, a schema is inferred automatically; otherwise the output adheres to the provided schema.',
})

export type SearchMonitorOutputSchema = Schema.Schema.Type<typeof SearchMonitorOutputSchemaSchema>

export const SearchMonitorWebhookSchema = Schema.Struct({
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description:
      'The HTTPS URL to receive webhook events. Must not point to localhost or private IP ranges.',
  }),
  events: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'monitor.created',
        'monitor.updated',
        'monitor.deleted',
        'monitor.run.created',
        'monitor.run.completed',
      ]),
    ).annotate({
      description: 'Which events to subscribe to. Defaults to all events if not specified.',
    }),
  ),
})

export type SearchMonitorWebhook = Schema.Schema.Type<typeof SearchMonitorWebhookSchema>

export const CreateSearchMonitorParametersSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'An optional name for the monitor' }),
  ),
  search: SearchMonitorSearchSchema,
  trigger: Schema.optionalKey(SearchMonitorTriggerSchema),
  outputSchema: Schema.optionalKey(SearchMonitorOutputSchemaSchema),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional key-value metadata. Echoed back in webhook deliveries so you can route updates to systems like Slack.',
    }),
  ),
  webhook: SearchMonitorWebhookSchema,
})

export type CreateSearchMonitorParameters = Schema.Schema.Type<
  typeof CreateSearchMonitorParametersSchema
>

export const BatchMonitorsRequestSchema = Schema.Struct({
  action: Schema.Literals(['delete', 'pause', 'unpause']).annotate({
    description:
      'The action to perform on matching monitors. `delete` permanently removes them, `pause` sets their status to paused, and `unpause` sets their status to active.',
  }),
  filter: Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ).annotate({ description: 'Filter by name (case-insensitive substring match)' }),
    ),
    status: Schema.optionalKey(
      Schema.Literals(['active', 'paused', 'disabled']).annotate({
        description: 'Filter by monitor status',
      }),
    ),
    metadata: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ).annotate({
        description: 'Filter by metadata key-value pairs (exact match, AND semantics)',
      }),
    ),
  }).annotate({
    description:
      'At least one filter field must be provided to prevent accidental bulk operations.',
  }),
  dry_run: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'When `true`, returns the monitors that would be affected without performing the action. Defaults to `true`.',
  }),
  limit: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(500),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
    .annotate({
      description:
        'Maximum number of monitors to process in a single request. Defaults to 50, maximum 500.',
    }),
})

export type BatchMonitorsRequest = Schema.Schema.Type<typeof BatchMonitorsRequestSchema>

export const UpdateSearchMonitorParametersSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({ description: 'Update the monitor name' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'paused']).annotate({
      description: 'Update the monitor status (can only set to `active` or `paused`)',
    }),
  ),
  search: Schema.Struct({
    query: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'The query string for the search.' }),
    ),
    numResults: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
      .annotate({
        description:
          'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
      }),
    includeDomains: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Restrict search results to these domains.',
      }),
    ),
    excludeDomains: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Exclude these domains from search results.',
      }),
    ),
    contents: Schema.optionalKey(SearchMonitorContentsSchema),
  }).annotate({
    description: 'Partial search params to merge. All fields are optional for updates.',
  }),
  trigger: Schema.Union([
    Schema.Struct({
      type: Schema.Literal('interval')
        .pipe(Schema.withDecodingDefault(Effect.succeed('interval')))
        .annotate({ description: 'The type of trigger. Currently only `interval` is supported.' }),
      period: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A duration string specifying how often the monitor runs (e.g., "1h", "6h", "1d", "7d"). Single-unit only. Minimum interval is 1 hour.',
        }),
      ),
    }),
    Schema.Null,
  ]).annotate({ description: 'Update the schedule. Set to null to remove the schedule.' }),
  outputSchema: Schema.optionalKey(SearchMonitorOutputSchemaSchema),
  metadata: Schema.optionalKey(
    Schema.Union([
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'Caller-provided key-value metadata for your own tracking.',
      }),
      Schema.Null,
    ]).annotate({
      description:
        'Update metadata. Set to null to remove. Echoed back in webhook deliveries so you can route updates to systems like Slack.',
    }),
  ),
  webhook: Schema.optionalKey(
    Schema.Struct({
      url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description:
            'The HTTPS URL to receive webhook events. Must not point to localhost or private IP ranges.',
        }),
      ),
      events: Schema.optionalKey(
        Schema.Array(
          Schema.Literals([
            'monitor.created',
            'monitor.updated',
            'monitor.deleted',
            'monitor.run.created',
            'monitor.run.completed',
          ]),
        ).annotate({
          description: 'Which events to subscribe to. Defaults to all events if not specified.',
        }),
      ),
    }).annotate({
      description: 'Partial webhook params to merge. All fields are optional for updates.',
    }),
  ),
})

export type UpdateSearchMonitorParameters = Schema.Schema.Type<
  typeof UpdateSearchMonitorParametersSchema
>

export const AgentEffortSchema = Schema.Literals([
  'minimal',
  'low',
  'medium',
  'high',
  'xhigh',
  'auto',
  'ultra',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('auto')))
  .annotate({
    description:
      'Cost and reasoning effort preference for the run. `auto` lets Exa choose the appropriate effort. `ultra` is the highest-effort tier for work where completeness and thoroughness matter more than latency or cost, including large list building, deep multi-source research, and criteria that are hard to verify.',
  })

export type AgentEffort = Schema.Schema.Type<typeof AgentEffortSchema>

export const AgentRunIdSchema = Schema.String.check(
  Schema.isPattern(/^[A-Za-z0-9_.:-]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 200, {
    expected: 'a string of at most 200 characters',
  }),
).annotate({ description: 'Agent run ID. New run IDs are returned with the `agent_run_` prefix.' })

export type AgentRunId = Schema.Schema.Type<typeof AgentRunIdSchema>

export const AgentDataSourceProviderSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
).annotate({
  description:
    'Identifier of an Exa Connect data provider, such as `fiber` or `financial_datasets`. A team can use the self-serve providers and any provider enabled for it; requesting any other provider returns a 400.',
})

export type AgentDataSourceProvider = Schema.Schema.Type<typeof AgentDataSourceProviderSchema>

export const AgentDataSourceSchema = Schema.Struct({
  provider: AgentDataSourceProviderSchema.annotate({
    description:
      'Exa Connect data provider to enable for the run. All provider tools are available by default.',
  }),
})

export type AgentDataSource = Schema.Schema.Type<typeof AgentDataSourceSchema>

export const AgentBudgetSchema = Schema.Struct({
  maxCostDollars: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Maximum amount this run can spend in US dollars. Accepts $1–$100 and applies only to `auto` and `ultra`; when omitted, the default cap is $5 for `auto` and $20 for `ultra`.',
    }),
  ),
  maxDurationSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Soft wall-clock ceiling for the run in seconds. Accepts 300–10,800 (5 minutes to 3 hours) and applies only to `ultra`. As the run approaches the limit, the agent stops starting new work and returns what it has found with `stopReason: "time_limit_reached"`.',
    }),
  ),
}).annotate({
  description:
    'Optional per-run spending and duration limits for the metered `auto` and `ultra` efforts. Runs that finish early may cost less than the limit.',
})

export type AgentBudget = Schema.Schema.Type<typeof AgentBudgetSchema>

export const CreateAgentRunRequestSchema = Schema.Struct({
  query: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Natural-language question or instructions for the request.' }),
  systemPrompt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Additional instructions that guide generated output or agent behavior. Use this for source preferences, novelty constraints, duplication constraints, or other behavior guidance.',
    }),
  ),
  effort: Schema.optionalKey(AgentEffortSchema),
  input: Schema.optionalKey(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(
          Schema.Record(Schema.String, JsonValueSchema).annotate({
            description: 'A JSON object record.',
          }),
        ).annotate({ description: 'Records the agent should process or enrich.' }),
      ),
      exclusion: Schema.optionalKey(
        Schema.Array(
          Schema.Record(Schema.String, JsonValueSchema).annotate({
            description: 'A JSON object record.',
          }),
        ).annotate({ description: 'Records or entities the agent should avoid returning.' }),
      ),
    }).annotate({
      description: 'Records to process and records or entities to exclude from the answer.',
    }),
  ),
  outputSchema: Schema.optionalKey(
    Schema.Union([
      Schema.Record(Schema.String, JsonValueSchema).annotate({
        description:
          'JSON Schema for validated structured output in `output.structured`. Fields unsupported by evidence may be returned as `null`. Supports draft-07, 2019-09, and 2020-12 via `$schema`.',
      }),
      Schema.Null,
    ]),
  ),
  previousRunId: Schema.optionalKey(
    AgentRunIdSchema.annotate({
      description: 'Completed run ID to continue from. Must belong to the same team.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Caller-provided metadata stored with the run.',
    }),
  ),
  dataSources: Schema.optionalKey(
    Schema.Array(AgentDataSourceSchema)
      .check(Schema.isMaxLength(5))
      .annotate({
        description:
          "Exa Connect data providers to enable for the run. Each entry enables all of that provider's tools.",
      }),
  ),
  budget: Schema.optionalKey(AgentBudgetSchema),
  userIdentifier: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.isPattern(/^[A-Za-z0-9_-]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
      Schema.Null,
    ]).annotate({
      description:
        'An opaque ID your platform assigns to the end user this request is made for, such as a UUID. Lets Exa attribute usage to that end user rather than your whole team. Must not contain personal information such as an email address, phone number, username, or name. Hash such values before sending them. 1 to 64 characters: letters, digits, underscores, and hyphens. Retained even when your team has Zero Data Retention enabled. Does not affect results.',
      jsonSchemaExamples: ['7f3a9c52-1d4e-4b8a-9e60-2c5d8a1f0b37'],
    }),
  ),
})

export type CreateAgentRunRequest = Schema.Schema.Type<typeof CreateAgentRunRequestSchema>

export const BatchRequestItemSchema = Schema.Struct({
  customId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      'Your unique handle for this request; keys the result and must be unique in the batch.',
  }),
  method: Schema.Literal('POST').annotate({
    description: 'HTTP method of the batched request. POST-only in v1.',
  }),
  url: Schema.Literals(['/search', '/agent/runs']).annotate({
    description: 'Target API route for the request.',
  }),
  body: Schema.Record(Schema.String, JsonValueSchema).annotate({
    description:
      'Request body for the target route. Must be a JSON object; `stream: true` is not allowed.',
  }),
})

export type BatchRequestItem = Schema.Schema.Type<typeof BatchRequestItemSchema>

export const CreateBatchRequestSchema = Schema.Struct({
  requests: Schema.Array(BatchRequestItemSchema)
    .check(Schema.isMinLength(1))
    .annotate({
      description: 'The requests to enqueue. Each `customId` must be unique within the batch.',
    }),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Caller-provided metadata stored with the batch.',
    }),
  ),
})

export type CreateBatchRequest = Schema.Schema.Type<typeof CreateBatchRequestSchema>

export const AnswerStreamTextDeltaChunkSchema = Schema.StructWithRest(
  Schema.Struct({
    choices: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          index: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'Index of this streamed choice.',
          }),
          delta: Schema.StructWithRest(
            Schema.Struct({
              role: Schema.optionalKey(Schema.Literal('assistant')),
              content: Schema.optionalKey(Schema.String),
              refusal: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.entries(input).every(
                  ([key, value]) =>
                    ['role', 'content', 'refusal'].includes(key) ||
                    Schema.is(Schema.toEncoded(JsonValueSchema))(value),
                ),
              ),
            )
            .annotate({ description: 'Incremental answer content emitted by the model.' }),
          finish_reason: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Reason this streamed choice finished, when present.',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['index', 'delta', 'finish_reason'].includes(key) ||
              Schema.is(Schema.toEncoded(JsonValueSchema))(value),
          ),
        ),
      ),
    ).annotate({
      description: 'Streamed completion choices in the OpenAI chat completions format.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['choices'].includes(key) || Schema.is(Schema.toEncoded(JsonValueSchema))(value),
    ),
  ),
)

export type AnswerStreamTextDeltaChunk = Schema.Schema.Type<typeof AnswerStreamTextDeltaChunkSchema>

export const SearchCompanyEntityOutputSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'Stable company entity identifier.' }),
    type: Schema.Literal('company').annotate({ description: 'Entity discriminator.' }),
    version: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Entity schema version.',
    }),
    properties: Schema.StructWithRest(
      Schema.Struct({
        name: Schema.Union([Schema.String, Schema.Null]).annotate({ description: 'Company name.' }),
        foundedYear: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
          description: 'Year the company was founded.',
        }),
        description: Schema.Union([Schema.String, Schema.Null]).annotate({
          description: 'Short company description.',
        }),
        workforce: Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              total: Schema.Union([Schema.Number, Schema.Null]).annotate({
                description: 'Total estimated employee count.',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['total'].includes(key)),
            ),
          ),
          Schema.Null,
        ]).annotate({ description: 'Company workforce information.' }),
        headquarters: Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              address: Schema.Union([Schema.String, Schema.Null]).annotate({
                description: 'Company headquarters street address.',
              }),
              city: Schema.Union([Schema.String, Schema.Null]).annotate({
                description: 'Company headquarters city.',
              }),
              postalCode: Schema.Union([Schema.String, Schema.Null]).annotate({
                description: 'Company headquarters postal code.',
              }),
              country: Schema.Union([Schema.String, Schema.Null]).annotate({
                description: 'Company headquarters country.',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['address', 'city', 'postalCode', 'country'].includes(key),
              ),
            ),
          ),
          Schema.Null,
        ]).annotate({ description: 'Company headquarters information.' }),
        financials: Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              revenueAnnual: Schema.Union([Schema.Number, Schema.Null]).annotate({
                description: 'Estimated annual revenue in USD.',
              }),
              fundingTotal: Schema.Union([Schema.Number, Schema.Null]).annotate({
                description: 'Total funding raised in USD.',
              }),
              fundingLatestRound: Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    name: Schema.Union([Schema.String, Schema.Null]).annotate({
                      description: 'Funding round name.',
                    }),
                    date: Schema.Union([Schema.String, Schema.Null]).annotate({
                      description: 'Funding round date.',
                    }),
                    amount: Schema.Union([Schema.Number, Schema.Null]).annotate({
                      description: 'Funding round amount in USD.',
                    }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['name', 'date', 'amount'].includes(key)),
                  ),
                ),
                Schema.Null,
              ]).annotate({ description: 'Most recent funding round, when available.' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['revenueAnnual', 'fundingTotal', 'fundingLatestRound'].includes(key),
              ),
            ),
          ),
          Schema.Null,
        ]).annotate({ description: 'Company financial information.' }),
        webTraffic: Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              visitsMonthly: Schema.Union([Schema.Number, Schema.Null]).annotate({
                description: 'Estimated monthly website visits.',
              }),
              countryRank: Schema.Union([
                Schema.Number.check(Schema.isInt()),
                Schema.Null,
              ]).annotate({
                description: "Estimated website traffic rank within the company's primary country.",
              }),
              avgDurationSeconds: Schema.Union([Schema.Number, Schema.Null]).annotate({
                description: 'Estimated average visit duration, in seconds.',
              }),
              history: Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    value: Schema.Number.annotate({
                      description: 'Estimated monthly visits for this period.',
                    }),
                    dateFrom: Schema.String.annotate({
                      description: 'Start month for this value, formatted as YYYY-MM.',
                    }),
                    dateTo: Schema.String.annotate({
                      description: 'End month for this value, formatted as YYYY-MM.',
                    }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['value', 'dateFrom', 'dateTo'].includes(key),
                    ),
                  ),
                ),
              ).annotate({ description: 'Historical monthly website visits.' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['visitsMonthly', 'countryRank', 'avgDurationSeconds', 'history'].includes(key),
              ),
            ),
          ),
          Schema.Null,
        ]).annotate({ description: 'Company web traffic information.' }),
        research: Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              worksCount: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate(
                { description: 'Number of works with an affiliated author.' },
              ),
              citationCount: Schema.Union([
                Schema.Number.check(Schema.isInt()),
                Schema.Null,
              ]).annotate({ description: 'Lifetime citation count.' }),
              areas: Schema.Array(Schema.String).annotate({
                description: 'Ranked research areas, most active first.',
              }),
              notableWorks: Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    title: Schema.Union([Schema.String, Schema.Null]).annotate({
                      description: 'Publication title.',
                    }),
                    year: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate(
                      { description: 'Publication year.' },
                    ),
                    venue: Schema.Union([Schema.String, Schema.Null]).annotate({
                      description: 'Publication venue.',
                    }),
                    citationCount: Schema.Union([
                      Schema.Number.check(Schema.isInt()),
                      Schema.Null,
                    ]).annotate({ description: 'Number of works citing this publication.' }),
                    doi: Schema.Union([Schema.String, Schema.Null]).annotate({
                      description: 'Digital Object Identifier.',
                    }),
                    id: Schema.Union([Schema.String, Schema.Null]).annotate({
                      description: 'Resolved publication entity identifier, when available.',
                    }),
                    type: Schema.Union([
                      Schema.Literals([
                        'article',
                        'book',
                        'book-chapter',
                        'dataset',
                        'dissertation',
                        'preprint',
                        'report',
                        'review',
                      ]),
                      Schema.Null,
                    ]).annotate({ description: 'Publication type.' }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['title', 'year', 'venue', 'citationCount', 'doi', 'id', 'type'].includes(
                        key,
                      ),
                    ),
                  ),
                ),
              ).annotate({ description: 'Most-cited notable works.' }),
              topResearchers: Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    person: Schema.Union([
                      Schema.StructWithRest(
                        Schema.Struct({
                          name: Schema.Union([Schema.String, Schema.Null]).annotate({
                            description: 'Referenced person name.',
                          }),
                          id: Schema.Union([Schema.String, Schema.Null]).annotate({
                            description: 'Referenced person entity identifier.',
                          }),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['name', 'id'].includes(key)),
                        ),
                      ),
                      Schema.Null,
                    ]).annotate({ description: 'Referenced researcher.' }),
                    worksCount: Schema.Union([
                      Schema.Number.check(Schema.isInt()),
                      Schema.Null,
                    ]).annotate({ description: 'Number of works produced at the organization.' }),
                    citationCount: Schema.Union([
                      Schema.Number.check(Schema.isInt()),
                      Schema.Null,
                    ]).annotate({
                      description: 'Number of citations for works produced at the organization.',
                    }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['person', 'worksCount', 'citationCount'].includes(key),
                    ),
                  ),
                ),
              ).annotate({
                description: 'Researchers ordered by works produced at the organization.',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['worksCount', 'citationCount', 'areas', 'notableWorks', 'topResearchers'].includes(
                  key,
                ),
              ),
            ),
          ),
          Schema.Null,
        ]).annotate({ description: 'Company research information.' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'name',
              'foundedYear',
              'description',
              'workforce',
              'headquarters',
              'financials',
              'webTraffic',
              'research',
            ].includes(key),
          ),
        ),
      )
      .annotate({ description: 'Company-specific entity fields.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'type', 'version', 'properties'].includes(key)),
  ),
)

export type SearchCompanyEntityOutput = Schema.Schema.Type<typeof SearchCompanyEntityOutputSchema>

export const SearchPersonEntityOutputSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'Stable person entity identifier.' }),
    type: Schema.Literal('person').annotate({ description: 'Entity discriminator.' }),
    version: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Entity schema version.',
    }),
    properties: Schema.StructWithRest(
      Schema.Struct({
        name: Schema.Union([Schema.String, Schema.Null]).annotate({ description: 'Person name.' }),
        firstName: Schema.Union([Schema.String, Schema.Null]).annotate({
          description: 'Person first name.',
        }),
        lastName: Schema.Union([Schema.String, Schema.Null]).annotate({
          description: 'Person last name.',
        }),
        location: Schema.Union([Schema.String, Schema.Null]).annotate({
          description: 'Person location.',
        }),
        workHistory: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              title: Schema.Union([Schema.String, Schema.Null]).annotate({
                description: 'Role title.',
              }),
              location: Schema.Union([Schema.String, Schema.Null]).annotate({
                description: 'Role location.',
              }),
              dates: Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    from: Schema.Union([Schema.String, Schema.Null]).annotate({
                      description: 'Start date for the date range.',
                    }),
                    to: Schema.Union([Schema.String, Schema.Null]).annotate({
                      description: 'End date for the date range.',
                    }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['from', 'to'].includes(key)),
                  ),
                ),
                Schema.Null,
              ]).annotate({ description: 'Role date range.' }),
              company: Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.Union([Schema.String, Schema.Null]).annotate({
                      description: 'Referenced company identifier.',
                    }),
                    name: Schema.Union([Schema.String, Schema.Null]).annotate({
                      description: 'Referenced company name.',
                    }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['id', 'name'].includes(key)),
                  ),
                ),
                Schema.Null,
              ]).annotate({ description: 'Company for this role.' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['title', 'location', 'dates', 'company'].includes(key),
              ),
            ),
          ),
        ).annotate({ description: 'Known professional roles for this person.' }),
        educationHistory: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              degree: Schema.Union([Schema.String, Schema.Null]).annotate({
                description: 'Degree or credential.',
              }),
              dates: Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    from: Schema.Union([Schema.String, Schema.Null]).annotate({
                      description: 'Start date for the date range.',
                    }),
                    to: Schema.Union([Schema.String, Schema.Null]).annotate({
                      description: 'End date for the date range.',
                    }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['from', 'to'].includes(key)),
                  ),
                ),
                Schema.Null,
              ]).annotate({ description: 'Education date range.' }),
              institution: Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.Union([Schema.String, Schema.Null]).annotate({
                      description: 'Referenced institution identifier.',
                    }),
                    name: Schema.Union([Schema.String, Schema.Null]).annotate({
                      description: 'Referenced institution name.',
                    }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['id', 'name'].includes(key)),
                  ),
                ),
                Schema.Null,
              ]).annotate({ description: 'Education institution.' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['degree', 'dates', 'institution'].includes(key)),
            ),
          ),
        ).annotate({ description: 'Known education history for this person.' }),
        research: Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              worksCount: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate(
                { description: 'Lifetime number of works.' },
              ),
              citationCount: Schema.Union([
                Schema.Number.check(Schema.isInt()),
                Schema.Null,
              ]).annotate({ description: 'Lifetime citation count.' }),
              hIndex: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
                description: 'Research h-index.',
              }),
              firstPublicationYear: Schema.Union([
                Schema.Number.check(Schema.isInt()),
                Schema.Null,
              ]).annotate({ description: 'Year of the first publication.' }),
              latestPublicationYear: Schema.Union([
                Schema.Number.check(Schema.isInt()),
                Schema.Null,
              ]).annotate({ description: 'Year of the latest publication.' }),
              areas: Schema.Array(Schema.String).annotate({
                description: 'Ranked research areas, most active first.',
              }),
              notableWorks: Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    title: Schema.Union([Schema.String, Schema.Null]).annotate({
                      description: 'Publication title.',
                    }),
                    year: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate(
                      { description: 'Publication year.' },
                    ),
                    venue: Schema.Union([Schema.String, Schema.Null]).annotate({
                      description: 'Publication venue.',
                    }),
                    citationCount: Schema.Union([
                      Schema.Number.check(Schema.isInt()),
                      Schema.Null,
                    ]).annotate({ description: 'Number of works citing this publication.' }),
                    doi: Schema.Union([Schema.String, Schema.Null]).annotate({
                      description: 'Digital Object Identifier.',
                    }),
                    id: Schema.Union([Schema.String, Schema.Null]).annotate({
                      description: 'Resolved publication entity identifier, when available.',
                    }),
                    type: Schema.Union([
                      Schema.Literals([
                        'article',
                        'book',
                        'book-chapter',
                        'dataset',
                        'dissertation',
                        'preprint',
                        'report',
                        'review',
                      ]),
                      Schema.Null,
                    ]).annotate({ description: 'Publication type.' }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['title', 'year', 'venue', 'citationCount', 'doi', 'id', 'type'].includes(
                        key,
                      ),
                    ),
                  ),
                ),
              ).annotate({ description: 'Most-cited notable works.' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'worksCount',
                  'citationCount',
                  'hIndex',
                  'firstPublicationYear',
                  'latestPublicationYear',
                  'areas',
                  'notableWorks',
                ].includes(key),
              ),
            ),
          ),
          Schema.Null,
        ]).annotate({ description: 'Person research information.' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'name',
              'firstName',
              'lastName',
              'location',
              'workHistory',
              'educationHistory',
              'research',
            ].includes(key),
          ),
        ),
      )
      .annotate({ description: 'Person-specific entity fields.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'type', 'version', 'properties'].includes(key)),
  ),
)

export type SearchPersonEntityOutput = Schema.Schema.Type<typeof SearchPersonEntityOutputSchema>

export const SearchPublicationEntityOutputSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'Stable publication entity identifier.' }),
    type: Schema.Literal('publication').annotate({ description: 'Entity discriminator.' }),
    version: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Entity schema version.',
    }),
    properties: Schema.StructWithRest(
      Schema.Struct({
        title: Schema.Union([Schema.String, Schema.Null]).annotate({
          description: 'Publication title.',
        }),
        year: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
          description: 'Publication year.',
        }),
        date: Schema.Union([Schema.String, Schema.Null]).annotate({
          description: 'Publication date.',
        }),
        type: Schema.Union([
          Schema.Literals([
            'article',
            'book',
            'book-chapter',
            'dataset',
            'dissertation',
            'preprint',
            'report',
            'review',
          ]),
          Schema.Null,
        ]).annotate({ description: 'Publication type.' }),
        language: Schema.Union([Schema.String, Schema.Null]).annotate({
          description: 'Publication language.',
        }),
        citationCount: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
          description: 'Number of works citing this publication (incoming references).',
        }),
        authors: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              name: Schema.Union([Schema.String, Schema.Null]).annotate({
                description: 'Author display name.',
              }),
              id: Schema.Union([Schema.String, Schema.Null]).annotate({
                description: 'Resolved person entity identifier, when available.',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['name', 'id'].includes(key)),
            ),
          ),
        ).annotate({ description: 'Ordered list of authors.' }),
        referenceCount: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
          description: 'Number of works this publication cites (outgoing references).',
        }),
        abstract: Schema.Union([Schema.String, Schema.Null]).annotate({
          description: 'Publication abstract text.',
        }),
        doi: Schema.Union([Schema.String, Schema.Null]).annotate({
          description: 'Bare DOI identifier (e.g. 10.1234/abcd).',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'title',
              'year',
              'date',
              'type',
              'language',
              'citationCount',
              'authors',
              'referenceCount',
              'abstract',
              'doi',
            ].includes(key),
          ),
        ),
      )
      .annotate({ description: 'Publication-specific entity fields.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'type', 'version', 'properties'].includes(key)),
  ),
)

export type SearchPublicationEntityOutput = Schema.Schema.Type<
  typeof SearchPublicationEntityOutputSchema
>

export const SearchResultOutputSchema = Schema.StructWithRest(
  Schema.Struct({
    title: Schema.String.annotate({ description: 'The title of the search result.' }),
    url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL of the search result.',
    }),
    publishedDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
      }),
    ),
    author: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: 'If available, the author of the content.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The temporary ID for the document. Useful for the /contents endpoint.',
      }),
    ),
    image: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of an image associated with the search result, if available.',
      }),
    ),
    favicon: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: "The URL of the favicon for the search result's domain.",
      }),
    ),
    text: Schema.optionalKey(
      Schema.String.annotate({ description: 'The full content text of the search result.' }),
    ),
    highlights: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Array of highlights extracted from the search result content.',
      }),
    ),
    highlightScores: Schema.optionalKey(
      Schema.Array(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ).annotate({
        description: 'Array of cosine similarity scores for each highlighted snippet.',
      }),
    ),
    summary: Schema.optionalKey(Schema.String.annotate({ description: 'Summary of the webpage.' })),
    subpages: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            title: Schema.String.annotate({ description: 'The title of the search result.' }),
            url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'The URL of the search result.',
            }),
            publishedDate: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
              }),
            ),
            author: Schema.optionalKey(
              Schema.Union([Schema.String, Schema.Null]).annotate({
                description: 'If available, the author of the content.',
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The temporary ID for the document. Useful for the /contents endpoint.',
              }),
            ),
            image: Schema.optionalKey(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description: 'The URL of an image associated with the search result, if available.',
              }),
            ),
            favicon: Schema.optionalKey(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description: "The URL of the favicon for the search result's domain.",
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['title', 'url', 'publishedDate', 'author', 'id', 'image', 'favicon'].includes(key),
            ),
          ),
        ),
      ).annotate({ description: 'Array of subpages for the search result.' }),
    ),
    entities: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          (() => {
            const M0 = SearchCompanyEntityOutputSchema
            const M1 = Schema.Struct({ type: Schema.Literal('company') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = SearchPersonEntityOutputSchema
            const M1 = Schema.Struct({ type: Schema.Literal('person') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = SearchPublicationEntityOutputSchema
            const M1 = Schema.Struct({ type: Schema.Literal('publication') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ]),
      ).annotate({
        description:
          'Structured entity data for company, person, publication, or product search results. Returned for supported entity-backed categories and for product listing pages.',
      }),
    ),
    extras: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          links: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Array of links from the search result.',
            }),
          ),
          imageLinks: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Array of image URLs from the search result.',
            }),
          ),
          richImageLinks: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  url: Schema.String.annotate({ description: 'The URL of the image.' }),
                  alt: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The alt text of the image, when the page provides one.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['url', 'alt'].includes(key)),
                ),
              ),
            ).annotate({
              description:
                'Array of images with their alt text, in the order the images appear on the page.',
            }),
          ),
          richLinks: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  url: Schema.String.annotate({ description: 'The URL of the link.' }),
                  anchor: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The anchor text of the link, when the page provides one.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['url', 'anchor'].includes(key)),
                ),
              ),
            ).annotate({
              description:
                'Array of links with their anchor text, in the order they appear on the page.',
            }),
          ),
          codeBlocks: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  text: Schema.String.annotate({ description: 'The contents of the code block.' }),
                  source: Schema.String.annotate({
                    description: 'The language the code block is annotated with, if any.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['text', 'source'].includes(key)),
                ),
              ),
            ).annotate({ description: 'Array of code blocks from the search result.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['links', 'imageLinks', 'richImageLinks', 'richLinks', 'codeBlocks'].includes(key),
            ),
          ),
        )
        .annotate({
          description:
            'Results from extras. Each field is returned only when requested via contents.extras.',
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'title',
        'url',
        'publishedDate',
        'author',
        'id',
        'image',
        'favicon',
        'text',
        'highlights',
        'highlightScores',
        'summary',
        'subpages',
        'entities',
        'extras',
      ].includes(key),
    ),
  ),
)

export type SearchResultOutput = Schema.Schema.Type<typeof SearchResultOutputSchema>

export const CostDollarsOutputSchema = Schema.StructWithRest(
  Schema.Struct({
    total: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description:
          'Estimated total dollar cost for the completed request. This response value is not an invoice record.',
      }),
    ),
    search: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          neural: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Cost of neural search operations.' }),
          ),
          keyword: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Cost of keyword search operations.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['neural', 'keyword'].includes(key)),
          ),
        )
        .annotate({
          description:
            'Estimated search cost by retrieval mode. Some search types report their cost only in `total`.',
        }),
    ),
    summary: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ description: 'Cost of synthesized summary generation for search requests.' }),
    ),
    contents: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          text: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Cost of text extraction.' }),
          ),
          highlights: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Cost of highlight extraction.' }),
          ),
          summary: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Cost of per-result summary generation.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['text', 'highlights', 'summary'].includes(key)),
          ),
        )
        .annotate({
          description:
            'Estimated cost breakdown for standalone content retrieval (text, highlights, and summaries billed outside the bundled search price).',
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['total', 'search', 'summary', 'contents'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Estimated dollar cost of the request. Which fields appear depends on the endpoint.',
  })

export type CostDollarsOutput = Schema.Schema.Type<typeof CostDollarsOutputSchema>

export const SearchWarningOutputSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.String.annotate({
      description:
        'Machine-readable warning code, UPPER_SNAKE. `IGNORED_FIELD`: the field at `path` is accepted and has no effect. Codes are an open set: tolerate codes you do not recognize.',
      jsonSchemaExamples: ['IGNORED_FIELD'],
    }),
    path: Schema.String.annotate({
      description: 'JSON Pointer to the request field the warning is about.',
      jsonSchemaExamples: ['/startCrawlDate'],
    }),
    message: Schema.String.annotate({
      description: 'Human-readable and complete on its own: what to change in the request.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['code', 'path', 'message'].includes(key)),
    ),
  )
  .annotate({
    description:
      'A note about the request itself, for whoever maintains the code that builds it. Log it; do not pass it to a model. A warning never changes the status code or the results.',
  })

export type SearchWarningOutput = Schema.Schema.Type<typeof SearchWarningOutputSchema>

export const SearchNoticeOutputSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.String.annotate({
      description:
        'Machine-readable notice code, UPPER_SNAKE. `RESTRICTIONS_RELAXED`: the `site:` or exact-phrase restrictions written in the query matched nothing, so the results come from a search with them removed; filters set in the request body were kept. Codes are an open set: tolerate codes you do not recognize.',
      jsonSchemaExamples: ['RESTRICTIONS_RELAXED'],
    }),
    path: Schema.String.annotate({
      description: 'JSON Pointer to the request field the notice is about.',
      jsonSchemaExamples: ['/query'],
    }),
    message: Schema.String.annotate({
      description: 'Human-readable and complete on its own; written to be shown to a model.',
    }),
    details: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Unknown).annotate({
        description:
          'Optional extra context for a harness or model. An open object: no schema is promised for its keys, and it never carries information that `message` lacks.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['code', 'path', 'message', 'details'].includes(key)),
    ),
  )
  .annotate({
    description:
      'A note about how the results were produced, written to be passed to a model with the results.',
  })

export type SearchNoticeOutput = Schema.Schema.Type<typeof SearchNoticeOutputSchema>

export const SearchSynthesisOutputOutputSchema = Schema.StructWithRest(
  Schema.Struct({
    content: Schema.Union([Schema.String, Schema.Record(Schema.String, JsonValueSchema)]).annotate({
      description:
        'Synthesized content. String by default, or object when outputSchema is provided.',
    }),
    grounding: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          field: Schema.String.annotate({
            description:
              'Field path in output.content, for example content or companies[0].funding.',
          }),
          citations: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                url: Schema.String.check(
                  Schema.makeFilter((input) => URL.canParse(input)),
                ).annotate({ description: 'Source URL.' }),
                title: Schema.String.annotate({ description: 'Source title.' }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['url', 'title'].includes(key)),
              ),
            ),
          ).annotate({ description: 'Sources supporting this output field.' }),
          confidence: Schema.Literals(['low', 'medium', 'high']).annotate({
            description: 'Model-reported reliability for this field.',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['field', 'citations', 'confidence'].includes(key)),
        ),
      ),
    ).annotate({ description: 'Field-level grounding for synthesized output.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['content', 'grounding'].includes(key)),
    ),
  )
  .annotate({ description: 'Synthesized output. Returned when outputSchema is provided.' })

export type SearchSynthesisOutputOutput = Schema.Schema.Type<
  typeof SearchSynthesisOutputOutputSchema
>

export const SearchSynthesisResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    requestId: Schema.optionalKey(
      Schema.String.annotate({ description: 'Unique identifier for the request.' }),
    ),
    results: Schema.Array(SearchResultOutputSchema).annotate({
      description: 'A list of search results containing title, URL, published date, and author.',
    }),
    costDollars: Schema.optionalKey(CostDollarsOutputSchema),
    searchTime: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency.',
      }),
    ),
    warnings: Schema.optionalKey(
      Schema.Array(SearchWarningOutputSchema).annotate({
        description:
          'Warnings about the request, such as a field that has no effect. Log them; do not pass them to a model. Omitted when there are none.',
      }),
    ),
    notices: Schema.optionalKey(
      Schema.Array(SearchNoticeOutputSchema).annotate({
        description:
          'Notices about how the results were produced. Pass them to your model with the results. Omitted when there are none.',
      }),
    ),
    output: SearchSynthesisOutputOutputSchema,
    resolvedSearchType: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Deprecated. May be an empty string. Do not branch on this value.',
        jsonSchemaDeprecated: true,
      }),
    ),
    context: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Deprecated. Use `results[].highlights` or `results[].text` instead. Combined context string from search results.',
        jsonSchemaDeprecated: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'requestId',
        'results',
        'costDollars',
        'searchTime',
        'warnings',
        'notices',
        'output',
        'resolvedSearchType',
        'context',
      ].includes(key),
    ),
  ),
)

export type SearchSynthesisResponse = Schema.Schema.Type<typeof SearchSynthesisResponseSchema>

export const SearchResultsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    requestId: Schema.optionalKey(
      Schema.String.annotate({ description: 'Unique identifier for the request.' }),
    ),
    results: Schema.Array(SearchResultOutputSchema).annotate({
      description: 'A list of search results containing title, URL, published date, and author.',
    }),
    costDollars: Schema.optionalKey(CostDollarsOutputSchema),
    searchTime: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency.',
      }),
    ),
    warnings: Schema.optionalKey(
      Schema.Array(SearchWarningOutputSchema).annotate({
        description:
          'Warnings about the request, such as a field that has no effect. Log them; do not pass them to a model. Omitted when there are none.',
      }),
    ),
    notices: Schema.optionalKey(
      Schema.Array(SearchNoticeOutputSchema).annotate({
        description:
          'Notices about how the results were produced. Pass them to your model with the results. Omitted when there are none.',
      }),
    ),
    resolvedSearchType: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Deprecated. May be an empty string. Do not branch on this value.',
        jsonSchemaDeprecated: true,
      }),
    ),
    context: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Deprecated. Use `results[].highlights` or `results[].text` instead. Combined context string from search results.',
        jsonSchemaDeprecated: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'requestId',
        'results',
        'costDollars',
        'searchTime',
        'warnings',
        'notices',
        'resolvedSearchType',
        'context',
      ].includes(key),
    ),
  ),
)

export type SearchResultsResponse = Schema.Schema.Type<typeof SearchResultsResponseSchema>

export const SearchResponseSchema = Schema.Union([
  SearchSynthesisResponseSchema,
  SearchResultsResponseSchema,
])

export type SearchResponse = Schema.Schema.Type<typeof SearchResponseSchema>

export const ErrorResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    requestId: Schema.String.annotate({ description: 'Unique identifier for the request.' }),
    error: Schema.String.annotate({ description: 'Human-readable message describing the error.' }),
    tag: Schema.String.annotate({
      description:
        "Machine-readable error tag identifying the failure. The set of tags is open-ended: new tags may be added at any time, so treat unrecognized tags as a generic error of the response's HTTP status. Known tags are listed as examples.",
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['requestId', 'error', 'tag'].includes(key)),
    ),
  )
  .annotate({ description: 'Standard error envelope returned by the Exa API for failed requests.' })

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const X402PaymentChallengeSchema = Schema.StructWithRest(
  Schema.Struct({
    requestId: Schema.String.annotate({ description: 'Unique identifier for the request.' }),
    error: Schema.String.annotate({ description: 'Human-readable message describing the error.' }),
    tag: Schema.String.annotate({
      description:
        "Machine-readable error tag identifying the failure. The set of tags is open-ended: new tags may be added at any time, so treat unrecognized tags as a generic error of the response's HTTP status. Known tags are listed as examples.",
    }),
    x402Version: Schema.Number.annotate({
      description: 'Version of the x402 protocol used to build this challenge.',
    }),
    resource: Schema.StructWithRest(
      Schema.Struct({
        url: Schema.String.annotate({ description: 'URL of the priced resource being requested.' }),
        description: Schema.String.annotate({
          description: 'Human-readable resource description.',
        }),
        mimeType: Schema.String.annotate({ description: 'MIME type of the priced resource.' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['url', 'description', 'mimeType'].includes(key)),
        ),
      )
      .annotate({ description: 'The priced resource this challenge applies to.' }),
    accepts: Schema.Array(
      Schema.Record(Schema.String, Schema.Unknown).annotate({
        description:
          'An accepted x402 payment requirement (scheme, network, amount, payTo, asset, maxTimeoutSeconds, and scheme-specific `extra` fields).',
      }),
    ).annotate({ description: 'Payment requirements the server accepts, one per supported rail.' }),
    extensions: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Unknown).annotate({
        description:
          'Optional x402 protocol extensions (e.g. Bazaar or AgentKit discovery metadata).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['requestId', 'error', 'tag', 'x402Version', 'resource', 'accepts', 'extensions'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({
    description:
      'x402 payment challenge: the standard error envelope extended with x402 payment metadata.',
  })

export type X402PaymentChallenge = Schema.Schema.Type<typeof X402PaymentChallengeSchema>

export const ContentsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    requestId: Schema.optionalKey(
      Schema.String.annotate({ description: 'Unique identifier for the request.' }),
    ),
    results: Schema.optionalKey(Schema.Array(SearchResultOutputSchema)),
    statuses: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String.annotate({
              description: 'The URL or document ID that was requested.',
            }),
            status: Schema.Literals(['success', 'error']).annotate({
              description: 'Status of the content fetch operation.',
            }),
            source: Schema.optionalKey(
              Schema.Literals(['cached', 'crawled']).annotate({
                description: 'Where the returned content was sourced from.',
              }),
            ),
            error: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    tag: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Specific error type.' }),
                    ),
                    httpStatusCode: Schema.optionalKey(
                      Schema.Union([
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(100),
                          Schema.isLessThanOrEqualTo(599),
                        ),
                        Schema.Null,
                      ]).annotate({ description: 'The corresponding HTTP status code.' }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['tag', 'httpStatusCode'].includes(key)),
                  ),
                ),
                Schema.Null,
              ]).annotate({ description: 'Error details, only present when status is "error".' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'status', 'source', 'error'].includes(key)),
          ),
        ),
      ).annotate({ description: 'Status information for each requested URL or document ID.' }),
    ),
    costDollars: Schema.optionalKey(CostDollarsOutputSchema),
    searchTime: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency.',
      }),
    ),
    context: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Deprecated. Use `results[].highlights` or `results[].text` instead. Combined context string from search results.',
        jsonSchemaDeprecated: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['requestId', 'results', 'statuses', 'costDollars', 'searchTime', 'context'].includes(key),
    ),
  ),
)

export type ContentsResponse = Schema.Schema.Type<typeof ContentsResponseSchema>

export const AnswerResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    requestId: Schema.optionalKey(
      Schema.String.annotate({ description: 'Unique identifier for the request.' }),
    ),
    answer: Schema.Union([Schema.String, Schema.Record(Schema.String, JsonValueSchema)]).annotate({
      description:
        'The generated answer based on search results. Returns a string by default, or a structured object matching the provided outputSchema.',
    }),
    citations: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            title: Schema.String.annotate({ description: 'The title of the search result.' }),
            url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'The URL of the search result.',
            }),
            publishedDate: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
              }),
            ),
            author: Schema.optionalKey(
              Schema.Union([Schema.String, Schema.Null]).annotate({
                description: 'If available, the author of the content.',
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The temporary ID for the document. Useful for the /contents endpoint.',
              }),
            ),
            image: Schema.optionalKey(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description: 'The URL of an image associated with the search result, if available.',
              }),
            ),
            favicon: Schema.optionalKey(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description: "The URL of the favicon for the search result's domain.",
              }),
            ),
            text: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The full text content of each source. Only present when text contents are requested.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'title',
                'url',
                'publishedDate',
                'author',
                'id',
                'image',
                'favicon',
                'text',
              ].includes(key),
            ),
          ),
        ),
      ).annotate({ description: 'Search results used to generate the answer.' }),
    ),
    costDollars: Schema.optionalKey(CostDollarsOutputSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['requestId', 'answer', 'citations', 'costDollars'].includes(key),
    ),
  ),
)

export type AnswerResponse = Schema.Schema.Type<typeof AnswerResponseSchema>

export const FindSimilarResultSchema = Schema.StructWithRest(
  Schema.Struct({
    title: Schema.String.annotate({ description: 'The title of the search result.' }),
    url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL of the search result.',
    }),
    publishedDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
      }),
    ),
    author: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: 'If available, the author of the content.',
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The temporary ID for the document. Useful for the /contents endpoint.',
      }),
    ),
    image: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of an image associated with the search result, if available.',
      }),
    ),
    favicon: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: "The URL of the favicon for the search result's domain.",
      }),
    ),
    text: Schema.optionalKey(
      Schema.String.annotate({ description: 'The full content text of the search result.' }),
    ),
    highlights: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Array of highlights extracted from the search result content.',
      }),
    ),
    highlightScores: Schema.optionalKey(
      Schema.Array(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ).annotate({
        description: 'Array of cosine similarity scores for each highlighted snippet.',
      }),
    ),
    summary: Schema.optionalKey(Schema.String.annotate({ description: 'Summary of the webpage.' })),
    subpages: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            title: Schema.String.annotate({ description: 'The title of the search result.' }),
            url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'The URL of the search result.',
            }),
            publishedDate: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description:
                  'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
              }),
            ),
            author: Schema.optionalKey(
              Schema.Union([Schema.String, Schema.Null]).annotate({
                description: 'If available, the author of the content.',
              }),
            ),
            id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The temporary ID for the document. Useful for the /contents endpoint.',
              }),
            ),
            image: Schema.optionalKey(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description: 'The URL of an image associated with the search result, if available.',
              }),
            ),
            favicon: Schema.optionalKey(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description: "The URL of the favicon for the search result's domain.",
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['title', 'url', 'publishedDate', 'author', 'id', 'image', 'favicon'].includes(key),
            ),
          ),
        ),
      ).annotate({ description: 'Array of subpages for the search result.' }),
    ),
    entities: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          (() => {
            const M0 = SearchCompanyEntityOutputSchema
            const M1 = Schema.Struct({ type: Schema.Literal('company') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = SearchPersonEntityOutputSchema
            const M1 = Schema.Struct({ type: Schema.Literal('person') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = SearchPublicationEntityOutputSchema
            const M1 = Schema.Struct({ type: Schema.Literal('publication') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ]),
      ).annotate({
        description:
          'Structured entity data for company, person, publication, or product search results. Returned for supported entity-backed categories and for product listing pages.',
      }),
    ),
    extras: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          links: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Array of links from the search result.',
            }),
          ),
          imageLinks: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Array of image URLs from the search result.',
            }),
          ),
          richImageLinks: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  url: Schema.String.annotate({ description: 'The URL of the image.' }),
                  alt: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The alt text of the image, when the page provides one.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['url', 'alt'].includes(key)),
                ),
              ),
            ).annotate({
              description:
                'Array of images with their alt text, in the order the images appear on the page.',
            }),
          ),
          richLinks: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  url: Schema.String.annotate({ description: 'The URL of the link.' }),
                  anchor: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The anchor text of the link, when the page provides one.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['url', 'anchor'].includes(key)),
                ),
              ),
            ).annotate({
              description:
                'Array of links with their anchor text, in the order they appear on the page.',
            }),
          ),
          codeBlocks: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  text: Schema.String.annotate({ description: 'The contents of the code block.' }),
                  source: Schema.String.annotate({
                    description: 'The language the code block is annotated with, if any.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['text', 'source'].includes(key)),
                ),
              ),
            ).annotate({ description: 'Array of code blocks from the search result.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['links', 'imageLinks', 'richImageLinks', 'richLinks', 'codeBlocks'].includes(key),
            ),
          ),
        )
        .annotate({
          description:
            'Results from extras. Each field is returned only when requested via contents.extras.',
        }),
    ),
    score: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({
        description:
          'Similarity score between the source url and the result. Higher values mean more similar; the scale is not normalized, so compare scores only within a single response.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'title',
        'url',
        'publishedDate',
        'author',
        'id',
        'image',
        'favicon',
        'text',
        'highlights',
        'highlightScores',
        'summary',
        'subpages',
        'entities',
        'extras',
        'score',
      ].includes(key),
    ),
  ),
)

export type FindSimilarResult = Schema.Schema.Type<typeof FindSimilarResultSchema>

export const FindSimilarResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    requestId: Schema.optionalKey(
      Schema.String.annotate({ description: 'Unique identifier for the request.' }),
    ),
    results: Schema.optionalKey(
      Schema.Array(FindSimilarResultSchema).annotate({
        description: 'A list of search results containing title, URL, published date, and author.',
      }),
    ),
    costDollars: Schema.optionalKey(CostDollarsOutputSchema),
    searchTime: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency.',
      }),
    ),
    context: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Deprecated. Use `results[].highlights` or `results[].text` instead. Combined context string from search results.',
        jsonSchemaDeprecated: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['requestId', 'results', 'costDollars', 'searchTime', 'context'].includes(key),
    ),
  ),
)

export type FindSimilarResponse = Schema.Schema.Type<typeof FindSimilarResponseSchema>

export const SummaryWithMaxTokensOptionsOutputSchema = Schema.StructWithRest(
  Schema.Struct({
    query: Schema.optionalKey(
      Schema.Union([
        Schema.String.annotate({ description: 'Custom query for the LLM-generated summary.' }),
        Schema.Null,
      ]),
    ),
    maxTokens: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description: 'Deprecated. Maximum tokens for the generated summary.',
        jsonSchemaDeprecated: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['query', 'maxTokens'].includes(key)),
  ),
)

export type SummaryWithMaxTokensOptionsOutput = Schema.Schema.Type<
  typeof SummaryWithMaxTokensOptionsOutputSchema
>

export const SearchMonitorContentsOutputSchema = Schema.StructWithRest(
  Schema.Struct({
    text: Schema.Union([
      Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description:
          'If true, returns full page text with default settings. If false, disables text return.',
      }),
      Schema.StructWithRest(
        Schema.Struct({
          maxCharacters: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000000),
              ).annotate({
                description:
                  'Maximum character limit for the full page text. Useful for controlling response size and API costs.',
              }),
              Schema.Null,
            ]),
          ),
          includeHtmlTags: Schema.Union([
            Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
              description:
                'If true, include lightweight HTML tags in returned text instead of plain markdown-style text.',
            }),
            Schema.Null,
          ]),
          verbosity: Schema.Union([
            Schema.Literals(['compact', 'standard', 'full'])
              .pipe(Schema.withDecodingDefault(Effect.succeed('compact')))
              .annotate({
                description:
                  'Controls text rendering verbosity. compact focuses on main content, standard includes more surrounding page context, and full requests the most complete rendered text. Some pages may produce identical standard and full output.',
              }),
            Schema.Null,
          ]),
          includeSections: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Literals([
                  'header',
                  'navigation',
                  'banner',
                  'body',
                  'sidebar',
                  'footer',
                  'metadata',
                ]),
              ).annotate({
                description:
                  'Best-effort. Only include content classified into these semantic page sections. Section classification may be unavailable or incomplete for some pages; validate output if strict filtering is required.',
              }),
              Schema.Null,
            ]),
          ),
          excludeSections: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Literals([
                  'header',
                  'navigation',
                  'banner',
                  'body',
                  'sidebar',
                  'footer',
                  'metadata',
                ]),
              ).annotate({
                description:
                  'Exclude content classified into these semantic page sections. Section classification is best-effort.',
              }),
              Schema.Null,
            ]),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'maxCharacters',
                'includeHtmlTags',
                'verbosity',
                'includeSections',
                'excludeSections',
              ].includes(key),
            ),
          ),
        )
        .annotate({
          description:
            'Advanced options for controlling text extraction. Use this when you need to limit text length or include HTML structure. Set `maxAgeHours: 0` to apply `includeHtmlTags`, `verbosity`, and section filters to freshly fetched content.',
        }),
    ]).annotate({ description: 'Text extraction options for each result.' }),
    highlights: Schema.Union([
      Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description:
          'If true, returns highlights with default settings. If false, disables highlights.',
      }),
      Schema.StructWithRest(
        Schema.Struct({
          query: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: 'Custom query that guides which highlights the LLM picks.',
              }),
              Schema.Null,
            ]),
          ),
          verbosity: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['low', 'medium', 'high']).annotate({
                description:
                  'Preset highlight length: `low`, `medium`, and `high` allocate progressively larger token budgets for the returned highlights. With highlights.dynamic, the preset sets a single shared budget across the whole result set instead of a per-URL budget. Exact budgets are tuned by Exa and may change. Not compatible with maxCharacters or numSentences. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `verbosity` without it are rejected.',
              }),
              Schema.Null,
            ]),
          ),
          dynamic: Schema.optionalKey(
            Schema.Union([
              Schema.Boolean.annotate({
                description:
                  'Enable Dynamic Highlights (research preview): considers all results together and allocates a single shared context budget across the result set instead of a per-document budget. Not compatible with maxCharacters. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `dynamic` without it are rejected.',
              }),
              Schema.Null,
            ]),
          ),
          maxCharacters: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000000),
              ).annotate({
                description:
                  'Maximum number of characters to return for highlights. Controls the total length of highlight text returned per URL. Not compatible with highlights.dynamic.',
              }),
              Schema.Null,
            ]),
          ),
          numSentences: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                description:
                  'Deprecated. Use `maxCharacters` instead. Currently mapped to a character budget of about 1333 characters per sentence. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
                jsonSchemaDeprecated: true,
              }),
              Schema.Null,
            ]),
          ),
          highlightsPerUrl: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                description:
                  'Deprecated. Currently ignored. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
                jsonSchemaDeprecated: true,
              }),
              Schema.Null,
            ]),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'query',
                'verbosity',
                'dynamic',
                'maxCharacters',
                'numSentences',
                'highlightsPerUrl',
              ].includes(key),
            ),
          ),
        )
        .annotate({
          description:
            'Advanced options for steering highlight extraction. Pass highlights: true for the highest-quality default; supply this object only when you need to guide selection with your own query.',
        }),
    ]).annotate({
      description: 'Text snippets the LLM identifies as most relevant from each page.',
    }),
    summary: Schema.optionalKey(
      Schema.Union([Schema.Boolean, SummaryWithMaxTokensOptionsOutputSchema]).annotate({
        description:
          'Return an LLM-generated summary. Pass `true` for defaults, or an object with `query`.',
      }),
    ),
    extras: Schema.StructWithRest(
      Schema.Struct({
        links: Schema.Union([
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ description: 'Number of URLs to return from each webpage.' }),
          Schema.Null,
        ]),
        imageLinks: Schema.Union([
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ description: 'Number of images to return for each result.' }),
          Schema.Null,
        ]),
        richImageLinks: Schema.Union([
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ description: 'Number of rich image links to return for each result.' }),
          Schema.Null,
        ]),
        richLinks: Schema.Union([
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description: 'Deprecated. Number of rich links to return for each result.',
              jsonSchemaDeprecated: true,
            }),
          Schema.Null,
        ]),
        codeBlocks: Schema.Union([
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description: 'Deprecated. Number of code blocks to return for each result.',
              jsonSchemaDeprecated: true,
            }),
          Schema.Null,
        ]),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['links', 'imageLinks', 'richImageLinks', 'richLinks', 'codeBlocks'].includes(key),
          ),
        ),
      )
      .annotate({ description: 'Extra parameters to pass.' }),
    livecrawl: Schema.optionalKey(
      Schema.Union([
        Schema.Literals(['never', 'always', 'fallback', 'preferred']),
        Schema.Literal('auto'),
      ]).annotate({ description: 'Crawl strategy for fetching page content' }),
    ),
    livecrawlTimeout: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThan(0),
      Schema.isLessThanOrEqualTo(90000),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(10000)))
      .annotate({ description: 'The timeout for livecrawling in milliseconds.' }),
    maxAgeHours: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(720),
      ).annotate({
        description:
          'Maximum age of cached content, in hours, up to 720. Cached content younger than this is used, and older pages are fetched fresh. `0` always fetches fresh content and `-1` always uses the cache. When omitted, cached content is used when available and pages without it are fetched live.',
      }),
    ),
    filterEmptyResults: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Filter out results with no content' }),
    ),
    subpages: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
      .annotate({
        description:
          'The number of subpages to crawl. The actual number crawled may be limited by system constraints.',
      }),
    subpageTarget: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
        Schema.Array(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
        ).check(Schema.isMinLength(0), Schema.isMaxLength(100)),
      ]).annotate({
        description:
          'Term to find specific subpages of search results. Can be a single string or an array of strings.',
      }),
    ),
    context: Schema.optionalKey(
      Schema.Union([
        Schema.Boolean.annotate({
          description:
            'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
          jsonSchemaDeprecated: true,
        }),
        Schema.StructWithRest(
          Schema.Struct({
            maxCharacters: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000000),
              ).annotate({ description: 'Maximum character limit for the context string.' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['maxCharacters'].includes(key)),
            ),
          )
          .annotate({
            description:
              'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
            jsonSchemaDeprecated: true,
          }),
      ]).annotate({
        description:
          'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
        jsonSchemaDeprecated: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'text',
          'highlights',
          'summary',
          'extras',
          'livecrawl',
          'livecrawlTimeout',
          'maxAgeHours',
          'filterEmptyResults',
          'subpages',
          'subpageTarget',
          'context',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Content extraction options applied to each search result. All fields are optional.',
  })

export type SearchMonitorContentsOutput = Schema.Schema.Type<
  typeof SearchMonitorContentsOutputSchema
>

export const SearchMonitorSearchOutputSchema = Schema.StructWithRest(
  Schema.Struct({
    query: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: 'The query string for the search.' }),
    numResults: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(100),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
      .annotate({
        description:
          'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
      }),
    includeDomains: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Restrict search results to these domains.',
      }),
    ),
    excludeDomains: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Exclude these domains from search results.',
      }),
    ),
    contents: Schema.optionalKey(SearchMonitorContentsOutputSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['query', 'numResults', 'includeDomains', 'excludeDomains', 'contents'].includes(key),
    ),
  ),
)

export type SearchMonitorSearchOutput = Schema.Schema.Type<typeof SearchMonitorSearchOutputSchema>

export const SearchMonitorTriggerOutputSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literal('interval')
      .pipe(Schema.withDecodingDefault(Effect.succeed('interval')))
      .annotate({ description: 'The type of trigger. Currently only `interval` is supported.' }),
    period: Schema.String.annotate({
      description:
        'A duration string specifying how often the monitor runs (e.g., "1h", "6h", "1d", "7d"). Single-unit only. Minimum interval is 1 hour. The schedule is anchored to the monitor\'s creation time (e.g., a daily monitor created at 2:30 PM runs daily around 2:30 PM).',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['type', 'period'].includes(key))),
)

export type SearchMonitorTriggerOutput = Schema.Schema.Type<typeof SearchMonitorTriggerOutputSchema>

export const OutputSchemaTextOutputSchema = Schema.StructWithRest(
  Schema.Struct({ type: Schema.Literal('text'), description: Schema.optionalKey(Schema.String) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['type', 'description'].includes(key)),
  ),
)

export type OutputSchemaTextOutput = Schema.Schema.Type<typeof OutputSchemaTextOutputSchema>

export const SearchMonitorOutputSchemaOutputSchema = Schema.Union([
  Schema.Union([
    (() => {
      const M0 = OutputSchemaTextOutputSchema
      const M1 = Schema.Struct({ type: Schema.Literal('text') })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
    (() => {
      const M0 = OutputSchemaObjectSchema
      const M1 = Schema.Struct({ type: Schema.Literal('object') })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ]).annotate({
    description:
      'JSON schema for synthesized output. Supported root types are "text" and "object". When provided, the response includes an output object whose content matches this schema. Works with every search type and adds about 2 seconds of synthesis latency on top of the selected search type. Object schemas are limited to 10 properties in total (nested and array items properties count toward the limit) and 2 levels of nesting, and every array must define items.',
  }),
  Schema.Null,
]).annotate({
  description:
    'Controls the format of the run output. Defaults to `{ "type": "text" }` if not specified. When `type` is `"text"`, the output is a plain text summary. When `type` is `"object"`, the output is structured JSON. If no `properties` are specified with `"object"` type, a schema is inferred automatically; otherwise the output adheres to the provided schema.',
})

export type SearchMonitorOutputSchemaOutput = Schema.Schema.Type<
  typeof SearchMonitorOutputSchemaOutputSchema
>

export const SearchMonitorWebhookOutputSchema = Schema.StructWithRest(
  Schema.Struct({
    url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'The HTTPS URL to receive webhook events. Must not point to localhost or private IP ranges.',
    }),
    events: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
          'monitor.created',
          'monitor.updated',
          'monitor.deleted',
          'monitor.run.created',
          'monitor.run.completed',
        ]),
      ).annotate({
        description: 'Which events to subscribe to. Defaults to all events if not specified.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['url', 'events'].includes(key))),
)

export type SearchMonitorWebhookOutput = Schema.Schema.Type<typeof SearchMonitorWebhookOutputSchema>

export const CreateSearchMonitorResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The unique identifier for the monitor' }),
    name: Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'An optional display name',
    }),
    status: Schema.Literals(['active', 'paused', 'disabled']).annotate({
      description:
        'The status of the monitor. `active` monitors run on schedule and can be triggered manually. `paused` monitors can only be triggered manually. `disabled` monitors are auto-disabled after 10 consecutive authentication failures.',
    }),
    search: SearchMonitorSearchOutputSchema,
    trigger: Schema.Union([SearchMonitorTriggerOutputSchema, Schema.Null]).annotate({
      description: 'The interval-based schedule for automatic runs. Null if no schedule is set.',
    }),
    outputSchema: SearchMonitorOutputSchemaOutputSchema,
    metadata: Schema.Union([
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'Caller-provided key-value metadata for your own tracking.',
      }),
      Schema.Null,
    ]).annotate({
      description:
        'Optional key-value metadata for your own tracking. Echoed back in webhook deliveries so you can route updates to systems like Slack.',
    }),
    webhook: SearchMonitorWebhookOutputSchema,
    nextRunAt: Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Schema.Null,
    ]).annotate({
      description: 'When the next scheduled run will occur. Null if no trigger is set.',
    }),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the monitor was created' }),
    updatedAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the monitor was last updated' }),
    webhookSecret: Schema.String.annotate({
      description:
        'The secret used to verify webhook signatures. This is only returned once at creation time. Store it securely.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'name',
        'status',
        'search',
        'trigger',
        'outputSchema',
        'metadata',
        'webhook',
        'nextRunAt',
        'createdAt',
        'updatedAt',
        'webhookSecret',
      ].includes(key),
    ),
  ),
)

export type CreateSearchMonitorResponse = Schema.Schema.Type<
  typeof CreateSearchMonitorResponseSchema
>

export const SearchMonitorSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The unique identifier for the monitor' }),
    name: Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'An optional display name',
    }),
    status: Schema.Literals(['active', 'paused', 'disabled']).annotate({
      description:
        'The status of the monitor. `active` monitors run on schedule and can be triggered manually. `paused` monitors can only be triggered manually. `disabled` monitors are auto-disabled after 10 consecutive authentication failures.',
    }),
    search: SearchMonitorSearchOutputSchema,
    trigger: Schema.Union([SearchMonitorTriggerOutputSchema, Schema.Null]).annotate({
      description: 'The interval-based schedule for automatic runs. Null if no schedule is set.',
    }),
    outputSchema: SearchMonitorOutputSchemaOutputSchema,
    metadata: Schema.Union([
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'Caller-provided key-value metadata for your own tracking.',
      }),
      Schema.Null,
    ]).annotate({
      description:
        'Optional key-value metadata for your own tracking. Echoed back in webhook deliveries so you can route updates to systems like Slack.',
    }),
    webhook: SearchMonitorWebhookOutputSchema,
    nextRunAt: Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Schema.Null,
    ]).annotate({
      description: 'When the next scheduled run will occur. Null if no trigger is set.',
    }),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the monitor was created' }),
    updatedAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the monitor was last updated' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'name',
        'status',
        'search',
        'trigger',
        'outputSchema',
        'metadata',
        'webhook',
        'nextRunAt',
        'createdAt',
        'updatedAt',
      ].includes(key),
    ),
  ),
)

export type SearchMonitor = Schema.Schema.Type<typeof SearchMonitorSchema>

export const ListSearchMonitorsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.Array(SearchMonitorSchema).annotate({ description: 'The list of monitors' }),
    hasMore: Schema.Boolean.annotate({ description: 'Whether there are more results' }),
    nextCursor: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: 'Cursor for the next page',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['data', 'hasMore', 'nextCursor'].includes(key)),
  ),
)

export type ListSearchMonitorsResponse = Schema.Schema.Type<typeof ListSearchMonitorsResponseSchema>

export const BatchMonitorsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    action: Schema.Literals(['delete', 'pause', 'unpause']).annotate({
      description: 'The action that was performed',
    }),
    affected: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of monitors affected by the action',
    }),
    ids: Schema.Array(Schema.String).annotate({
      description: 'The IDs of the monitors that were affected',
    }),
    dry_run: Schema.Boolean.annotate({ description: 'Whether this was a dry run' }),
    has_more: Schema.Boolean.annotate({
      description:
        'Whether there are more monitors matching the filter. If `true`, repeat the request to process the next batch.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['action', 'affected', 'ids', 'dry_run', 'has_more'].includes(key),
    ),
  ),
)

export type BatchMonitorsResponse = Schema.Schema.Type<typeof BatchMonitorsResponseSchema>

export const TriggerSearchMonitorResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    triggered: Schema.Boolean.annotate({
      description: 'Whether the monitor was successfully triggered',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['triggered'].includes(key))),
)

export type TriggerSearchMonitorResponse = Schema.Schema.Type<
  typeof TriggerSearchMonitorResponseSchema
>

export const SearchMonitorRunOutputSchema = Schema.StructWithRest(
  Schema.Struct({
    results: Schema.optionalKey(
      Schema.Union([
        Schema.Array(Schema.Record(Schema.String, JsonValueSchema)),
        Schema.Null,
      ]).annotate({ description: 'The search results' }),
    ),
    content: Schema.optionalKey(
      Schema.Union([JsonValueSchema, Schema.Null]).annotate({
        description:
          'Synthesized content from the search results. Shape depends on `outputSchema.type`.',
      }),
    ),
    grounding: Schema.optionalKey(
      Schema.Union([
        Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              field: Schema.String.annotate({
                description: 'The output field this citation applies to',
              }),
              citations: Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    url: Schema.String.check(
                      Schema.makeFilter((input) => URL.canParse(input)),
                    ).annotate({ description: 'Source URL.' }),
                    title: Schema.String.annotate({ description: 'Source title.' }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['url', 'title'].includes(key)),
                  ),
                ),
              ),
              confidence: Schema.Literals(['low', 'medium', 'high']).annotate({
                description: 'Model-reported reliability for this field.',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['field', 'citations', 'confidence'].includes(key)),
            ),
          ),
        ),
        Schema.Null,
      ]).annotate({ description: 'Field-level citations with confidence levels' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['results', 'content', 'grounding'].includes(key)),
  ),
)

export type SearchMonitorRunOutput = Schema.Schema.Type<typeof SearchMonitorRunOutputSchema>

export const SearchMonitorRunSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The unique identifier for the run' }),
    monitorId: Schema.String.annotate({ description: 'The monitor this run belongs to' }),
    status: Schema.Literals(['pending', 'running', 'completed', 'failed', 'cancelled']).annotate({
      description: 'The status of the run',
    }),
    output: Schema.Union([SearchMonitorRunOutputSchema, Schema.Null]).annotate({
      description: 'The output of the run. Null until the run completes.',
    }),
    failReason: Schema.Union([
      Schema.Literals([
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
      Schema.Null,
    ]).annotate({
      description:
        'The reason the run failed. Null unless status is `failed`. `source_not_available` means the search requested a domain Exa cannot return (remove it from the search), and `forbidden` means the request was otherwise not permitted.',
    }),
    startedAt: Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Schema.Null,
    ]).annotate({ description: 'When the run started executing' }),
    completedAt: Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Schema.Null,
    ]).annotate({ description: 'When the run completed successfully' }),
    failedAt: Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Schema.Null,
    ]).annotate({ description: 'When the run failed' }),
    cancelledAt: Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Schema.Null,
    ]).annotate({ description: 'When the run was cancelled' }),
    durationMs: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
      description: 'Total execution time in milliseconds',
    }),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the run was created' }),
    updatedAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the run was last updated' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'monitorId',
        'status',
        'output',
        'failReason',
        'startedAt',
        'completedAt',
        'failedAt',
        'cancelledAt',
        'durationMs',
        'createdAt',
        'updatedAt',
      ].includes(key),
    ),
  ),
)

export type SearchMonitorRun = Schema.Schema.Type<typeof SearchMonitorRunSchema>

export const ListSearchMonitorRunsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    data: Schema.Array(SearchMonitorRunSchema).annotate({ description: 'The list of runs' }),
    hasMore: Schema.Boolean.annotate({ description: 'Whether there are more results' }),
    nextCursor: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: 'Cursor for the next page',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['data', 'hasMore', 'nextCursor'].includes(key)),
  ),
)

export type ListSearchMonitorRunsResponse = Schema.Schema.Type<
  typeof ListSearchMonitorRunsResponseSchema
>

export const AgentRunStatusSchema = Schema.Literals([
  'queued',
  'running',
  'completed',
  'failed',
  'cancelled',
])

export type AgentRunStatus = Schema.Schema.Type<typeof AgentRunStatusSchema>

export const AgentStopReasonSchema = Schema.Union([
  Schema.Literal('schema_satisfied').annotate({ description: 'The agent finished the task.' }),
  Schema.Literal('budget_reached').annotate({
    description: 'The run reached `budget.maxCostDollars`.',
  }),
  Schema.Literal('time_limit_reached').annotate({
    description: 'The run reached `budget.maxDurationSeconds`.',
  }),
  Schema.Literal('iteration_limit_reached').annotate({
    description: 'The run reached its maximum number of agent steps.',
  }),
  Schema.Literal('token_limit_reached').annotate({
    description: 'The run reached its limit on model tokens.',
  }),
  Schema.Literal('stopped').annotate({ description: 'You stopped the run.' }),
  Schema.Literal('error').annotate({ description: 'The run failed.' }),
  Schema.Literal('cancelled').annotate({ description: 'The run was cancelled.' }),
  Schema.String,
])

export type AgentStopReason = Schema.Schema.Type<typeof AgentStopReasonSchema>

export const AgentDataSourceOutputSchema = Schema.StructWithRest(
  Schema.Struct({
    provider: AgentDataSourceProviderSchema.annotate({
      description:
        'Exa Connect data provider to enable for the run. All provider tools are available by default.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['provider'].includes(key))))

export type AgentDataSourceOutput = Schema.Schema.Type<typeof AgentDataSourceOutputSchema>

export const AgentBudgetOutputSchema = Schema.StructWithRest(
  Schema.Struct({
    maxCostDollars: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Maximum amount this run can spend in US dollars. Accepts $1–$100 and applies only to `auto` and `ultra`; when omitted, the default cap is $5 for `auto` and $20 for `ultra`.',
      }),
    ),
    maxDurationSeconds: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Soft wall-clock ceiling for the run in seconds. Accepts 300–10,800 (5 minutes to 3 hours) and applies only to `ultra`. As the run approaches the limit, the agent stops starting new work and returns what it has found with `stopReason: "time_limit_reached"`.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['maxCostDollars', 'maxDurationSeconds'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Optional per-run spending and duration limits for the metered `auto` and `ultra` efforts. Runs that finish early may cost less than the limit.',
  })

export type AgentBudgetOutput = Schema.Schema.Type<typeof AgentBudgetOutputSchema>

export const AgentRunRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    query: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Natural-language question or instructions for the request.' }),
    ),
    systemPrompt: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Additional instructions that guide generated output or agent behavior. Use this for source preferences, novelty constraints, duplication constraints, or other behavior guidance.',
      }),
    ),
    effort: Schema.optionalKey(AgentEffortSchema),
    input: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Record(Schema.String, JsonValueSchema).annotate({
                description: 'A JSON object record.',
              }),
            ).annotate({ description: 'Records the agent should process or enrich.' }),
          ),
          exclusion: Schema.optionalKey(
            Schema.Array(
              Schema.Record(Schema.String, JsonValueSchema).annotate({
                description: 'A JSON object record.',
              }),
            ).annotate({ description: 'Records or entities the agent should avoid returning.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['data', 'exclusion'].includes(key)),
        ),
      ),
    ),
    outputSchema: Schema.optionalKey(
      Schema.Union([
        Schema.Record(Schema.String, JsonValueSchema).annotate({
          description:
            'JSON Schema for validated structured output in `output.structured`. Fields unsupported by evidence may be returned as `null`. Supports draft-07, 2019-09, and 2020-12 via `$schema`.',
        }),
        Schema.Null,
      ]),
    ),
    previousRunId: Schema.optionalKey(AgentRunIdSchema),
    metadata: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'Caller-provided key-value metadata for your own tracking.',
      }),
    ),
    dataSources: Schema.optionalKey(
      Schema.Array(AgentDataSourceOutputSchema).annotate({
        description: 'Exa Connect data providers configured for the run.',
      }),
    ),
    budget: Schema.optionalKey(AgentBudgetOutputSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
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
          ].includes(key) || Schema.is(Schema.toEncoded(JsonValueSchema))(value),
      ),
    ),
  )
  .annotate({ description: 'Canonicalized request fields stored with the run.' })

export type AgentRunRequest = Schema.Schema.Type<typeof AgentRunRequestSchema>

export const AgentCitationSchema = Schema.StructWithRest(
  Schema.Struct({
    url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Source URL.',
    }),
    title: Schema.optionalKey(Schema.String.annotate({ description: 'Source title.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['url', 'title'].includes(key))),
)

export type AgentCitation = Schema.Schema.Type<typeof AgentCitationSchema>

export const AgentGroundingSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.String.annotate({ description: 'Output field the citations support.' }),
    citations: Schema.Array(AgentCitationSchema),
    confidence: Schema.optionalKey(
      Schema.Union([
        Schema.Literals(['low', 'medium', 'high']).annotate({
          description: 'Model-reported reliability for this field.',
        }),
        Schema.Null,
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'citations', 'confidence'].includes(key)),
  ),
)

export type AgentGrounding = Schema.Schema.Type<typeof AgentGroundingSchema>

export const AgentRunOutputSchema = Schema.StructWithRest(
  Schema.Struct({
    text: Schema.String.annotate({ description: 'Natural-language answer or summary.' }),
    structured: Schema.Union([JsonValueSchema, Schema.Null]).annotate({
      description:
        'JSON shaped by `outputSchema`; fields unsupported by evidence may be `null`. `null` when no schema was provided.',
    }),
    grounding: Schema.Array(AgentGroundingSchema).annotate({
      description: 'Field-level citations emitted by the run.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['text', 'structured', 'grounding'].includes(key)),
  ),
)

export type AgentRunOutput = Schema.Schema.Type<typeof AgentRunOutputSchema>

export const AgentDataSourceUsageSchema = Schema.Record(
  Schema.String,
  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
).annotate({
  description:
    'Per-provider tool call counts for Exa Connect data sources used during the run. Keys are provider names (e.g. `fiber`, `similarweb`). Only providers with non-zero usage are included.',
})

export type AgentDataSourceUsage = Schema.Schema.Type<typeof AgentDataSourceUsageSchema>

export const AgentUsageSchema = Schema.StructWithRest(
  Schema.Struct({
    agentComputeUnits: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
    searches: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
    emails: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
    phoneNumbers: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
    dataSources: Schema.optionalKey(AgentDataSourceUsageSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['agentComputeUnits', 'searches', 'emails', 'phoneNumbers', 'dataSources'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      "Billed usage for the run. When an `auto` or `ultra` run's metered cost exceeds `budget.maxCostDollars`, the run is billed the budget and each quantity except `dataSources` is scaled down in proportion, so quantities can be fractional.",
  })

export type AgentUsage = Schema.Schema.Type<typeof AgentUsageSchema>

export const AgentDataSourceCostSchema = Schema.Record(
  Schema.String,
  Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
).annotate({
  description:
    'Per-provider cost in dollars for Exa Connect data sources used during the run. Keys are provider names (e.g. `fiber`, `similarweb`). Only providers with non-zero usage are included.',
})

export type AgentDataSourceCost = Schema.Schema.Type<typeof AgentDataSourceCostSchema>

export const AgentCostDollarsSchema = Schema.StructWithRest(
  Schema.Struct({
    total: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
    agentCompute: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
    search: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
    emails: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
    phoneNumbers: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
    dataSources: Schema.optionalKey(AgentDataSourceCostSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['total', 'agentCompute', 'search', 'emails', 'phoneNumbers', 'dataSources'].includes(key),
    ),
  ),
)

export type AgentCostDollars = Schema.Schema.Type<typeof AgentCostDollarsSchema>

export const AgentRunSchema = Schema.StructWithRest(
  Schema.Struct({
    id: AgentRunIdSchema,
    object: Schema.Literal('agent_run'),
    status: AgentRunStatusSchema,
    stopReason: Schema.Union([AgentStopReasonSchema, Schema.Null]).annotate({
      description:
        'Why the run stopped. `null` while the run is queued or running. Every reason except `error` and `cancelled` means the run completed and returned what it found. Clients should accept values not listed here.',
    }),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the run was created' }),
    completedAt: Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Schema.Null,
    ]),
    request: Schema.Union([AgentRunRequestSchema, Schema.Null]),
    output: AgentRunOutputSchema,
    usage: AgentUsageSchema,
    costDollars: AgentCostDollarsSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'object',
        'status',
        'stopReason',
        'createdAt',
        'completedAt',
        'request',
        'output',
        'usage',
        'costDollars',
      ].includes(key),
    ),
  ),
)

export type AgentRun = Schema.Schema.Type<typeof AgentRunSchema>

export const AgentErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.Literals([
      'INVALID_REQUEST',
      'AUTHENTICATION_ERROR',
      'RATE_LIMIT_ERROR',
      'NOT_FOUND',
      'SERVER_ERROR',
    ]),
    code: Schema.Literals([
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
    message: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['type', 'code', 'message'].includes(key) ||
        Schema.is(Schema.toEncoded(JsonValueSchema))(value),
    ),
  ),
)

export type AgentError = Schema.Schema.Type<typeof AgentErrorSchema>

export const AgentErrorResponseSchema = Schema.StructWithRest(
  Schema.Struct({ error: AgentErrorSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['error'].includes(key))))

export type AgentErrorResponse = Schema.Schema.Type<typeof AgentErrorResponseSchema>

export const AgentRunListSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('list'),
    data: Schema.Array(AgentRunSchema),
    hasMore: Schema.Boolean.annotate({ description: 'Whether there are more results' }),
    nextCursor: Schema.Union([AgentRunIdSchema, Schema.Null]),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['object', 'data', 'hasMore', 'nextCursor'].includes(key)),
  ),
)

export type AgentRunList = Schema.Schema.Type<typeof AgentRunListSchema>

export const DeleteAgentRunResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: AgentRunIdSchema,
    object: Schema.Literal('agent_run.deleted'),
    deleted: Schema.Literal(true),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'object', 'deleted'].includes(key)),
  ),
)

export type DeleteAgentRunResponse = Schema.Schema.Type<typeof DeleteAgentRunResponseSchema>

export const AgentRunEventSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'Event ID within the run.' }),
    event: Schema.Literals([
      'agent_run.created',
      'agent_run.started',
      'agent_run.completed',
      'agent_run.failed',
      'agent_run.cancelled',
    ]),
    data: JsonValueSchema,
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the event was created' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'event', 'data', 'createdAt'].includes(key)),
  ),
)

export type AgentRunEvent = Schema.Schema.Type<typeof AgentRunEventSchema>

export const AgentRunEventListSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('list'),
    data: Schema.Array(AgentRunEventSchema),
    hasMore: Schema.Boolean.annotate({ description: 'Whether there are more results' }),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['object', 'data', 'hasMore', 'nextCursor'].includes(key)),
  ),
)

export type AgentRunEventList = Schema.Schema.Type<typeof AgentRunEventListSchema>

export const BatchStatusSchema = Schema.Literals([
  'in_progress',
  'completed',
  'cancelling',
  'cancelled',
  'expired',
]).annotate({ description: 'Lifecycle status of the batch.' })

export type BatchStatus = Schema.Schema.Type<typeof BatchStatusSchema>

export const BatchRequestCountsSchema = Schema.StructWithRest(
  Schema.Struct({
    total: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Total requests in the batch.',
    }),
    completed: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Requests that have completed successfully.',
    }),
    failed: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Requests that have failed.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['total', 'completed', 'failed'].includes(key)),
  ),
)

export type BatchRequestCounts = Schema.Schema.Type<typeof BatchRequestCountsSchema>

export const BatchSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'Batch ID. New batch IDs are returned with the `batch_` prefix.',
    }),
    object: Schema.Literal('batch').annotate({ description: 'The object type, always `batch`.' }),
    status: BatchStatusSchema,
    requestCounts: BatchRequestCountsSchema,
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the batch was created.' }),
    expiresAt: Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Schema.Null,
    ]).annotate({ description: 'When the batch expires, or `null` if it does not expire.' }),
    endedAt: Schema.Union([
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      Schema.Null,
    ]).annotate({
      description: 'When the batch reached a terminal status, or `null` while it is still running.',
    }),
    resultsUrl: Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'Short-lived download URL for the batch results file (JSONL), or `null` until the batch completes. Fetch it directly, without an API key. Retrieve the batch again for a fresh URL after it expires.',
    }),
    metadata: Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Caller-provided key-value metadata for your own tracking.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'object',
        'status',
        'requestCounts',
        'createdAt',
        'expiresAt',
        'endedAt',
        'resultsUrl',
        'metadata',
      ].includes(key),
    ),
  ),
)

export type Batch = Schema.Schema.Type<typeof BatchSchema>

export const BatchListSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('list').annotate({ description: 'The object type, always `list`.' }),
    data: Schema.Array(BatchSchema).annotate({ description: 'The page of batches, newest first.' }),
    hasMore: Schema.Boolean.annotate({ description: 'Whether there are more results' }),
    nextCursor: Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'Cursor for the next page',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['object', 'data', 'hasMore', 'nextCursor'].includes(key)),
  ),
)

export type BatchList = Schema.Schema.Type<typeof BatchListSchema>

export const DeletedBatchSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({ description: 'ID of the deleted batch.' }),
    object: Schema.Literal('batch.deleted').annotate({
      description: 'The object type, always `batch.deleted`.',
    }),
    deleted: Schema.Literal(true).annotate({
      description: 'Always `true` for a successful delete.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'object', 'deleted'].includes(key)),
  ),
)

export type DeletedBatch = Schema.Schema.Type<typeof DeletedBatchSchema>

export const WebsetsTeamInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    object: Schema.Literal('team').annotate({ description: 'The object type, always `"team"`.' }),
    id: Schema.String.annotate({ description: 'Unique identifier for the team.' }),
    name: Schema.String.annotate({ description: 'Name of the team.' }),
    concurrency: Schema.StructWithRest(
      Schema.Struct({
        active: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of requests currently being processed.',
        }),
        queued: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of requests currently queued.',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['active', 'queued'].includes(key)),
        ),
      )
      .annotate({ description: 'Current concurrency usage.' }),
    limits: Schema.StructWithRest(
      Schema.Struct({
        maxConcurrent: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
          description: 'Maximum number of concurrent requests allowed. Null means unlimited.',
        }),
        maxQueued: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
          description: 'Maximum number of queued requests allowed. Null means unlimited.',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['maxConcurrent', 'maxQueued'].includes(key)),
        ),
      )
      .annotate({ description: 'Concurrency limits for the team.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['object', 'id', 'name', 'concurrency', 'limits'].includes(key),
    ),
  ),
)

export type WebsetsTeamInfo = Schema.Schema.Type<typeof WebsetsTeamInfoSchema>

export const AnswerStreamCitationsChunkOutputSchema = Schema.StructWithRest(
  Schema.Struct({
    citations: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          title: Schema.String.annotate({ description: 'The title of the search result.' }),
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'The URL of the search result.',
          }),
          publishedDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
            }),
          ),
          author: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'If available, the author of the content.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The temporary ID for the document. Useful for the /contents endpoint.',
            }),
          ),
          image: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'The URL of an image associated with the search result, if available.',
            }),
          ),
          favicon: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: "The URL of the favicon for the search result's domain.",
            }),
          ),
          text: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The full text content of each source. Only present when text contents are requested.',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['title', 'url', 'publishedDate', 'author', 'id', 'image', 'favicon', 'text'].includes(
              key,
            ),
          ),
        ),
      ),
    ).annotate({ description: 'Search results cited by the final streamed answer.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['citations'].includes(key))),
)

export type AnswerStreamCitationsChunkOutput = Schema.Schema.Type<
  typeof AnswerStreamCitationsChunkOutputSchema
>

export const AnswerStreamCostChunkOutputSchema = Schema.StructWithRest(
  Schema.Struct({
    costDollars: CostDollarsOutputSchema,
    requestId: Schema.optionalKey(
      Schema.String.annotate({ description: 'Unique identifier for the request.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['costDollars', 'requestId'].includes(key)),
  ),
)

export type AnswerStreamCostChunkOutput = Schema.Schema.Type<
  typeof AnswerStreamCostChunkOutputSchema
>

export const AnswerStreamErrorChunkOutputSchema = Schema.StructWithRest(
  Schema.Struct({
    tag: Schema.Literal('ERROR'),
    payload: Schema.StructWithRest(
      Schema.Struct({
        error: Schema.StructWithRest(
          Schema.Struct({ code: Schema.Number.check(Schema.isInt()), message: Schema.String }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['code', 'message'].includes(key)),
          ),
        ),
        requestId: Schema.optionalKey(
          Schema.String.annotate({ description: 'Unique identifier for the request.' }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['error', 'requestId'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['tag', 'payload'].includes(key))),
)

export type AnswerStreamErrorChunkOutput = Schema.Schema.Type<
  typeof AnswerStreamErrorChunkOutputSchema
>

export const AnswerStreamChunkSchema = Schema.Union([
  AnswerStreamTextDeltaChunkSchema,
  AnswerStreamCitationsChunkOutputSchema,
  AnswerStreamCostChunkOutputSchema,
  AnswerStreamErrorChunkOutputSchema,
]).annotate({
  description:
    'Schema for each JSON payload emitted in an `/answer` server-sent event stream. Each event is emitted as `data: <json>`.',
})

export type AnswerStreamChunk = Schema.Schema.Type<typeof AnswerStreamChunkSchema>

export const SearchStreamTextDeltaChunkOutputSchema = Schema.StructWithRest(
  Schema.Struct({
    requestId: Schema.optionalKey(
      Schema.String.annotate({ description: 'Unique identifier for the request.' }),
    ),
    type: Schema.Literal('text-delta'),
    delta: Schema.String,
    choices: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            index: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            delta: Schema.StructWithRest(
              Schema.Struct({
                role: Schema.optionalKey(Schema.Literal('assistant')),
                content: Schema.optionalKey(Schema.String),
                citations: Schema.optionalKey(
                  Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        url: Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ).annotate({ description: 'Source URL.' }),
                        title: Schema.String.annotate({ description: 'Source title.' }),
                        id: Schema.String,
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['url', 'title', 'id'].includes(key)),
                      ),
                    ),
                  ),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['role', 'content', 'citations'].includes(key)),
              ),
            ),
            finish_reason: Schema.Union([Schema.Literal('stop'), Schema.Null]),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['index', 'delta', 'finish_reason'].includes(key)),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['requestId', 'type', 'delta', 'choices'].includes(key)),
  ),
)

export type SearchStreamTextDeltaChunkOutput = Schema.Schema.Type<
  typeof SearchStreamTextDeltaChunkOutputSchema
>

export const SearchStreamGroundingChunkOutputSchema = Schema.StructWithRest(
  Schema.Struct({
    requestId: Schema.optionalKey(
      Schema.String.annotate({ description: 'Unique identifier for the request.' }),
    ),
    type: Schema.Literal('grounding'),
    grounding: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          field: Schema.String.annotate({
            description:
              'Field path in output.content, for example content or companies[0].funding.',
          }),
          citations: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                url: Schema.String.check(
                  Schema.makeFilter((input) => URL.canParse(input)),
                ).annotate({ description: 'Source URL.' }),
                title: Schema.String.annotate({ description: 'Source title.' }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['url', 'title'].includes(key)),
              ),
            ),
          ).annotate({ description: 'Sources supporting this output field.' }),
          confidence: Schema.Literals(['low', 'medium', 'high']).annotate({
            description: 'Model-reported reliability for this field.',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['field', 'citations', 'confidence'].includes(key)),
        ),
      ),
    ).annotate({ description: 'Field-level grounding for synthesized output.' }),
    citations: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'Source URL.',
            }),
            title: Schema.String.annotate({ description: 'Source title.' }),
            id: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['url', 'title', 'id'].includes(key)),
          ),
        ),
      ),
    ),
    choices: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            index: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            delta: Schema.StructWithRest(
              Schema.Struct({
                role: Schema.optionalKey(Schema.Literal('assistant')),
                content: Schema.optionalKey(Schema.String),
                citations: Schema.optionalKey(
                  Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        url: Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ).annotate({ description: 'Source URL.' }),
                        title: Schema.String.annotate({ description: 'Source title.' }),
                        id: Schema.String,
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['url', 'title', 'id'].includes(key)),
                      ),
                    ),
                  ),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['role', 'content', 'citations'].includes(key)),
              ),
            ),
            finish_reason: Schema.Union([Schema.Literal('stop'), Schema.Null]),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['index', 'delta', 'finish_reason'].includes(key)),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['requestId', 'type', 'grounding', 'citations', 'choices'].includes(key),
    ),
  ),
)

export type SearchStreamGroundingChunkOutput = Schema.Schema.Type<
  typeof SearchStreamGroundingChunkOutputSchema
>

export const SearchStreamResultsChunkOutputSchema = Schema.StructWithRest(
  Schema.Struct({
    requestId: Schema.optionalKey(
      Schema.String.annotate({ description: 'Unique identifier for the request.' }),
    ),
    type: Schema.Literal('results'),
    results: Schema.Array(SearchResultOutputSchema),
    warnings: Schema.optionalKey(
      Schema.Array(SearchWarningOutputSchema).annotate({
        description:
          'Warnings about the request, such as a field that has no effect. Log them; do not pass them to a model. Omitted when there are none.',
      }),
    ),
    notices: Schema.optionalKey(
      Schema.Array(SearchNoticeOutputSchema).annotate({
        description:
          'Notices about how the results were produced. Pass them to your model with the results. Omitted when there are none.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['requestId', 'type', 'results', 'warnings', 'notices'].includes(key),
    ),
  ),
)

export type SearchStreamResultsChunkOutput = Schema.Schema.Type<
  typeof SearchStreamResultsChunkOutputSchema
>

export const SearchStreamResetChunkOutputSchema = Schema.StructWithRest(
  Schema.Struct({
    requestId: Schema.optionalKey(
      Schema.String.annotate({ description: 'Unique identifier for the request.' }),
    ),
    type: Schema.Literal('stream-reset'),
    streamReset: Schema.Literal(true),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['requestId', 'type', 'streamReset'].includes(key)),
  ),
)

export type SearchStreamResetChunkOutput = Schema.Schema.Type<
  typeof SearchStreamResetChunkOutputSchema
>

export const SearchStreamDoneChunkOutputSchema = Schema.StructWithRest(
  Schema.Struct({
    requestId: Schema.optionalKey(
      Schema.String.annotate({ description: 'Unique identifier for the request.' }),
    ),
    type: Schema.Literal('done'),
    output: Schema.Union([SearchSynthesisOutputOutputSchema, Schema.Null]),
    searchTime: Schema.Number.annotate({
      description:
        'Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency.',
    }),
    costDollars: Schema.optionalKey(CostDollarsOutputSchema),
    choices: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            index: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            delta: Schema.StructWithRest(
              Schema.Struct({
                role: Schema.optionalKey(Schema.Literal('assistant')),
                content: Schema.optionalKey(Schema.String),
                citations: Schema.optionalKey(
                  Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        url: Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ).annotate({ description: 'Source URL.' }),
                        title: Schema.String.annotate({ description: 'Source title.' }),
                        id: Schema.String,
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['url', 'title', 'id'].includes(key)),
                      ),
                    ),
                  ),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['role', 'content', 'citations'].includes(key)),
              ),
            ),
            finish_reason: Schema.Union([Schema.Literal('stop'), Schema.Null]),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['index', 'delta', 'finish_reason'].includes(key)),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['requestId', 'type', 'output', 'searchTime', 'costDollars', 'choices'].includes(key),
    ),
  ),
)

export type SearchStreamDoneChunkOutput = Schema.Schema.Type<
  typeof SearchStreamDoneChunkOutputSchema
>

export const SearchStreamErrorChunkOutputSchema = Schema.StructWithRest(
  Schema.Struct({
    requestId: Schema.optionalKey(
      Schema.String.annotate({ description: 'Unique identifier for the request.' }),
    ),
    type: Schema.Literal('error'),
    error: Schema.StructWithRest(Schema.Struct({ message: Schema.String }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['requestId', 'type', 'error'].includes(key)),
  ),
)

export type SearchStreamErrorChunkOutput = Schema.Schema.Type<
  typeof SearchStreamErrorChunkOutputSchema
>

export const SearchStreamChunkSchema = Schema.Union([
  (() => {
    const M0 = SearchStreamTextDeltaChunkOutputSchema
    const M1 = Schema.Struct({ type: Schema.Literal('text-delta') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SearchStreamGroundingChunkOutputSchema
    const M1 = Schema.Struct({ type: Schema.Literal('grounding') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SearchStreamResultsChunkOutputSchema
    const M1 = Schema.Struct({ type: Schema.Literal('results') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SearchStreamResetChunkOutputSchema
    const M1 = Schema.Struct({ type: Schema.Literal('stream-reset') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SearchStreamDoneChunkOutputSchema
    const M1 = Schema.Struct({ type: Schema.Literal('done') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SearchStreamErrorChunkOutputSchema
    const M1 = Schema.Struct({ type: Schema.Literal('error') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({
  description:
    'Schema for each JSON payload emitted in a `/search` server-sent event stream. Each event is emitted as `data: <json>` and the stream terminates with `data: [DONE]`, which is not represented by this JSON schema.',
})

export type SearchStreamChunk = Schema.Schema.Type<typeof SearchStreamChunkSchema>

export const CompanyEntitySchema = Schema.Struct({
  type: Schema.Literal('company').pipe(Schema.withDecodingDefault(Effect.succeed('company'))),
})

export type CompanyEntity = Schema.Schema.Type<typeof CompanyEntitySchema>

export const PersonEntitySchema = Schema.Struct({
  type: Schema.Literal('person').pipe(Schema.withDecodingDefault(Effect.succeed('person'))),
})

export type PersonEntity = Schema.Schema.Type<typeof PersonEntitySchema>

export const ArticleEntitySchema = Schema.Struct({
  type: Schema.Literal('article').pipe(Schema.withDecodingDefault(Effect.succeed('article'))),
})

export type ArticleEntity = Schema.Schema.Type<typeof ArticleEntitySchema>

export const ResearchPaperEntitySchema = Schema.Struct({
  type: Schema.Literal('research_paper').pipe(
    Schema.withDecodingDefault(Effect.succeed('research_paper')),
  ),
})

export type ResearchPaperEntity = Schema.Schema.Type<typeof ResearchPaperEntitySchema>

export const CustomEntitySchema = Schema.Struct({
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ),
  type: Schema.Literal('custom').pipe(Schema.withDecodingDefault(Effect.succeed('custom'))),
})

export type CustomEntity = Schema.Schema.Type<typeof CustomEntitySchema>

export const EntitySchema = Schema.Union([
  CompanyEntitySchema,
  PersonEntitySchema,
  ArticleEntitySchema,
  ResearchPaperEntitySchema,
  CustomEntitySchema,
])

export type Entity = Schema.Schema.Type<typeof EntitySchema>

export const CreateCriterionParametersSchema = Schema.Struct({
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 1000, {
      expected: 'a string of at most 1000 characters',
    }),
  ).annotate({ description: 'The description of the criterion' }),
})

export type CreateCriterionParameters = Schema.Schema.Type<typeof CreateCriterionParametersSchema>

export const WebsetEnrichmentFormatSchema = Schema.Literals([
  'text',
  'date',
  'number',
  'options',
  'email',
  'phone',
  'url',
])

export type WebsetEnrichmentFormat = Schema.Schema.Type<typeof WebsetEnrichmentFormatSchema>

export const CreateEnrichmentParametersSchema = Schema.Struct({
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 5000, {
      expected: 'a string of at most 5000 characters',
    }),
  ).annotate({
    description:
      'Provide a description of the enrichment task you want to perform to each Webset Item.',
  }),
  format: Schema.optionalKey(
    WebsetEnrichmentFormatSchema.annotate({
      description:
        'Format of the enrichment response.\n\nWe automatically select the best format based on the description. If you want to explicitly specify the format, you can do so here.',
    }),
  ),
  options: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({ label: Schema.String.annotate({ description: 'The label of the option' }) }),
    )
      .check(Schema.isMinLength(1), Schema.isMaxLength(150))
      .annotate({
        description:
          'When the format is options, the different options for the enrichment agent to choose from.',
      }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ),
    ).annotate({ description: 'Set of key-value pairs you want to associate with this object.' }),
  ),
})

export type CreateEnrichmentParameters = Schema.Schema.Type<typeof CreateEnrichmentParametersSchema>

export const CreateWebsetParametersSchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ).annotate({
      description:
        'Optional name that appears anywhere the Webset is displayed. Leave empty to have Exa generate one automatically.',
      jsonSchemaExamples: ['Leading climate tech startups'],
    }),
  ),
  search: Schema.Struct({
    query: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 5000, {
        expected: 'a string of at most 5000 characters',
      }),
    ).annotate({
      description:
        'Natural language search query describing what you are looking for.\n\nBe specific and descriptive about your requirements, characteristics, and any constraints that help narrow down the results.\n\nAny URLs provided will be crawled and used as additional context for the search.',
      jsonSchemaExamples: [
        'Marketing agencies based in the US, that focus on consumer products.',
        'AI startups in Europe that raised Series A funding in 2024',
        'SaaS companies with 50-200 employees in the fintech space',
      ],
    }),
    count: Schema.Number.check(Schema.isGreaterThanOrEqualTo(1))
      .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
      .annotate({
        description:
          'Number of Items the Webset will attempt to find.\n\nThe actual number of Items found may be less than this number depending on the search complexity.',
      }),
    entity: Schema.optionalKey(
      EntitySchema.annotate({
        description: 'Entity the Webset returns results for. Detected from the query when omitted.',
      }),
    ),
    criteria: Schema.optionalKey(
      Schema.Array(CreateCriterionParametersSchema)
        .check(Schema.isMinLength(1), Schema.isMaxLength(5))
        .annotate({
          description:
            'Criteria every Item is evaluated against. Generated from the query when omitted.',
        }),
    ),
    maxPeoplePerCompany: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Optional soft cap for people searches. When set, the search will try to include at most this many matching people from the same current employer company.',
      }),
    ),
    recall: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether to estimate how many relevant results exist for this search. The estimate is returned in the search's `recall` field.",
      }),
    ),
    exclude: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          source: Schema.Literals(['import', 'webset']),
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'The ID of the source to exclude.' }),
        }),
      ).annotate({
        description: "Imports or Websets whose items are left out of this search's results.",
      }),
    ),
    scope: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          source: Schema.Literals(['import', 'webset']),
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'The ID of the source to search.' }),
          relationship: Schema.optionalKey(
            Schema.Struct({
              definition: Schema.String.annotate({
                description:
                  'What the relationship of the entities you hope to find is relative to the entities contained in the provided source.',
              }),
              limit: Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(10),
              ),
            }),
          ),
        }),
      ).annotate({
        description:
          'Limit the search to specific sources (existing imports or websets). Any results found within these sources matching the search criteria will be included in the Webset.',
      }),
    ),
  }).annotate({ description: 'Create initial search for the Webset.' }),
  import: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        source: Schema.Literals(['import', 'webset']),
        id: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ description: 'The ID of the source to import.' }),
        evaluate: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'When true, items from this import will be evaluated against the search criteria. Requires a search to be provided.',
          }),
        ),
      }),
    ).annotate({ description: 'Import data from existing Websets and Imports into this Webset.' }),
  ),
  enrichments: Schema.optionalKey(
    Schema.Array(CreateEnrichmentParametersSchema).annotate({
      description: 'Enrichments that extract additional data from each Item added to the Webset.',
    }),
  ),
  exclude: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        source: Schema.Literals(['import', 'webset']),
        id: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ description: 'The ID of the source to exclude.' }),
      }),
    ).annotate({
      description:
        'Global exclusion sources (existing imports or websets) that apply to all operations within this Webset. Any results found within these sources will be omitted across all search and import operations.',
    }),
  ),
  externalId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({
      description:
        'The external identifier for the webset.\n\nYou can use this to reference the Webset by your own internal identifiers.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ),
    ).annotate({ description: 'Set of key-value pairs you want to associate with this object.' }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      search: {
        query: 'Marketing agencies based in the US, that focus on consumer products.',
        count: 10,
      },
    },
  ],
})

export type CreateWebsetParameters = Schema.Schema.Type<typeof CreateWebsetParametersSchema>

export const UpdateWebsetRequestSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.NullOr(
      Schema.Record(
        Schema.String,
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ),
    ).annotate({ description: 'Set of key-value pairs you want to associate with this object.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description: 'Optional name that appears anywhere the Webset is displayed.',
      jsonSchemaExamples: ['Leading climate tech startups'],
    }),
  ),
})

export type UpdateWebsetRequest = Schema.Schema.Type<typeof UpdateWebsetRequestSchema>

export const WebsetSearchBehaviorSchema = Schema.Literals(['override', 'append'])

export type WebsetSearchBehavior = Schema.Schema.Type<typeof WebsetSearchBehaviorSchema>

export const CreateWebsetSearchParametersSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
    description:
      'Number of Items the Search will attempt to find.\n\nThe actual number of Items found may be less than this number depending on the query complexity.',
  }),
  query: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 5000, {
      expected: 'a string of at most 5000 characters',
    }),
  ).annotate({
    description:
      'Natural language search query describing what you are looking for.\n\nBe specific and descriptive about your requirements, characteristics, and any constraints that help narrow down the results.\n\nAny URLs provided will be crawled and used as additional context for the search.',
    jsonSchemaExamples: [
      'Marketing agencies based in the US, that focus on consumer products. Get brands worked with and city',
      'AI startups in Europe that raised Series A funding in 2024',
      'SaaS companies with 50-200 employees in the fintech space',
    ],
  }),
  entity: Schema.optionalKey(
    EntitySchema.annotate({
      description: 'Entity the search returns results for. Detected from the query when omitted.',
    }),
  ),
  criteria: Schema.optionalKey(
    Schema.Array(CreateCriterionParametersSchema)
      .check(Schema.isMinLength(1), Schema.isMaxLength(5))
      .annotate({
        description:
          'Criteria every Item is evaluated against. Generated from the query when omitted.',
      }),
  ),
  maxPeoplePerCompany: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'Optional soft cap for people searches. When set, the search will try to include at most this many matching people from the same current employer company.',
    }),
  ),
  exclude: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        source: Schema.Literals(['import', 'webset']),
        id: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ description: 'The ID of the source to exclude.' }),
      }),
    ).annotate({
      description: "Imports or Websets whose items are left out of this search's results.",
    }),
  ),
  scope: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        source: Schema.Literals(['import', 'webset']),
        id: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ description: 'The ID of the source to search.' }),
        relationship: Schema.optionalKey(
          Schema.Struct({
            definition: Schema.String.annotate({
              description:
                'What the relationship of the entities you hope to find is relative to the entities contained in the provided source.',
            }),
            limit: Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(10),
            ),
          }),
        ),
      }),
    ).annotate({
      description:
        'Limit the search to specific sources (existing imports). Any results found within these sources matching the search criteria will be included in the Webset.',
    }),
  ),
  recall: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to estimate how many relevant results exist for this search. The estimate is returned in the search's `recall` field.",
    }),
  ),
  behavior: WebsetSearchBehaviorSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('override')),
  ).annotate({
    description:
      'How this search interacts with existing items in the Webset:\n\n- **override**: Replace existing items and evaluate all items against new criteria\n- **append**: Add new items to existing ones, keeping items that match the new criteria',
  }),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ),
    ).annotate({ description: 'Set of key-value pairs you want to associate with this object.' }),
  ),
})

export type CreateWebsetSearchParameters = Schema.Schema.Type<
  typeof CreateWebsetSearchParametersSchema
>

export const UpdateEnrichmentParametersSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 5000, {
        expected: 'a string of at most 5000 characters',
      }),
    ).annotate({
      description:
        'Provide a description of the enrichment task you want to perform to each Webset Item.',
    }),
  ),
  format: Schema.optionalKey(
    WebsetEnrichmentFormatSchema.annotate({
      description:
        'Format of the enrichment response.\n\nWe automatically select the best format based on the description. If you want to explicitly specify the format, you can do so here.',
    }),
  ),
  options: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({ label: Schema.String.annotate({ description: 'The label of the option' }) }),
    )
      .check(Schema.isMinLength(1), Schema.isMaxLength(150))
      .annotate({
        description:
          'When the format is options, the different options for the enrichment agent to choose from.',
      }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(
      Schema.Record(
        Schema.String,
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ),
    ).annotate({ description: 'Set of key-value pairs you want to associate with this object.' }),
  ),
})

export type UpdateEnrichmentParameters = Schema.Schema.Type<typeof UpdateEnrichmentParametersSchema>

export const PreviewWebsetParametersSchema = Schema.Struct({
  search: Schema.Struct({
    query: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 5000, {
        expected: 'a string of at most 5000 characters',
      }),
    ).annotate({
      description:
        'Natural language search query describing what you are looking for.\n\nBe specific and descriptive about your requirements, characteristics, and any constraints that help narrow down the results.',
      jsonSchemaExamples: [
        'Marketing agencies based in the US, that focus on consumer products. Get brands worked with and city',
        'AI startups in Europe that raised Series A funding in 2024',
        'SaaS companies with 50-200 employees in the fintech space',
      ],
    }),
    entity: Schema.optionalKey(
      EntitySchema.annotate({
        description: 'Entity to search for. Detected from the query when omitted.',
      }),
    ),
    count: Schema.Number.check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(10))
      .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
      .annotate({
        description: 'When query parameter search=true, the number of preview items to return.',
      }),
  }),
})

export type PreviewWebsetParameters = Schema.Schema.Type<typeof PreviewWebsetParametersSchema>

export const MonitorCadenceSchema = Schema.Struct({
  cron: Schema.String.annotate({
    description:
      'Cron expression for monitor cadence (must be a valid Unix cron with 5 fields). The schedule must trigger at most once per day.',
  }),
  timezone: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Etc/UTC'))).annotate({
    description: 'IANA timezone (e.g., "America/New_York")',
  }),
})

export type MonitorCadence = Schema.Schema.Type<typeof MonitorCadenceSchema>

export const MonitorBehaviorSchema = Schema.Struct({
  config: Schema.Struct({
    query: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 10000, {
          expected: 'a string of at most 10000 characters',
        }),
      ).annotate({
        description: 'The query to search for. By default, the query from the last search is used.',
      }),
    ),
    criteria: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          description: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ),
        }),
      )
        .check(Schema.isMaxLength(5))
        .annotate({
          description:
            'The criteria to search for. By default, the criteria from the last search is used.',
        }),
    ),
    entity: Schema.optionalKey(
      EntitySchema.annotate({
        description:
          'The entity to search for. By default, the entity from the last search/import is used.',
      }),
    ),
    count: Schema.Number.check(Schema.isGreaterThan(0)).annotate({
      description: 'The maximum number of results to find',
    }),
    behavior: WebsetSearchBehaviorSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('append')),
    ).annotate({ description: 'The behaviour of the Search when it is added to a Webset.' }),
  }).annotate({ description: 'Search parameters for each Monitor run.' }),
  type: Schema.Literal('search')
    .pipe(Schema.withDecodingDefault(Effect.succeed('search')))
    .annotate({
      description: 'Configure the Monitor to find new Items matching your search criteria',
    }),
})

export type MonitorBehavior = Schema.Schema.Type<typeof MonitorBehaviorSchema>

export const CreateMonitorParametersSchema = Schema.Struct({
  websetId: Schema.String.annotate({ description: 'The id of the Webset' }),
  cadence: MonitorCadenceSchema.annotate({ description: 'How often the monitor will run' }),
  behavior: MonitorBehaviorSchema.annotate({
    description: 'Behavior to perform when monitor runs',
  }),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type CreateMonitorParameters = Schema.Schema.Type<typeof CreateMonitorParametersSchema>

export const UpdateMonitorSchema = Schema.Struct({
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  status: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description: 'The status of the monitor.',
    }),
  ),
  cadence: Schema.optionalKey(MonitorCadenceSchema),
  behavior: Schema.optionalKey(MonitorBehaviorSchema),
})

export type UpdateMonitor = Schema.Schema.Type<typeof UpdateMonitorSchema>

export const CreateImportParametersSchema = Schema.Union([
  Schema.Struct({
    size: Schema.Number.check(Schema.isLessThanOrEqualTo(50000000)).annotate({
      description: 'The size of the file in bytes. Maximum size is 50 MB.',
    }),
    count: Schema.Number.annotate({ description: 'The number of records to import' }),
    title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the import' })),
    format: Schema.Literal('csv').annotate({
      description:
        'The file format. The CSV must include a column that identifies each entity, or the import fails.',
    }),
    metadata: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ).annotate({ description: 'Set of key-value pairs you want to associate with this object.' }),
    ),
    entity: EntitySchema.annotate({ description: 'The type of entity each row describes.' }),
    csv: Schema.optionalKey(
      Schema.Struct({
        identifier: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description:
              'Column containing the key identifier for the entity (e.g. URL, Name, etc.). If not provided, we will try to infer it from the file.',
          }),
        ),
      }).annotate({
        description: 'When format is `csv`, these are the specific import parameters.',
      }),
    ),
  }),
])

export type CreateImportParameters = Schema.Schema.Type<typeof CreateImportParametersSchema>

export const UpdateImportSchema = Schema.Struct({
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  title: Schema.optionalKey(Schema.String),
})

export type UpdateImport = Schema.Schema.Type<typeof UpdateImportSchema>

export const EventTypeSchema = Schema.Literals([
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
])

export type EventType = Schema.Schema.Type<typeof EventTypeSchema>

export const CreateWebhookParametersSchema = Schema.Struct({
  events: Schema.Array(EventTypeSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(19))
    .annotate({ description: 'The events to trigger the webhook' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL to send the webhook to',
  }),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ),
    ).annotate({ description: 'Set of key-value pairs you want to associate with this object.' }),
  ),
})

export type CreateWebhookParameters = Schema.Schema.Type<typeof CreateWebhookParametersSchema>

export const UpdateWebhookParametersSchema = Schema.Struct({
  events: Schema.optionalKey(
    Schema.Array(EventTypeSchema)
      .check(Schema.isMinLength(1), Schema.isMaxLength(19))
      .annotate({ description: 'The events to trigger the webhook' }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL to send the webhook to',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ),
    ).annotate({ description: 'Set of key-value pairs you want to associate with this object.' }),
  ),
})

export type UpdateWebhookParameters = Schema.Schema.Type<typeof UpdateWebhookParametersSchema>

export const WebsetSearchCanceledReasonSchema = Schema.Literals([
  'webset_deleted',
  'webset_canceled',
  'out_of_credits',
])

export type WebsetSearchCanceledReason = Schema.Schema.Type<typeof WebsetSearchCanceledReasonSchema>

export const WebsetSearchSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The unique identifier for the search' }),
  object: Schema.Literal('webset_search')
    .pipe(Schema.withDecodingDefault(Effect.succeed('webset_search')))
    .annotate({ description: 'The type of object' }),
  websetId: Schema.String.annotate({
    description: 'The unique identifier for the Webset this search belongs to',
  }),
  status: Schema.Literals(['created', 'pending', 'running', 'completed', 'canceled']).annotate({
    description: 'The status of the search',
  }),
  query: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 5000, {
      expected: 'a string of at most 5000 characters',
    }),
  ).annotate({ description: 'The query used to create the search.' }),
  entity: Schema.NullOr(EntitySchema).annotate({
    description:
      'The entity the search will return results for.\n\nWhen no entity is provided during creation, we will automatically select the best entity based on the query.',
  }),
  criteria: Schema.Array(
    Schema.Struct({
      description: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ).annotate({ description: 'The description of the criterion' }),
      successRate: Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(100),
      ).annotate({
        description:
          'Value between 0 and 100 representing the percentage of results that meet the criterion.',
      }),
    }),
  ).annotate({
    description:
      'The criteria the search will use to evaluate the results. If not provided, we will automatically generate them for you.',
  }),
  count: Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
    description:
      'The number of results the search will attempt to find. The actual number of results may be less than this number depending on the search complexity.',
  }),
  maxPeoplePerCompany: Schema.NullOr(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ).annotate({
    description:
      'The soft cap requested for matching people from the same current employer company, or null when no cap was requested.',
  }),
  behavior: WebsetSearchBehaviorSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('override')),
  ).annotate({
    description:
      "The behavior of the search when it is added to a Webset.\n\n- `override`: the search will replace the existing Items found in the Webset and evaluate them against the new criteria. Any Items that don't match the new criteria will be discarded.\n- `append`: the search will add the new Items found to the existing Webset. Any Items that don't match the new criteria will be discarded.",
  }),
  exclude: Schema.Array(
    Schema.Struct({ source: Schema.Literals(['import', 'webset']), id: Schema.String }),
  ).annotate({
    description:
      'Sources (existing imports or websets) used to omit certain results to be found during the search.',
  }),
  scope: Schema.Array(
    Schema.Struct({
      source: Schema.Literals(['import', 'webset']),
      id: Schema.String,
      relationship: Schema.optionalKey(
        Schema.Struct({
          definition: Schema.String.annotate({
            description:
              'What the relationship of the entities you hope to find is relative to the entities contained in the provided source.',
          }),
          limit: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10),
          ),
        }),
      ),
    }),
  ).annotate({
    description: 'Sources the search is limited to. Empty when the search covers the whole web.',
  }),
  progress: Schema.Struct({
    found: Schema.Number.annotate({ description: 'The number of results found so far' }),
    analyzed: Schema.Number.annotate({ description: 'The number of results analyzed so far' }),
    completion: Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({ description: 'The completion percentage of the search' }),
    timeLeft: Schema.NullOr(Schema.Number).annotate({
      description: 'The estimated time remaining in seconds, null if unknown',
    }),
  }).annotate({ description: 'The progress of the search' }),
  recall: Schema.NullOr(
    Schema.Struct({
      expected: Schema.Struct({
        total: Schema.Number.annotate({
          description: 'The estimated total number of potential matches',
        }),
        confidence: Schema.Literals(['high', 'medium', 'low']).annotate({
          description: 'The confidence in the estimate',
        }),
        bounds: Schema.Struct({
          min: Schema.Number.annotate({
            description: 'The minimum estimated total number of potential matches',
          }),
          max: Schema.Number.annotate({
            description: 'The maximum estimated total number of potential matches',
          }),
        }),
      }),
      reasoning: Schema.String.annotate({ description: 'The reasoning for the estimate' }),
    }),
  ).annotate({
    description: 'Recall metrics for the search, null if not yet computed or requested.',
  }),
  metadata: Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed({})))
    .annotate({ description: 'Set of key-value pairs you want to associate with this object.' }),
  canceledAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'The date and time the search was canceled' }),
  canceledReason: Schema.NullOr(WebsetSearchCanceledReasonSchema).annotate({
    description: 'The reason the search was canceled',
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time the search was created' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time the search was updated' }),
})

export type WebsetSearch = Schema.Schema.Type<typeof WebsetSearchSchema>

export const ImportSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The unique identifier for the Import' }),
  object: Schema.Literal('import').annotate({ description: 'The type of object' }),
  status: Schema.Literals(['pending', 'processing', 'completed', 'failed', 'canceled']).annotate({
    description: 'The status of the Import',
  }),
  format: Schema.Literals(['csv', 'webset']).annotate({ description: 'The format of the import.' }),
  entity: Schema.NullOr(EntitySchema).annotate({
    description: 'The type of entity the import contains.',
  }),
  title: Schema.String.annotate({ description: 'The title of the import' }),
  count: Schema.Number.annotate({ description: 'The number of entities in the import' }),
  metadata: Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ),
  ).annotate({ description: 'Set of key-value pairs you want to associate with this object.' }),
  failedReason: Schema.NullOr(
    Schema.Literals(['invalid_format', 'invalid_file_content', 'missing_identifier']),
  ).annotate({ description: 'The reason the import failed' }),
  failedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'When the import failed' }),
  failedMessage: Schema.NullOr(Schema.String).annotate({
    description: 'A human readable message of the import failure',
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the import was created' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the import was last updated' }),
})

export type Import = Schema.Schema.Type<typeof ImportSchema>

export const WebsetEnrichmentSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The unique identifier for the enrichment' }),
  object: Schema.Literal('webset_enrichment')
    .pipe(Schema.withDecodingDefault(Effect.succeed('webset_enrichment')))
    .annotate({ description: 'The type of object' }),
  status: Schema.Literals(['pending', 'canceled', 'completed']).annotate({
    description: 'The status of the enrichment',
  }),
  websetId: Schema.String.annotate({
    description: 'The unique identifier for the Webset this enrichment belongs to.',
  }),
  title: Schema.NullOr(Schema.String).annotate({
    description:
      'The title of the enrichment.\n\nThis will be automatically generated based on the description and format.',
  }),
  description: Schema.String.annotate({
    description:
      'The description of the enrichment task provided during the creation of the enrichment.',
  }),
  format: Schema.NullOr(WebsetEnrichmentFormatSchema).annotate({
    description: 'The format of the enrichment response.',
  }),
  options: Schema.NullOr(
    Schema.Array(
      Schema.Struct({ label: Schema.String.annotate({ description: 'The label of the option' }) }),
    ),
  ).annotate({
    description:
      'When the format is options, the different options for the enrichment agent to choose from.',
  }),
  instructions: Schema.NullOr(Schema.String).annotate({
    description:
      'The instructions for the enrichment Agent.\n\nThis will be automatically generated based on the description and format.',
  }),
  metadata: Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed({})))
    .annotate({ description: 'The metadata of the enrichment' }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time the enrichment was created' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time the enrichment was updated' }),
})

export type WebsetEnrichment = Schema.Schema.Type<typeof WebsetEnrichmentSchema>

export const MonitorRunSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The unique identifier for the Monitor Run' }),
  object: Schema.Literal('monitor_run').annotate({ description: 'The type of object' }),
  monitorId: Schema.String.annotate({ description: 'The monitor that the run is associated with' }),
  status: Schema.Literals(['created', 'running', 'completed', 'canceled', 'failed']).annotate({
    description: 'The status of the Monitor Run',
  }),
  completedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'When the run completed' }),
  failedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'When the run failed' }),
  failedReason: Schema.NullOr(Schema.String).annotate({ description: 'The reason the run failed' }),
  canceledAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'When the run was canceled' }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the run was created' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the run was last updated' }),
  type: Schema.Literals(['search', 'refresh']).annotate({
    description: 'The type of the Monitor Run',
  }),
})

export type MonitorRun = Schema.Schema.Type<typeof MonitorRunSchema>

export const MonitorSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The unique identifier for the Monitor' }),
  object: Schema.Literal('monitor').annotate({ description: 'The type of object' }),
  status: Schema.Literals(['enabled', 'disabled']).annotate({
    description: 'The status of the Monitor',
  }),
  websetId: Schema.String.annotate({ description: 'The id of the Webset the Monitor belongs to' }),
  cadence: MonitorCadenceSchema.annotate({ description: 'How often the monitor will run' }),
  behavior: MonitorBehaviorSchema.annotate({
    description: 'Behavior to perform when monitor runs',
  }),
  lastRun: Schema.NullOr(MonitorRunSchema).annotate({ description: 'The last run of the monitor' }),
  nextRunAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'Date and time when the next run will occur in' }),
  metadata: Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ),
  ).annotate({ description: 'Set of key-value pairs you want to associate with this object.' }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the monitor was created' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the monitor was last updated' }),
})

export type Monitor = Schema.Schema.Type<typeof MonitorSchema>

export const WebsetSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The unique identifier for the webset' }),
  object: Schema.Literal('webset')
    .pipe(Schema.withDecodingDefault(Effect.succeed('webset')))
    .annotate({ description: 'The type of object' }),
  status: Schema.Literals(['idle', 'pending', 'running', 'paused']).annotate({
    description: 'The status of the webset',
  }),
  externalId: Schema.NullOr(Schema.String).annotate({
    description: 'The external identifier for the webset',
  }),
  title: Schema.NullOr(Schema.String).annotate({ description: 'The title of the webset' }),
  searches: Schema.Array(WebsetSearchSchema).annotate({
    description: 'The searches that have been performed on the webset.',
  }),
  imports: Schema.Array(ImportSchema).annotate({
    description: 'Imports that have been performed on the webset.',
  }),
  enrichments: Schema.Array(WebsetEnrichmentSchema).annotate({
    description: 'The Enrichments to apply to the Webset Items.',
  }),
  monitors: Schema.Array(MonitorSchema).annotate({ description: 'The Monitors for the Webset.' }),
  excludes: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({ source: Schema.Literals(['import', 'webset']), id: Schema.String }),
    ).annotate({
      description:
        'The Excludes sources (existing imports or websets) that apply to all operations within this Webset. Any results found within these sources will be omitted across all search and import operations.',
    }),
  ),
  metadata: Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed({})))
    .annotate({ description: 'Set of key-value pairs you want to associate with this object.' }),
  dashboardUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL to view the webset in the Exa dashboard',
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time the webset was created' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time the webset was updated' }),
})

export type Webset = Schema.Schema.Type<typeof WebsetSchema>

export const ListWebsetsResponseSchema = Schema.Struct({
  data: Schema.Array(WebsetSchema).annotate({ description: 'The list of websets' }),
  hasMore: Schema.Boolean.annotate({
    description: 'Whether there are more results to paginate through',
  }),
  nextCursor: Schema.NullOr(Schema.String).annotate({
    description: 'The cursor to paginate through the next set of results',
  }),
})

export type ListWebsetsResponse = Schema.Schema.Type<typeof ListWebsetsResponseSchema>

export const WebsetItemPersonPropertiesSchema = Schema.Struct({
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the person profile',
  }),
  description: Schema.String.annotate({
    description: 'Short description of the relevance of the person',
  }),
  person: Schema.Struct({
    name: Schema.String.annotate({ description: 'The name of the person' }),
    location: Schema.NullOr(Schema.String).annotate({ description: 'The location of the person' }),
    position: Schema.NullOr(Schema.String).annotate({
      description: 'The current work position of the person',
    }),
    company: Schema.NullOr(
      Schema.Struct({
        name: Schema.String.annotate({ description: 'The name of the company' }),
        location: Schema.NullOr(Schema.String).annotate({
          description: 'The location the person is working at the company',
        }),
      }),
    ),
    pictureUrl: Schema.NullOr(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ).annotate({ description: 'The image URL of the person' }),
    workHistory: Schema.Array(
      Schema.Struct({
        title: Schema.NullOr(Schema.String).annotate({ description: 'Job title or position' }),
        location: Schema.NullOr(Schema.String).annotate({ description: 'Work location' }),
        dates: Schema.NullOr(
          Schema.Struct({
            from: Schema.NullOr(Schema.String).annotate({ description: 'Start date' }),
            to: Schema.NullOr(Schema.String).annotate({ description: 'End date' }),
          }),
        ).annotate({ description: 'Employment dates' }),
        company: Schema.NullOr(
          Schema.Struct({
            id: Schema.NullOr(Schema.String).annotate({ description: 'Entity ID of the company' }),
            name: Schema.NullOr(Schema.String).annotate({ description: 'Company name' }),
            linkedinUrl: Schema.NullOr(Schema.String).annotate({
              description: 'LinkedIn URL of the company',
            }),
          }),
        ),
      }),
    ).annotate({ description: 'The work history of the person' }),
    educationHistory: Schema.Array(
      Schema.Struct({
        degree: Schema.NullOr(Schema.String).annotate({ description: 'Degree obtained' }),
        dates: Schema.NullOr(
          Schema.Struct({
            from: Schema.NullOr(Schema.String).annotate({ description: 'Start date' }),
            to: Schema.NullOr(Schema.String).annotate({ description: 'End date' }),
          }),
        ).annotate({ description: 'Education dates' }),
        institution: Schema.NullOr(
          Schema.Struct({
            id: Schema.NullOr(Schema.String).annotate({
              description: 'Entity ID of the institution',
            }),
            name: Schema.NullOr(Schema.String).annotate({ description: 'Institution name' }),
            linkedinUrl: Schema.NullOr(Schema.String).annotate({
              description: 'LinkedIn URL of the institution',
            }),
          }),
        ),
      }),
    ).annotate({ description: 'The education history of the person' }),
  }),
  type: Schema.Literal('person').pipe(Schema.withDecodingDefault(Effect.succeed('person'))),
})

export type WebsetItemPersonProperties = Schema.Schema.Type<typeof WebsetItemPersonPropertiesSchema>

export const WebsetItemCompanyPropertiesSchema = Schema.Struct({
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the company website',
  }),
  description: Schema.String.annotate({
    description: 'Short description of the relevance of the company',
  }),
  content: Schema.NullOr(Schema.String).annotate({
    description: 'The text content of the company website',
  }),
  company: Schema.Struct({
    name: Schema.String.annotate({ description: 'The name of the company' }),
    location: Schema.NullOr(Schema.String).annotate({
      description: 'The main location of the company',
    }),
    employees: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The number of employees of the company',
    }),
    industry: Schema.NullOr(Schema.String).annotate({ description: 'The industry of the company' }),
    about: Schema.NullOr(Schema.String).annotate({
      description: 'A short description of the company',
    }),
    logoUrl: Schema.NullOr(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ).annotate({ description: 'The logo URL of the company' }),
    foundedYear: Schema.NullOr(Schema.Number).annotate({
      description: 'The year the company was founded',
    }),
    headquarters: Schema.NullOr(
      Schema.Struct({
        address: Schema.NullOr(Schema.String).annotate({
          description: 'The street address of the headquarters',
        }),
        city: Schema.NullOr(Schema.String).annotate({
          description: 'The city of the headquarters',
        }),
        state: Schema.NullOr(Schema.String).annotate({
          description: 'The state or region of the headquarters',
        }),
        postalCode: Schema.NullOr(Schema.String).annotate({
          description: 'The postal code of the headquarters',
        }),
        country: Schema.NullOr(Schema.String).annotate({
          description: 'The country of the headquarters',
        }),
        countryCode: Schema.NullOr(Schema.String).annotate({
          description: 'The ISO country code of the headquarters',
        }),
      }),
    ).annotate({ description: 'The structured headquarters address of the company' }),
    financials: Schema.NullOr(
      Schema.Struct({
        revenueAnnual: Schema.NullOr(Schema.Number).annotate({
          description: 'The annual revenue of the company (USD)',
        }),
        fundingTotal: Schema.NullOr(Schema.Number).annotate({
          description: 'The total funding raised by the company (USD)',
        }),
        fundingLatestRound: Schema.NullOr(
          Schema.Struct({
            name: Schema.NullOr(Schema.String).annotate({
              description: 'The name of the funding round (e.g. Series A)',
            }),
            date: Schema.NullOr(Schema.String).annotate({
              description: 'The date of the funding round',
            }),
            amount: Schema.NullOr(Schema.Number).annotate({
              description: 'The amount raised in the funding round (USD)',
            }),
          }),
        ).annotate({ description: 'The latest funding round' }),
      }),
    ).annotate({ description: 'Financial information about the company' }),
    webTraffic: Schema.NullOr(
      Schema.Struct({
        visitsMonthly: Schema.NullOr(Schema.Number).annotate({
          description: 'The estimated monthly website visits',
        }),
        uniqueVisitors: Schema.NullOr(Schema.Number).annotate({
          description: 'The estimated monthly unique visitors',
        }),
      }),
    ).annotate({ description: 'Web traffic metrics for the company' }),
  }),
  type: Schema.Literal('company').pipe(Schema.withDecodingDefault(Effect.succeed('company'))),
})

export type WebsetItemCompanyProperties = Schema.Schema.Type<
  typeof WebsetItemCompanyPropertiesSchema
>

export const WebsetItemArticlePropertiesSchema = Schema.Struct({
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the article',
  }),
  description: Schema.String.annotate({
    description: 'Short description of the relevance of the article',
  }),
  content: Schema.NullOr(Schema.String).annotate({
    description: 'The text content for the article',
  }),
  article: Schema.Struct({
    title: Schema.NullOr(Schema.String).annotate({ description: 'The title of the article' }),
    author: Schema.NullOr(Schema.String).annotate({ description: 'The author(s) of the article' }),
    publishedAt: Schema.NullOr(Schema.String).annotate({
      description: 'The date and time the article was published',
    }),
  }),
  type: Schema.Literal('article').pipe(Schema.withDecodingDefault(Effect.succeed('article'))),
})

export type WebsetItemArticleProperties = Schema.Schema.Type<
  typeof WebsetItemArticlePropertiesSchema
>

export const WebsetItemResearchPaperPropertiesSchema = Schema.Struct({
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the research paper',
  }),
  description: Schema.String.annotate({
    description: 'Short description of the relevance of the research paper',
  }),
  content: Schema.NullOr(Schema.String).annotate({
    description: 'The text content of the research paper',
  }),
  researchPaper: Schema.Struct({
    title: Schema.NullOr(Schema.String).annotate({
      description: 'The title of the research paper',
    }),
    author: Schema.NullOr(Schema.String).annotate({
      description: 'The author(s) of the research paper',
    }),
    publishedAt: Schema.NullOr(Schema.String).annotate({
      description: 'The date and time the research paper was published',
    }),
  }),
  type: Schema.Literal('research_paper').pipe(
    Schema.withDecodingDefault(Effect.succeed('research_paper')),
  ),
})

export type WebsetItemResearchPaperProperties = Schema.Schema.Type<
  typeof WebsetItemResearchPaperPropertiesSchema
>

export const WebsetItemCustomPropertiesSchema = Schema.Struct({
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the Item',
  }),
  description: Schema.String.annotate({ description: 'Short description of the Item' }),
  content: Schema.NullOr(Schema.String).annotate({ description: 'The text content of the Item' }),
  custom: Schema.Struct({
    title: Schema.NullOr(Schema.String).annotate({ description: 'The title of the website' }),
    author: Schema.NullOr(Schema.String).annotate({ description: 'The author(s) of the website' }),
    publishedAt: Schema.NullOr(Schema.String).annotate({
      description: 'The date and time the website was published',
    }),
  }),
  type: Schema.Literal('custom').pipe(Schema.withDecodingDefault(Effect.succeed('custom'))),
})

export type WebsetItemCustomProperties = Schema.Schema.Type<typeof WebsetItemCustomPropertiesSchema>

export const WebsetItemEvaluationSchema = Schema.Struct({
  criterion: Schema.String.annotate({ description: 'The description of the criterion' }),
  reasoning: Schema.String.annotate({
    description: 'The reasoning for the result of the evaluation',
  }),
  satisfied: Schema.Literals(['yes', 'no', 'unclear']).annotate({
    description: 'The satisfaction of the criterion',
  }),
  references: Schema.Array(
    Schema.Struct({
      title: Schema.NullOr(Schema.String).annotate({ description: 'The title of the reference' }),
      snippet: Schema.NullOr(Schema.String).annotate({
        description: 'The relevant snippet of the reference content',
      }),
      url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the reference',
      }),
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({ description: 'The references used to generate the result.' }),
})

export type WebsetItemEvaluation = Schema.Schema.Type<typeof WebsetItemEvaluationSchema>

export const EnrichmentResultSchema = Schema.Struct({
  object: Schema.Literal('enrichment_result')
    .pipe(Schema.withDecodingDefault(Effect.succeed('enrichment_result')))
    .annotate({ description: 'The type of object' }),
  status: Schema.Literals(['pending', 'completed', 'canceled']).annotate({
    description: 'The status of the enrichment result.',
  }),
  format: WebsetEnrichmentFormatSchema,
  result: Schema.NullOr(Schema.Array(Schema.String)).annotate({
    description: 'The result of the enrichment.',
  }),
  reasoning: Schema.NullOr(Schema.String).annotate({
    description: 'The reasoning for the result when an Agent is used.',
  }),
  references: Schema.Array(
    Schema.Struct({
      title: Schema.NullOr(Schema.String).annotate({ description: 'The title of the reference' }),
      snippet: Schema.NullOr(Schema.String).annotate({
        description: 'The relevant snippet of the reference content',
      }),
      url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL of the reference',
      }),
    }),
  ).annotate({ description: 'The references used to generate the result.' }),
  enrichmentId: Schema.String.annotate({
    description: 'The id of the Enrichment that generated the result',
  }),
})

export type EnrichmentResult = Schema.Schema.Type<typeof EnrichmentResultSchema>

export const WebsetItemSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The unique identifier for the Webset Item' }),
  object: Schema.Literal('webset_item')
    .pipe(Schema.withDecodingDefault(Effect.succeed('webset_item')))
    .annotate({ description: 'The type of object' }),
  source: Schema.Literals(['search', 'import']).annotate({ description: 'The source of the Item' }),
  sourceId: Schema.String.annotate({ description: 'The unique identifier for the source' }),
  sourceEntityId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The original identifier used to resolve this item (e.g., email, name, or URL). Only relevant when the source is import.',
    }),
  ),
  scopeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The import that sourced this item, when the item came from a scoped search with evaluate enabled on the import.',
    }),
  ),
  websetId: Schema.String.annotate({
    description: 'The unique identifier for the Webset this Item belongs to.',
  }),
  properties: Schema.Union([
    WebsetItemPersonPropertiesSchema,
    WebsetItemCompanyPropertiesSchema,
    WebsetItemArticlePropertiesSchema,
    WebsetItemResearchPaperPropertiesSchema,
    WebsetItemCustomPropertiesSchema,
  ]).annotate({ description: 'The properties of the Item' }),
  evaluations: Schema.Array(WebsetItemEvaluationSchema).annotate({
    description: 'The criteria evaluations of the item',
  }),
  enrichments: Schema.NullOr(Schema.Array(EnrichmentResultSchema)).annotate({
    description: 'The enrichments results of the Webset item',
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time the item was created' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time the item was last updated' }),
})

export type WebsetItem = Schema.Schema.Type<typeof WebsetItemSchema>

export const GetWebsetResponseSchema = (() => {
  const M0 = WebsetSchema
  const M1 = Schema.Struct({
    items: Schema.optionalKey(
      Schema.Array(WebsetItemSchema).annotate({
        description:
          'When expand query parameter contains `items`, this will contain the items in the webset',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type GetWebsetResponse = Schema.Schema.Type<typeof GetWebsetResponseSchema>

export const ListWebsetItemResponseSchema = Schema.Struct({
  data: Schema.Array(WebsetItemSchema).annotate({ description: 'The list of webset items' }),
  hasMore: Schema.Boolean.annotate({
    description: 'Whether there are more Items to paginate through',
  }),
  nextCursor: Schema.NullOr(Schema.String).annotate({
    description: 'The cursor to paginate through the next set of Items',
  }),
})

export type ListWebsetItemResponse = Schema.Schema.Type<typeof ListWebsetItemResponseSchema>

export const WebsetItemPreviewSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The unique identifier for the preview item' }),
  properties: Schema.Union([
    WebsetItemPersonPropertiesSchema,
    WebsetItemCompanyPropertiesSchema,
    WebsetItemArticlePropertiesSchema,
    WebsetItemResearchPaperPropertiesSchema,
    WebsetItemCustomPropertiesSchema,
  ]).annotate({ description: 'The properties of the preview item' }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time the preview was created' }),
})

export type WebsetItemPreview = Schema.Schema.Type<typeof WebsetItemPreviewSchema>

export const PreviewWebsetResponseSchema = Schema.Struct({
  search: Schema.Struct({
    entity: Schema.Union([
      CompanyEntitySchema,
      PersonEntitySchema,
      ArticleEntitySchema,
      ResearchPaperEntitySchema,
      CustomEntitySchema,
    ]).annotate({ description: 'Detected entity from the query.' }),
    criteria: Schema.Array(Schema.Struct({ description: Schema.String })).annotate({
      description: 'Detected criteria from the query.',
    }),
  }),
  enrichments: Schema.Array(
    Schema.Struct({
      description: Schema.String.annotate({ description: 'Description of the enrichment.' }),
      format: Schema.Literals([
        'text',
        'date',
        'number',
        'options',
        'email',
        'phone',
        'url',
      ]).annotate({ description: 'Format of the enrichment.' }),
      options: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({ label: Schema.String.annotate({ description: 'Label of the option.' }) }),
        ).annotate({ description: 'When format is options, the options detected from the query.' }),
      ),
    }),
  ).annotate({ description: 'Detected enrichments from the query.' }),
  items: Schema.Array(WebsetItemPreviewSchema).annotate({
    description: 'Preview items matching the search criteria.',
  }),
})

export type PreviewWebsetResponse = Schema.Schema.Type<typeof PreviewWebsetResponseSchema>

export const ListMonitorsResponseSchema = Schema.Struct({
  data: Schema.Array(MonitorSchema).annotate({ description: 'The list of monitors' }),
  hasMore: Schema.Boolean.annotate({
    description: 'Whether there are more results to paginate through',
  }),
  nextCursor: Schema.NullOr(Schema.String).annotate({
    description: 'The cursor to paginate through the next set of results',
  }),
})

export type ListMonitorsResponse = Schema.Schema.Type<typeof ListMonitorsResponseSchema>

export const ListMonitorRunsResponseSchema = Schema.Struct({
  data: Schema.Array(MonitorRunSchema).annotate({ description: 'The list of monitor runs' }),
  hasMore: Schema.Boolean.annotate({
    description: 'Whether there are more results to paginate through',
  }),
  nextCursor: Schema.NullOr(Schema.String).annotate({
    description: 'The cursor to paginate through the next set of results',
  }),
})

export type ListMonitorRunsResponse = Schema.Schema.Type<typeof ListMonitorRunsResponseSchema>

export const CreateImportResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The unique identifier for the Import' }),
  object: Schema.Literal('import').annotate({ description: 'The type of object' }),
  status: Schema.Literals(['pending', 'processing', 'completed', 'failed', 'canceled']).annotate({
    description: 'The status of the Import',
  }),
  format: Schema.Literals(['csv', 'webset']).annotate({ description: 'The format of the import.' }),
  entity: Schema.NullOr(EntitySchema).annotate({
    description: 'The type of entity the import contains.',
  }),
  title: Schema.String.annotate({ description: 'The title of the import' }),
  count: Schema.Number.annotate({ description: 'The number of entities in the import' }),
  metadata: Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ),
  ).annotate({ description: 'Set of key-value pairs you want to associate with this object.' }),
  failedReason: Schema.NullOr(
    Schema.Literals(['invalid_format', 'invalid_file_content', 'missing_identifier']),
  ).annotate({ description: 'The reason the import failed' }),
  failedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'When the import failed' }),
  failedMessage: Schema.NullOr(Schema.String).annotate({
    description: 'A human readable message of the import failure',
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the import was created' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'When the import was last updated' }),
  uploadUrl: Schema.String.annotate({ description: 'The URL to upload the file to' }),
  uploadValidUntil: Schema.String.annotate({
    description:
      'The date and time until the upload URL is valid. The upload URL will be valid for 1 hour.',
  }),
}).annotate({ description: 'An Import with the URL to upload your file to.' })

export type CreateImportResponse = Schema.Schema.Type<typeof CreateImportResponseSchema>

export const ListImportsResponseSchema = Schema.Struct({
  data: Schema.Array(ImportSchema).annotate({ description: 'The list of imports' }),
  hasMore: Schema.Boolean.annotate({
    description: 'Whether there are more results to paginate through',
  }),
  nextCursor: Schema.NullOr(Schema.String).annotate({
    description: 'The cursor to paginate through the next set of results',
  }),
})

export type ListImportsResponse = Schema.Schema.Type<typeof ListImportsResponseSchema>

export const WebhookSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The unique identifier for the webhook' }),
  object: Schema.Literal('webhook')
    .pipe(Schema.withDecodingDefault(Effect.succeed('webhook')))
    .annotate({ description: 'The type of object' }),
  status: Schema.Literals(['active', 'inactive']).annotate({
    description: 'The status of the webhook',
  }),
  events: Schema.Array(EventTypeSchema)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'The events to trigger the webhook' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL to send the webhook to',
  }),
  secret: Schema.NullOr(Schema.String).annotate({
    description: 'The secret to verify the webhook signature. Only returned on Webhook creation.',
  }),
  metadata: Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed({})))
    .annotate({ description: 'The metadata of the webhook' }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time the webhook was created' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time the webhook was last updated' }),
})

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const ListWebhooksResponseSchema = Schema.Struct({
  data: Schema.Array(WebhookSchema).annotate({ description: 'The list of webhooks' }),
  hasMore: Schema.Boolean.annotate({
    description: 'Whether there are more results to paginate through',
  }),
  nextCursor: Schema.NullOr(Schema.String).annotate({
    description: 'The cursor to paginate through the next set of results',
  }),
})

export type ListWebhooksResponse = Schema.Schema.Type<typeof ListWebhooksResponseSchema>

export const WebhookAttemptSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The unique identifier for the webhook attempt' }),
  object: Schema.Literal('webhook_attempt')
    .pipe(Schema.withDecodingDefault(Effect.succeed('webhook_attempt')))
    .annotate({ description: 'The type of object' }),
  eventId: Schema.String.annotate({ description: 'The unique identifier for the event' }),
  eventType: EventTypeSchema.annotate({ description: 'The type of event' }),
  webhookId: Schema.String.annotate({ description: 'The unique identifier for the webhook' }),
  url: Schema.String.annotate({ description: 'The URL that was used during the attempt' }),
  successful: Schema.Boolean.annotate({ description: 'Whether the attempt was successful' }),
  responseHeaders: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'The headers of the response',
  }),
  responseBody: Schema.NullOr(Schema.String).annotate({ description: 'The body of the response' }),
  responseStatusCode: Schema.Number.annotate({ description: 'The status code of the response' }),
  attempt: Schema.Number.annotate({ description: 'The attempt number of the webhook' }),
  attemptedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time the webhook attempt was made' }),
})

export type WebhookAttempt = Schema.Schema.Type<typeof WebhookAttemptSchema>

export const ListWebhookAttemptsResponseSchema = Schema.Struct({
  data: Schema.Array(WebhookAttemptSchema).annotate({
    description: 'The list of webhook attempts',
  }),
  hasMore: Schema.Boolean.annotate({
    description: 'Whether there are more results to paginate through',
  }),
  nextCursor: Schema.NullOr(Schema.String).annotate({
    description: 'The cursor to paginate through the next set of results',
  }),
})

export type ListWebhookAttemptsResponse = Schema.Schema.Type<
  typeof ListWebhookAttemptsResponseSchema
>

export const EventSchema = Schema.Union([
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The unique identifier for the event' }),
    object: Schema.Literal('event')
      .pipe(Schema.withDecodingDefault(Effect.succeed('event')))
      .annotate({ description: 'The type of object' }),
    data: WebsetSchema,
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the event was created' }),
    type: Schema.Literal('webset.created')
      .pipe(Schema.withDecodingDefault(Effect.succeed('webset.created')))
      .annotate({ description: 'The type of event' }),
  }),
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The unique identifier for the event' }),
    object: Schema.Literal('event')
      .pipe(Schema.withDecodingDefault(Effect.succeed('event')))
      .annotate({ description: 'The type of object' }),
    data: WebsetSchema,
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the event was created' }),
    type: Schema.Literal('webset.deleted')
      .pipe(Schema.withDecodingDefault(Effect.succeed('webset.deleted')))
      .annotate({ description: 'The type of event' }),
  }),
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The unique identifier for the event' }),
    object: Schema.Literal('event')
      .pipe(Schema.withDecodingDefault(Effect.succeed('event')))
      .annotate({ description: 'The type of object' }),
    data: WebsetSchema,
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the event was created' }),
    type: Schema.Literal('webset.idle')
      .pipe(Schema.withDecodingDefault(Effect.succeed('webset.idle')))
      .annotate({ description: 'The type of event' }),
  }),
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The unique identifier for the event' }),
    object: Schema.Literal('event')
      .pipe(Schema.withDecodingDefault(Effect.succeed('event')))
      .annotate({ description: 'The type of object' }),
    data: WebsetSchema,
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the event was created' }),
    type: Schema.Literal('webset.paused')
      .pipe(Schema.withDecodingDefault(Effect.succeed('webset.paused')))
      .annotate({ description: 'The type of event' }),
  }),
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The unique identifier for the event' }),
    object: Schema.Literal('event')
      .pipe(Schema.withDecodingDefault(Effect.succeed('event')))
      .annotate({ description: 'The type of object' }),
    data: WebsetItemSchema,
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the event was created' }),
    type: Schema.Literal('webset.item.created')
      .pipe(Schema.withDecodingDefault(Effect.succeed('webset.item.created')))
      .annotate({ description: 'The type of event' }),
  }),
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The unique identifier for the event' }),
    object: Schema.Literal('event')
      .pipe(Schema.withDecodingDefault(Effect.succeed('event')))
      .annotate({ description: 'The type of object' }),
    data: WebsetItemSchema,
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the event was created' }),
    type: Schema.Literal('webset.item.enriched')
      .pipe(Schema.withDecodingDefault(Effect.succeed('webset.item.enriched')))
      .annotate({ description: 'The type of event' }),
  }),
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The unique identifier for the event' }),
    object: Schema.Literal('event')
      .pipe(Schema.withDecodingDefault(Effect.succeed('event')))
      .annotate({ description: 'The type of object' }),
    data: WebsetSearchSchema,
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the event was created' }),
    type: Schema.Literal('webset.search.created')
      .pipe(Schema.withDecodingDefault(Effect.succeed('webset.search.created')))
      .annotate({ description: 'The type of event' }),
  }),
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The unique identifier for the event' }),
    object: Schema.Literal('event')
      .pipe(Schema.withDecodingDefault(Effect.succeed('event')))
      .annotate({ description: 'The type of object' }),
    data: WebsetSearchSchema,
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the event was created' }),
    type: Schema.Literal('webset.search.updated')
      .pipe(Schema.withDecodingDefault(Effect.succeed('webset.search.updated')))
      .annotate({ description: 'The type of event' }),
  }),
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The unique identifier for the event' }),
    object: Schema.Literal('event')
      .pipe(Schema.withDecodingDefault(Effect.succeed('event')))
      .annotate({ description: 'The type of object' }),
    data: WebsetSearchSchema,
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the event was created' }),
    type: Schema.Literal('webset.search.canceled')
      .pipe(Schema.withDecodingDefault(Effect.succeed('webset.search.canceled')))
      .annotate({ description: 'The type of event' }),
  }),
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The unique identifier for the event' }),
    object: Schema.Literal('event')
      .pipe(Schema.withDecodingDefault(Effect.succeed('event')))
      .annotate({ description: 'The type of object' }),
    data: WebsetSearchSchema,
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the event was created' }),
    type: Schema.Literal('webset.search.completed')
      .pipe(Schema.withDecodingDefault(Effect.succeed('webset.search.completed')))
      .annotate({ description: 'The type of event' }),
  }),
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The unique identifier for the event' }),
    object: Schema.Literal('event')
      .pipe(Schema.withDecodingDefault(Effect.succeed('event')))
      .annotate({ description: 'The type of object' }),
    data: ImportSchema,
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the event was created' }),
    type: Schema.Literal('import.created')
      .pipe(Schema.withDecodingDefault(Effect.succeed('import.created')))
      .annotate({ description: 'The type of event' }),
  }),
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The unique identifier for the event' }),
    object: Schema.Literal('event')
      .pipe(Schema.withDecodingDefault(Effect.succeed('event')))
      .annotate({ description: 'The type of object' }),
    data: ImportSchema,
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the event was created' }),
    type: Schema.Literal('import.completed')
      .pipe(Schema.withDecodingDefault(Effect.succeed('import.completed')))
      .annotate({ description: 'The type of event' }),
  }),
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The unique identifier for the event' }),
    object: Schema.Literal('event')
      .pipe(Schema.withDecodingDefault(Effect.succeed('event')))
      .annotate({ description: 'The type of object' }),
    data: MonitorSchema,
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the event was created' }),
    type: Schema.Literal('monitor.created')
      .pipe(Schema.withDecodingDefault(Effect.succeed('monitor.created')))
      .annotate({ description: 'The type of event' }),
  }),
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The unique identifier for the event' }),
    object: Schema.Literal('event')
      .pipe(Schema.withDecodingDefault(Effect.succeed('event')))
      .annotate({ description: 'The type of object' }),
    data: MonitorSchema,
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the event was created' }),
    type: Schema.Literal('monitor.updated')
      .pipe(Schema.withDecodingDefault(Effect.succeed('monitor.updated')))
      .annotate({ description: 'The type of event' }),
  }),
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The unique identifier for the event' }),
    object: Schema.Literal('event')
      .pipe(Schema.withDecodingDefault(Effect.succeed('event')))
      .annotate({ description: 'The type of object' }),
    data: MonitorSchema,
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the event was created' }),
    type: Schema.Literal('monitor.deleted')
      .pipe(Schema.withDecodingDefault(Effect.succeed('monitor.deleted')))
      .annotate({ description: 'The type of event' }),
  }),
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The unique identifier for the event' }),
    object: Schema.Literal('event')
      .pipe(Schema.withDecodingDefault(Effect.succeed('event')))
      .annotate({ description: 'The type of object' }),
    data: MonitorRunSchema,
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the event was created' }),
    type: Schema.Literal('monitor.run.created')
      .pipe(Schema.withDecodingDefault(Effect.succeed('monitor.run.created')))
      .annotate({ description: 'The type of event' }),
  }),
  Schema.Struct({
    id: Schema.String.annotate({ description: 'The unique identifier for the event' }),
    object: Schema.Literal('event')
      .pipe(Schema.withDecodingDefault(Effect.succeed('event')))
      .annotate({ description: 'The type of object' }),
    data: MonitorRunSchema,
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the event was created' }),
    type: Schema.Literal('monitor.run.completed')
      .pipe(Schema.withDecodingDefault(Effect.succeed('monitor.run.completed')))
      .annotate({ description: 'The type of event' }),
  }),
])

export type Event = Schema.Schema.Type<typeof EventSchema>

export const ListEventsResponseSchema = Schema.Struct({
  data: Schema.Array(EventSchema).annotate({ description: 'The list of events' }),
  hasMore: Schema.Boolean.annotate({
    description: 'Whether there are more results to paginate through',
  }),
  nextCursor: Schema.NullOr(Schema.String).annotate({
    description: 'The cursor to paginate through the next set of results',
  }),
})

export type ListEventsResponse = Schema.Schema.Type<typeof ListEventsResponseSchema>

export const AcceptHeaderParamsSchema = Schema.Literals([
  'application/json',
  'text/event-stream',
]).annotate({ description: 'Set to `text/event-stream` to receive server-sent events.' })
export const ExaBetaHeaderParamsSchema = Schema.String.annotate({
  description: 'Comma-separated beta feature tokens for opting into experimental features.',
})
export const LastEventIdParamsSchema = Schema.String.annotate({
  description: 'For SSE replay, return only events after this event ID.',
})
export const BatchesBetaHeaderParamsSchema = Schema.Literal('batches-2026-06-06').annotate({
  description: 'Required beta token for the Batch API.',
})

export const XRequestIdHeaderSchema = Schema.String
export const XExaQueuedHeaderSchema = Schema.Literals(['true', 'false'])
export const XExaQueueMsHeaderSchema = Schema.String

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
  json: Schema.toStandardSchemaV1(SearchRequestSchema),
  response: Schema.toStandardSchemaV1(SearchResponseSchema),
})

export const postContentsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ContentsRequestSchema),
  response: Schema.toStandardSchemaV1(ContentsResponseSchema),
})

export const postAnswerHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AnswerRequestSchema),
  response: Schema.toStandardSchemaV1(AnswerResponseSchema),
})

export const postFindSimilarHandler = defineHandler({
  json: Schema.toStandardSchemaV1(FindSimilarRequestSchema),
  response: Schema.toStandardSchemaV1(FindSimilarResponseSchema),
})

export const getMonitorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Literals(['active', 'paused', 'disabled']).annotate({
          description: 'Filter monitors by status',
        }),
      ),
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination cursor from a previous response' }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
        .annotate({ description: 'Number of results per page' }),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ).annotate({ description: 'Filter monitors by name (case-insensitive substring match)' }),
      ),
      metadata: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description:
            'Filter monitors by metadata key-value pairs (exact match, AND semantics). Use bracket notation: `metadata[key]=value`.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListSearchMonitorsResponseSchema),
})

export const postMonitorsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateSearchMonitorParametersSchema),
  response: Schema.toStandardSchemaV1(CreateSearchMonitorResponseSchema),
})

export const postMonitorsBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchMonitorsRequestSchema),
  response: Schema.toStandardSchemaV1(BatchMonitorsResponseSchema),
})

export const getMonitorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: 'The monitor ID' }) }),
  ),
  response: Schema.toStandardSchemaV1(SearchMonitorSchema),
})

export const deleteMonitorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: 'The monitor ID' }) }),
  ),
  response: Schema.toStandardSchemaV1(SearchMonitorSchema),
})

export const patchMonitorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: 'The monitor ID' }) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateSearchMonitorParametersSchema),
  response: Schema.toStandardSchemaV1(SearchMonitorSchema),
})

export const postMonitorsIdTriggerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: 'The monitor ID' }) }),
  ),
  response: Schema.toStandardSchemaV1(TriggerSearchMonitorResponseSchema),
})

export const getMonitorsIdRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ description: 'The monitor ID' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination cursor from a previous response' }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
        .annotate({ description: 'Number of results per page' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListSearchMonitorRunsResponseSchema),
})

export const getMonitorsIdRunsRunIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'The monitor ID' }),
      runId: Schema.String.annotate({ description: 'The run ID' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SearchMonitorRunSchema),
})

export const getAgentRunsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({ description: 'Number of results per page' }),
      cursor: Schema.optionalKey(
        AgentRunIdSchema.annotate({
          description:
            'Cursor for pagination. Use the `nextCursor` value from the previous run list response.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AgentRunListSchema),
})

export const postAgentRunsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.optionalKey(
        Schema.Literals(['application/json', 'text/event-stream']).annotate({
          description: 'Set to `text/event-stream` to receive server-sent events.',
        }),
      ),
      'exa-beta': Schema.optionalKey(
        Schema.String.annotate({
          description: 'Comma-separated beta feature tokens for opting into experimental features.',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateAgentRunRequestSchema),
  response: Schema.toStandardSchemaV1(AgentRunSchema),
})

export const getAgentRunsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: AgentRunIdSchema.annotate({ description: 'Agent run ID.' }) }),
  ),
  response: Schema.toStandardSchemaV1(AgentRunSchema),
})

export const deleteAgentRunsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: AgentRunIdSchema.annotate({ description: 'Agent run ID.' }) }),
  ),
  response: Schema.toStandardSchemaV1(DeleteAgentRunResponseSchema),
})

export const postAgentRunsIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: AgentRunIdSchema.annotate({ description: 'Agent run ID.' }) }),
  ),
  response: Schema.toStandardSchemaV1(AgentRunSchema),
})

export const postAgentRunsIdStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: AgentRunIdSchema.annotate({ description: 'Agent run ID.' }) }),
  ),
  response: Schema.toStandardSchemaV1(AgentRunSchema),
})

export const getAgentRunsIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: AgentRunIdSchema.annotate({ description: 'Agent run ID.' }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({ description: 'Number of results per page' }),
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Cursor for pagination. Use the `nextCursor` value from the previous event list response.',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.optionalKey(
        Schema.Literals(['application/json', 'text/event-stream']).annotate({
          description: 'Set to `text/event-stream` to receive server-sent events.',
        }),
      ),
      'last-event-id': Schema.optionalKey(
        Schema.String.annotate({
          description: 'For SSE replay, return only events after this event ID.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AgentRunEventListSchema),
})

export const getBatchesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Pagination cursor from a previous response' }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({
          description:
            'Maximum number of batches to return per page. Defaults to 100 when omitted; there is no upper bound.',
        }),
      status: Schema.optionalKey(
        Schema.Literal('completed').annotate({
          description:
            'Return only completed batches, ordered by expiry. Send it on every page request when paginating.',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'exa-beta': Schema.Literal('batches-2026-06-06').annotate({
        description: 'Required beta token for the Batch API.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(BatchListSchema),
})

export const postBatchesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'exa-beta': Schema.Literal('batches-2026-06-06').annotate({
        description: 'Required beta token for the Batch API.',
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateBatchRequestSchema),
  response: Schema.toStandardSchemaV1(BatchSchema),
})

export const getBatchesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Batch ID.' }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'exa-beta': Schema.Literal('batches-2026-06-06').annotate({
        description: 'Required beta token for the Batch API.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(BatchSchema),
})

export const deleteBatchesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Batch ID.' }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'exa-beta': Schema.Literal('batches-2026-06-06').annotate({
        description: 'Required beta token for the Batch API.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeletedBatchSchema),
})

export const postBatchesIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ description: 'Batch ID.' }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'exa-beta': Schema.Literal('batches-2026-06-06').annotate({
        description: 'Required beta token for the Batch API.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(BatchSchema),
})

export const getV0TeamsMeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(WebsetsTeamInfoSchema),
})

export const getV0WebsetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      search: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 2, {
            expected: 'a string of at least 2 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 50, {
            expected: 'a string of at most 50 characters',
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListWebsetsResponseSchema),
})

export const postV0WebsetsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateWebsetParametersSchema),
  response: Schema.toStandardSchemaV1(WebsetSchema),
})

export const getV0WebsetsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('items'))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetWebsetResponseSchema),
})

export const postV0WebsetsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateWebsetRequestSchema),
  response: Schema.toStandardSchemaV1(WebsetSchema),
})

export const deleteV0WebsetsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(WebsetSchema),
})

export const postV0WebsetsIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(WebsetSchema),
})

export const postV0WebsetsWebsetSearchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webset: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateWebsetSearchParametersSchema),
  response: Schema.toStandardSchemaV1(WebsetSearchSchema),
})

export const getV0WebsetsWebsetSearchesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webset: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(WebsetSearchSchema),
})

export const postV0WebsetsWebsetSearchesIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webset: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(WebsetSearchSchema),
})

export const postV0WebsetsWebsetEnrichmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webset: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateEnrichmentParametersSchema),
  response: Schema.toStandardSchemaV1(WebsetEnrichmentSchema),
})

export const getV0WebsetsWebsetEnrichmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webset: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(WebsetEnrichmentSchema),
})

export const deleteV0WebsetsWebsetEnrichmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webset: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(WebsetEnrichmentSchema),
})

export const patchV0WebsetsWebsetEnrichmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webset: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateEnrichmentParametersSchema),
})

export const postV0WebsetsWebsetEnrichmentsIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webset: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(WebsetEnrichmentSchema),
})

export const getV0WebsetsWebsetItemsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webset: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(WebsetItemSchema),
})

export const deleteV0WebsetsWebsetItemsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webset: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(WebsetItemSchema),
})

export const getV0WebsetsWebsetItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ webset: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      sourceId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListWebsetItemResponseSchema),
})

export const postV0WebsetsPreviewHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(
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
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PreviewWebsetParametersSchema),
  response: Schema.toStandardSchemaV1(PreviewWebsetResponseSchema),
})

export const getV0MonitorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      websetId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListMonitorsResponseSchema),
})

export const postV0MonitorsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateMonitorParametersSchema),
  response: Schema.toStandardSchemaV1(MonitorSchema),
})

export const getV0MonitorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(MonitorSchema),
})

export const deleteV0MonitorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(MonitorSchema),
})

export const patchV0MonitorsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateMonitorSchema),
  response: Schema.toStandardSchemaV1(MonitorSchema),
})

export const getV0MonitorsMonitorRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ monitor: Schema.String })),
  response: Schema.toStandardSchemaV1(ListMonitorRunsResponseSchema),
})

export const getV0MonitorsMonitorRunsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ monitor: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(MonitorRunSchema),
})

export const getV0ImportsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListImportsResponseSchema),
})

export const postV0ImportsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateImportParametersSchema),
  response: Schema.toStandardSchemaV1(CreateImportResponseSchema),
})

export const getV0ImportsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ImportSchema),
})

export const deleteV0ImportsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ImportSchema),
})

export const patchV0ImportsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateImportSchema),
  response: Schema.toStandardSchemaV1(ImportSchema),
})

export const getV0WebhooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListWebhooksResponseSchema),
})

export const postV0WebhooksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateWebhookParametersSchema),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const getV0WebhooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const deleteV0WebhooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const patchV0WebhooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateWebhookParametersSchema),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const getV0WebhooksIdAttemptsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      eventType: Schema.optionalKey(EventTypeSchema),
      successful: Schema.optionalKey(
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListWebhookAttemptsResponseSchema),
})

export const getV0EventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
            ),
          ),
        ),
      ),
      createdBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListEventsResponseSchema),
})

export const getV0EventsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(EventSchema),
})
