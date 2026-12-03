import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const JsonValueSchema = Type.Cyclic(
  {
    JsonValueSchema: Type.Union(
      [
        Type.Null(),
        Type.Boolean(),
        Type.Number(),
        Type.String(),
        Type.Array(Type.Ref('JsonValueSchema')),
        Type.Record(Type.String(), Type.Ref('JsonValueSchema'), { propertyNames: Type.String() }),
      ],
      { description: 'Any JSON value.' },
    ),
  },
  'JsonValueSchema',
  { ref: 'JsonValue' },
)

export type JsonValue = Static<typeof JsonValueSchema>

export const ContentsOptionsSchema = Type.Object(
  {
    text: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Optional(
              Type.Boolean({
                description:
                  'If true, returns full page text with default settings. If false, disables text return.',
                default: false,
              }),
            ),
            Type.Object(
              {
                maxCharacters: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      minimum: 1,
                      maximum: 1000000,
                      description:
                        'Maximum character limit for the full page text. Useful for controlling response size and API costs.',
                    }),
                    Type.Null(),
                  ]),
                ),
                includeHtmlTags: Type.Optional(
                  Type.Union([
                    Type.Optional(
                      Type.Boolean({
                        description:
                          'If true, include lightweight HTML tags in returned text instead of plain markdown-style text.',
                        default: false,
                      }),
                    ),
                    Type.Null(),
                  ]),
                ),
                verbosity: Type.Optional(
                  Type.Union([
                    Type.Optional(
                      Type.Union(
                        [Type.Literal('compact'), Type.Literal('standard'), Type.Literal('full')],
                        {
                          description:
                            'Controls text rendering verbosity. compact focuses on main content, standard includes more surrounding page context, and full requests the most complete rendered text. Some pages may produce identical standard and full output.',
                          default: 'compact',
                        },
                      ),
                    ),
                    Type.Null(),
                  ]),
                ),
                includeSections: Type.Optional(
                  Type.Union([
                    Type.Array(
                      Type.Union([
                        Type.Literal('header'),
                        Type.Literal('navigation'),
                        Type.Literal('banner'),
                        Type.Literal('body'),
                        Type.Literal('sidebar'),
                        Type.Literal('footer'),
                        Type.Literal('metadata'),
                      ]),
                      {
                        description:
                          'Best-effort. Only include content classified into these semantic page sections. Section classification may be unavailable or incomplete for some pages; validate output if strict filtering is required.',
                      },
                    ),
                    Type.Null(),
                  ]),
                ),
                excludeSections: Type.Optional(
                  Type.Union([
                    Type.Array(
                      Type.Union([
                        Type.Literal('header'),
                        Type.Literal('navigation'),
                        Type.Literal('banner'),
                        Type.Literal('body'),
                        Type.Literal('sidebar'),
                        Type.Literal('footer'),
                        Type.Literal('metadata'),
                      ]),
                      {
                        description:
                          'Exclude content classified into these semantic page sections. Section classification is best-effort.',
                      },
                    ),
                    Type.Null(),
                  ]),
                ),
              },
              {
                description:
                  'Advanced options for controlling text extraction. Use this when you need to limit text length or include HTML structure. Set `maxAgeHours: 0` to apply `includeHtmlTags`, `verbosity`, and section filters to freshly fetched content.',
              },
            ),
          ],
          { description: 'Text extraction options for each result.' },
        ),
        Type.Null(),
      ]),
    ),
    highlights: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Optional(
              Type.Boolean({
                description:
                  'If true, returns highlights with default settings. If false, disables highlights.',
                default: false,
              }),
            ),
            Type.Object(
              {
                query: Type.Optional(
                  Type.Union([
                    Type.String({
                      description: 'Custom query that guides which highlights the LLM picks.',
                    }),
                    Type.Null(),
                  ]),
                ),
                verbosity: Type.Optional(
                  Type.Union([
                    Type.Union(
                      [Type.Literal('low'), Type.Literal('medium'), Type.Literal('high')],
                      {
                        description:
                          'Preset highlight length: `low`, `medium`, and `high` allocate progressively larger token budgets for the returned highlights. With highlights.dynamic, the preset sets a single shared budget across the whole result set instead of a per-URL budget. Exact budgets are tuned by Exa and may change. Not compatible with maxCharacters or numSentences. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `verbosity` without it are rejected.',
                      },
                    ),
                    Type.Null(),
                  ]),
                ),
                dynamic: Type.Optional(
                  Type.Union([
                    Type.Boolean({
                      description:
                        'Enable Dynamic Highlights (research preview): considers all results together and allocates a single shared context budget across the result set instead of a per-document budget. Not compatible with maxCharacters. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `dynamic` without it are rejected.',
                    }),
                    Type.Null(),
                  ]),
                ),
                maxCharacters: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      minimum: 1,
                      maximum: 1000000,
                      description:
                        'Maximum number of characters to return for highlights. Controls the total length of highlight text returned per URL. Not compatible with highlights.dynamic.',
                    }),
                    Type.Null(),
                  ]),
                ),
                numSentences: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      minimum: 1,
                      description:
                        'Deprecated. Use `maxCharacters` instead. Currently mapped to a character budget of about 1333 characters per sentence. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
                      deprecated: true,
                    }),
                    Type.Null(),
                  ]),
                ),
                highlightsPerUrl: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      minimum: 1,
                      description:
                        'Deprecated. Currently ignored. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
                      deprecated: true,
                    }),
                    Type.Null(),
                  ]),
                ),
              },
              {
                description:
                  'Advanced options for steering highlight extraction. Pass highlights: true for the highest-quality default; supply this object only when you need to guide selection with your own query.',
              },
            ),
          ],
          { description: 'Text snippets the LLM identifies as most relevant from each page.' },
        ),
        Type.Null(),
      ]),
    ),
    summary: Type.Optional(
      Type.Union([
        Type.Object(
          {
            query: Type.Optional(
              Type.Union([
                Type.String({ description: 'Custom query for the LLM-generated summary.' }),
                Type.Null(),
              ]),
            ),
            schema: Type.Optional(
              Type.Union([
                Type.Record(Type.String(), JsonValueSchema, {
                  propertyNames: Type.String(),
                  description:
                    'JSON schema for structured output from summary. See https://json-schema.org/overview/what-is-jsonschema for JSON Schema documentation.',
                }),
                Type.Null(),
              ]),
            ),
          },
          { description: 'Summary of the webpage.' },
        ),
        Type.Null(),
      ]),
    ),
    extras: Type.Optional(
      Type.Union([
        Type.Object(
          {
            links: Type.Optional(
              Type.Union([
                Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    maximum: 1000,
                    description: 'Number of URLs to return from each webpage.',
                    default: 0,
                  }),
                ),
                Type.Null(),
              ]),
            ),
            imageLinks: Type.Optional(
              Type.Union([
                Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    maximum: 1000,
                    description: 'Number of images to return for each result.',
                    default: 0,
                  }),
                ),
                Type.Null(),
              ]),
            ),
            richImageLinks: Type.Optional(
              Type.Union([
                Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    maximum: 1000,
                    description: 'Number of rich image links to return for each result.',
                    default: 0,
                  }),
                ),
                Type.Null(),
              ]),
            ),
            richLinks: Type.Optional(
              Type.Union([
                Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    maximum: 1000,
                    description: 'Deprecated. Number of rich links to return for each result.',
                    deprecated: true,
                    default: 0,
                  }),
                ),
                Type.Null(),
              ]),
            ),
            codeBlocks: Type.Optional(
              Type.Union([
                Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    maximum: 1000,
                    description: 'Deprecated. Number of code blocks to return for each result.',
                    deprecated: true,
                    default: 0,
                  }),
                ),
                Type.Null(),
              ]),
            ),
          },
          { description: 'Extra parameters to pass.' },
        ),
        Type.Null(),
      ]),
    ),
    livecrawlTimeout: Type.Optional(
      Type.Union([
        Type.Optional(
          Type.Integer({
            exclusiveMinimum: 0,
            maximum: 90000,
            description: 'The timeout for livecrawling in milliseconds.',
            default: 10000,
          }),
        ),
        Type.Null(),
      ]),
    ),
    maxAgeHours: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -1,
          maximum: 720,
          description:
            'Maximum age of cached content, in hours, up to 720. Cached content younger than this is used, and older pages are fetched fresh. `0` always fetches fresh content and `-1` always uses the cache. When omitted, cached content is used when available and pages without it are fetched live.',
        }),
        Type.Null(),
      ]),
    ),
    snapshotAsOf: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.String({ format: 'date-time', description: 'ISO 8601 date-time.' }),
            Type.String({
              format: 'date',
              description: 'ISO 8601 date (`YYYY-MM-DD`), interpreted as midnight UTC.',
            }),
          ],
          {
            description:
              'Return the newest stored version of each page as of this instant. Accepts an ISO 8601 date-time (`2026-01-15T00:00:00Z`) or a date-only value (`2026-01-15`), which is interpreted as midnight UTC. Historical requests are served from stored versions only and never fetch the live page.',
          },
        ),
        Type.Null(),
      ]),
    ),
    context: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Boolean({
              description:
                'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
              deprecated: true,
            }),
            Type.Object(
              {
                maxCharacters: Type.Optional(
                  Type.Integer({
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
        Type.Null(),
      ]),
    ),
    livecrawl: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('never'),
            Type.Literal('always'),
            Type.Literal('fallback'),
            Type.Literal('preferred'),
          ],
          {
            description:
              'Deprecated. Use `maxAgeHours` instead. Does not guarantee freshly fetched content. Cannot be combined with `maxAgeHours`.',
            deprecated: true,
          },
        ),
        Type.Null(),
      ]),
    ),
    crawledBeforeDate: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Deprecated. Use `snapshotAsOf` instead. Alias of snapshotAsOf with identical behavior.',
        deprecated: true,
      }),
    ),
    subpages: Type.Optional(
      Type.Union([
        Type.Optional(
          Type.Integer({
            minimum: 0,
            maximum: 100,
            description:
              'Deprecated. The number of subpages to crawl for each result. The actual number crawled may be limited by system constraints. To crawl subpages, send the result URLs to `/contents` with `subpages`.',
            deprecated: true,
            default: 0,
          }),
        ),
        Type.Null(),
      ]),
    ),
    subpageTarget: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.String({ minLength: 1, maxLength: 100 }),
            Type.Array(Type.String({ minLength: 1, maxLength: 100 }), {
              minItems: 0,
              maxItems: 100,
            }),
          ],
          {
            description:
              'Deprecated. Term to find specific subpages of search results. Can be a single string or an array of strings. To target subpages, send the result URLs to `/contents` with `subpageTarget`.',
            deprecated: true,
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ContentsOptions' },
)

export type ContentsOptions = Static<typeof ContentsOptionsSchema>

export const OutputSchemaTextSchema = Type.Object(
  { type: Type.Literal('text'), description: Type.Optional(Type.String()) },
  { ref: 'OutputSchemaText' },
)

export type OutputSchemaText = Static<typeof OutputSchemaTextSchema>

export const OutputSchemaObjectSchema = Type.Object(
  {
    type: Type.Literal('object'),
    description: Type.Optional(Type.String()),
    properties: Type.Optional(
      Type.Record(Type.String(), JsonValueSchema, { propertyNames: Type.String() }),
    ),
    required: Type.Optional(Type.Array(Type.String())),
    additionalProperties: Type.Optional(Type.Boolean()),
  },
  { ref: 'OutputSchemaObject', additionalProperties: JsonValueSchema },
)

export type OutputSchemaObject = Static<typeof OutputSchemaObjectSchema>

export const SearchRequestSchema = Type.Object(
  {
    includeDomains: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          maxItems: 1200,
          description:
            'List of domains or domain paths to include in the search. Each entry can be a hostname (for example, `example.com`), a hostname with a path prefix (for example, `example.com/docs`), or a wildcard subdomain (for example, `*.example.com`). If specified, results will only come from the matching domains or paths. Use this parameter for domain or path filtering instead of adding a `site:` operator to the query.',
        }),
        Type.Null(),
      ]),
    ),
    excludeDomains: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          maxItems: 1200,
          description:
            'List of domains or domain paths to exclude from search results. Each entry can be a hostname (for example, `example.com`), a hostname with a path prefix (for example, `example.com/docs`), or a wildcard subdomain (for example, `*.example.com`). If specified, no results will be returned from the matching domains or paths. Use this parameter for domain or path filtering instead of adding a `site:` operator to the query.',
        }),
        Type.Null(),
      ]),
    ),
    startPublishedDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Only links with a published date after this will be returned. Must be specified in ISO 8601 format.',
        }),
        Type.Null(),
      ]),
    ),
    endPublishedDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Only links with a published date before this will be returned. Must be specified in ISO 8601 format.',
        }),
        Type.Null(),
      ]),
    ),
    numResults: Type.Optional(
      Type.Union([
        Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 100,
            description:
              'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
            default: 10,
          }),
        ),
        Type.Null(),
      ]),
    ),
    moderation: Type.Optional(
      Type.Union([
        Type.Optional(
          Type.Boolean({
            description: 'Enable content moderation to filter unsafe content from search results.',
            default: false,
          }),
        ),
        Type.Null(),
      ]),
    ),
    contents: Type.Optional(Type.Union([ContentsOptionsSchema, Type.Null()])),
    query: Type.String({ minLength: 1, description: 'The query string for the search.' }),
    additionalQueries: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          minItems: 1,
          maxItems: 10,
          description:
            'Additional query variations for deep-search variants. Only works with a deep-search type. When provided, these queries are used alongside the main query for broader results.',
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('auto', {
            description:
              'The default. A balanced mode that optimizes for both quality and speed and is recommended for most applications.',
          }),
          Type.Literal('lite', {
            description:
              'Low-cost, low-latency search for real-time and interactive experiences such as chat, voice agents, and autocomplete. Accepts only `query` (a single string), `objective`, `userIdentifier`, `metadata`, `category`, `numResults`, `contents.highlights`, `contents.text`, `contents.snapshotAsOf`, `userLocation`, `includeDomains`, `excludeDomains`, `startPublishedDate`, `endPublishedDate`, `moderation`, and `compliance`; a request that sets any other parameter is rejected. Serves cached content only; it never fetches live, so the freshness options are rejected.',
          }),
          Type.Literal('deep-lite', {
            description:
              'Performs lightweight research with synthesized results and a consistent 4-second latency, lower than full deep search.',
          }),
          Type.Literal('deep', {
            description: 'Conducts comprehensive multi-step research with synthesis.',
          }),
          Type.Literal('instant', {
            description:
              'Legacy. Use `lite` instead. Runs a minimum-latency search that trades some search depth for speed. Unlike `lite`, it accepts every search parameter.',
          }),
          Type.Literal('fast', {
            description:
              'Legacy. Use `lite` instead. Runs a reduced-latency search for user-facing and interactive workflows. Unlike `lite`, it accepts every search parameter.',
          }),
          Type.Literal('deep-reasoning', {
            description:
              'Legacy. Use `deep` instead. Runs `deep` with stronger reasoning at each step, for complex analysis and decision-making tasks. For agentic, multi-step research, use the Agent API.',
          }),
          Type.String(),
          Type.Null(),
        ],
        {
          description:
            'The search mode to use. Defaults to `auto`, a balanced mode recommended for most applications.\n\n- `auto`: The default. A balanced mode that optimizes for both quality and speed and is recommended for most applications.\n- `lite`: Low-cost, low-latency search for real-time and interactive experiences such as chat, voice agents, and autocomplete. Accepts only `query` (a single string), `objective`, `userIdentifier`, `metadata`, `category`, `numResults`, `contents.highlights`, `contents.text`, `contents.snapshotAsOf`, `userLocation`, `includeDomains`, `excludeDomains`, `startPublishedDate`, `endPublishedDate`, `moderation`, and `compliance`; a request that sets any other parameter is rejected. Serves cached content only; it never fetches live, so the freshness options are rejected.\n- `deep-lite`: Performs lightweight research with synthesized results and a consistent 4-second latency, lower than full deep search.\n- `deep`: Conducts comprehensive multi-step research with synthesis.\n- `instant`: Legacy. Use `lite` instead. Runs a minimum-latency search that trades some search depth for speed. Unlike `lite`, it accepts every search parameter.\n- `fast`: Legacy. Use `lite` instead. Runs a reduced-latency search for user-facing and interactive workflows. Unlike `lite`, it accepts every search parameter.\n- `deep-reasoning`: Legacy. Use `deep` instead. Runs `deep` with stronger reasoning at each step, for complex analysis and decision-making tasks. For agentic, multi-step research, use the Agent API.',
          default: 'auto',
        },
      ),
    ),
    category: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('company'),
            Type.Literal('publication'),
            Type.Literal('news'),
            Type.Literal('personal site'),
            Type.Literal('financial report'),
            Type.Literal('people'),
          ],
          {
            description:
              'A data category to focus on. Other strings are accepted and used as category hints. `people` and `company` return higher-quality people profiles and company pages. `publication` returns scholarly publications such as research papers, preprints, and journal articles, with metadata like authors, venue, and citations. `company` and `people` do not support `startPublishedDate` or `endPublishedDate`, and `people` also does not support `excludeDomains`. Requests that set an unsupported filter return a 400 error.',
          },
        ),
        Type.Null(),
      ]),
    ),
    userLocation: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.String({
              description: 'The two-letter ISO 3166-1 country code of the user, e.g. `US`.',
            }),
            Type.Object(
              {
                country: Type.String({
                  description: 'The two-letter ISO 3166-1 country code of the user, e.g. `US`.',
                }),
              },
              {
                additionalProperties: false,
                description: "The user's country only. Equivalent to the string form.",
              },
            ),
            Type.Object(
              {
                country: Type.Optional(
                  Type.String({
                    description: 'The two-letter ISO 3166-1 country code of the user, e.g. `US`.',
                  }),
                ),
                latitude: Type.Number({
                  minimum: -90,
                  maximum: 90,
                  description: "The user's latitude in decimal degrees.",
                }),
                longitude: Type.Number({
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
        Type.Null(),
      ]),
    ),
    compliance: Type.Optional(
      Type.Union([
        Type.Literal('hipaa', {
          description:
            'Enterprise-only compliance mode. Set to `hipaa` for HIPAA mode. Requires cache-only retrieval with supported parameters. See the HIPAA docs for details.',
        }),
        Type.Null(),
      ]),
    ),
    outputSchema: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Intersect([OutputSchemaTextSchema, Type.Object({ type: Type.Literal('text') })]),
            Type.Intersect([
              OutputSchemaObjectSchema,
              Type.Object({ type: Type.Literal('object') }),
            ]),
          ],
          {
            description:
              'JSON schema for synthesized output. Supported root types are "text" and "object". When provided, the response includes an output object whose content matches this schema. Works with every search type and adds about 2 seconds of synthesis latency on top of the selected search type. Object schemas are limited to 10 properties in total (nested and array items properties count toward the limit) and 2 levels of nesting, and every array must define items.',
          },
        ),
        Type.Null(),
      ]),
    ),
    objective: Type.Optional(
      Type.Union([Type.String({ maxLength: 4096 }), Type.Null()], {
        description:
          'The broader goal this search serves: the task the caller is working on, beyond the query itself. When exposing this field to an agent as a tool parameter, describe it as: "Goal for this search turn; say which documents should rank first, which should be excluded, and what specific facts or figures to pull from them."',
      }),
    ),
    userIdentifier: Type.Optional(
      Type.Union(
        [Type.String({ pattern: '^[A-Za-z0-9_-]+$', minLength: 1, maxLength: 64 }), Type.Null()],
        {
          description:
            'An opaque ID your platform assigns to the end user this request is made for, such as a UUID. Lets Exa attribute usage to that end user rather than your whole team. Must not contain personal information such as an email address, phone number, username, or name. Hash such values before sending them. 1 to 64 characters: letters, digits, underscores, and hyphens. Retained even when your team has Zero Data Retention enabled. Does not affect results.',
          examples: ['7f3a9c52-1d4e-4b8a-9e60-2c5d8a1f0b37'],
        },
      ),
    ),
    systemPrompt: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Additional instructions that guide generated output or agent behavior. Use this for source preferences, novelty constraints, duplication constraints, or other behavior guidance.',
        }),
        Type.Null(),
      ]),
    ),
    stream: Type.Optional(
      Type.Union([
        Type.Optional(
          Type.Boolean({
            description:
              'Requests server-sent events for synthesized output streaming. Streaming is currently used only when outputSchema is provided; otherwise the endpoint returns the normal JSON search response.',
            default: false,
          }),
        ),
        Type.Null(),
      ]),
    ),
    startCrawlDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            "Deprecated. Ignored by the API. Setting it adds an `IGNORED_FIELD` warning to the response's `warnings`.",
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    endCrawlDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            "Deprecated. Ignored by the API. Setting it adds an `IGNORED_FIELD` warning to the response's `warnings`.",
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    includeText: Type.Optional(
      Type.Union([Type.Array(Type.String({ maxLength: 4096 }), { maxItems: 50 }), Type.Null()], {
        description:
          'Deprecated. List of strings that must be present in the webpage text of results. Matching is approximate (word-level rather than exact phrase), so a multi-word entry can match pages where its words appear separately. Up to 50 strings, each up to 4096 characters.',
        deprecated: true,
      }),
    ),
    excludeText: Type.Optional(
      Type.Union([Type.Array(Type.String({ maxLength: 4096 }), { maxItems: 50 }), Type.Null()], {
        description:
          'Deprecated. List of strings that must not be present in the webpage text of results. Matching is approximate (word-level rather than exact phrase). Up to 50 strings, each up to 4096 characters.',
        deprecated: true,
      }),
    ),
    context: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Boolean({
              description:
                'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
              deprecated: true,
            }),
            Type.Object(
              {
                maxCharacters: Type.Optional(
                  Type.Integer({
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
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SearchRequest' },
)

export type SearchRequest = Static<typeof SearchRequestSchema>

export const ContentsRequestSchema = Type.Union([Type.Any(), Type.Any()], {
  ref: 'ContentsRequest',
  description: 'Provide either `ids` or `urls`, but not both.',
})

export type ContentsRequest = Static<typeof ContentsRequestSchema>

export const AnswerRequestSchema = Type.Object(
  {
    query: Type.String({
      minLength: 1,
      description: 'Natural-language question or instructions for the request.',
    }),
    stream: Type.Optional(
      Type.Boolean({
        description: 'If true, the response is returned as a server-sent events (SSE) stream.',
        default: false,
      }),
    ),
    text: Type.Optional(
      Type.Boolean({
        description:
          'If true, returns full page text with default settings. If false, disables text return.',
        default: false,
      }),
    ),
    model: Type.Optional(
      Type.Union(
        [
          Type.Literal('exa'),
          Type.Literal('exa-pro'),
          Type.Literal('exa-research'),
          Type.Literal('exa-fast'),
        ],
        { description: 'The model used to generate the answer.', default: 'exa' },
      ),
    ),
    systemPrompt: Type.Optional(
      Type.String({
        description:
          'Additional instructions that guide generated output or agent behavior. Use this for source preferences, novelty constraints, duplication constraints, or other behavior guidance.',
      }),
    ),
    userLocation: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.String({
              description: 'The two-letter ISO 3166-1 country code of the user, e.g. `US`.',
            }),
            Type.Object(
              {
                country: Type.String({
                  description: 'The two-letter ISO 3166-1 country code of the user, e.g. `US`.',
                }),
              },
              {
                additionalProperties: false,
                description: "The user's country only. Equivalent to the string form.",
              },
            ),
            Type.Object(
              {
                country: Type.Optional(
                  Type.String({
                    description: 'The two-letter ISO 3166-1 country code of the user, e.g. `US`.',
                  }),
                ),
                latitude: Type.Number({
                  minimum: -90,
                  maximum: 90,
                  description: "The user's latitude in decimal degrees.",
                }),
                longitude: Type.Number({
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
        Type.Null(),
      ]),
    ),
    outputSchema: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(
            Type.String({ description: 'The root schema type (typically "object").' }),
          ),
          properties: Type.Optional(
            Type.Record(Type.String(), JsonValueSchema, {
              propertyNames: Type.String(),
              description:
                'An object where each key is a property name and each value is a JSON Schema describing that property (with `type`, `description`, etc).',
            }),
          ),
          required: Type.Optional(
            Type.Array(Type.String(), { description: 'List of required property names.' }),
          ),
          description: Type.Optional(Type.String({ description: 'A description of the schema.' })),
          additionalProperties: Type.Optional(
            Type.Boolean({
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
    userIdentifier: Type.Optional(
      Type.Union(
        [Type.String({ pattern: '^[A-Za-z0-9_-]+$', minLength: 1, maxLength: 64 }), Type.Null()],
        {
          description:
            'An opaque ID your platform assigns to the end user this request is made for, such as a UUID. Lets Exa attribute usage to that end user rather than your whole team. Must not contain personal information such as an email address, phone number, username, or name. Hash such values before sending them. 1 to 64 characters: letters, digits, underscores, and hyphens. Retained even when your team has Zero Data Retention enabled. Does not affect results.',
          examples: ['7f3a9c52-1d4e-4b8a-9e60-2c5d8a1f0b37'],
        },
      ),
    ),
  },
  { ref: 'AnswerRequest' },
)

export type AnswerRequest = Static<typeof AnswerRequestSchema>

export const FindSimilarRequestSchema = Type.Object(
  {
    includeDomains: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          maxItems: 1200,
          description:
            'List of domains or domain paths to include in the search. Each entry can be a hostname (for example, `example.com`), a hostname with a path prefix (for example, `example.com/docs`), or a wildcard subdomain (for example, `*.example.com`). If specified, results will only come from the matching domains or paths. Use this parameter for domain or path filtering instead of adding a `site:` operator to the query.',
        }),
        Type.Null(),
      ]),
    ),
    excludeDomains: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          maxItems: 1200,
          description:
            'List of domains or domain paths to exclude from search results. Each entry can be a hostname (for example, `example.com`), a hostname with a path prefix (for example, `example.com/docs`), or a wildcard subdomain (for example, `*.example.com`). If specified, no results will be returned from the matching domains or paths. Use this parameter for domain or path filtering instead of adding a `site:` operator to the query.',
        }),
        Type.Null(),
      ]),
    ),
    startPublishedDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Only links with a published date after this will be returned. Must be specified in ISO 8601 format.',
        }),
        Type.Null(),
      ]),
    ),
    endPublishedDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Only links with a published date before this will be returned. Must be specified in ISO 8601 format.',
        }),
        Type.Null(),
      ]),
    ),
    numResults: Type.Optional(
      Type.Union([
        Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 100,
            description:
              'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
            default: 10,
          }),
        ),
        Type.Null(),
      ]),
    ),
    contents: Type.Optional(Type.Union([ContentsOptionsSchema, Type.Null()])),
    url: Type.String({
      minLength: 3,
      description: 'The url for which you would like to find similar links.',
    }),
    category: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('company'),
            Type.Literal('publication'),
            Type.Literal('news'),
            Type.Literal('personal site'),
            Type.Literal('financial report'),
            Type.Literal('people'),
          ],
          {
            description:
              'A data category to focus on. Other strings are accepted and used as category hints. `people` and `company` return higher-quality people profiles and company pages. `publication` returns scholarly publications such as research papers, preprints, and journal articles, with metadata like authors, venue, and citations. With `company` or `people`, domain, URL, published-date, and text filters are ignored.',
          },
        ),
        Type.Null(),
      ]),
    ),
    excludeSourceDomain: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'If true, results from the same domain as the source url are excluded.',
        }),
        Type.Null(),
      ]),
    ),
    startCrawlDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Deprecated. Ignored by the API.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    endCrawlDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Deprecated. Ignored by the API.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    includeText: Type.Optional(
      Type.Union([Type.Array(Type.String({ maxLength: 4096 }), { maxItems: 50 }), Type.Null()], {
        description:
          'Deprecated. List of strings that must be present in the webpage text of results. Matching is approximate (word-level rather than exact phrase), so a multi-word entry can match pages where its words appear separately. Up to 50 strings, each up to 4096 characters. Ignored for the `company` and `people` categories.',
        deprecated: true,
      }),
    ),
    excludeText: Type.Optional(
      Type.Union([Type.Array(Type.String({ maxLength: 4096 }), { maxItems: 50 }), Type.Null()], {
        description:
          'Deprecated. List of strings that must not be present in the webpage text of results. Matching is approximate (word-level rather than exact phrase). Up to 50 strings, each up to 4096 characters. Ignored for the `company` and `people` categories.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'FindSimilarRequest' },
)

export type FindSimilarRequest = Static<typeof FindSimilarRequestSchema>

export const SummaryWithMaxTokensOptionsSchema = Type.Object(
  {
    query: Type.Optional(
      Type.Union([
        Type.String({ description: 'Custom query for the LLM-generated summary.' }),
        Type.Null(),
      ]),
    ),
    maxTokens: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'Deprecated. Maximum tokens for the generated summary.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'SummaryWithMaxTokensOptions' },
)

export type SummaryWithMaxTokensOptions = Static<typeof SummaryWithMaxTokensOptionsSchema>

export const SearchMonitorContentsSchema = Type.Object(
  {
    text: Type.Optional(
      Type.Union(
        [
          Type.Optional(
            Type.Boolean({
              description:
                'If true, returns full page text with default settings. If false, disables text return.',
              default: false,
            }),
          ),
          Type.Object(
            {
              maxCharacters: Type.Optional(
                Type.Union([
                  Type.Integer({
                    minimum: 1,
                    maximum: 1000000,
                    description:
                      'Maximum character limit for the full page text. Useful for controlling response size and API costs.',
                  }),
                  Type.Null(),
                ]),
              ),
              includeHtmlTags: Type.Optional(
                Type.Union([
                  Type.Optional(
                    Type.Boolean({
                      description:
                        'If true, include lightweight HTML tags in returned text instead of plain markdown-style text.',
                      default: false,
                    }),
                  ),
                  Type.Null(),
                ]),
              ),
              verbosity: Type.Optional(
                Type.Union([
                  Type.Optional(
                    Type.Union(
                      [Type.Literal('compact'), Type.Literal('standard'), Type.Literal('full')],
                      {
                        description:
                          'Controls text rendering verbosity. compact focuses on main content, standard includes more surrounding page context, and full requests the most complete rendered text. Some pages may produce identical standard and full output.',
                        default: 'compact',
                      },
                    ),
                  ),
                  Type.Null(),
                ]),
              ),
              includeSections: Type.Optional(
                Type.Union([
                  Type.Array(
                    Type.Union([
                      Type.Literal('header'),
                      Type.Literal('navigation'),
                      Type.Literal('banner'),
                      Type.Literal('body'),
                      Type.Literal('sidebar'),
                      Type.Literal('footer'),
                      Type.Literal('metadata'),
                    ]),
                    {
                      description:
                        'Best-effort. Only include content classified into these semantic page sections. Section classification may be unavailable or incomplete for some pages; validate output if strict filtering is required.',
                    },
                  ),
                  Type.Null(),
                ]),
              ),
              excludeSections: Type.Optional(
                Type.Union([
                  Type.Array(
                    Type.Union([
                      Type.Literal('header'),
                      Type.Literal('navigation'),
                      Type.Literal('banner'),
                      Type.Literal('body'),
                      Type.Literal('sidebar'),
                      Type.Literal('footer'),
                      Type.Literal('metadata'),
                    ]),
                    {
                      description:
                        'Exclude content classified into these semantic page sections. Section classification is best-effort.',
                    },
                  ),
                  Type.Null(),
                ]),
              ),
            },
            {
              description:
                'Advanced options for controlling text extraction. Use this when you need to limit text length or include HTML structure. Set `maxAgeHours: 0` to apply `includeHtmlTags`, `verbosity`, and section filters to freshly fetched content.',
            },
          ),
        ],
        { description: 'Text extraction options for each result.' },
      ),
    ),
    highlights: Type.Optional(
      Type.Union(
        [
          Type.Optional(
            Type.Boolean({
              description:
                'If true, returns highlights with default settings. If false, disables highlights.',
              default: false,
            }),
          ),
          Type.Object(
            {
              query: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'Custom query that guides which highlights the LLM picks.',
                  }),
                  Type.Null(),
                ]),
              ),
              verbosity: Type.Optional(
                Type.Union([
                  Type.Union([Type.Literal('low'), Type.Literal('medium'), Type.Literal('high')], {
                    description:
                      'Preset highlight length: `low`, `medium`, and `high` allocate progressively larger token budgets for the returned highlights. With highlights.dynamic, the preset sets a single shared budget across the whole result set instead of a per-URL budget. Exact budgets are tuned by Exa and may change. Not compatible with maxCharacters or numSentences. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `verbosity` without it are rejected.',
                  }),
                  Type.Null(),
                ]),
              ),
              dynamic: Type.Optional(
                Type.Union([
                  Type.Boolean({
                    description:
                      'Enable Dynamic Highlights (research preview): considers all results together and allocates a single shared context budget across the result set instead of a per-document budget. Not compatible with maxCharacters. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `dynamic` without it are rejected.',
                  }),
                  Type.Null(),
                ]),
              ),
              maxCharacters: Type.Optional(
                Type.Union([
                  Type.Integer({
                    minimum: 1,
                    maximum: 1000000,
                    description:
                      'Maximum number of characters to return for highlights. Controls the total length of highlight text returned per URL. Not compatible with highlights.dynamic.',
                  }),
                  Type.Null(),
                ]),
              ),
              numSentences: Type.Optional(
                Type.Union([
                  Type.Integer({
                    minimum: 1,
                    description:
                      'Deprecated. Use `maxCharacters` instead. Currently mapped to a character budget of about 1333 characters per sentence. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
                    deprecated: true,
                  }),
                  Type.Null(),
                ]),
              ),
              highlightsPerUrl: Type.Optional(
                Type.Union([
                  Type.Integer({
                    minimum: 1,
                    description:
                      'Deprecated. Currently ignored. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
                    deprecated: true,
                  }),
                  Type.Null(),
                ]),
              ),
            },
            {
              description:
                'Advanced options for steering highlight extraction. Pass highlights: true for the highest-quality default; supply this object only when you need to guide selection with your own query.',
            },
          ),
        ],
        { description: 'Text snippets the LLM identifies as most relevant from each page.' },
      ),
    ),
    summary: Type.Optional(
      Type.Union([Type.Boolean(), SummaryWithMaxTokensOptionsSchema], {
        description:
          'Return an LLM-generated summary. Pass `true` for defaults, or an object with `query`.',
      }),
    ),
    extras: Type.Optional(
      Type.Object(
        {
          links: Type.Optional(
            Type.Union([
              Type.Optional(
                Type.Integer({
                  minimum: 0,
                  maximum: 1000,
                  description: 'Number of URLs to return from each webpage.',
                  default: 0,
                }),
              ),
              Type.Null(),
            ]),
          ),
          imageLinks: Type.Optional(
            Type.Union([
              Type.Optional(
                Type.Integer({
                  minimum: 0,
                  maximum: 1000,
                  description: 'Number of images to return for each result.',
                  default: 0,
                }),
              ),
              Type.Null(),
            ]),
          ),
          richImageLinks: Type.Optional(
            Type.Union([
              Type.Optional(
                Type.Integer({
                  minimum: 0,
                  maximum: 1000,
                  description: 'Number of rich image links to return for each result.',
                  default: 0,
                }),
              ),
              Type.Null(),
            ]),
          ),
          richLinks: Type.Optional(
            Type.Union([
              Type.Optional(
                Type.Integer({
                  minimum: 0,
                  maximum: 1000,
                  description: 'Deprecated. Number of rich links to return for each result.',
                  deprecated: true,
                  default: 0,
                }),
              ),
              Type.Null(),
            ]),
          ),
          codeBlocks: Type.Optional(
            Type.Union([
              Type.Optional(
                Type.Integer({
                  minimum: 0,
                  maximum: 1000,
                  description: 'Deprecated. Number of code blocks to return for each result.',
                  deprecated: true,
                  default: 0,
                }),
              ),
              Type.Null(),
            ]),
          ),
        },
        { description: 'Extra parameters to pass.' },
      ),
    ),
    livecrawl: Type.Optional(
      Type.Union(
        [
          Type.Union([
            Type.Literal('never'),
            Type.Literal('always'),
            Type.Literal('fallback'),
            Type.Literal('preferred'),
          ]),
          Type.Literal('auto'),
        ],
        { description: 'Crawl strategy for fetching page content' },
      ),
    ),
    livecrawlTimeout: Type.Optional(
      Type.Integer({
        exclusiveMinimum: 0,
        maximum: 90000,
        description: 'The timeout for livecrawling in milliseconds.',
        default: 10000,
      }),
    ),
    maxAgeHours: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 720,
        description:
          'Maximum age of cached content, in hours, up to 720. Cached content younger than this is used, and older pages are fetched fresh. `0` always fetches fresh content and `-1` always uses the cache. When omitted, cached content is used when available and pages without it are fetched live.',
      }),
    ),
    filterEmptyResults: Type.Optional(
      Type.Boolean({ description: 'Filter out results with no content' }),
    ),
    subpages: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 100,
        description:
          'The number of subpages to crawl. The actual number crawled may be limited by system constraints.',
        default: 0,
      }),
    ),
    subpageTarget: Type.Optional(
      Type.Union(
        [
          Type.String({ minLength: 1, maxLength: 100 }),
          Type.Array(Type.String({ minLength: 1, maxLength: 100 }), { minItems: 0, maxItems: 100 }),
        ],
        {
          description:
            'Term to find specific subpages of search results. Can be a single string or an array of strings.',
        },
      ),
    ),
    context: Type.Optional(
      Type.Union(
        [
          Type.Boolean({
            description:
              'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
            deprecated: true,
          }),
          Type.Object(
            {
              maxCharacters: Type.Optional(
                Type.Integer({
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
    ref: 'SearchMonitorContents',
    description:
      'Content extraction options applied to each search result. All fields are optional.',
  },
)

export type SearchMonitorContents = Static<typeof SearchMonitorContentsSchema>

export const SearchMonitorSearchSchema = Type.Object(
  {
    query: Type.String({ minLength: 1, description: 'The query string for the search.' }),
    numResults: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 100,
        description:
          'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
        default: 10,
      }),
    ),
    includeDomains: Type.Optional(
      Type.Array(Type.String(), { description: 'Restrict search results to these domains.' }),
    ),
    excludeDomains: Type.Optional(
      Type.Array(Type.String(), { description: 'Exclude these domains from search results.' }),
    ),
    contents: Type.Optional(SearchMonitorContentsSchema),
  },
  { ref: 'SearchMonitorSearch' },
)

export type SearchMonitorSearch = Static<typeof SearchMonitorSearchSchema>

export const SearchMonitorTriggerSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('interval', {
        description: 'The type of trigger. Currently only `interval` is supported.',
        default: 'interval',
      }),
    ),
    period: Type.String({
      description:
        'A duration string specifying how often the monitor runs (e.g., "1h", "6h", "1d", "7d"). Single-unit only. Minimum interval is 1 hour. The schedule is anchored to the monitor\'s creation time (e.g., a daily monitor created at 2:30 PM runs daily around 2:30 PM).',
    }),
  },
  { ref: 'SearchMonitorTrigger' },
)

export type SearchMonitorTrigger = Static<typeof SearchMonitorTriggerSchema>

export const SearchMonitorOutputSchemaSchema = Type.Union(
  [
    Type.Union(
      [
        Type.Intersect([OutputSchemaTextSchema, Type.Object({ type: Type.Literal('text') })]),
        Type.Intersect([OutputSchemaObjectSchema, Type.Object({ type: Type.Literal('object') })]),
      ],
      {
        description:
          'JSON schema for synthesized output. Supported root types are "text" and "object". When provided, the response includes an output object whose content matches this schema. Works with every search type and adds about 2 seconds of synthesis latency on top of the selected search type. Object schemas are limited to 10 properties in total (nested and array items properties count toward the limit) and 2 levels of nesting, and every array must define items.',
      },
    ),
    Type.Null(),
  ],
  {
    ref: 'SearchMonitorOutputSchema',
    description:
      'Controls the format of the run output. Defaults to `{ "type": "text" }` if not specified. When `type` is `"text"`, the output is a plain text summary. When `type` is `"object"`, the output is structured JSON. If no `properties` are specified with `"object"` type, a schema is inferred automatically; otherwise the output adheres to the provided schema.',
  },
)

export type SearchMonitorOutputSchema = Static<typeof SearchMonitorOutputSchemaSchema>

export const SearchMonitorWebhookSchema = Type.Object(
  {
    url: Type.String({
      format: 'uri',
      description:
        'The HTTPS URL to receive webhook events. Must not point to localhost or private IP ranges.',
    }),
    events: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('monitor.created'),
          Type.Literal('monitor.updated'),
          Type.Literal('monitor.deleted'),
          Type.Literal('monitor.run.created'),
          Type.Literal('monitor.run.completed'),
        ]),
        { description: 'Which events to subscribe to. Defaults to all events if not specified.' },
      ),
    ),
  },
  { ref: 'SearchMonitorWebhook' },
)

export type SearchMonitorWebhook = Static<typeof SearchMonitorWebhookSchema>

export const CreateSearchMonitorParametersSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'An optional name for the monitor' })),
    search: SearchMonitorSearchSchema,
    trigger: Type.Optional(SearchMonitorTriggerSchema),
    outputSchema: Type.Optional(SearchMonitorOutputSchemaSchema),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        propertyNames: Type.String(),
        description:
          'Optional key-value metadata. Echoed back in webhook deliveries so you can route updates to systems like Slack.',
      }),
    ),
    webhook: SearchMonitorWebhookSchema,
  },
  { ref: 'CreateSearchMonitorParameters' },
)

export type CreateSearchMonitorParameters = Static<typeof CreateSearchMonitorParametersSchema>

export const BatchMonitorsRequestSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('delete'), Type.Literal('pause'), Type.Literal('unpause')], {
      description:
        'The action to perform on matching monitors. `delete` permanently removes them, `pause` sets their status to paused, and `unpause` sets their status to active.',
    }),
    filter: Type.Object(
      {
        name: Type.Optional(
          Type.String({
            maxLength: 250,
            description: 'Filter by name (case-insensitive substring match)',
          }),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('paused'), Type.Literal('disabled')], {
            description: 'Filter by monitor status',
          }),
        ),
        metadata: Type.Optional(
          Type.Record(Type.String(), Type.String({ maxLength: 1000 }), {
            propertyNames: Type.String(),
            description: 'Filter by metadata key-value pairs (exact match, AND semantics)',
          }),
        ),
      },
      {
        description:
          'At least one filter field must be provided to prevent accidental bulk operations.',
      },
    ),
    dry_run: Type.Optional(
      Type.Boolean({
        description:
          'When `true`, returns the monitors that would be affected without performing the action. Defaults to `true`.',
        default: true,
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 500,
        description:
          'Maximum number of monitors to process in a single request. Defaults to 50, maximum 500.',
        default: 50,
      }),
    ),
  },
  { ref: 'BatchMonitorsRequest' },
)

export type BatchMonitorsRequest = Static<typeof BatchMonitorsRequestSchema>

export const UpdateSearchMonitorParametersSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'Update the monitor name' }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('paused')], {
        description: 'Update the monitor status (can only set to `active` or `paused`)',
      }),
    ),
    search: Type.Optional(
      Type.Object(
        {
          query: Type.Optional(
            Type.String({ minLength: 1, description: 'The query string for the search.' }),
          ),
          numResults: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 100,
              description:
                'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
              default: 10,
            }),
          ),
          includeDomains: Type.Optional(
            Type.Array(Type.String(), { description: 'Restrict search results to these domains.' }),
          ),
          excludeDomains: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Exclude these domains from search results.',
            }),
          ),
          contents: Type.Optional(SearchMonitorContentsSchema),
        },
        { description: 'Partial search params to merge. All fields are optional for updates.' },
      ),
    ),
    trigger: Type.Optional(
      Type.Union(
        [
          Type.Object({
            type: Type.Optional(
              Type.Literal('interval', {
                description: 'The type of trigger. Currently only `interval` is supported.',
                default: 'interval',
              }),
            ),
            period: Type.Optional(
              Type.String({
                description:
                  'A duration string specifying how often the monitor runs (e.g., "1h", "6h", "1d", "7d"). Single-unit only. Minimum interval is 1 hour.',
              }),
            ),
          }),
          Type.Null(),
        ],
        { description: 'Update the schedule. Set to null to remove the schedule.' },
      ),
    ),
    outputSchema: Type.Optional(SearchMonitorOutputSchemaSchema),
    metadata: Type.Optional(
      Type.Union(
        [
          Type.Record(Type.String(), Type.String(), {
            propertyNames: Type.String(),
            description: 'Caller-provided key-value metadata for your own tracking.',
          }),
          Type.Null(),
        ],
        {
          description:
            'Update metadata. Set to null to remove. Echoed back in webhook deliveries so you can route updates to systems like Slack.',
        },
      ),
    ),
    webhook: Type.Optional(
      Type.Object(
        {
          url: Type.Optional(
            Type.String({
              format: 'uri',
              description:
                'The HTTPS URL to receive webhook events. Must not point to localhost or private IP ranges.',
            }),
          ),
          events: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('monitor.created'),
                Type.Literal('monitor.updated'),
                Type.Literal('monitor.deleted'),
                Type.Literal('monitor.run.created'),
                Type.Literal('monitor.run.completed'),
              ]),
              {
                description:
                  'Which events to subscribe to. Defaults to all events if not specified.',
              },
            ),
          ),
        },
        { description: 'Partial webhook params to merge. All fields are optional for updates.' },
      ),
    ),
  },
  { ref: 'UpdateSearchMonitorParameters' },
)

export type UpdateSearchMonitorParameters = Static<typeof UpdateSearchMonitorParametersSchema>

export const AgentEffortSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('minimal'),
      Type.Literal('low'),
      Type.Literal('medium'),
      Type.Literal('high'),
      Type.Literal('xhigh'),
      Type.Literal('auto'),
      Type.Literal('ultra'),
    ],
    {
      ref: 'AgentEffort',
      description:
        'Cost and reasoning effort preference for the run. `auto` lets Exa choose the appropriate effort. `ultra` is the highest-effort tier for work where completeness and thoroughness matter more than latency or cost, including large list building, deep multi-source research, and criteria that are hard to verify.',
      default: 'auto',
    },
  ),
)

export type AgentEffort = Static<typeof AgentEffortSchema>

export const AgentRunIdSchema = Type.String({
  ref: 'AgentRunId',
  pattern: '^[A-Za-z0-9_.:-]+$',
  minLength: 1,
  maxLength: 200,
  description: 'Agent run ID. New run IDs are returned with the `agent_run_` prefix.',
})

export type AgentRunId = Static<typeof AgentRunIdSchema>

export const AgentDataSourceProviderSchema = Type.String({
  ref: 'AgentDataSourceProvider',
  minLength: 1,
  description:
    'Identifier of an Exa Connect data provider, such as `fiber` or `financial_datasets`. A team can use the self-serve providers and any provider enabled for it; requesting any other provider returns a 400.',
})

export type AgentDataSourceProvider = Static<typeof AgentDataSourceProviderSchema>

export const AgentDataSourceSchema = Type.Object(
  { provider: AgentDataSourceProviderSchema },
  { ref: 'AgentDataSource' },
)

export type AgentDataSource = Static<typeof AgentDataSourceSchema>

export const AgentBudgetSchema = Type.Object(
  {
    maxCostDollars: Type.Optional(
      Type.Number({
        description:
          'Maximum amount this run can spend in US dollars. Accepts $1–$100 and applies only to `auto` and `ultra`; when omitted, the default cap is $5 for `auto` and $20 for `ultra`.',
      }),
    ),
    maxDurationSeconds: Type.Optional(
      Type.Integer({
        description:
          'Soft wall-clock ceiling for the run in seconds. Accepts 300–10,800 (5 minutes to 3 hours) and applies only to `ultra`. As the run approaches the limit, the agent stops starting new work and returns what it has found with `stopReason: "time_limit_reached"`.',
      }),
    ),
  },
  {
    ref: 'AgentBudget',
    description:
      'Optional per-run spending and duration limits for the metered `auto` and `ultra` efforts. Runs that finish early may cost less than the limit.',
  },
)

export type AgentBudget = Static<typeof AgentBudgetSchema>

export const CreateAgentRunRequestSchema = Type.Object(
  {
    query: Type.String({
      minLength: 1,
      description: 'Natural-language question or instructions for the request.',
    }),
    systemPrompt: Type.Optional(
      Type.String({
        description:
          'Additional instructions that guide generated output or agent behavior. Use this for source preferences, novelty constraints, duplication constraints, or other behavior guidance.',
      }),
    ),
    effort: Type.Optional(AgentEffortSchema),
    input: Type.Optional(
      Type.Object(
        {
          data: Type.Optional(
            Type.Array(
              Type.Record(Type.String(), JsonValueSchema, {
                propertyNames: Type.String(),
                description: 'A JSON object record.',
              }),
              { description: 'Records the agent should process or enrich.' },
            ),
          ),
          exclusion: Type.Optional(
            Type.Array(
              Type.Record(Type.String(), JsonValueSchema, {
                propertyNames: Type.String(),
                description: 'A JSON object record.',
              }),
              { description: 'Records or entities the agent should avoid returning.' },
            ),
          ),
        },
        { description: 'Records to process and records or entities to exclude from the answer.' },
      ),
    ),
    outputSchema: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), JsonValueSchema, {
          propertyNames: Type.String(),
          description:
            'JSON Schema for validated structured output in `output.structured`. Fields unsupported by evidence may be returned as `null`. Supports draft-07, 2019-09, and 2020-12 via `$schema`.',
        }),
        Type.Null(),
      ]),
    ),
    previousRunId: Type.Optional(AgentRunIdSchema),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        propertyNames: Type.String(),
        description: 'Caller-provided metadata stored with the run.',
      }),
    ),
    dataSources: Type.Optional(
      Type.Array(AgentDataSourceSchema, {
        maxItems: 5,
        description:
          "Exa Connect data providers to enable for the run. Each entry enables all of that provider's tools.",
      }),
    ),
    budget: Type.Optional(AgentBudgetSchema),
    userIdentifier: Type.Optional(
      Type.Union(
        [Type.String({ pattern: '^[A-Za-z0-9_-]+$', minLength: 1, maxLength: 64 }), Type.Null()],
        {
          description:
            'An opaque ID your platform assigns to the end user this request is made for, such as a UUID. Lets Exa attribute usage to that end user rather than your whole team. Must not contain personal information such as an email address, phone number, username, or name. Hash such values before sending them. 1 to 64 characters: letters, digits, underscores, and hyphens. Retained even when your team has Zero Data Retention enabled. Does not affect results.',
          examples: ['7f3a9c52-1d4e-4b8a-9e60-2c5d8a1f0b37'],
        },
      ),
    ),
  },
  { ref: 'CreateAgentRunRequest' },
)

export type CreateAgentRunRequest = Static<typeof CreateAgentRunRequestSchema>

export const BatchRequestItemSchema = Type.Object(
  {
    customId: Type.String({
      minLength: 1,
      maxLength: 64,
      description:
        'Your unique handle for this request; keys the result and must be unique in the batch.',
    }),
    method: Type.Literal('POST', {
      description: 'HTTP method of the batched request. POST-only in v1.',
    }),
    url: Type.Union([Type.Literal('/search'), Type.Literal('/agent/runs')], {
      description: 'Target API route for the request.',
    }),
    body: Type.Record(Type.String(), JsonValueSchema, {
      propertyNames: Type.String(),
      description:
        'Request body for the target route. Must be a JSON object; `stream: true` is not allowed.',
    }),
  },
  { ref: 'BatchRequestItem' },
)

export type BatchRequestItem = Static<typeof BatchRequestItemSchema>

export const CreateBatchRequestSchema = Type.Object(
  {
    requests: Type.Array(BatchRequestItemSchema, {
      minItems: 1,
      description: 'The requests to enqueue. Each `customId` must be unique within the batch.',
    }),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        propertyNames: Type.String(),
        description: 'Caller-provided metadata stored with the batch.',
      }),
    ),
  },
  { ref: 'CreateBatchRequest' },
)

export type CreateBatchRequest = Static<typeof CreateBatchRequestSchema>

export const AnswerStreamTextDeltaChunkSchema = Type.Object(
  {
    choices: Type.Array(
      Type.Object(
        {
          index: Type.Integer({ minimum: 0, description: 'Index of this streamed choice.' }),
          delta: Type.Object(
            {
              role: Type.Optional(Type.Literal('assistant')),
              content: Type.Optional(Type.String()),
              refusal: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            },
            {
              additionalProperties: JsonValueSchema,
              description: 'Incremental answer content emitted by the model.',
            },
          ),
          finish_reason: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description: 'Reason this streamed choice finished, when present.',
            }),
          ),
        },
        { additionalProperties: JsonValueSchema },
      ),
      { description: 'Streamed completion choices in the OpenAI chat completions format.' },
    ),
  },
  { ref: 'AnswerStreamTextDeltaChunk', additionalProperties: JsonValueSchema },
)

export type AnswerStreamTextDeltaChunk = Static<typeof AnswerStreamTextDeltaChunkSchema>

export const SearchCompanyEntityOutputSchema = Type.Object(
  {
    id: Type.String({ description: 'Stable company entity identifier.' }),
    type: Type.Literal('company', { description: 'Entity discriminator.' }),
    version: Type.Integer({ minimum: 1, description: 'Entity schema version.' }),
    properties: Type.Object(
      {
        name: Type.Union([Type.String(), Type.Null()], { description: 'Company name.' }),
        foundedYear: Type.Union([Type.Integer(), Type.Null()], {
          description: 'Year the company was founded.',
        }),
        description: Type.Union([Type.String(), Type.Null()], {
          description: 'Short company description.',
        }),
        workforce: Type.Union(
          [
            Type.Object(
              {
                total: Type.Union([Type.Number(), Type.Null()], {
                  description: 'Total estimated employee count.',
                }),
              },
              { additionalProperties: false },
            ),
            Type.Null(),
          ],
          { description: 'Company workforce information.' },
        ),
        headquarters: Type.Union(
          [
            Type.Object(
              {
                address: Type.Union([Type.String(), Type.Null()], {
                  description: 'Company headquarters street address.',
                }),
                city: Type.Union([Type.String(), Type.Null()], {
                  description: 'Company headquarters city.',
                }),
                postalCode: Type.Union([Type.String(), Type.Null()], {
                  description: 'Company headquarters postal code.',
                }),
                country: Type.Union([Type.String(), Type.Null()], {
                  description: 'Company headquarters country.',
                }),
              },
              { additionalProperties: false },
            ),
            Type.Null(),
          ],
          { description: 'Company headquarters information.' },
        ),
        financials: Type.Union(
          [
            Type.Object(
              {
                revenueAnnual: Type.Union([Type.Number(), Type.Null()], {
                  description: 'Estimated annual revenue in USD.',
                }),
                fundingTotal: Type.Union([Type.Number(), Type.Null()], {
                  description: 'Total funding raised in USD.',
                }),
                fundingLatestRound: Type.Union(
                  [
                    Type.Object(
                      {
                        name: Type.Union([Type.String(), Type.Null()], {
                          description: 'Funding round name.',
                        }),
                        date: Type.Union([Type.String(), Type.Null()], {
                          description: 'Funding round date.',
                        }),
                        amount: Type.Union([Type.Number(), Type.Null()], {
                          description: 'Funding round amount in USD.',
                        }),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Null(),
                  ],
                  { description: 'Most recent funding round, when available.' },
                ),
              },
              { additionalProperties: false },
            ),
            Type.Null(),
          ],
          { description: 'Company financial information.' },
        ),
        webTraffic: Type.Union(
          [
            Type.Object(
              {
                visitsMonthly: Type.Union([Type.Number(), Type.Null()], {
                  description: 'Estimated monthly website visits.',
                }),
                countryRank: Type.Union([Type.Integer(), Type.Null()], {
                  description:
                    "Estimated website traffic rank within the company's primary country.",
                }),
                avgDurationSeconds: Type.Union([Type.Number(), Type.Null()], {
                  description: 'Estimated average visit duration, in seconds.',
                }),
                history: Type.Array(
                  Type.Object(
                    {
                      value: Type.Number({
                        description: 'Estimated monthly visits for this period.',
                      }),
                      dateFrom: Type.String({
                        description: 'Start month for this value, formatted as YYYY-MM.',
                      }),
                      dateTo: Type.String({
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
            Type.Null(),
          ],
          { description: 'Company web traffic information.' },
        ),
        research: Type.Union(
          [
            Type.Object(
              {
                worksCount: Type.Union([Type.Integer(), Type.Null()], {
                  description: 'Number of works with an affiliated author.',
                }),
                citationCount: Type.Union([Type.Integer(), Type.Null()], {
                  description: 'Lifetime citation count.',
                }),
                areas: Type.Array(Type.String(), {
                  description: 'Ranked research areas, most active first.',
                }),
                notableWorks: Type.Array(
                  Type.Object(
                    {
                      title: Type.Union([Type.String(), Type.Null()], {
                        description: 'Publication title.',
                      }),
                      year: Type.Union([Type.Integer(), Type.Null()], {
                        description: 'Publication year.',
                      }),
                      venue: Type.Union([Type.String(), Type.Null()], {
                        description: 'Publication venue.',
                      }),
                      citationCount: Type.Union([Type.Integer(), Type.Null()], {
                        description: 'Number of works citing this publication.',
                      }),
                      doi: Type.Union([Type.String(), Type.Null()], {
                        description: 'Digital Object Identifier.',
                      }),
                      id: Type.Union([Type.String(), Type.Null()], {
                        description: 'Resolved publication entity identifier, when available.',
                      }),
                      type: Type.Union(
                        [
                          Type.Union([
                            Type.Literal('article'),
                            Type.Literal('book'),
                            Type.Literal('book-chapter'),
                            Type.Literal('dataset'),
                            Type.Literal('dissertation'),
                            Type.Literal('preprint'),
                            Type.Literal('report'),
                            Type.Literal('review'),
                          ]),
                          Type.Null(),
                        ],
                        { description: 'Publication type.' },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                  { description: 'Most-cited notable works.' },
                ),
                topResearchers: Type.Array(
                  Type.Object(
                    {
                      person: Type.Union(
                        [
                          Type.Object(
                            {
                              name: Type.Union([Type.String(), Type.Null()], {
                                description: 'Referenced person name.',
                              }),
                              id: Type.Union([Type.String(), Type.Null()], {
                                description: 'Referenced person entity identifier.',
                              }),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Null(),
                        ],
                        { description: 'Referenced researcher.' },
                      ),
                      worksCount: Type.Union([Type.Integer(), Type.Null()], {
                        description: 'Number of works produced at the organization.',
                      }),
                      citationCount: Type.Union([Type.Integer(), Type.Null()], {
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
            Type.Null(),
          ],
          { description: 'Company research information.' },
        ),
      },
      { additionalProperties: false, description: 'Company-specific entity fields.' },
    ),
  },
  { ref: 'SearchCompanyEntityOutput', additionalProperties: false },
)

export type SearchCompanyEntityOutput = Static<typeof SearchCompanyEntityOutputSchema>

export const SearchPersonEntityOutputSchema = Type.Object(
  {
    id: Type.String({ description: 'Stable person entity identifier.' }),
    type: Type.Literal('person', { description: 'Entity discriminator.' }),
    version: Type.Integer({ minimum: 1, description: 'Entity schema version.' }),
    properties: Type.Object(
      {
        name: Type.Union([Type.String(), Type.Null()], { description: 'Person name.' }),
        firstName: Type.Union([Type.String(), Type.Null()], { description: 'Person first name.' }),
        lastName: Type.Union([Type.String(), Type.Null()], { description: 'Person last name.' }),
        location: Type.Union([Type.String(), Type.Null()], { description: 'Person location.' }),
        workHistory: Type.Array(
          Type.Object(
            {
              title: Type.Union([Type.String(), Type.Null()], { description: 'Role title.' }),
              location: Type.Union([Type.String(), Type.Null()], { description: 'Role location.' }),
              dates: Type.Union(
                [
                  Type.Object(
                    {
                      from: Type.Union([Type.String(), Type.Null()], {
                        description: 'Start date for the date range.',
                      }),
                      to: Type.Union([Type.String(), Type.Null()], {
                        description: 'End date for the date range.',
                      }),
                    },
                    { additionalProperties: false },
                  ),
                  Type.Null(),
                ],
                { description: 'Role date range.' },
              ),
              company: Type.Union(
                [
                  Type.Object(
                    {
                      id: Type.Union([Type.String(), Type.Null()], {
                        description: 'Referenced company identifier.',
                      }),
                      name: Type.Union([Type.String(), Type.Null()], {
                        description: 'Referenced company name.',
                      }),
                    },
                    { additionalProperties: false },
                  ),
                  Type.Null(),
                ],
                { description: 'Company for this role.' },
              ),
            },
            { additionalProperties: false },
          ),
          { description: 'Known professional roles for this person.' },
        ),
        educationHistory: Type.Array(
          Type.Object(
            {
              degree: Type.Union([Type.String(), Type.Null()], {
                description: 'Degree or credential.',
              }),
              dates: Type.Union(
                [
                  Type.Object(
                    {
                      from: Type.Union([Type.String(), Type.Null()], {
                        description: 'Start date for the date range.',
                      }),
                      to: Type.Union([Type.String(), Type.Null()], {
                        description: 'End date for the date range.',
                      }),
                    },
                    { additionalProperties: false },
                  ),
                  Type.Null(),
                ],
                { description: 'Education date range.' },
              ),
              institution: Type.Union(
                [
                  Type.Object(
                    {
                      id: Type.Union([Type.String(), Type.Null()], {
                        description: 'Referenced institution identifier.',
                      }),
                      name: Type.Union([Type.String(), Type.Null()], {
                        description: 'Referenced institution name.',
                      }),
                    },
                    { additionalProperties: false },
                  ),
                  Type.Null(),
                ],
                { description: 'Education institution.' },
              ),
            },
            { additionalProperties: false },
          ),
          { description: 'Known education history for this person.' },
        ),
        research: Type.Union(
          [
            Type.Object(
              {
                worksCount: Type.Union([Type.Integer(), Type.Null()], {
                  description: 'Lifetime number of works.',
                }),
                citationCount: Type.Union([Type.Integer(), Type.Null()], {
                  description: 'Lifetime citation count.',
                }),
                hIndex: Type.Union([Type.Integer(), Type.Null()], {
                  description: 'Research h-index.',
                }),
                firstPublicationYear: Type.Union([Type.Integer(), Type.Null()], {
                  description: 'Year of the first publication.',
                }),
                latestPublicationYear: Type.Union([Type.Integer(), Type.Null()], {
                  description: 'Year of the latest publication.',
                }),
                areas: Type.Array(Type.String(), {
                  description: 'Ranked research areas, most active first.',
                }),
                notableWorks: Type.Array(
                  Type.Object(
                    {
                      title: Type.Union([Type.String(), Type.Null()], {
                        description: 'Publication title.',
                      }),
                      year: Type.Union([Type.Integer(), Type.Null()], {
                        description: 'Publication year.',
                      }),
                      venue: Type.Union([Type.String(), Type.Null()], {
                        description: 'Publication venue.',
                      }),
                      citationCount: Type.Union([Type.Integer(), Type.Null()], {
                        description: 'Number of works citing this publication.',
                      }),
                      doi: Type.Union([Type.String(), Type.Null()], {
                        description: 'Digital Object Identifier.',
                      }),
                      id: Type.Union([Type.String(), Type.Null()], {
                        description: 'Resolved publication entity identifier, when available.',
                      }),
                      type: Type.Union(
                        [
                          Type.Union([
                            Type.Literal('article'),
                            Type.Literal('book'),
                            Type.Literal('book-chapter'),
                            Type.Literal('dataset'),
                            Type.Literal('dissertation'),
                            Type.Literal('preprint'),
                            Type.Literal('report'),
                            Type.Literal('review'),
                          ]),
                          Type.Null(),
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
            Type.Null(),
          ],
          { description: 'Person research information.' },
        ),
      },
      { additionalProperties: false, description: 'Person-specific entity fields.' },
    ),
  },
  { ref: 'SearchPersonEntityOutput', additionalProperties: false },
)

export type SearchPersonEntityOutput = Static<typeof SearchPersonEntityOutputSchema>

export const SearchPublicationEntityOutputSchema = Type.Object(
  {
    id: Type.String({ description: 'Stable publication entity identifier.' }),
    type: Type.Literal('publication', { description: 'Entity discriminator.' }),
    version: Type.Integer({ minimum: 1, description: 'Entity schema version.' }),
    properties: Type.Object(
      {
        title: Type.Union([Type.String(), Type.Null()], { description: 'Publication title.' }),
        year: Type.Union([Type.Integer(), Type.Null()], { description: 'Publication year.' }),
        date: Type.Union([Type.String(), Type.Null()], { description: 'Publication date.' }),
        type: Type.Union(
          [
            Type.Union([
              Type.Literal('article'),
              Type.Literal('book'),
              Type.Literal('book-chapter'),
              Type.Literal('dataset'),
              Type.Literal('dissertation'),
              Type.Literal('preprint'),
              Type.Literal('report'),
              Type.Literal('review'),
            ]),
            Type.Null(),
          ],
          { description: 'Publication type.' },
        ),
        language: Type.Union([Type.String(), Type.Null()], {
          description: 'Publication language.',
        }),
        citationCount: Type.Union([Type.Integer(), Type.Null()], {
          description: 'Number of works citing this publication (incoming references).',
        }),
        authors: Type.Array(
          Type.Object(
            {
              name: Type.Union([Type.String(), Type.Null()], {
                description: 'Author display name.',
              }),
              id: Type.Union([Type.String(), Type.Null()], {
                description: 'Resolved person entity identifier, when available.',
              }),
            },
            { additionalProperties: false },
          ),
          { description: 'Ordered list of authors.' },
        ),
        referenceCount: Type.Union([Type.Integer(), Type.Null()], {
          description: 'Number of works this publication cites (outgoing references).',
        }),
        abstract: Type.Union([Type.String(), Type.Null()], {
          description: 'Publication abstract text.',
        }),
        doi: Type.Union([Type.String(), Type.Null()], {
          description: 'Bare DOI identifier (e.g. 10.1234/abcd).',
        }),
      },
      { additionalProperties: false, description: 'Publication-specific entity fields.' },
    ),
  },
  { ref: 'SearchPublicationEntityOutput', additionalProperties: false },
)

export type SearchPublicationEntityOutput = Static<typeof SearchPublicationEntityOutputSchema>

export const SearchResultOutputSchema = Type.Object(
  {
    title: Type.String({ description: 'The title of the search result.' }),
    url: Type.String({ format: 'uri', description: 'The URL of the search result.' }),
    publishedDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
      }),
    ),
    author: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'If available, the author of the content.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The temporary ID for the document. Useful for the /contents endpoint.',
      }),
    ),
    image: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL of an image associated with the search result, if available.',
      }),
    ),
    favicon: Type.Optional(
      Type.String({
        format: 'uri',
        description: "The URL of the favicon for the search result's domain.",
      }),
    ),
    text: Type.Optional(
      Type.String({ description: 'The full content text of the search result.' }),
    ),
    highlights: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Array of highlights extracted from the search result content.',
      }),
    ),
    highlightScores: Type.Optional(
      Type.Array(Type.Number(), {
        description: 'Array of cosine similarity scores for each highlighted snippet.',
      }),
    ),
    summary: Type.Optional(Type.String({ description: 'Summary of the webpage.' })),
    subpages: Type.Optional(
      Type.Array(
        Type.Object(
          {
            title: Type.String({ description: 'The title of the search result.' }),
            url: Type.String({ format: 'uri', description: 'The URL of the search result.' }),
            publishedDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
              }),
            ),
            author: Type.Optional(
              Type.Union([Type.String(), Type.Null()], {
                description: 'If available, the author of the content.',
              }),
            ),
            id: Type.Optional(
              Type.String({
                description:
                  'The temporary ID for the document. Useful for the /contents endpoint.',
              }),
            ),
            image: Type.Optional(
              Type.String({
                format: 'uri',
                description: 'The URL of an image associated with the search result, if available.',
              }),
            ),
            favicon: Type.Optional(
              Type.String({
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
    entities: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Intersect([
            SearchCompanyEntityOutputSchema,
            Type.Object({ type: Type.Literal('company') }),
          ]),
          Type.Intersect([
            SearchPersonEntityOutputSchema,
            Type.Object({ type: Type.Literal('person') }),
          ]),
          Type.Intersect([
            SearchPublicationEntityOutputSchema,
            Type.Object({ type: Type.Literal('publication') }),
          ]),
        ]),
        {
          description:
            'Structured entity data for company, person, publication, or product search results. Returned for supported entity-backed categories and for product listing pages.',
        },
      ),
    ),
    extras: Type.Optional(
      Type.Object(
        {
          links: Type.Optional(
            Type.Array(Type.String(), { description: 'Array of links from the search result.' }),
          ),
          imageLinks: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Array of image URLs from the search result.',
            }),
          ),
          richImageLinks: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  url: Type.String({ description: 'The URL of the image.' }),
                  alt: Type.Optional(
                    Type.String({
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
          richLinks: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  url: Type.String({ description: 'The URL of the link.' }),
                  anchor: Type.Optional(
                    Type.String({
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
          codeBlocks: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  text: Type.String({ description: 'The contents of the code block.' }),
                  source: Type.String({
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
  { ref: 'SearchResultOutput', additionalProperties: false },
)

export type SearchResultOutput = Static<typeof SearchResultOutputSchema>

export const CostDollarsOutputSchema = Type.Object(
  {
    total: Type.Optional(
      Type.Number({
        description:
          'Estimated total dollar cost for the completed request. This response value is not an invoice record.',
      }),
    ),
    search: Type.Optional(
      Type.Object(
        {
          neural: Type.Optional(Type.Number({ description: 'Cost of neural search operations.' })),
          keyword: Type.Optional(
            Type.Number({ description: 'Cost of keyword search operations.' }),
          ),
        },
        {
          additionalProperties: false,
          description:
            'Estimated search cost by retrieval mode. Some search types report their cost only in `total`.',
        },
      ),
    ),
    summary: Type.Optional(
      Type.Number({ description: 'Cost of synthesized summary generation for search requests.' }),
    ),
    contents: Type.Optional(
      Type.Object(
        {
          text: Type.Optional(Type.Number({ description: 'Cost of text extraction.' })),
          highlights: Type.Optional(Type.Number({ description: 'Cost of highlight extraction.' })),
          summary: Type.Optional(
            Type.Number({ description: 'Cost of per-result summary generation.' }),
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
    ref: 'CostDollarsOutput',
    additionalProperties: false,
    description:
      'Estimated dollar cost of the request. Which fields appear depends on the endpoint.',
  },
)

export type CostDollarsOutput = Static<typeof CostDollarsOutputSchema>

export const SearchWarningOutputSchema = Type.Object(
  {
    code: Type.String({
      description:
        'Machine-readable warning code, UPPER_SNAKE. `IGNORED_FIELD`: the field at `path` is accepted and has no effect. Codes are an open set: tolerate codes you do not recognize.',
      examples: ['IGNORED_FIELD'],
    }),
    path: Type.String({
      description: 'JSON Pointer to the request field the warning is about.',
      examples: ['/startCrawlDate'],
    }),
    message: Type.String({
      description: 'Human-readable and complete on its own: what to change in the request.',
    }),
  },
  {
    ref: 'SearchWarningOutput',
    additionalProperties: false,
    description:
      'A note about the request itself, for whoever maintains the code that builds it. Log it; do not pass it to a model. A warning never changes the status code or the results.',
  },
)

export type SearchWarningOutput = Static<typeof SearchWarningOutputSchema>

export const SearchNoticeOutputSchema = Type.Object(
  {
    code: Type.String({
      description:
        'Machine-readable notice code, UPPER_SNAKE. `RESTRICTIONS_RELAXED`: the `site:` or exact-phrase restrictions written in the query matched nothing, so the results come from a search with them removed; filters set in the request body were kept. Codes are an open set: tolerate codes you do not recognize.',
      examples: ['RESTRICTIONS_RELAXED'],
    }),
    path: Type.String({
      description: 'JSON Pointer to the request field the notice is about.',
      examples: ['/query'],
    }),
    message: Type.String({
      description: 'Human-readable and complete on its own; written to be shown to a model.',
    }),
    details: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        propertyNames: Type.String(),
        description:
          'Optional extra context for a harness or model. An open object: no schema is promised for its keys, and it never carries information that `message` lacks.',
      }),
    ),
  },
  {
    ref: 'SearchNoticeOutput',
    additionalProperties: false,
    description:
      'A note about how the results were produced, written to be passed to a model with the results.',
  },
)

export type SearchNoticeOutput = Static<typeof SearchNoticeOutputSchema>

export const SearchSynthesisOutputOutputSchema = Type.Object(
  {
    content: Type.Union(
      [
        Type.String(),
        Type.Record(Type.String(), JsonValueSchema, { propertyNames: Type.String() }),
      ],
      {
        description:
          'Synthesized content. String by default, or object when outputSchema is provided.',
      },
    ),
    grounding: Type.Array(
      Type.Object(
        {
          field: Type.String({
            description:
              'Field path in output.content, for example content or companies[0].funding.',
          }),
          citations: Type.Array(
            Type.Object(
              {
                url: Type.String({ format: 'uri', description: 'Source URL.' }),
                title: Type.String({ description: 'Source title.' }),
              },
              { additionalProperties: false },
            ),
            { description: 'Sources supporting this output field.' },
          ),
          confidence: Type.Union(
            [Type.Literal('low'), Type.Literal('medium'), Type.Literal('high')],
            { description: 'Model-reported reliability for this field.' },
          ),
        },
        { additionalProperties: false },
      ),
      { description: 'Field-level grounding for synthesized output.' },
    ),
  },
  {
    ref: 'SearchSynthesisOutputOutput',
    additionalProperties: false,
    description: 'Synthesized output. Returned when outputSchema is provided.',
  },
)

export type SearchSynthesisOutputOutput = Static<typeof SearchSynthesisOutputOutputSchema>

export const SearchSynthesisResponseSchema = Type.Object(
  {
    requestId: Type.Optional(Type.String({ description: 'Unique identifier for the request.' })),
    results: Type.Array(SearchResultOutputSchema, {
      description: 'A list of search results containing title, URL, published date, and author.',
    }),
    costDollars: Type.Optional(CostDollarsOutputSchema),
    searchTime: Type.Optional(
      Type.Number({
        description:
          'Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency.',
      }),
    ),
    warnings: Type.Optional(
      Type.Array(SearchWarningOutputSchema, {
        description:
          'Warnings about the request, such as a field that has no effect. Log them; do not pass them to a model. Omitted when there are none.',
      }),
    ),
    notices: Type.Optional(
      Type.Array(SearchNoticeOutputSchema, {
        description:
          'Notices about how the results were produced. Pass them to your model with the results. Omitted when there are none.',
      }),
    ),
    output: SearchSynthesisOutputOutputSchema,
    resolvedSearchType: Type.Optional(
      Type.String({
        description: 'Deprecated. May be an empty string. Do not branch on this value.',
        deprecated: true,
      }),
    ),
    context: Type.Optional(
      Type.String({
        description:
          'Deprecated. Use `results[].highlights` or `results[].text` instead. Combined context string from search results.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'SearchSynthesisResponse', additionalProperties: false },
)

export type SearchSynthesisResponse = Static<typeof SearchSynthesisResponseSchema>

export const SearchResultsResponseSchema = Type.Object(
  {
    requestId: Type.Optional(Type.String({ description: 'Unique identifier for the request.' })),
    results: Type.Array(SearchResultOutputSchema, {
      description: 'A list of search results containing title, URL, published date, and author.',
    }),
    costDollars: Type.Optional(CostDollarsOutputSchema),
    searchTime: Type.Optional(
      Type.Number({
        description:
          'Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency.',
      }),
    ),
    warnings: Type.Optional(
      Type.Array(SearchWarningOutputSchema, {
        description:
          'Warnings about the request, such as a field that has no effect. Log them; do not pass them to a model. Omitted when there are none.',
      }),
    ),
    notices: Type.Optional(
      Type.Array(SearchNoticeOutputSchema, {
        description:
          'Notices about how the results were produced. Pass them to your model with the results. Omitted when there are none.',
      }),
    ),
    resolvedSearchType: Type.Optional(
      Type.String({
        description: 'Deprecated. May be an empty string. Do not branch on this value.',
        deprecated: true,
      }),
    ),
    context: Type.Optional(
      Type.String({
        description:
          'Deprecated. Use `results[].highlights` or `results[].text` instead. Combined context string from search results.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'SearchResultsResponse', additionalProperties: false },
)

export type SearchResultsResponse = Static<typeof SearchResultsResponseSchema>

export const SearchResponseSchema = Type.Union(
  [SearchSynthesisResponseSchema, SearchResultsResponseSchema],
  { ref: 'SearchResponse' },
)

export type SearchResponse = Static<typeof SearchResponseSchema>

export const ErrorResponseSchema = Type.Object(
  {
    requestId: Type.String({ description: 'Unique identifier for the request.' }),
    error: Type.String({ description: 'Human-readable message describing the error.' }),
    tag: Type.String({
      description:
        "Machine-readable error tag identifying the failure. The set of tags is open-ended: new tags may be added at any time, so treat unrecognized tags as a generic error of the response's HTTP status. Known tags are listed as examples.",
    }),
  },
  {
    ref: 'ErrorResponse',
    additionalProperties: false,
    description: 'Standard error envelope returned by the Exa API for failed requests.',
  },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const X402PaymentChallengeSchema = Type.Object(
  {
    requestId: Type.String({ description: 'Unique identifier for the request.' }),
    error: Type.String({ description: 'Human-readable message describing the error.' }),
    tag: Type.String({
      description:
        "Machine-readable error tag identifying the failure. The set of tags is open-ended: new tags may be added at any time, so treat unrecognized tags as a generic error of the response's HTTP status. Known tags are listed as examples.",
    }),
    x402Version: Type.Number({
      description: 'Version of the x402 protocol used to build this challenge.',
    }),
    resource: Type.Object(
      {
        url: Type.String({ description: 'URL of the priced resource being requested.' }),
        description: Type.String({ description: 'Human-readable resource description.' }),
        mimeType: Type.String({ description: 'MIME type of the priced resource.' }),
      },
      {
        additionalProperties: false,
        description: 'The priced resource this challenge applies to.',
      },
    ),
    accepts: Type.Array(
      Type.Record(Type.String(), Type.Any(), {
        propertyNames: Type.String(),
        description:
          'An accepted x402 payment requirement (scheme, network, amount, payTo, asset, maxTimeoutSeconds, and scheme-specific `extra` fields).',
      }),
      { description: 'Payment requirements the server accepts, one per supported rail.' },
    ),
    extensions: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        propertyNames: Type.String(),
        description:
          'Optional x402 protocol extensions (e.g. Bazaar or AgentKit discovery metadata).',
      }),
    ),
  },
  {
    ref: 'X402PaymentChallenge',
    additionalProperties: false,
    description:
      'x402 payment challenge: the standard error envelope extended with x402 payment metadata.',
  },
)

export type X402PaymentChallenge = Static<typeof X402PaymentChallengeSchema>

export const ContentsResponseSchema = Type.Object(
  {
    requestId: Type.Optional(Type.String({ description: 'Unique identifier for the request.' })),
    results: Type.Optional(Type.Array(SearchResultOutputSchema)),
    statuses: Type.Optional(
      Type.Array(
        Type.Object(
          {
            id: Type.String({ description: 'The URL or document ID that was requested.' }),
            status: Type.Union([Type.Literal('success'), Type.Literal('error')], {
              description: 'Status of the content fetch operation.',
            }),
            source: Type.Optional(
              Type.Union([Type.Literal('cached'), Type.Literal('crawled')], {
                description: 'Where the returned content was sourced from.',
              }),
            ),
            error: Type.Optional(
              Type.Union(
                [
                  Type.Object(
                    {
                      tag: Type.Optional(Type.String({ description: 'Specific error type.' })),
                      httpStatusCode: Type.Optional(
                        Type.Union([Type.Integer({ minimum: 100, maximum: 599 }), Type.Null()], {
                          description: 'The corresponding HTTP status code.',
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                  Type.Null(),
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
    costDollars: Type.Optional(CostDollarsOutputSchema),
    searchTime: Type.Optional(
      Type.Number({
        description:
          'Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency.',
      }),
    ),
    context: Type.Optional(
      Type.String({
        description:
          'Deprecated. Use `results[].highlights` or `results[].text` instead. Combined context string from search results.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'ContentsResponse', additionalProperties: false },
)

export type ContentsResponse = Static<typeof ContentsResponseSchema>

export const AnswerResponseSchema = Type.Object(
  {
    requestId: Type.Optional(Type.String({ description: 'Unique identifier for the request.' })),
    answer: Type.Union(
      [
        Type.String(),
        Type.Record(Type.String(), JsonValueSchema, { propertyNames: Type.String() }),
      ],
      {
        description:
          'The generated answer based on search results. Returns a string by default, or a structured object matching the provided outputSchema.',
      },
    ),
    citations: Type.Optional(
      Type.Array(
        Type.Object(
          {
            title: Type.String({ description: 'The title of the search result.' }),
            url: Type.String({ format: 'uri', description: 'The URL of the search result.' }),
            publishedDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
              }),
            ),
            author: Type.Optional(
              Type.Union([Type.String(), Type.Null()], {
                description: 'If available, the author of the content.',
              }),
            ),
            id: Type.Optional(
              Type.String({
                description:
                  'The temporary ID for the document. Useful for the /contents endpoint.',
              }),
            ),
            image: Type.Optional(
              Type.String({
                format: 'uri',
                description: 'The URL of an image associated with the search result, if available.',
              }),
            ),
            favicon: Type.Optional(
              Type.String({
                format: 'uri',
                description: "The URL of the favicon for the search result's domain.",
              }),
            ),
            text: Type.Optional(
              Type.String({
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
    costDollars: Type.Optional(CostDollarsOutputSchema),
  },
  { ref: 'AnswerResponse', additionalProperties: false },
)

export type AnswerResponse = Static<typeof AnswerResponseSchema>

export const FindSimilarResultSchema = Type.Object(
  {
    title: Type.String({ description: 'The title of the search result.' }),
    url: Type.String({ format: 'uri', description: 'The URL of the search result.' }),
    publishedDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
      }),
    ),
    author: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'If available, the author of the content.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The temporary ID for the document. Useful for the /contents endpoint.',
      }),
    ),
    image: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'The URL of an image associated with the search result, if available.',
      }),
    ),
    favicon: Type.Optional(
      Type.String({
        format: 'uri',
        description: "The URL of the favicon for the search result's domain.",
      }),
    ),
    text: Type.Optional(
      Type.String({ description: 'The full content text of the search result.' }),
    ),
    highlights: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Array of highlights extracted from the search result content.',
      }),
    ),
    highlightScores: Type.Optional(
      Type.Array(Type.Number(), {
        description: 'Array of cosine similarity scores for each highlighted snippet.',
      }),
    ),
    summary: Type.Optional(Type.String({ description: 'Summary of the webpage.' })),
    subpages: Type.Optional(
      Type.Array(
        Type.Object(
          {
            title: Type.String({ description: 'The title of the search result.' }),
            url: Type.String({ format: 'uri', description: 'The URL of the search result.' }),
            publishedDate: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
              }),
            ),
            author: Type.Optional(
              Type.Union([Type.String(), Type.Null()], {
                description: 'If available, the author of the content.',
              }),
            ),
            id: Type.Optional(
              Type.String({
                description:
                  'The temporary ID for the document. Useful for the /contents endpoint.',
              }),
            ),
            image: Type.Optional(
              Type.String({
                format: 'uri',
                description: 'The URL of an image associated with the search result, if available.',
              }),
            ),
            favicon: Type.Optional(
              Type.String({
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
    entities: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Intersect([
            SearchCompanyEntityOutputSchema,
            Type.Object({ type: Type.Literal('company') }),
          ]),
          Type.Intersect([
            SearchPersonEntityOutputSchema,
            Type.Object({ type: Type.Literal('person') }),
          ]),
          Type.Intersect([
            SearchPublicationEntityOutputSchema,
            Type.Object({ type: Type.Literal('publication') }),
          ]),
        ]),
        {
          description:
            'Structured entity data for company, person, publication, or product search results. Returned for supported entity-backed categories and for product listing pages.',
        },
      ),
    ),
    extras: Type.Optional(
      Type.Object(
        {
          links: Type.Optional(
            Type.Array(Type.String(), { description: 'Array of links from the search result.' }),
          ),
          imageLinks: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Array of image URLs from the search result.',
            }),
          ),
          richImageLinks: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  url: Type.String({ description: 'The URL of the image.' }),
                  alt: Type.Optional(
                    Type.String({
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
          richLinks: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  url: Type.String({ description: 'The URL of the link.' }),
                  anchor: Type.Optional(
                    Type.String({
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
          codeBlocks: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  text: Type.String({ description: 'The contents of the code block.' }),
                  source: Type.String({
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
    score: Type.Optional(
      Type.Number({
        description:
          'Similarity score between the source url and the result. Higher values mean more similar; the scale is not normalized, so compare scores only within a single response.',
      }),
    ),
  },
  { ref: 'FindSimilarResult', additionalProperties: false },
)

export type FindSimilarResult = Static<typeof FindSimilarResultSchema>

export const FindSimilarResponseSchema = Type.Object(
  {
    requestId: Type.Optional(Type.String({ description: 'Unique identifier for the request.' })),
    results: Type.Optional(
      Type.Array(FindSimilarResultSchema, {
        description: 'A list of search results containing title, URL, published date, and author.',
      }),
    ),
    costDollars: Type.Optional(CostDollarsOutputSchema),
    searchTime: Type.Optional(
      Type.Number({
        description:
          'Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency.',
      }),
    ),
    context: Type.Optional(
      Type.String({
        description:
          'Deprecated. Use `results[].highlights` or `results[].text` instead. Combined context string from search results.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'FindSimilarResponse', additionalProperties: false },
)

export type FindSimilarResponse = Static<typeof FindSimilarResponseSchema>

export const SummaryWithMaxTokensOptionsOutputSchema = Type.Object(
  {
    query: Type.Optional(
      Type.Union([
        Type.String({ description: 'Custom query for the LLM-generated summary.' }),
        Type.Null(),
      ]),
    ),
    maxTokens: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'Deprecated. Maximum tokens for the generated summary.',
        deprecated: true,
      }),
    ),
  },
  { ref: 'SummaryWithMaxTokensOptionsOutput', additionalProperties: false },
)

export type SummaryWithMaxTokensOptionsOutput = Static<
  typeof SummaryWithMaxTokensOptionsOutputSchema
>

export const SearchMonitorContentsOutputSchema = Type.Object(
  {
    text: Type.Optional(
      Type.Union(
        [
          Type.Optional(
            Type.Boolean({
              description:
                'If true, returns full page text with default settings. If false, disables text return.',
              default: false,
            }),
          ),
          Type.Object(
            {
              maxCharacters: Type.Optional(
                Type.Union([
                  Type.Integer({
                    minimum: 1,
                    maximum: 1000000,
                    description:
                      'Maximum character limit for the full page text. Useful for controlling response size and API costs.',
                  }),
                  Type.Null(),
                ]),
              ),
              includeHtmlTags: Type.Optional(
                Type.Union([
                  Type.Optional(
                    Type.Boolean({
                      description:
                        'If true, include lightweight HTML tags in returned text instead of plain markdown-style text.',
                      default: false,
                    }),
                  ),
                  Type.Null(),
                ]),
              ),
              verbosity: Type.Optional(
                Type.Union([
                  Type.Optional(
                    Type.Union(
                      [Type.Literal('compact'), Type.Literal('standard'), Type.Literal('full')],
                      {
                        description:
                          'Controls text rendering verbosity. compact focuses on main content, standard includes more surrounding page context, and full requests the most complete rendered text. Some pages may produce identical standard and full output.',
                        default: 'compact',
                      },
                    ),
                  ),
                  Type.Null(),
                ]),
              ),
              includeSections: Type.Optional(
                Type.Union([
                  Type.Array(
                    Type.Union([
                      Type.Literal('header'),
                      Type.Literal('navigation'),
                      Type.Literal('banner'),
                      Type.Literal('body'),
                      Type.Literal('sidebar'),
                      Type.Literal('footer'),
                      Type.Literal('metadata'),
                    ]),
                    {
                      description:
                        'Best-effort. Only include content classified into these semantic page sections. Section classification may be unavailable or incomplete for some pages; validate output if strict filtering is required.',
                    },
                  ),
                  Type.Null(),
                ]),
              ),
              excludeSections: Type.Optional(
                Type.Union([
                  Type.Array(
                    Type.Union([
                      Type.Literal('header'),
                      Type.Literal('navigation'),
                      Type.Literal('banner'),
                      Type.Literal('body'),
                      Type.Literal('sidebar'),
                      Type.Literal('footer'),
                      Type.Literal('metadata'),
                    ]),
                    {
                      description:
                        'Exclude content classified into these semantic page sections. Section classification is best-effort.',
                    },
                  ),
                  Type.Null(),
                ]),
              ),
            },
            {
              additionalProperties: false,
              description:
                'Advanced options for controlling text extraction. Use this when you need to limit text length or include HTML structure. Set `maxAgeHours: 0` to apply `includeHtmlTags`, `verbosity`, and section filters to freshly fetched content.',
            },
          ),
        ],
        { description: 'Text extraction options for each result.' },
      ),
    ),
    highlights: Type.Optional(
      Type.Union(
        [
          Type.Optional(
            Type.Boolean({
              description:
                'If true, returns highlights with default settings. If false, disables highlights.',
              default: false,
            }),
          ),
          Type.Object(
            {
              query: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'Custom query that guides which highlights the LLM picks.',
                  }),
                  Type.Null(),
                ]),
              ),
              verbosity: Type.Optional(
                Type.Union([
                  Type.Union([Type.Literal('low'), Type.Literal('medium'), Type.Literal('high')], {
                    description:
                      'Preset highlight length: `low`, `medium`, and `high` allocate progressively larger token budgets for the returned highlights. With highlights.dynamic, the preset sets a single shared budget across the whole result set instead of a per-URL budget. Exact budgets are tuned by Exa and may change. Not compatible with maxCharacters or numSentences. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `verbosity` without it are rejected.',
                  }),
                  Type.Null(),
                ]),
              ),
              dynamic: Type.Optional(
                Type.Union([
                  Type.Boolean({
                    description:
                      'Enable Dynamic Highlights (research preview): considers all results together and allocates a single shared context budget across the result set instead of a per-document budget. Not compatible with maxCharacters. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `dynamic` without it are rejected.',
                  }),
                  Type.Null(),
                ]),
              ),
              maxCharacters: Type.Optional(
                Type.Union([
                  Type.Integer({
                    minimum: 1,
                    maximum: 1000000,
                    description:
                      'Maximum number of characters to return for highlights. Controls the total length of highlight text returned per URL. Not compatible with highlights.dynamic.',
                  }),
                  Type.Null(),
                ]),
              ),
              numSentences: Type.Optional(
                Type.Union([
                  Type.Integer({
                    minimum: 1,
                    description:
                      'Deprecated. Use `maxCharacters` instead. Currently mapped to a character budget of about 1333 characters per sentence. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
                    deprecated: true,
                  }),
                  Type.Null(),
                ]),
              ),
              highlightsPerUrl: Type.Optional(
                Type.Union([
                  Type.Integer({
                    minimum: 1,
                    description:
                      'Deprecated. Currently ignored. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
                    deprecated: true,
                  }),
                  Type.Null(),
                ]),
              ),
            },
            {
              additionalProperties: false,
              description:
                'Advanced options for steering highlight extraction. Pass highlights: true for the highest-quality default; supply this object only when you need to guide selection with your own query.',
            },
          ),
        ],
        { description: 'Text snippets the LLM identifies as most relevant from each page.' },
      ),
    ),
    summary: Type.Optional(
      Type.Union([Type.Boolean(), SummaryWithMaxTokensOptionsOutputSchema], {
        description:
          'Return an LLM-generated summary. Pass `true` for defaults, or an object with `query`.',
      }),
    ),
    extras: Type.Optional(
      Type.Object(
        {
          links: Type.Optional(
            Type.Union([
              Type.Optional(
                Type.Integer({
                  minimum: 0,
                  maximum: 1000,
                  description: 'Number of URLs to return from each webpage.',
                  default: 0,
                }),
              ),
              Type.Null(),
            ]),
          ),
          imageLinks: Type.Optional(
            Type.Union([
              Type.Optional(
                Type.Integer({
                  minimum: 0,
                  maximum: 1000,
                  description: 'Number of images to return for each result.',
                  default: 0,
                }),
              ),
              Type.Null(),
            ]),
          ),
          richImageLinks: Type.Optional(
            Type.Union([
              Type.Optional(
                Type.Integer({
                  minimum: 0,
                  maximum: 1000,
                  description: 'Number of rich image links to return for each result.',
                  default: 0,
                }),
              ),
              Type.Null(),
            ]),
          ),
          richLinks: Type.Optional(
            Type.Union([
              Type.Optional(
                Type.Integer({
                  minimum: 0,
                  maximum: 1000,
                  description: 'Deprecated. Number of rich links to return for each result.',
                  deprecated: true,
                  default: 0,
                }),
              ),
              Type.Null(),
            ]),
          ),
          codeBlocks: Type.Optional(
            Type.Union([
              Type.Optional(
                Type.Integer({
                  minimum: 0,
                  maximum: 1000,
                  description: 'Deprecated. Number of code blocks to return for each result.',
                  deprecated: true,
                  default: 0,
                }),
              ),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false, description: 'Extra parameters to pass.' },
      ),
    ),
    livecrawl: Type.Optional(
      Type.Union(
        [
          Type.Union([
            Type.Literal('never'),
            Type.Literal('always'),
            Type.Literal('fallback'),
            Type.Literal('preferred'),
          ]),
          Type.Literal('auto'),
        ],
        { description: 'Crawl strategy for fetching page content' },
      ),
    ),
    livecrawlTimeout: Type.Optional(
      Type.Integer({
        exclusiveMinimum: 0,
        maximum: 90000,
        description: 'The timeout for livecrawling in milliseconds.',
        default: 10000,
      }),
    ),
    maxAgeHours: Type.Optional(
      Type.Integer({
        minimum: -1,
        maximum: 720,
        description:
          'Maximum age of cached content, in hours, up to 720. Cached content younger than this is used, and older pages are fetched fresh. `0` always fetches fresh content and `-1` always uses the cache. When omitted, cached content is used when available and pages without it are fetched live.',
      }),
    ),
    filterEmptyResults: Type.Optional(
      Type.Boolean({ description: 'Filter out results with no content' }),
    ),
    subpages: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 100,
        description:
          'The number of subpages to crawl. The actual number crawled may be limited by system constraints.',
        default: 0,
      }),
    ),
    subpageTarget: Type.Optional(
      Type.Union(
        [
          Type.String({ minLength: 1, maxLength: 100 }),
          Type.Array(Type.String({ minLength: 1, maxLength: 100 }), { minItems: 0, maxItems: 100 }),
        ],
        {
          description:
            'Term to find specific subpages of search results. Can be a single string or an array of strings.',
        },
      ),
    ),
    context: Type.Optional(
      Type.Union(
        [
          Type.Boolean({
            description:
              'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
            deprecated: true,
          }),
          Type.Object(
            {
              maxCharacters: Type.Optional(
                Type.Integer({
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
    ref: 'SearchMonitorContentsOutput',
    additionalProperties: false,
    description:
      'Content extraction options applied to each search result. All fields are optional.',
  },
)

export type SearchMonitorContentsOutput = Static<typeof SearchMonitorContentsOutputSchema>

export const SearchMonitorSearchOutputSchema = Type.Object(
  {
    query: Type.String({ minLength: 1, description: 'The query string for the search.' }),
    numResults: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 100,
        description:
          'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
        default: 10,
      }),
    ),
    includeDomains: Type.Optional(
      Type.Array(Type.String(), { description: 'Restrict search results to these domains.' }),
    ),
    excludeDomains: Type.Optional(
      Type.Array(Type.String(), { description: 'Exclude these domains from search results.' }),
    ),
    contents: Type.Optional(SearchMonitorContentsOutputSchema),
  },
  { ref: 'SearchMonitorSearchOutput', additionalProperties: false },
)

export type SearchMonitorSearchOutput = Static<typeof SearchMonitorSearchOutputSchema>

export const SearchMonitorTriggerOutputSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('interval', {
        description: 'The type of trigger. Currently only `interval` is supported.',
        default: 'interval',
      }),
    ),
    period: Type.String({
      description:
        'A duration string specifying how often the monitor runs (e.g., "1h", "6h", "1d", "7d"). Single-unit only. Minimum interval is 1 hour. The schedule is anchored to the monitor\'s creation time (e.g., a daily monitor created at 2:30 PM runs daily around 2:30 PM).',
    }),
  },
  { ref: 'SearchMonitorTriggerOutput', additionalProperties: false },
)

export type SearchMonitorTriggerOutput = Static<typeof SearchMonitorTriggerOutputSchema>

export const OutputSchemaTextOutputSchema = Type.Object(
  { type: Type.Literal('text'), description: Type.Optional(Type.String()) },
  { ref: 'OutputSchemaTextOutput', additionalProperties: false },
)

export type OutputSchemaTextOutput = Static<typeof OutputSchemaTextOutputSchema>

export const SearchMonitorOutputSchemaOutputSchema = Type.Union(
  [
    Type.Union(
      [
        Type.Intersect([OutputSchemaTextOutputSchema, Type.Object({ type: Type.Literal('text') })]),
        Type.Intersect([OutputSchemaObjectSchema, Type.Object({ type: Type.Literal('object') })]),
      ],
      {
        description:
          'JSON schema for synthesized output. Supported root types are "text" and "object". When provided, the response includes an output object whose content matches this schema. Works with every search type and adds about 2 seconds of synthesis latency on top of the selected search type. Object schemas are limited to 10 properties in total (nested and array items properties count toward the limit) and 2 levels of nesting, and every array must define items.',
      },
    ),
    Type.Null(),
  ],
  {
    ref: 'SearchMonitorOutputSchemaOutput',
    description:
      'Controls the format of the run output. Defaults to `{ "type": "text" }` if not specified. When `type` is `"text"`, the output is a plain text summary. When `type` is `"object"`, the output is structured JSON. If no `properties` are specified with `"object"` type, a schema is inferred automatically; otherwise the output adheres to the provided schema.',
  },
)

export type SearchMonitorOutputSchemaOutput = Static<typeof SearchMonitorOutputSchemaOutputSchema>

export const SearchMonitorWebhookOutputSchema = Type.Object(
  {
    url: Type.String({
      format: 'uri',
      description:
        'The HTTPS URL to receive webhook events. Must not point to localhost or private IP ranges.',
    }),
    events: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('monitor.created'),
          Type.Literal('monitor.updated'),
          Type.Literal('monitor.deleted'),
          Type.Literal('monitor.run.created'),
          Type.Literal('monitor.run.completed'),
        ]),
        { description: 'Which events to subscribe to. Defaults to all events if not specified.' },
      ),
    ),
  },
  { ref: 'SearchMonitorWebhookOutput', additionalProperties: false },
)

export type SearchMonitorWebhookOutput = Static<typeof SearchMonitorWebhookOutputSchema>

export const CreateSearchMonitorResponseSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier for the monitor' }),
    name: Type.Union([Type.String(), Type.Null()], { description: 'An optional display name' }),
    status: Type.Union([Type.Literal('active'), Type.Literal('paused'), Type.Literal('disabled')], {
      description:
        'The status of the monitor. `active` monitors run on schedule and can be triggered manually. `paused` monitors can only be triggered manually. `disabled` monitors are auto-disabled after 10 consecutive authentication failures.',
    }),
    search: SearchMonitorSearchOutputSchema,
    trigger: Type.Union([SearchMonitorTriggerOutputSchema, Type.Null()], {
      description: 'The interval-based schedule for automatic runs. Null if no schedule is set.',
    }),
    outputSchema: SearchMonitorOutputSchemaOutputSchema,
    metadata: Type.Union(
      [
        Type.Record(Type.String(), Type.String(), {
          propertyNames: Type.String(),
          description: 'Caller-provided key-value metadata for your own tracking.',
        }),
        Type.Null(),
      ],
      {
        description:
          'Optional key-value metadata for your own tracking. Echoed back in webhook deliveries so you can route updates to systems like Slack.',
      },
    ),
    webhook: SearchMonitorWebhookOutputSchema,
    nextRunAt: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'When the next scheduled run will occur. Null if no trigger is set.',
    }),
    createdAt: Type.String({ format: 'date-time', description: 'When the monitor was created' }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'When the monitor was last updated',
    }),
    webhookSecret: Type.String({
      description:
        'The secret used to verify webhook signatures. This is only returned once at creation time. Store it securely.',
    }),
  },
  { ref: 'CreateSearchMonitorResponse', additionalProperties: false },
)

export type CreateSearchMonitorResponse = Static<typeof CreateSearchMonitorResponseSchema>

export const SearchMonitorSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier for the monitor' }),
    name: Type.Union([Type.String(), Type.Null()], { description: 'An optional display name' }),
    status: Type.Union([Type.Literal('active'), Type.Literal('paused'), Type.Literal('disabled')], {
      description:
        'The status of the monitor. `active` monitors run on schedule and can be triggered manually. `paused` monitors can only be triggered manually. `disabled` monitors are auto-disabled after 10 consecutive authentication failures.',
    }),
    search: SearchMonitorSearchOutputSchema,
    trigger: Type.Union([SearchMonitorTriggerOutputSchema, Type.Null()], {
      description: 'The interval-based schedule for automatic runs. Null if no schedule is set.',
    }),
    outputSchema: SearchMonitorOutputSchemaOutputSchema,
    metadata: Type.Union(
      [
        Type.Record(Type.String(), Type.String(), {
          propertyNames: Type.String(),
          description: 'Caller-provided key-value metadata for your own tracking.',
        }),
        Type.Null(),
      ],
      {
        description:
          'Optional key-value metadata for your own tracking. Echoed back in webhook deliveries so you can route updates to systems like Slack.',
      },
    ),
    webhook: SearchMonitorWebhookOutputSchema,
    nextRunAt: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'When the next scheduled run will occur. Null if no trigger is set.',
    }),
    createdAt: Type.String({ format: 'date-time', description: 'When the monitor was created' }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'When the monitor was last updated',
    }),
  },
  { ref: 'SearchMonitor', additionalProperties: false },
)

export type SearchMonitor = Static<typeof SearchMonitorSchema>

export const ListSearchMonitorsResponseSchema = Type.Object(
  {
    data: Type.Array(SearchMonitorSchema, { description: 'The list of monitors' }),
    hasMore: Type.Boolean({ description: 'Whether there are more results' }),
    nextCursor: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'Cursor for the next page' }),
    ),
  },
  { ref: 'ListSearchMonitorsResponse', additionalProperties: false },
)

export type ListSearchMonitorsResponse = Static<typeof ListSearchMonitorsResponseSchema>

export const BatchMonitorsResponseSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('delete'), Type.Literal('pause'), Type.Literal('unpause')], {
      description: 'The action that was performed',
    }),
    affected: Type.Integer({ description: 'The number of monitors affected by the action' }),
    ids: Type.Array(Type.String(), { description: 'The IDs of the monitors that were affected' }),
    dry_run: Type.Boolean({ description: 'Whether this was a dry run' }),
    has_more: Type.Boolean({
      description:
        'Whether there are more monitors matching the filter. If `true`, repeat the request to process the next batch.',
    }),
  },
  { ref: 'BatchMonitorsResponse', additionalProperties: false },
)

export type BatchMonitorsResponse = Static<typeof BatchMonitorsResponseSchema>

export const TriggerSearchMonitorResponseSchema = Type.Object(
  { triggered: Type.Boolean({ description: 'Whether the monitor was successfully triggered' }) },
  { ref: 'TriggerSearchMonitorResponse', additionalProperties: false },
)

export type TriggerSearchMonitorResponse = Static<typeof TriggerSearchMonitorResponseSchema>

export const SearchMonitorRunOutputSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Union(
        [
          Type.Array(Type.Record(Type.String(), JsonValueSchema, { propertyNames: Type.String() })),
          Type.Null(),
        ],
        { description: 'The search results' },
      ),
    ),
    content: Type.Optional(
      Type.Union([JsonValueSchema, Type.Null()], {
        description:
          'Synthesized content from the search results. Shape depends on `outputSchema.type`.',
      }),
    ),
    grounding: Type.Optional(
      Type.Union(
        [
          Type.Array(
            Type.Object(
              {
                field: Type.String({ description: 'The output field this citation applies to' }),
                citations: Type.Array(
                  Type.Object(
                    {
                      url: Type.String({ format: 'uri', description: 'Source URL.' }),
                      title: Type.String({ description: 'Source title.' }),
                    },
                    { additionalProperties: false },
                  ),
                ),
                confidence: Type.Union(
                  [Type.Literal('low'), Type.Literal('medium'), Type.Literal('high')],
                  { description: 'Model-reported reliability for this field.' },
                ),
              },
              { additionalProperties: false },
            ),
          ),
          Type.Null(),
        ],
        { description: 'Field-level citations with confidence levels' },
      ),
    ),
  },
  { ref: 'SearchMonitorRunOutput', additionalProperties: false },
)

export type SearchMonitorRunOutput = Static<typeof SearchMonitorRunOutputSchema>

export const SearchMonitorRunSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier for the run' }),
    monitorId: Type.String({ description: 'The monitor this run belongs to' }),
    status: Type.Union(
      [
        Type.Literal('pending'),
        Type.Literal('running'),
        Type.Literal('completed'),
        Type.Literal('failed'),
        Type.Literal('cancelled'),
      ],
      { description: 'The status of the run' },
    ),
    output: Type.Union([SearchMonitorRunOutputSchema, Type.Null()], {
      description: 'The output of the run. Null until the run completes.',
    }),
    failReason: Type.Union(
      [
        Type.Union([
          Type.Literal('api_key_invalid'),
          Type.Literal('insufficient_credits'),
          Type.Literal('invalid_params'),
          Type.Literal('rate_limited'),
          Type.Literal('source_not_available'),
          Type.Literal('forbidden'),
          Type.Literal('search_unavailable'),
          Type.Literal('search_failed'),
          Type.Literal('internal_error'),
        ]),
        Type.Null(),
      ],
      {
        description:
          'The reason the run failed. Null unless status is `failed`. `source_not_available` means the search requested a domain Exa cannot return (remove it from the search), and `forbidden` means the request was otherwise not permitted.',
      },
    ),
    startedAt: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'When the run started executing',
    }),
    completedAt: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'When the run completed successfully',
    }),
    failedAt: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'When the run failed',
    }),
    cancelledAt: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'When the run was cancelled',
    }),
    durationMs: Type.Union([Type.Integer(), Type.Null()], {
      description: 'Total execution time in milliseconds',
    }),
    createdAt: Type.String({ format: 'date-time', description: 'When the run was created' }),
    updatedAt: Type.String({ format: 'date-time', description: 'When the run was last updated' }),
  },
  { ref: 'SearchMonitorRun', additionalProperties: false },
)

export type SearchMonitorRun = Static<typeof SearchMonitorRunSchema>

export const ListSearchMonitorRunsResponseSchema = Type.Object(
  {
    data: Type.Array(SearchMonitorRunSchema, { description: 'The list of runs' }),
    hasMore: Type.Boolean({ description: 'Whether there are more results' }),
    nextCursor: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'Cursor for the next page' }),
    ),
  },
  { ref: 'ListSearchMonitorRunsResponse', additionalProperties: false },
)

export type ListSearchMonitorRunsResponse = Static<typeof ListSearchMonitorRunsResponseSchema>

export const AgentRunStatusSchema = Type.Union(
  [
    Type.Literal('queued'),
    Type.Literal('running'),
    Type.Literal('completed'),
    Type.Literal('failed'),
    Type.Literal('cancelled'),
  ],
  { ref: 'AgentRunStatus' },
)

export type AgentRunStatus = Static<typeof AgentRunStatusSchema>

export const AgentStopReasonSchema = Type.Union(
  [
    Type.Literal('schema_satisfied', { description: 'The agent finished the task.' }),
    Type.Literal('budget_reached', { description: 'The run reached `budget.maxCostDollars`.' }),
    Type.Literal('time_limit_reached', {
      description: 'The run reached `budget.maxDurationSeconds`.',
    }),
    Type.Literal('iteration_limit_reached', {
      description: 'The run reached its maximum number of agent steps.',
    }),
    Type.Literal('token_limit_reached', {
      description: 'The run reached its limit on model tokens.',
    }),
    Type.Literal('stopped', { description: 'You stopped the run.' }),
    Type.Literal('error', { description: 'The run failed.' }),
    Type.Literal('cancelled', { description: 'The run was cancelled.' }),
    Type.String(),
  ],
  { ref: 'AgentStopReason' },
)

export type AgentStopReason = Static<typeof AgentStopReasonSchema>

export const AgentDataSourceOutputSchema = Type.Object(
  { provider: AgentDataSourceProviderSchema },
  { ref: 'AgentDataSourceOutput', additionalProperties: false },
)

export type AgentDataSourceOutput = Static<typeof AgentDataSourceOutputSchema>

export const AgentBudgetOutputSchema = Type.Object(
  {
    maxCostDollars: Type.Optional(
      Type.Number({
        description:
          'Maximum amount this run can spend in US dollars. Accepts $1–$100 and applies only to `auto` and `ultra`; when omitted, the default cap is $5 for `auto` and $20 for `ultra`.',
      }),
    ),
    maxDurationSeconds: Type.Optional(
      Type.Integer({
        description:
          'Soft wall-clock ceiling for the run in seconds. Accepts 300–10,800 (5 minutes to 3 hours) and applies only to `ultra`. As the run approaches the limit, the agent stops starting new work and returns what it has found with `stopReason: "time_limit_reached"`.',
      }),
    ),
  },
  {
    ref: 'AgentBudgetOutput',
    additionalProperties: false,
    description:
      'Optional per-run spending and duration limits for the metered `auto` and `ultra` efforts. Runs that finish early may cost less than the limit.',
  },
)

export type AgentBudgetOutput = Static<typeof AgentBudgetOutputSchema>

export const AgentRunRequestSchema = Type.Object(
  {
    query: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Natural-language question or instructions for the request.',
      }),
    ),
    systemPrompt: Type.Optional(
      Type.String({
        description:
          'Additional instructions that guide generated output or agent behavior. Use this for source preferences, novelty constraints, duplication constraints, or other behavior guidance.',
      }),
    ),
    effort: Type.Optional(AgentEffortSchema),
    input: Type.Optional(
      Type.Object(
        {
          data: Type.Optional(
            Type.Array(
              Type.Record(Type.String(), JsonValueSchema, {
                propertyNames: Type.String(),
                description: 'A JSON object record.',
              }),
              { description: 'Records the agent should process or enrich.' },
            ),
          ),
          exclusion: Type.Optional(
            Type.Array(
              Type.Record(Type.String(), JsonValueSchema, {
                propertyNames: Type.String(),
                description: 'A JSON object record.',
              }),
              { description: 'Records or entities the agent should avoid returning.' },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    outputSchema: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), JsonValueSchema, {
          propertyNames: Type.String(),
          description:
            'JSON Schema for validated structured output in `output.structured`. Fields unsupported by evidence may be returned as `null`. Supports draft-07, 2019-09, and 2020-12 via `$schema`.',
        }),
        Type.Null(),
      ]),
    ),
    previousRunId: Type.Optional(AgentRunIdSchema),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        propertyNames: Type.String(),
        description: 'Caller-provided key-value metadata for your own tracking.',
      }),
    ),
    dataSources: Type.Optional(
      Type.Array(AgentDataSourceOutputSchema, {
        description: 'Exa Connect data providers configured for the run.',
      }),
    ),
    budget: Type.Optional(AgentBudgetOutputSchema),
  },
  {
    ref: 'AgentRunRequest',
    additionalProperties: JsonValueSchema,
    description: 'Canonicalized request fields stored with the run.',
  },
)

export type AgentRunRequest = Static<typeof AgentRunRequestSchema>

export const AgentCitationSchema = Type.Object(
  {
    url: Type.String({ format: 'uri', description: 'Source URL.' }),
    title: Type.Optional(Type.String({ description: 'Source title.' })),
  },
  { ref: 'AgentCitation', additionalProperties: false },
)

export type AgentCitation = Static<typeof AgentCitationSchema>

export const AgentGroundingSchema = Type.Object(
  {
    field: Type.String({ description: 'Output field the citations support.' }),
    citations: Type.Array(AgentCitationSchema),
    confidence: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('low'), Type.Literal('medium'), Type.Literal('high')], {
          description: 'Model-reported reliability for this field.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AgentGrounding', additionalProperties: false },
)

export type AgentGrounding = Static<typeof AgentGroundingSchema>

export const AgentRunOutputSchema = Type.Object(
  {
    text: Type.String({ description: 'Natural-language answer or summary.' }),
    structured: Type.Union([JsonValueSchema, Type.Null()], {
      description:
        'JSON shaped by `outputSchema`; fields unsupported by evidence may be `null`. `null` when no schema was provided.',
    }),
    grounding: Type.Array(AgentGroundingSchema, {
      description: 'Field-level citations emitted by the run.',
    }),
  },
  { ref: 'AgentRunOutput', additionalProperties: false },
)

export type AgentRunOutput = Static<typeof AgentRunOutputSchema>

export const AgentDataSourceUsageSchema = Type.Record(Type.String(), Type.Integer({ minimum: 0 }), {
  ref: 'AgentDataSourceUsage',
  propertyNames: Type.String(),
  description:
    'Per-provider tool call counts for Exa Connect data sources used during the run. Keys are provider names (e.g. `fiber`, `similarweb`). Only providers with non-zero usage are included.',
})

export type AgentDataSourceUsage = Static<typeof AgentDataSourceUsageSchema>

export const AgentUsageSchema = Type.Object(
  {
    agentComputeUnits: Type.Number({ minimum: 0 }),
    searches: Type.Number({ minimum: 0 }),
    emails: Type.Number({ minimum: 0 }),
    phoneNumbers: Type.Number({ minimum: 0 }),
    dataSources: Type.Optional(AgentDataSourceUsageSchema),
  },
  {
    ref: 'AgentUsage',
    additionalProperties: false,
    description:
      "Billed usage for the run. When an `auto` or `ultra` run's metered cost exceeds `budget.maxCostDollars`, the run is billed the budget and each quantity except `dataSources` is scaled down in proportion, so quantities can be fractional.",
  },
)

export type AgentUsage = Static<typeof AgentUsageSchema>

export const AgentDataSourceCostSchema = Type.Record(Type.String(), Type.Number({ minimum: 0 }), {
  ref: 'AgentDataSourceCost',
  propertyNames: Type.String(),
  description:
    'Per-provider cost in dollars for Exa Connect data sources used during the run. Keys are provider names (e.g. `fiber`, `similarweb`). Only providers with non-zero usage are included.',
})

export type AgentDataSourceCost = Static<typeof AgentDataSourceCostSchema>

export const AgentCostDollarsSchema = Type.Object(
  {
    total: Type.Number({ minimum: 0 }),
    agentCompute: Type.Number({ minimum: 0 }),
    search: Type.Number({ minimum: 0 }),
    emails: Type.Number({ minimum: 0 }),
    phoneNumbers: Type.Number({ minimum: 0 }),
    dataSources: Type.Optional(AgentDataSourceCostSchema),
  },
  { ref: 'AgentCostDollars', additionalProperties: false },
)

export type AgentCostDollars = Static<typeof AgentCostDollarsSchema>

export const AgentRunSchema = Type.Object(
  {
    id: AgentRunIdSchema,
    object: Type.Literal('agent_run'),
    status: AgentRunStatusSchema,
    stopReason: Type.Union([AgentStopReasonSchema, Type.Null()], {
      description:
        'Why the run stopped. `null` while the run is queued or running. Every reason except `error` and `cancelled` means the run completed and returned what it found. Clients should accept values not listed here.',
    }),
    createdAt: Type.String({ format: 'date-time', description: 'When the run was created' }),
    completedAt: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    request: Type.Union([AgentRunRequestSchema, Type.Null()]),
    output: AgentRunOutputSchema,
    usage: AgentUsageSchema,
    costDollars: AgentCostDollarsSchema,
  },
  { ref: 'AgentRun', additionalProperties: false },
)

export type AgentRun = Static<typeof AgentRunSchema>

export const AgentErrorSchema = Type.Object(
  {
    type: Type.Union([
      Type.Literal('INVALID_REQUEST'),
      Type.Literal('AUTHENTICATION_ERROR'),
      Type.Literal('RATE_LIMIT_ERROR'),
      Type.Literal('NOT_FOUND'),
      Type.Literal('SERVER_ERROR'),
    ]),
    code: Type.Union([
      Type.Literal('INVALID_REQUEST'),
      Type.Literal('TEAM_NOT_FOUND'),
      Type.Literal('RUN_NOT_FOUND'),
      Type.Literal('PREVIOUS_RUN_NOT_FOUND'),
      Type.Literal('PREVIOUS_RUN_NOT_COMPLETED'),
      Type.Literal('CONCURRENCY_LIMIT_REACHED'),
      Type.Literal('INVALID_OUTPUT_SCHEMA'),
      Type.Literal('INVALID_DATA_SOURCE'),
      Type.Literal('TIMEOUT'),
      Type.Literal('SERVER_ERROR'),
    ]),
    message: Type.String(),
  },
  { ref: 'AgentError', additionalProperties: JsonValueSchema },
)

export type AgentError = Static<typeof AgentErrorSchema>

export const AgentErrorResponseSchema = Type.Object(
  { error: AgentErrorSchema },
  { ref: 'AgentErrorResponse', additionalProperties: false },
)

export type AgentErrorResponse = Static<typeof AgentErrorResponseSchema>

export const AgentRunListSchema = Type.Object(
  {
    object: Type.Literal('list'),
    data: Type.Array(AgentRunSchema),
    hasMore: Type.Boolean({ description: 'Whether there are more results' }),
    nextCursor: Type.Union([AgentRunIdSchema, Type.Null()]),
  },
  { ref: 'AgentRunList', additionalProperties: false },
)

export type AgentRunList = Static<typeof AgentRunListSchema>

export const DeleteAgentRunResponseSchema = Type.Object(
  { id: AgentRunIdSchema, object: Type.Literal('agent_run.deleted'), deleted: Type.Literal(true) },
  { ref: 'DeleteAgentRunResponse', additionalProperties: false },
)

export type DeleteAgentRunResponse = Static<typeof DeleteAgentRunResponseSchema>

export const AgentRunEventSchema = Type.Object(
  {
    id: Type.String({ description: 'Event ID within the run.' }),
    event: Type.Union([
      Type.Literal('agent_run.created'),
      Type.Literal('agent_run.started'),
      Type.Literal('agent_run.completed'),
      Type.Literal('agent_run.failed'),
      Type.Literal('agent_run.cancelled'),
    ]),
    data: JsonValueSchema,
    createdAt: Type.String({ format: 'date-time', description: 'When the event was created' }),
  },
  { ref: 'AgentRunEvent', additionalProperties: false },
)

export type AgentRunEvent = Static<typeof AgentRunEventSchema>

export const AgentRunEventListSchema = Type.Object(
  {
    object: Type.Literal('list'),
    data: Type.Array(AgentRunEventSchema),
    hasMore: Type.Boolean({ description: 'Whether there are more results' }),
    nextCursor: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'AgentRunEventList', additionalProperties: false },
)

export type AgentRunEventList = Static<typeof AgentRunEventListSchema>

export const BatchStatusSchema = Type.Union(
  [
    Type.Literal('in_progress'),
    Type.Literal('completed'),
    Type.Literal('cancelling'),
    Type.Literal('cancelled'),
    Type.Literal('expired'),
  ],
  { ref: 'BatchStatus', description: 'Lifecycle status of the batch.' },
)

export type BatchStatus = Static<typeof BatchStatusSchema>

export const BatchRequestCountsSchema = Type.Object(
  {
    total: Type.Integer({ minimum: 0, description: 'Total requests in the batch.' }),
    completed: Type.Integer({
      minimum: 0,
      description: 'Requests that have completed successfully.',
    }),
    failed: Type.Integer({ minimum: 0, description: 'Requests that have failed.' }),
  },
  { ref: 'BatchRequestCounts', additionalProperties: false },
)

export type BatchRequestCounts = Static<typeof BatchRequestCountsSchema>

export const BatchSchema = Type.Object(
  {
    id: Type.String({
      description: 'Batch ID. New batch IDs are returned with the `batch_` prefix.',
    }),
    object: Type.Literal('batch', { description: 'The object type, always `batch`.' }),
    status: BatchStatusSchema,
    requestCounts: BatchRequestCountsSchema,
    createdAt: Type.String({ format: 'date-time', description: 'When the batch was created.' }),
    expiresAt: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'When the batch expires, or `null` if it does not expire.',
    }),
    endedAt: Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
      description: 'When the batch reached a terminal status, or `null` while it is still running.',
    }),
    resultsUrl: Type.Union([Type.String(), Type.Null()], {
      description:
        'Short-lived download URL for the batch results file (JSONL), or `null` until the batch completes. Fetch it directly, without an API key. Retrieve the batch again for a fresh URL after it expires.',
    }),
    metadata: Type.Record(Type.String(), Type.String(), {
      propertyNames: Type.String(),
      description: 'Caller-provided key-value metadata for your own tracking.',
    }),
  },
  { ref: 'Batch', additionalProperties: false },
)

export type Batch = Static<typeof BatchSchema>

export const BatchListSchema = Type.Object(
  {
    object: Type.Literal('list', { description: 'The object type, always `list`.' }),
    data: Type.Array(BatchSchema, { description: 'The page of batches, newest first.' }),
    hasMore: Type.Boolean({ description: 'Whether there are more results' }),
    nextCursor: Type.Union([Type.String(), Type.Null()], {
      description: 'Cursor for the next page',
    }),
  },
  { ref: 'BatchList', additionalProperties: false },
)

export type BatchList = Static<typeof BatchListSchema>

export const DeletedBatchSchema = Type.Object(
  {
    id: Type.String({ description: 'ID of the deleted batch.' }),
    object: Type.Literal('batch.deleted', {
      description: 'The object type, always `batch.deleted`.',
    }),
    deleted: Type.Literal(true, { description: 'Always `true` for a successful delete.' }),
  },
  { ref: 'DeletedBatch', additionalProperties: false },
)

export type DeletedBatch = Static<typeof DeletedBatchSchema>

export const WebsetsTeamInfoSchema = Type.Object(
  {
    object: Type.Literal('team', { description: 'The object type, always `"team"`.' }),
    id: Type.String({ description: 'Unique identifier for the team.' }),
    name: Type.String({ description: 'Name of the team.' }),
    concurrency: Type.Object(
      {
        active: Type.Integer({ description: 'Number of requests currently being processed.' }),
        queued: Type.Integer({ description: 'Number of requests currently queued.' }),
      },
      { additionalProperties: false, description: 'Current concurrency usage.' },
    ),
    limits: Type.Object(
      {
        maxConcurrent: Type.Union([Type.Integer(), Type.Null()], {
          description: 'Maximum number of concurrent requests allowed. Null means unlimited.',
        }),
        maxQueued: Type.Union([Type.Integer(), Type.Null()], {
          description: 'Maximum number of queued requests allowed. Null means unlimited.',
        }),
      },
      { additionalProperties: false, description: 'Concurrency limits for the team.' },
    ),
  },
  { ref: 'WebsetsTeamInfo', additionalProperties: false },
)

export type WebsetsTeamInfo = Static<typeof WebsetsTeamInfoSchema>

export const AnswerStreamCitationsChunkOutputSchema = Type.Object(
  {
    citations: Type.Array(
      Type.Object(
        {
          title: Type.String({ description: 'The title of the search result.' }),
          url: Type.String({ format: 'uri', description: 'The URL of the search result.' }),
          publishedDate: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
            }),
          ),
          author: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description: 'If available, the author of the content.',
            }),
          ),
          id: Type.Optional(
            Type.String({
              description: 'The temporary ID for the document. Useful for the /contents endpoint.',
            }),
          ),
          image: Type.Optional(
            Type.String({
              format: 'uri',
              description: 'The URL of an image associated with the search result, if available.',
            }),
          ),
          favicon: Type.Optional(
            Type.String({
              format: 'uri',
              description: "The URL of the favicon for the search result's domain.",
            }),
          ),
          text: Type.Optional(
            Type.String({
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
  { ref: 'AnswerStreamCitationsChunkOutput', additionalProperties: false },
)

export type AnswerStreamCitationsChunkOutput = Static<typeof AnswerStreamCitationsChunkOutputSchema>

export const AnswerStreamCostChunkOutputSchema = Type.Object(
  {
    costDollars: CostDollarsOutputSchema,
    requestId: Type.Optional(Type.String({ description: 'Unique identifier for the request.' })),
  },
  { ref: 'AnswerStreamCostChunkOutput', additionalProperties: false },
)

export type AnswerStreamCostChunkOutput = Static<typeof AnswerStreamCostChunkOutputSchema>

export const AnswerStreamErrorChunkOutputSchema = Type.Object(
  {
    tag: Type.Literal('ERROR'),
    payload: Type.Object(
      {
        error: Type.Object(
          { code: Type.Integer(), message: Type.String() },
          { additionalProperties: false },
        ),
        requestId: Type.Optional(
          Type.String({ description: 'Unique identifier for the request.' }),
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'AnswerStreamErrorChunkOutput', additionalProperties: false },
)

export type AnswerStreamErrorChunkOutput = Static<typeof AnswerStreamErrorChunkOutputSchema>

export const AnswerStreamChunkSchema = Type.Union(
  [
    AnswerStreamTextDeltaChunkSchema,
    AnswerStreamCitationsChunkOutputSchema,
    AnswerStreamCostChunkOutputSchema,
    AnswerStreamErrorChunkOutputSchema,
  ],
  {
    ref: 'AnswerStreamChunk',
    description:
      'Schema for each JSON payload emitted in an `/answer` server-sent event stream. Each event is emitted as `data: <json>`.',
  },
)

export type AnswerStreamChunk = Static<typeof AnswerStreamChunkSchema>

export const SearchStreamTextDeltaChunkOutputSchema = Type.Object(
  {
    requestId: Type.Optional(Type.String({ description: 'Unique identifier for the request.' })),
    type: Type.Literal('text-delta'),
    delta: Type.String(),
    choices: Type.Optional(
      Type.Array(
        Type.Object(
          {
            index: Type.Integer({ minimum: 0 }),
            delta: Type.Object(
              {
                role: Type.Optional(Type.Literal('assistant')),
                content: Type.Optional(Type.String()),
                citations: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        url: Type.String({ format: 'uri', description: 'Source URL.' }),
                        title: Type.String({ description: 'Source title.' }),
                        id: Type.String(),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                ),
              },
              { additionalProperties: false },
            ),
            finish_reason: Type.Union([Type.Literal('stop'), Type.Null()]),
          },
          { additionalProperties: false },
        ),
      ),
    ),
  },
  { ref: 'SearchStreamTextDeltaChunkOutput', additionalProperties: false },
)

export type SearchStreamTextDeltaChunkOutput = Static<typeof SearchStreamTextDeltaChunkOutputSchema>

export const SearchStreamGroundingChunkOutputSchema = Type.Object(
  {
    requestId: Type.Optional(Type.String({ description: 'Unique identifier for the request.' })),
    type: Type.Literal('grounding'),
    grounding: Type.Array(
      Type.Object(
        {
          field: Type.String({
            description:
              'Field path in output.content, for example content or companies[0].funding.',
          }),
          citations: Type.Array(
            Type.Object(
              {
                url: Type.String({ format: 'uri', description: 'Source URL.' }),
                title: Type.String({ description: 'Source title.' }),
              },
              { additionalProperties: false },
            ),
            { description: 'Sources supporting this output field.' },
          ),
          confidence: Type.Union(
            [Type.Literal('low'), Type.Literal('medium'), Type.Literal('high')],
            { description: 'Model-reported reliability for this field.' },
          ),
        },
        { additionalProperties: false },
      ),
      { description: 'Field-level grounding for synthesized output.' },
    ),
    citations: Type.Optional(
      Type.Array(
        Type.Object(
          {
            url: Type.String({ format: 'uri', description: 'Source URL.' }),
            title: Type.String({ description: 'Source title.' }),
            id: Type.String(),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    choices: Type.Optional(
      Type.Array(
        Type.Object(
          {
            index: Type.Integer({ minimum: 0 }),
            delta: Type.Object(
              {
                role: Type.Optional(Type.Literal('assistant')),
                content: Type.Optional(Type.String()),
                citations: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        url: Type.String({ format: 'uri', description: 'Source URL.' }),
                        title: Type.String({ description: 'Source title.' }),
                        id: Type.String(),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                ),
              },
              { additionalProperties: false },
            ),
            finish_reason: Type.Union([Type.Literal('stop'), Type.Null()]),
          },
          { additionalProperties: false },
        ),
      ),
    ),
  },
  { ref: 'SearchStreamGroundingChunkOutput', additionalProperties: false },
)

export type SearchStreamGroundingChunkOutput = Static<typeof SearchStreamGroundingChunkOutputSchema>

export const SearchStreamResultsChunkOutputSchema = Type.Object(
  {
    requestId: Type.Optional(Type.String({ description: 'Unique identifier for the request.' })),
    type: Type.Literal('results'),
    results: Type.Array(SearchResultOutputSchema),
    warnings: Type.Optional(
      Type.Array(SearchWarningOutputSchema, {
        description:
          'Warnings about the request, such as a field that has no effect. Log them; do not pass them to a model. Omitted when there are none.',
      }),
    ),
    notices: Type.Optional(
      Type.Array(SearchNoticeOutputSchema, {
        description:
          'Notices about how the results were produced. Pass them to your model with the results. Omitted when there are none.',
      }),
    ),
  },
  { ref: 'SearchStreamResultsChunkOutput', additionalProperties: false },
)

export type SearchStreamResultsChunkOutput = Static<typeof SearchStreamResultsChunkOutputSchema>

export const SearchStreamResetChunkOutputSchema = Type.Object(
  {
    requestId: Type.Optional(Type.String({ description: 'Unique identifier for the request.' })),
    type: Type.Literal('stream-reset'),
    streamReset: Type.Literal(true),
  },
  { ref: 'SearchStreamResetChunkOutput', additionalProperties: false },
)

export type SearchStreamResetChunkOutput = Static<typeof SearchStreamResetChunkOutputSchema>

export const SearchStreamDoneChunkOutputSchema = Type.Object(
  {
    requestId: Type.Optional(Type.String({ description: 'Unique identifier for the request.' })),
    type: Type.Literal('done'),
    output: Type.Union([SearchSynthesisOutputOutputSchema, Type.Null()]),
    searchTime: Type.Number({
      description:
        'Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency.',
    }),
    costDollars: Type.Optional(CostDollarsOutputSchema),
    choices: Type.Optional(
      Type.Array(
        Type.Object(
          {
            index: Type.Integer({ minimum: 0 }),
            delta: Type.Object(
              {
                role: Type.Optional(Type.Literal('assistant')),
                content: Type.Optional(Type.String()),
                citations: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        url: Type.String({ format: 'uri', description: 'Source URL.' }),
                        title: Type.String({ description: 'Source title.' }),
                        id: Type.String(),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                ),
              },
              { additionalProperties: false },
            ),
            finish_reason: Type.Union([Type.Literal('stop'), Type.Null()]),
          },
          { additionalProperties: false },
        ),
      ),
    ),
  },
  { ref: 'SearchStreamDoneChunkOutput', additionalProperties: false },
)

export type SearchStreamDoneChunkOutput = Static<typeof SearchStreamDoneChunkOutputSchema>

export const SearchStreamErrorChunkOutputSchema = Type.Object(
  {
    requestId: Type.Optional(Type.String({ description: 'Unique identifier for the request.' })),
    type: Type.Literal('error'),
    error: Type.Object({ message: Type.String() }, { additionalProperties: false }),
  },
  { ref: 'SearchStreamErrorChunkOutput', additionalProperties: false },
)

export type SearchStreamErrorChunkOutput = Static<typeof SearchStreamErrorChunkOutputSchema>

export const SearchStreamChunkSchema = Type.Union(
  [
    Type.Intersect([
      SearchStreamTextDeltaChunkOutputSchema,
      Type.Object({ type: Type.Literal('text-delta') }),
    ]),
    Type.Intersect([
      SearchStreamGroundingChunkOutputSchema,
      Type.Object({ type: Type.Literal('grounding') }),
    ]),
    Type.Intersect([
      SearchStreamResultsChunkOutputSchema,
      Type.Object({ type: Type.Literal('results') }),
    ]),
    Type.Intersect([
      SearchStreamResetChunkOutputSchema,
      Type.Object({ type: Type.Literal('stream-reset') }),
    ]),
    Type.Intersect([
      SearchStreamDoneChunkOutputSchema,
      Type.Object({ type: Type.Literal('done') }),
    ]),
    Type.Intersect([
      SearchStreamErrorChunkOutputSchema,
      Type.Object({ type: Type.Literal('error') }),
    ]),
  ],
  {
    ref: 'SearchStreamChunk',
    description:
      'Schema for each JSON payload emitted in a `/search` server-sent event stream. Each event is emitted as `data: <json>` and the stream terminates with `data: [DONE]`, which is not represented by this JSON schema.',
  },
)

export type SearchStreamChunk = Static<typeof SearchStreamChunkSchema>

export const CompanyEntitySchema = Type.Object(
  { type: Type.Optional(Type.Literal('company', { default: 'company' })) },
  { ref: 'CompanyEntity' },
)

export type CompanyEntity = Static<typeof CompanyEntitySchema>

export const PersonEntitySchema = Type.Object(
  { type: Type.Optional(Type.Literal('person', { default: 'person' })) },
  { ref: 'PersonEntity' },
)

export type PersonEntity = Static<typeof PersonEntitySchema>

export const ArticleEntitySchema = Type.Object(
  { type: Type.Optional(Type.Literal('article', { default: 'article' })) },
  { ref: 'ArticleEntity' },
)

export type ArticleEntity = Static<typeof ArticleEntitySchema>

export const ResearchPaperEntitySchema = Type.Object(
  { type: Type.Optional(Type.Literal('research_paper', { default: 'research_paper' })) },
  { ref: 'ResearchPaperEntity' },
)

export type ResearchPaperEntity = Static<typeof ResearchPaperEntitySchema>

export const CustomEntitySchema = Type.Object(
  {
    description: Type.String({ minLength: 2, maxLength: 200 }),
    type: Type.Optional(Type.Literal('custom', { default: 'custom' })),
  },
  { ref: 'CustomEntity' },
)

export type CustomEntity = Static<typeof CustomEntitySchema>

export const EntitySchema = Type.Union(
  [
    CompanyEntitySchema,
    PersonEntitySchema,
    ArticleEntitySchema,
    ResearchPaperEntitySchema,
    CustomEntitySchema,
  ],
  { ref: 'Entity' },
)

export type Entity = Static<typeof EntitySchema>

export const CreateCriterionParametersSchema = Type.Object(
  {
    description: Type.String({
      minLength: 1,
      maxLength: 1000,
      description: 'The description of the criterion',
    }),
  },
  { ref: 'CreateCriterionParameters' },
)

export type CreateCriterionParameters = Static<typeof CreateCriterionParametersSchema>

export const WebsetEnrichmentFormatSchema = Type.Union(
  [
    Type.Literal('text'),
    Type.Literal('date'),
    Type.Literal('number'),
    Type.Literal('options'),
    Type.Literal('email'),
    Type.Literal('phone'),
    Type.Literal('url'),
  ],
  { ref: 'WebsetEnrichmentFormat' },
)

export type WebsetEnrichmentFormat = Static<typeof WebsetEnrichmentFormatSchema>

export const CreateEnrichmentParametersSchema = Type.Object(
  {
    description: Type.String({
      minLength: 1,
      maxLength: 5000,
      description:
        'Provide a description of the enrichment task you want to perform to each Webset Item.',
    }),
    format: Type.Optional(WebsetEnrichmentFormatSchema),
    options: Type.Optional(
      Type.Array(Type.Object({ label: Type.String({ description: 'The label of the option' }) }), {
        minItems: 1,
        maxItems: 150,
        description:
          'When the format is options, the different options for the enrichment agent to choose from.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String({ maxLength: 1000 }), {
        propertyNames: Type.String({ maxLength: 250 }),
        description: 'Set of key-value pairs you want to associate with this object.',
      }),
    ),
  },
  { ref: 'CreateEnrichmentParameters' },
)

export type CreateEnrichmentParameters = Static<typeof CreateEnrichmentParametersSchema>

export const CreateWebsetParametersSchema = Type.Object(
  {
    title: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 1,
          description:
            'Optional name that appears anywhere the Webset is displayed. Leave empty to have Exa generate one automatically.',
          examples: ['Leading climate tech startups'],
        }),
        Type.Null(),
      ]),
    ),
    search: Type.Optional(
      Type.Object(
        {
          query: Type.String({
            minLength: 1,
            maxLength: 5000,
            description:
              'Natural language search query describing what you are looking for.\n\nBe specific and descriptive about your requirements, characteristics, and any constraints that help narrow down the results.\n\nAny URLs provided will be crawled and used as additional context for the search.',
            examples: [
              'Marketing agencies based in the US, that focus on consumer products.',
              'AI startups in Europe that raised Series A funding in 2024',
              'SaaS companies with 50-200 employees in the fintech space',
            ],
          }),
          count: Type.Optional(
            Type.Number({
              minimum: 1,
              description:
                'Number of Items the Webset will attempt to find.\n\nThe actual number of Items found may be less than this number depending on the search complexity.',
              default: 10,
            }),
          ),
          entity: Type.Optional(EntitySchema),
          criteria: Type.Optional(
            Type.Array(CreateCriterionParametersSchema, {
              minItems: 1,
              maxItems: 5,
              description:
                'Criteria every Item is evaluated against. Generated from the query when omitted.',
            }),
          ),
          maxPeoplePerCompany: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                'Optional soft cap for people searches. When set, the search will try to include at most this many matching people from the same current employer company.',
            }),
          ),
          recall: Type.Optional(
            Type.Boolean({
              description:
                "Whether to estimate how many relevant results exist for this search. The estimate is returned in the search's `recall` field.",
            }),
          ),
          exclude: Type.Optional(
            Type.Array(
              Type.Object({
                source: Type.Union([Type.Literal('import'), Type.Literal('webset')]),
                id: Type.String({ minLength: 1, description: 'The ID of the source to exclude.' }),
              }),
              {
                description:
                  "Imports or Websets whose items are left out of this search's results.",
              },
            ),
          ),
          scope: Type.Optional(
            Type.Array(
              Type.Object({
                source: Type.Union([Type.Literal('import'), Type.Literal('webset')]),
                id: Type.String({ minLength: 1, description: 'The ID of the source to search.' }),
                relationship: Type.Optional(
                  Type.Object({
                    definition: Type.String({
                      description:
                        'What the relationship of the entities you hope to find is relative to the entities contained in the provided source.',
                    }),
                    limit: Type.Number({ minimum: 1, maximum: 10 }),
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
    import: Type.Optional(
      Type.Array(
        Type.Object({
          source: Type.Union([Type.Literal('import'), Type.Literal('webset')]),
          id: Type.String({ minLength: 1, description: 'The ID of the source to import.' }),
          evaluate: Type.Optional(
            Type.Boolean({
              description:
                'When true, items from this import will be evaluated against the search criteria. Requires a search to be provided.',
            }),
          ),
        }),
        { description: 'Import data from existing Websets and Imports into this Webset.' },
      ),
    ),
    enrichments: Type.Optional(
      Type.Array(CreateEnrichmentParametersSchema, {
        description: 'Enrichments that extract additional data from each Item added to the Webset.',
      }),
    ),
    exclude: Type.Optional(
      Type.Array(
        Type.Object({
          source: Type.Union([Type.Literal('import'), Type.Literal('webset')]),
          id: Type.String({ minLength: 1, description: 'The ID of the source to exclude.' }),
        }),
        {
          description:
            'Global exclusion sources (existing imports or websets) that apply to all operations within this Webset. Any results found within these sources will be omitted across all search and import operations.',
        },
      ),
    ),
    externalId: Type.Optional(
      Type.String({
        maxLength: 300,
        description:
          'The external identifier for the webset.\n\nYou can use this to reference the Webset by your own internal identifiers.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String({ maxLength: 1000 }), {
        propertyNames: Type.String({ maxLength: 250 }),
        description: 'Set of key-value pairs you want to associate with this object.',
      }),
    ),
  },
  {
    ref: 'CreateWebsetParameters',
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

export type CreateWebsetParameters = Static<typeof CreateWebsetParametersSchema>

export const UpdateWebsetRequestSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String({ maxLength: 1000 }), {
          propertyNames: Type.String({ maxLength: 250 }),
          description: 'Set of key-value pairs you want to associate with this object.',
        }),
        Type.Null(),
      ]),
    ),
    title: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'Optional name that appears anywhere the Webset is displayed.',
        examples: ['Leading climate tech startups'],
      }),
    ),
  },
  { ref: 'UpdateWebsetRequest' },
)

export type UpdateWebsetRequest = Static<typeof UpdateWebsetRequestSchema>

export const WebsetSearchBehaviorSchema = Type.Union(
  [Type.Literal('override'), Type.Literal('append')],
  { ref: 'WebsetSearchBehavior' },
)

export type WebsetSearchBehavior = Static<typeof WebsetSearchBehaviorSchema>

export const CreateWebsetSearchParametersSchema = Type.Object(
  {
    count: Type.Number({
      minimum: 1,
      description:
        'Number of Items the Search will attempt to find.\n\nThe actual number of Items found may be less than this number depending on the query complexity.',
    }),
    query: Type.String({
      minLength: 1,
      maxLength: 5000,
      description:
        'Natural language search query describing what you are looking for.\n\nBe specific and descriptive about your requirements, characteristics, and any constraints that help narrow down the results.\n\nAny URLs provided will be crawled and used as additional context for the search.',
      examples: [
        'Marketing agencies based in the US, that focus on consumer products. Get brands worked with and city',
        'AI startups in Europe that raised Series A funding in 2024',
        'SaaS companies with 50-200 employees in the fintech space',
      ],
    }),
    entity: Type.Optional(EntitySchema),
    criteria: Type.Optional(
      Type.Array(CreateCriterionParametersSchema, {
        minItems: 1,
        maxItems: 5,
        description:
          'Criteria every Item is evaluated against. Generated from the query when omitted.',
      }),
    ),
    maxPeoplePerCompany: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Optional soft cap for people searches. When set, the search will try to include at most this many matching people from the same current employer company.',
      }),
    ),
    exclude: Type.Optional(
      Type.Array(
        Type.Object({
          source: Type.Union([Type.Literal('import'), Type.Literal('webset')]),
          id: Type.String({ minLength: 1, description: 'The ID of the source to exclude.' }),
        }),
        { description: "Imports or Websets whose items are left out of this search's results." },
      ),
    ),
    scope: Type.Optional(
      Type.Array(
        Type.Object({
          source: Type.Union([Type.Literal('import'), Type.Literal('webset')]),
          id: Type.String({ minLength: 1, description: 'The ID of the source to search.' }),
          relationship: Type.Optional(
            Type.Object({
              definition: Type.String({
                description:
                  'What the relationship of the entities you hope to find is relative to the entities contained in the provided source.',
              }),
              limit: Type.Number({ minimum: 1, maximum: 10 }),
            }),
          ),
        }),
        {
          description:
            'Limit the search to specific sources (existing imports). Any results found within these sources matching the search criteria will be included in the Webset.',
        },
      ),
    ),
    recall: Type.Optional(
      Type.Boolean({
        description:
          "Whether to estimate how many relevant results exist for this search. The estimate is returned in the search's `recall` field.",
      }),
    ),
    behavior: Type.Optional(Type.Intersect([WebsetSearchBehaviorSchema], { default: 'override' })),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String({ maxLength: 1000 }), {
        propertyNames: Type.String({ maxLength: 250 }),
        description: 'Set of key-value pairs you want to associate with this object.',
      }),
    ),
  },
  { ref: 'CreateWebsetSearchParameters' },
)

export type CreateWebsetSearchParameters = Static<typeof CreateWebsetSearchParametersSchema>

export const UpdateEnrichmentParametersSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 5000,
        description:
          'Provide a description of the enrichment task you want to perform to each Webset Item.',
      }),
    ),
    format: Type.Optional(WebsetEnrichmentFormatSchema),
    options: Type.Optional(
      Type.Array(Type.Object({ label: Type.String({ description: 'The label of the option' }) }), {
        minItems: 1,
        maxItems: 150,
        description:
          'When the format is options, the different options for the enrichment agent to choose from.',
      }),
    ),
    metadata: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String({ maxLength: 1000 }), {
          propertyNames: Type.String({ maxLength: 250 }),
          description: 'Set of key-value pairs you want to associate with this object.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'UpdateEnrichmentParameters' },
)

export type UpdateEnrichmentParameters = Static<typeof UpdateEnrichmentParametersSchema>

export const PreviewWebsetParametersSchema = Type.Object(
  {
    search: Type.Object({
      query: Type.String({
        minLength: 1,
        maxLength: 5000,
        description:
          'Natural language search query describing what you are looking for.\n\nBe specific and descriptive about your requirements, characteristics, and any constraints that help narrow down the results.',
        examples: [
          'Marketing agencies based in the US, that focus on consumer products. Get brands worked with and city',
          'AI startups in Europe that raised Series A funding in 2024',
          'SaaS companies with 50-200 employees in the fintech space',
        ],
      }),
      entity: Type.Optional(EntitySchema),
      count: Type.Optional(
        Type.Number({
          minimum: 1,
          maximum: 10,
          description: 'When query parameter search=true, the number of preview items to return.',
          default: 10,
        }),
      ),
    }),
  },
  { ref: 'PreviewWebsetParameters' },
)

export type PreviewWebsetParameters = Static<typeof PreviewWebsetParametersSchema>

export const MonitorCadenceSchema = Type.Object(
  {
    cron: Type.String({
      description:
        'Cron expression for monitor cadence (must be a valid Unix cron with 5 fields). The schedule must trigger at most once per day.',
    }),
    timezone: Type.Optional(
      Type.String({ description: 'IANA timezone (e.g., "America/New_York")', default: 'Etc/UTC' }),
    ),
  },
  { ref: 'MonitorCadence' },
)

export type MonitorCadence = Static<typeof MonitorCadenceSchema>

export const MonitorBehaviorSchema = Type.Object(
  {
    config: Type.Object(
      {
        query: Type.Optional(
          Type.String({
            minLength: 2,
            maxLength: 10000,
            description:
              'The query to search for. By default, the query from the last search is used.',
          }),
        ),
        criteria: Type.Optional(
          Type.Array(Type.Object({ description: Type.String({ minLength: 2, maxLength: 1000 }) }), {
            maxItems: 5,
            description:
              'The criteria to search for. By default, the criteria from the last search is used.',
          }),
        ),
        entity: Type.Optional(EntitySchema),
        count: Type.Number({
          exclusiveMinimum: 0,
          description: 'The maximum number of results to find',
        }),
        behavior: Type.Optional(
          Type.Intersect([WebsetSearchBehaviorSchema], { default: 'append' }),
        ),
      },
      { description: 'Search parameters for each Monitor run.' },
    ),
    type: Type.Optional(
      Type.Literal('search', {
        description: 'Configure the Monitor to find new Items matching your search criteria',
        default: 'search',
      }),
    ),
  },
  { ref: 'MonitorBehavior' },
)

export type MonitorBehavior = Static<typeof MonitorBehaviorSchema>

export const CreateMonitorParametersSchema = Type.Object(
  {
    websetId: Type.String({ description: 'The id of the Webset' }),
    cadence: MonitorCadenceSchema,
    behavior: MonitorBehaviorSchema,
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), { propertyNames: Type.String() }),
    ),
  },
  { ref: 'CreateMonitorParameters' },
)

export type CreateMonitorParameters = Static<typeof CreateMonitorParametersSchema>

export const UpdateMonitorSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), { propertyNames: Type.String() }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'The status of the monitor.',
      }),
    ),
    cadence: Type.Optional(MonitorCadenceSchema),
    behavior: Type.Optional(MonitorBehaviorSchema),
  },
  { ref: 'UpdateMonitor' },
)

export type UpdateMonitor = Static<typeof UpdateMonitorSchema>

export const CreateImportParametersSchema = Type.Union(
  [
    Type.Object({
      size: Type.Number({
        maximum: 50000000,
        description: 'The size of the file in bytes. Maximum size is 50 MB.',
      }),
      count: Type.Number({ description: 'The number of records to import' }),
      title: Type.Optional(Type.String({ description: 'The title of the import' })),
      format: Type.Literal('csv', {
        description:
          'The file format. The CSV must include a column that identifies each entity, or the import fails.',
      }),
      metadata: Type.Optional(
        Type.Record(Type.String(), Type.String({ maxLength: 1000 }), {
          propertyNames: Type.String({ maxLength: 250 }),
          description: 'Set of key-value pairs you want to associate with this object.',
        }),
      ),
      entity: EntitySchema,
      csv: Type.Optional(
        Type.Object(
          {
            identifier: Type.Optional(
              Type.Integer({
                minimum: 0,
                description:
                  'Column containing the key identifier for the entity (e.g. URL, Name, etc.). If not provided, we will try to infer it from the file.',
              }),
            ),
          },
          { description: 'When format is `csv`, these are the specific import parameters.' },
        ),
      ),
    }),
  ],
  { ref: 'CreateImportParameters' },
)

export type CreateImportParameters = Static<typeof CreateImportParametersSchema>

export const UpdateImportSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), { propertyNames: Type.String() }),
    ),
    title: Type.Optional(Type.String()),
  },
  { ref: 'UpdateImport' },
)

export type UpdateImport = Static<typeof UpdateImportSchema>

export const EventTypeSchema = Type.Union(
  [
    Type.Literal('webset.created'),
    Type.Literal('webset.deleted'),
    Type.Literal('webset.paused'),
    Type.Literal('webset.idle'),
    Type.Literal('webset.search.created'),
    Type.Literal('webset.search.canceled'),
    Type.Literal('webset.search.completed'),
    Type.Literal('webset.search.updated'),
    Type.Literal('import.created'),
    Type.Literal('import.completed'),
    Type.Literal('webset.item.created'),
    Type.Literal('webset.item.enriched'),
    Type.Literal('monitor.created'),
    Type.Literal('monitor.updated'),
    Type.Literal('monitor.deleted'),
    Type.Literal('monitor.run.created'),
    Type.Literal('monitor.run.completed'),
    Type.Literal('webset.export.created'),
    Type.Literal('webset.export.completed'),
  ],
  { ref: 'EventType' },
)

export type EventType = Static<typeof EventTypeSchema>

export const CreateWebhookParametersSchema = Type.Object(
  {
    events: Type.Array(EventTypeSchema, {
      minItems: 1,
      maxItems: 19,
      description: 'The events to trigger the webhook',
    }),
    url: Type.String({ format: 'uri', description: 'The URL to send the webhook to' }),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String({ maxLength: 1000 }), {
        propertyNames: Type.String({ maxLength: 250 }),
        description: 'Set of key-value pairs you want to associate with this object.',
      }),
    ),
  },
  { ref: 'CreateWebhookParameters' },
)

export type CreateWebhookParameters = Static<typeof CreateWebhookParametersSchema>

export const UpdateWebhookParametersSchema = Type.Object(
  {
    events: Type.Optional(
      Type.Array(EventTypeSchema, {
        minItems: 1,
        maxItems: 19,
        description: 'The events to trigger the webhook',
      }),
    ),
    url: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL to send the webhook to' }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String({ maxLength: 1000 }), {
        propertyNames: Type.String({ maxLength: 250 }),
        description: 'Set of key-value pairs you want to associate with this object.',
      }),
    ),
  },
  { ref: 'UpdateWebhookParameters' },
)

export type UpdateWebhookParameters = Static<typeof UpdateWebhookParametersSchema>

export const WebsetSearchCanceledReasonSchema = Type.Union(
  [Type.Literal('webset_deleted'), Type.Literal('webset_canceled'), Type.Literal('out_of_credits')],
  { ref: 'WebsetSearchCanceledReason' },
)

export type WebsetSearchCanceledReason = Static<typeof WebsetSearchCanceledReasonSchema>

export const WebsetSearchSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier for the search' }),
    object: Type.Optional(
      Type.Literal('webset_search', {
        description: 'The type of object',
        default: 'webset_search',
      }),
    ),
    websetId: Type.String({
      description: 'The unique identifier for the Webset this search belongs to',
    }),
    status: Type.Union(
      [
        Type.Literal('created'),
        Type.Literal('pending'),
        Type.Literal('running'),
        Type.Literal('completed'),
        Type.Literal('canceled'),
      ],
      { description: 'The status of the search' },
    ),
    query: Type.String({
      minLength: 1,
      maxLength: 5000,
      description: 'The query used to create the search.',
    }),
    entity: Type.Union([EntitySchema, Type.Null()]),
    criteria: Type.Array(
      Type.Object({
        description: Type.String({
          minLength: 1,
          maxLength: 1000,
          description: 'The description of the criterion',
        }),
        successRate: Type.Number({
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
    count: Type.Number({
      minimum: 1,
      description:
        'The number of results the search will attempt to find. The actual number of results may be less than this number depending on the search complexity.',
    }),
    maxPeoplePerCompany: Type.Union([
      Type.Integer({
        minimum: 1,
        description:
          'The soft cap requested for matching people from the same current employer company, or null when no cap was requested.',
      }),
      Type.Null(),
    ]),
    behavior: Type.Optional(Type.Intersect([WebsetSearchBehaviorSchema], { default: 'override' })),
    exclude: Type.Array(
      Type.Object({
        source: Type.Union([Type.Literal('import'), Type.Literal('webset')]),
        id: Type.String(),
      }),
      {
        description:
          'Sources (existing imports or websets) used to omit certain results to be found during the search.',
      },
    ),
    scope: Type.Array(
      Type.Object({
        source: Type.Union([Type.Literal('import'), Type.Literal('webset')]),
        id: Type.String(),
        relationship: Type.Optional(
          Type.Object({
            definition: Type.String({
              description:
                'What the relationship of the entities you hope to find is relative to the entities contained in the provided source.',
            }),
            limit: Type.Number({ minimum: 1, maximum: 10 }),
          }),
        ),
      }),
      {
        description:
          'Sources the search is limited to. Empty when the search covers the whole web.',
      },
    ),
    progress: Type.Object(
      {
        found: Type.Number({ description: 'The number of results found so far' }),
        analyzed: Type.Number({ description: 'The number of results analyzed so far' }),
        completion: Type.Number({
          minimum: 0,
          maximum: 100,
          description: 'The completion percentage of the search',
        }),
        timeLeft: Type.Union([
          Type.Number({ description: 'The estimated time remaining in seconds, null if unknown' }),
          Type.Null(),
        ]),
      },
      { description: 'The progress of the search' },
    ),
    recall: Type.Union([
      Type.Object(
        {
          expected: Type.Object({
            total: Type.Number({ description: 'The estimated total number of potential matches' }),
            confidence: Type.Union(
              [Type.Literal('high'), Type.Literal('medium'), Type.Literal('low')],
              { description: 'The confidence in the estimate' },
            ),
            bounds: Type.Object({
              min: Type.Number({
                description: 'The minimum estimated total number of potential matches',
              }),
              max: Type.Number({
                description: 'The maximum estimated total number of potential matches',
              }),
            }),
          }),
          reasoning: Type.String({ description: 'The reasoning for the estimate' }),
        },
        { description: 'Recall metrics for the search, null if not yet computed or requested.' },
      ),
      Type.Null(),
    ]),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String({ maxLength: 1000 }), {
        propertyNames: Type.String({ maxLength: 250 }),
        description: 'Set of key-value pairs you want to associate with this object.',
        default: {},
      }),
    ),
    canceledAt: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'The date and time the search was canceled',
      }),
      Type.Null(),
    ]),
    canceledReason: Type.Union([WebsetSearchCanceledReasonSchema, Type.Null()]),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time the search was created',
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The date and time the search was updated',
    }),
  },
  { ref: 'WebsetSearch' },
)

export type WebsetSearch = Static<typeof WebsetSearchSchema>

export const ImportSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier for the Import' }),
    object: Type.Literal('import', { description: 'The type of object' }),
    status: Type.Union(
      [
        Type.Literal('pending'),
        Type.Literal('processing'),
        Type.Literal('completed'),
        Type.Literal('failed'),
        Type.Literal('canceled'),
      ],
      { description: 'The status of the Import' },
    ),
    format: Type.Union([Type.Literal('csv'), Type.Literal('webset')], {
      description: 'The format of the import.',
    }),
    entity: Type.Union([EntitySchema, Type.Null()]),
    title: Type.String({ description: 'The title of the import' }),
    count: Type.Number({ description: 'The number of entities in the import' }),
    metadata: Type.Record(Type.String(), Type.String({ maxLength: 1000 }), {
      propertyNames: Type.String({ maxLength: 250 }),
      description: 'Set of key-value pairs you want to associate with this object.',
    }),
    failedReason: Type.Union([
      Type.Union(
        [
          Type.Literal('invalid_format'),
          Type.Literal('invalid_file_content'),
          Type.Literal('missing_identifier'),
        ],
        { description: 'The reason the import failed' },
      ),
      Type.Null(),
    ]),
    failedAt: Type.Union([
      Type.String({ format: 'date-time', description: 'When the import failed' }),
      Type.Null(),
    ]),
    failedMessage: Type.Union([
      Type.String({ description: 'A human readable message of the import failure' }),
      Type.Null(),
    ]),
    createdAt: Type.String({ format: 'date-time', description: 'When the import was created' }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'When the import was last updated',
    }),
  },
  { ref: 'Import' },
)

export type Import = Static<typeof ImportSchema>

export const WebsetEnrichmentSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier for the enrichment' }),
    object: Type.Optional(
      Type.Literal('webset_enrichment', {
        description: 'The type of object',
        default: 'webset_enrichment',
      }),
    ),
    status: Type.Union(
      [Type.Literal('pending'), Type.Literal('canceled'), Type.Literal('completed')],
      { description: 'The status of the enrichment' },
    ),
    websetId: Type.String({
      description: 'The unique identifier for the Webset this enrichment belongs to.',
    }),
    title: Type.Union([
      Type.String({
        description:
          'The title of the enrichment.\n\nThis will be automatically generated based on the description and format.',
      }),
      Type.Null(),
    ]),
    description: Type.String({
      description:
        'The description of the enrichment task provided during the creation of the enrichment.',
    }),
    format: Type.Union([WebsetEnrichmentFormatSchema, Type.Null()]),
    options: Type.Union([
      Type.Array(Type.Object({ label: Type.String({ description: 'The label of the option' }) }), {
        description:
          'When the format is options, the different options for the enrichment agent to choose from.',
      }),
      Type.Null(),
    ]),
    instructions: Type.Union([
      Type.String({
        description:
          'The instructions for the enrichment Agent.\n\nThis will be automatically generated based on the description and format.',
      }),
      Type.Null(),
    ]),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String({ maxLength: 1000 }), {
        propertyNames: Type.String({ maxLength: 250 }),
        description: 'The metadata of the enrichment',
        default: {},
      }),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time the enrichment was created',
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The date and time the enrichment was updated',
    }),
  },
  { ref: 'WebsetEnrichment' },
)

export type WebsetEnrichment = Static<typeof WebsetEnrichmentSchema>

export const MonitorRunSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier for the Monitor Run' }),
    object: Type.Literal('monitor_run', { description: 'The type of object' }),
    monitorId: Type.String({ description: 'The monitor that the run is associated with' }),
    status: Type.Union(
      [
        Type.Literal('created'),
        Type.Literal('running'),
        Type.Literal('completed'),
        Type.Literal('canceled'),
        Type.Literal('failed'),
      ],
      { description: 'The status of the Monitor Run' },
    ),
    completedAt: Type.Union([
      Type.String({ format: 'date-time', description: 'When the run completed' }),
      Type.Null(),
    ]),
    failedAt: Type.Union([
      Type.String({ format: 'date-time', description: 'When the run failed' }),
      Type.Null(),
    ]),
    failedReason: Type.Union([
      Type.String({ description: 'The reason the run failed' }),
      Type.Null(),
    ]),
    canceledAt: Type.Union([
      Type.String({ format: 'date-time', description: 'When the run was canceled' }),
      Type.Null(),
    ]),
    createdAt: Type.String({ format: 'date-time', description: 'When the run was created' }),
    updatedAt: Type.String({ format: 'date-time', description: 'When the run was last updated' }),
    type: Type.Union([Type.Literal('search'), Type.Literal('refresh')], {
      description: 'The type of the Monitor Run',
    }),
  },
  { ref: 'MonitorRun' },
)

export type MonitorRun = Static<typeof MonitorRunSchema>

export const MonitorSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier for the Monitor' }),
    object: Type.Literal('monitor', { description: 'The type of object' }),
    status: Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
      description: 'The status of the Monitor',
    }),
    websetId: Type.String({ description: 'The id of the Webset the Monitor belongs to' }),
    cadence: MonitorCadenceSchema,
    behavior: MonitorBehaviorSchema,
    lastRun: Type.Union([MonitorRunSchema, Type.Null()]),
    nextRunAt: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'Date and time when the next run will occur in',
      }),
      Type.Null(),
    ]),
    metadata: Type.Record(Type.String(), Type.String({ maxLength: 1000 }), {
      propertyNames: Type.String({ maxLength: 250 }),
      description: 'Set of key-value pairs you want to associate with this object.',
    }),
    createdAt: Type.String({ format: 'date-time', description: 'When the monitor was created' }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'When the monitor was last updated',
    }),
  },
  { ref: 'Monitor' },
)

export type Monitor = Static<typeof MonitorSchema>

export const WebsetSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier for the webset' }),
    object: Type.Optional(
      Type.Literal('webset', { description: 'The type of object', default: 'webset' }),
    ),
    status: Type.Union(
      [
        Type.Literal('idle'),
        Type.Literal('pending'),
        Type.Literal('running'),
        Type.Literal('paused'),
      ],
      { description: 'The status of the webset' },
    ),
    externalId: Type.Union([
      Type.String({ description: 'The external identifier for the webset' }),
      Type.Null(),
    ]),
    title: Type.Union([Type.String({ description: 'The title of the webset' }), Type.Null()]),
    searches: Type.Array(WebsetSearchSchema, {
      description: 'The searches that have been performed on the webset.',
    }),
    imports: Type.Array(ImportSchema, {
      description: 'Imports that have been performed on the webset.',
    }),
    enrichments: Type.Array(WebsetEnrichmentSchema, {
      description: 'The Enrichments to apply to the Webset Items.',
    }),
    monitors: Type.Array(MonitorSchema, { description: 'The Monitors for the Webset.' }),
    excludes: Type.Optional(
      Type.Array(
        Type.Object({
          source: Type.Union([Type.Literal('import'), Type.Literal('webset')]),
          id: Type.String(),
        }),
        {
          description:
            'The Excludes sources (existing imports or websets) that apply to all operations within this Webset. Any results found within these sources will be omitted across all search and import operations.',
        },
      ),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String({ maxLength: 1000 }), {
        propertyNames: Type.String({ maxLength: 250 }),
        description: 'Set of key-value pairs you want to associate with this object.',
        default: {},
      }),
    ),
    dashboardUrl: Type.String({
      format: 'uri',
      description: 'The URL to view the webset in the Exa dashboard',
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time the webset was created',
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The date and time the webset was updated',
    }),
  },
  { ref: 'Webset' },
)

export type Webset = Static<typeof WebsetSchema>

export const ListWebsetsResponseSchema = Type.Object(
  {
    data: Type.Array(WebsetSchema, { description: 'The list of websets' }),
    hasMore: Type.Boolean({ description: 'Whether there are more results to paginate through' }),
    nextCursor: Type.Union([
      Type.String({ description: 'The cursor to paginate through the next set of results' }),
      Type.Null(),
    ]),
  },
  { ref: 'ListWebsetsResponse' },
)

export type ListWebsetsResponse = Static<typeof ListWebsetsResponseSchema>

export const WebsetItemPersonPropertiesSchema = Type.Object(
  {
    url: Type.String({ format: 'uri', description: 'The URL of the person profile' }),
    description: Type.String({ description: 'Short description of the relevance of the person' }),
    person: Type.Object({
      name: Type.String({ description: 'The name of the person' }),
      location: Type.Union([
        Type.String({ description: 'The location of the person' }),
        Type.Null(),
      ]),
      position: Type.Union([
        Type.String({ description: 'The current work position of the person' }),
        Type.Null(),
      ]),
      company: Type.Union([
        Type.Object({
          name: Type.String({ description: 'The name of the company' }),
          location: Type.Union([
            Type.String({ description: 'The location the person is working at the company' }),
            Type.Null(),
          ]),
        }),
        Type.Null(),
      ]),
      pictureUrl: Type.Union([
        Type.String({ format: 'uri', description: 'The image URL of the person' }),
        Type.Null(),
      ]),
      workHistory: Type.Array(
        Type.Object({
          title: Type.Union([Type.String({ description: 'Job title or position' }), Type.Null()]),
          location: Type.Union([Type.String({ description: 'Work location' }), Type.Null()]),
          dates: Type.Union([
            Type.Object(
              {
                from: Type.Union([Type.String({ description: 'Start date' }), Type.Null()]),
                to: Type.Union([Type.String({ description: 'End date' }), Type.Null()]),
              },
              { description: 'Employment dates' },
            ),
            Type.Null(),
          ]),
          company: Type.Union([
            Type.Object({
              id: Type.Union([
                Type.String({ description: 'Entity ID of the company' }),
                Type.Null(),
              ]),
              name: Type.Union([Type.String({ description: 'Company name' }), Type.Null()]),
              linkedinUrl: Type.Union([
                Type.String({ description: 'LinkedIn URL of the company' }),
                Type.Null(),
              ]),
            }),
            Type.Null(),
          ]),
        }),
        { description: 'The work history of the person' },
      ),
      educationHistory: Type.Array(
        Type.Object({
          degree: Type.Union([Type.String({ description: 'Degree obtained' }), Type.Null()]),
          dates: Type.Union([
            Type.Object(
              {
                from: Type.Union([Type.String({ description: 'Start date' }), Type.Null()]),
                to: Type.Union([Type.String({ description: 'End date' }), Type.Null()]),
              },
              { description: 'Education dates' },
            ),
            Type.Null(),
          ]),
          institution: Type.Union([
            Type.Object({
              id: Type.Union([
                Type.String({ description: 'Entity ID of the institution' }),
                Type.Null(),
              ]),
              name: Type.Union([Type.String({ description: 'Institution name' }), Type.Null()]),
              linkedinUrl: Type.Union([
                Type.String({ description: 'LinkedIn URL of the institution' }),
                Type.Null(),
              ]),
            }),
            Type.Null(),
          ]),
        }),
        { description: 'The education history of the person' },
      ),
    }),
    type: Type.Optional(Type.Literal('person', { default: 'person' })),
  },
  { ref: 'WebsetItemPersonProperties' },
)

export type WebsetItemPersonProperties = Static<typeof WebsetItemPersonPropertiesSchema>

export const WebsetItemCompanyPropertiesSchema = Type.Object(
  {
    url: Type.String({ format: 'uri', description: 'The URL of the company website' }),
    description: Type.String({ description: 'Short description of the relevance of the company' }),
    content: Type.Union([
      Type.String({ description: 'The text content of the company website' }),
      Type.Null(),
    ]),
    company: Type.Object({
      name: Type.String({ description: 'The name of the company' }),
      location: Type.Union([
        Type.String({ description: 'The main location of the company' }),
        Type.Null(),
      ]),
      employees: Type.Union([
        Type.Integer({ description: 'The number of employees of the company' }),
        Type.Null(),
      ]),
      industry: Type.Union([
        Type.String({ description: 'The industry of the company' }),
        Type.Null(),
      ]),
      about: Type.Union([
        Type.String({ description: 'A short description of the company' }),
        Type.Null(),
      ]),
      logoUrl: Type.Union([
        Type.String({ format: 'uri', description: 'The logo URL of the company' }),
        Type.Null(),
      ]),
      foundedYear: Type.Union([
        Type.Number({ description: 'The year the company was founded' }),
        Type.Null(),
      ]),
      headquarters: Type.Union([
        Type.Object(
          {
            address: Type.Union([
              Type.String({ description: 'The street address of the headquarters' }),
              Type.Null(),
            ]),
            city: Type.Union([
              Type.String({ description: 'The city of the headquarters' }),
              Type.Null(),
            ]),
            state: Type.Union([
              Type.String({ description: 'The state or region of the headquarters' }),
              Type.Null(),
            ]),
            postalCode: Type.Union([
              Type.String({ description: 'The postal code of the headquarters' }),
              Type.Null(),
            ]),
            country: Type.Union([
              Type.String({ description: 'The country of the headquarters' }),
              Type.Null(),
            ]),
            countryCode: Type.Union([
              Type.String({ description: 'The ISO country code of the headquarters' }),
              Type.Null(),
            ]),
          },
          { description: 'The structured headquarters address of the company' },
        ),
        Type.Null(),
      ]),
      financials: Type.Union([
        Type.Object(
          {
            revenueAnnual: Type.Union([
              Type.Number({ description: 'The annual revenue of the company (USD)' }),
              Type.Null(),
            ]),
            fundingTotal: Type.Union([
              Type.Number({ description: 'The total funding raised by the company (USD)' }),
              Type.Null(),
            ]),
            fundingLatestRound: Type.Union([
              Type.Object(
                {
                  name: Type.Union([
                    Type.String({ description: 'The name of the funding round (e.g. Series A)' }),
                    Type.Null(),
                  ]),
                  date: Type.Union([
                    Type.String({ description: 'The date of the funding round' }),
                    Type.Null(),
                  ]),
                  amount: Type.Union([
                    Type.Number({ description: 'The amount raised in the funding round (USD)' }),
                    Type.Null(),
                  ]),
                },
                { description: 'The latest funding round' },
              ),
              Type.Null(),
            ]),
          },
          { description: 'Financial information about the company' },
        ),
        Type.Null(),
      ]),
      webTraffic: Type.Union([
        Type.Object(
          {
            visitsMonthly: Type.Union([
              Type.Number({ description: 'The estimated monthly website visits' }),
              Type.Null(),
            ]),
            uniqueVisitors: Type.Union([
              Type.Number({ description: 'The estimated monthly unique visitors' }),
              Type.Null(),
            ]),
          },
          { description: 'Web traffic metrics for the company' },
        ),
        Type.Null(),
      ]),
    }),
    type: Type.Optional(Type.Literal('company', { default: 'company' })),
  },
  { ref: 'WebsetItemCompanyProperties' },
)

export type WebsetItemCompanyProperties = Static<typeof WebsetItemCompanyPropertiesSchema>

export const WebsetItemArticlePropertiesSchema = Type.Object(
  {
    url: Type.String({ format: 'uri', description: 'The URL of the article' }),
    description: Type.String({ description: 'Short description of the relevance of the article' }),
    content: Type.Union([
      Type.String({ description: 'The text content for the article' }),
      Type.Null(),
    ]),
    article: Type.Object({
      title: Type.Union([Type.String({ description: 'The title of the article' }), Type.Null()]),
      author: Type.Union([
        Type.String({ description: 'The author(s) of the article' }),
        Type.Null(),
      ]),
      publishedAt: Type.Union([
        Type.String({ description: 'The date and time the article was published' }),
        Type.Null(),
      ]),
    }),
    type: Type.Optional(Type.Literal('article', { default: 'article' })),
  },
  { ref: 'WebsetItemArticleProperties' },
)

export type WebsetItemArticleProperties = Static<typeof WebsetItemArticlePropertiesSchema>

export const WebsetItemResearchPaperPropertiesSchema = Type.Object(
  {
    url: Type.String({ format: 'uri', description: 'The URL of the research paper' }),
    description: Type.String({
      description: 'Short description of the relevance of the research paper',
    }),
    content: Type.Union([
      Type.String({ description: 'The text content of the research paper' }),
      Type.Null(),
    ]),
    researchPaper: Type.Object({
      title: Type.Union([
        Type.String({ description: 'The title of the research paper' }),
        Type.Null(),
      ]),
      author: Type.Union([
        Type.String({ description: 'The author(s) of the research paper' }),
        Type.Null(),
      ]),
      publishedAt: Type.Union([
        Type.String({ description: 'The date and time the research paper was published' }),
        Type.Null(),
      ]),
    }),
    type: Type.Optional(Type.Literal('research_paper', { default: 'research_paper' })),
  },
  { ref: 'WebsetItemResearchPaperProperties' },
)

export type WebsetItemResearchPaperProperties = Static<
  typeof WebsetItemResearchPaperPropertiesSchema
>

export const WebsetItemCustomPropertiesSchema = Type.Object(
  {
    url: Type.String({ format: 'uri', description: 'The URL of the Item' }),
    description: Type.String({ description: 'Short description of the Item' }),
    content: Type.Union([
      Type.String({ description: 'The text content of the Item' }),
      Type.Null(),
    ]),
    custom: Type.Object({
      title: Type.Union([Type.String({ description: 'The title of the website' }), Type.Null()]),
      author: Type.Union([
        Type.String({ description: 'The author(s) of the website' }),
        Type.Null(),
      ]),
      publishedAt: Type.Union([
        Type.String({ description: 'The date and time the website was published' }),
        Type.Null(),
      ]),
    }),
    type: Type.Optional(Type.Literal('custom', { default: 'custom' })),
  },
  { ref: 'WebsetItemCustomProperties' },
)

export type WebsetItemCustomProperties = Static<typeof WebsetItemCustomPropertiesSchema>

export const WebsetItemEvaluationSchema = Type.Object(
  {
    criterion: Type.String({ description: 'The description of the criterion' }),
    reasoning: Type.String({ description: 'The reasoning for the result of the evaluation' }),
    satisfied: Type.Union([Type.Literal('yes'), Type.Literal('no'), Type.Literal('unclear')], {
      description: 'The satisfaction of the criterion',
    }),
    references: Type.Optional(
      Type.Array(
        Type.Object({
          title: Type.Union([
            Type.String({ description: 'The title of the reference' }),
            Type.Null(),
          ]),
          snippet: Type.Union([
            Type.String({ description: 'The relevant snippet of the reference content' }),
            Type.Null(),
          ]),
          url: Type.String({ format: 'uri', description: 'The URL of the reference' }),
        }),
        { description: 'The references used to generate the result.', default: [] },
      ),
    ),
  },
  { ref: 'WebsetItemEvaluation' },
)

export type WebsetItemEvaluation = Static<typeof WebsetItemEvaluationSchema>

export const EnrichmentResultSchema = Type.Object(
  {
    object: Type.Optional(
      Type.Literal('enrichment_result', {
        description: 'The type of object',
        default: 'enrichment_result',
      }),
    ),
    status: Type.Union(
      [Type.Literal('pending'), Type.Literal('completed'), Type.Literal('canceled')],
      { description: 'The status of the enrichment result.' },
    ),
    format: WebsetEnrichmentFormatSchema,
    result: Type.Union([
      Type.Array(Type.String(), { description: 'The result of the enrichment.' }),
      Type.Null(),
    ]),
    reasoning: Type.Union([
      Type.String({ description: 'The reasoning for the result when an Agent is used.' }),
      Type.Null(),
    ]),
    references: Type.Array(
      Type.Object({
        title: Type.Union([
          Type.String({ description: 'The title of the reference' }),
          Type.Null(),
        ]),
        snippet: Type.Union([
          Type.String({ description: 'The relevant snippet of the reference content' }),
          Type.Null(),
        ]),
        url: Type.String({ format: 'uri', description: 'The URL of the reference' }),
      }),
      { description: 'The references used to generate the result.' },
    ),
    enrichmentId: Type.String({
      description: 'The id of the Enrichment that generated the result',
    }),
  },
  { ref: 'EnrichmentResult' },
)

export type EnrichmentResult = Static<typeof EnrichmentResultSchema>

export const WebsetItemSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier for the Webset Item' }),
    object: Type.Optional(
      Type.Literal('webset_item', { description: 'The type of object', default: 'webset_item' }),
    ),
    source: Type.Union([Type.Literal('search'), Type.Literal('import')], {
      description: 'The source of the Item',
    }),
    sourceId: Type.String({ description: 'The unique identifier for the source' }),
    sourceEntityId: Type.Optional(
      Type.String({
        description:
          'The original identifier used to resolve this item (e.g., email, name, or URL). Only relevant when the source is import.',
      }),
    ),
    scopeId: Type.Optional(
      Type.String({
        description:
          'The import that sourced this item, when the item came from a scoped search with evaluate enabled on the import.',
      }),
    ),
    websetId: Type.String({
      description: 'The unique identifier for the Webset this Item belongs to.',
    }),
    properties: Type.Union(
      [
        WebsetItemPersonPropertiesSchema,
        WebsetItemCompanyPropertiesSchema,
        WebsetItemArticlePropertiesSchema,
        WebsetItemResearchPaperPropertiesSchema,
        WebsetItemCustomPropertiesSchema,
      ],
      { description: 'The properties of the Item' },
    ),
    evaluations: Type.Array(WebsetItemEvaluationSchema, {
      description: 'The criteria evaluations of the item',
    }),
    enrichments: Type.Union([
      Type.Array(EnrichmentResultSchema, {
        description: 'The enrichments results of the Webset item',
      }),
      Type.Null(),
    ]),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time the item was created',
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The date and time the item was last updated',
    }),
  },
  { ref: 'WebsetItem' },
)

export type WebsetItem = Static<typeof WebsetItemSchema>

export const GetWebsetResponseSchema = Type.Intersect(
  [
    WebsetSchema,
    Type.Object({
      items: Type.Optional(
        Type.Array(WebsetItemSchema, {
          description:
            'When expand query parameter contains `items`, this will contain the items in the webset',
        }),
      ),
    }),
  ],
  { ref: 'GetWebsetResponse' },
)

export type GetWebsetResponse = Static<typeof GetWebsetResponseSchema>

export const ListWebsetItemResponseSchema = Type.Object(
  {
    data: Type.Array(WebsetItemSchema, { description: 'The list of webset items' }),
    hasMore: Type.Boolean({ description: 'Whether there are more Items to paginate through' }),
    nextCursor: Type.Union([
      Type.String({ description: 'The cursor to paginate through the next set of Items' }),
      Type.Null(),
    ]),
  },
  { ref: 'ListWebsetItemResponse' },
)

export type ListWebsetItemResponse = Static<typeof ListWebsetItemResponseSchema>

export const WebsetItemPreviewSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier for the preview item' }),
    properties: Type.Union(
      [
        WebsetItemPersonPropertiesSchema,
        WebsetItemCompanyPropertiesSchema,
        WebsetItemArticlePropertiesSchema,
        WebsetItemResearchPaperPropertiesSchema,
        WebsetItemCustomPropertiesSchema,
      ],
      { description: 'The properties of the preview item' },
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time the preview was created',
    }),
  },
  { ref: 'WebsetItemPreview' },
)

export type WebsetItemPreview = Static<typeof WebsetItemPreviewSchema>

export const PreviewWebsetResponseSchema = Type.Object(
  {
    search: Type.Object({
      entity: Type.Union(
        [
          CompanyEntitySchema,
          PersonEntitySchema,
          ArticleEntitySchema,
          ResearchPaperEntitySchema,
          CustomEntitySchema,
        ],
        { description: 'Detected entity from the query.' },
      ),
      criteria: Type.Array(Type.Object({ description: Type.String() }), {
        description: 'Detected criteria from the query.',
      }),
    }),
    enrichments: Type.Array(
      Type.Object({
        description: Type.String({ description: 'Description of the enrichment.' }),
        format: Type.Union(
          [
            Type.Literal('text'),
            Type.Literal('date'),
            Type.Literal('number'),
            Type.Literal('options'),
            Type.Literal('email'),
            Type.Literal('phone'),
            Type.Literal('url'),
          ],
          { description: 'Format of the enrichment.' },
        ),
        options: Type.Optional(
          Type.Array(Type.Object({ label: Type.String({ description: 'Label of the option.' }) }), {
            description: 'When format is options, the options detected from the query.',
          }),
        ),
      }),
      { description: 'Detected enrichments from the query.' },
    ),
    items: Type.Array(WebsetItemPreviewSchema, {
      description: 'Preview items matching the search criteria.',
    }),
  },
  { ref: 'PreviewWebsetResponse' },
)

export type PreviewWebsetResponse = Static<typeof PreviewWebsetResponseSchema>

export const ListMonitorsResponseSchema = Type.Object(
  {
    data: Type.Array(MonitorSchema, { description: 'The list of monitors' }),
    hasMore: Type.Boolean({ description: 'Whether there are more results to paginate through' }),
    nextCursor: Type.Union([
      Type.String({ description: 'The cursor to paginate through the next set of results' }),
      Type.Null(),
    ]),
  },
  { ref: 'ListMonitorsResponse' },
)

export type ListMonitorsResponse = Static<typeof ListMonitorsResponseSchema>

export const ListMonitorRunsResponseSchema = Type.Object(
  {
    data: Type.Array(MonitorRunSchema, { description: 'The list of monitor runs' }),
    hasMore: Type.Boolean({ description: 'Whether there are more results to paginate through' }),
    nextCursor: Type.Union([
      Type.String({ description: 'The cursor to paginate through the next set of results' }),
      Type.Null(),
    ]),
  },
  { ref: 'ListMonitorRunsResponse' },
)

export type ListMonitorRunsResponse = Static<typeof ListMonitorRunsResponseSchema>

export const CreateImportResponseSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier for the Import' }),
    object: Type.Literal('import', { description: 'The type of object' }),
    status: Type.Union(
      [
        Type.Literal('pending'),
        Type.Literal('processing'),
        Type.Literal('completed'),
        Type.Literal('failed'),
        Type.Literal('canceled'),
      ],
      { description: 'The status of the Import' },
    ),
    format: Type.Union([Type.Literal('csv'), Type.Literal('webset')], {
      description: 'The format of the import.',
    }),
    entity: Type.Union([EntitySchema, Type.Null()]),
    title: Type.String({ description: 'The title of the import' }),
    count: Type.Number({ description: 'The number of entities in the import' }),
    metadata: Type.Record(Type.String(), Type.String({ maxLength: 1000 }), {
      propertyNames: Type.String({ maxLength: 250 }),
      description: 'Set of key-value pairs you want to associate with this object.',
    }),
    failedReason: Type.Union([
      Type.Union(
        [
          Type.Literal('invalid_format'),
          Type.Literal('invalid_file_content'),
          Type.Literal('missing_identifier'),
        ],
        { description: 'The reason the import failed' },
      ),
      Type.Null(),
    ]),
    failedAt: Type.Union([
      Type.String({ format: 'date-time', description: 'When the import failed' }),
      Type.Null(),
    ]),
    failedMessage: Type.Union([
      Type.String({ description: 'A human readable message of the import failure' }),
      Type.Null(),
    ]),
    createdAt: Type.String({ format: 'date-time', description: 'When the import was created' }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'When the import was last updated',
    }),
    uploadUrl: Type.String({ description: 'The URL to upload the file to' }),
    uploadValidUntil: Type.String({
      description:
        'The date and time until the upload URL is valid. The upload URL will be valid for 1 hour.',
    }),
  },
  { ref: 'CreateImportResponse', description: 'An Import with the URL to upload your file to.' },
)

export type CreateImportResponse = Static<typeof CreateImportResponseSchema>

export const ListImportsResponseSchema = Type.Object(
  {
    data: Type.Array(ImportSchema, { description: 'The list of imports' }),
    hasMore: Type.Boolean({ description: 'Whether there are more results to paginate through' }),
    nextCursor: Type.Union([
      Type.String({ description: 'The cursor to paginate through the next set of results' }),
      Type.Null(),
    ]),
  },
  { ref: 'ListImportsResponse' },
)

export type ListImportsResponse = Static<typeof ListImportsResponseSchema>

export const WebhookSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier for the webhook' }),
    object: Type.Optional(
      Type.Literal('webhook', { description: 'The type of object', default: 'webhook' }),
    ),
    status: Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
      description: 'The status of the webhook',
    }),
    events: Type.Array(EventTypeSchema, {
      minItems: 1,
      description: 'The events to trigger the webhook',
    }),
    url: Type.String({ format: 'uri', description: 'The URL to send the webhook to' }),
    secret: Type.Union([
      Type.String({
        description:
          'The secret to verify the webhook signature. Only returned on Webhook creation.',
      }),
      Type.Null(),
    ]),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String({ maxLength: 1000 }), {
        propertyNames: Type.String({ maxLength: 250 }),
        description: 'The metadata of the webhook',
        default: {},
      }),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time the webhook was created',
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The date and time the webhook was last updated',
    }),
  },
  { ref: 'Webhook' },
)

export type Webhook = Static<typeof WebhookSchema>

export const ListWebhooksResponseSchema = Type.Object(
  {
    data: Type.Array(WebhookSchema, { description: 'The list of webhooks' }),
    hasMore: Type.Boolean({ description: 'Whether there are more results to paginate through' }),
    nextCursor: Type.Union([
      Type.String({ description: 'The cursor to paginate through the next set of results' }),
      Type.Null(),
    ]),
  },
  { ref: 'ListWebhooksResponse' },
)

export type ListWebhooksResponse = Static<typeof ListWebhooksResponseSchema>

export const WebhookAttemptSchema = Type.Object(
  {
    id: Type.String({ description: 'The unique identifier for the webhook attempt' }),
    object: Type.Optional(
      Type.Literal('webhook_attempt', {
        description: 'The type of object',
        default: 'webhook_attempt',
      }),
    ),
    eventId: Type.String({ description: 'The unique identifier for the event' }),
    eventType: EventTypeSchema,
    webhookId: Type.String({ description: 'The unique identifier for the webhook' }),
    url: Type.String({ description: 'The URL that was used during the attempt' }),
    successful: Type.Boolean({ description: 'Whether the attempt was successful' }),
    responseHeaders: Type.Record(Type.String(), Type.String(), {
      propertyNames: Type.String(),
      description: 'The headers of the response',
    }),
    responseBody: Type.Union([
      Type.String({ description: 'The body of the response' }),
      Type.Null(),
    ]),
    responseStatusCode: Type.Number({ description: 'The status code of the response' }),
    attempt: Type.Number({ description: 'The attempt number of the webhook' }),
    attemptedAt: Type.String({
      format: 'date-time',
      description: 'The date and time the webhook attempt was made',
    }),
  },
  { ref: 'WebhookAttempt' },
)

export type WebhookAttempt = Static<typeof WebhookAttemptSchema>

export const ListWebhookAttemptsResponseSchema = Type.Object(
  {
    data: Type.Array(WebhookAttemptSchema, { description: 'The list of webhook attempts' }),
    hasMore: Type.Boolean({ description: 'Whether there are more results to paginate through' }),
    nextCursor: Type.Union([
      Type.String({ description: 'The cursor to paginate through the next set of results' }),
      Type.Null(),
    ]),
  },
  { ref: 'ListWebhookAttemptsResponse' },
)

export type ListWebhookAttemptsResponse = Static<typeof ListWebhookAttemptsResponseSchema>

export const EventSchema = Type.Union(
  [
    Type.Object({
      id: Type.String({ description: 'The unique identifier for the event' }),
      object: Type.Optional(
        Type.Literal('event', { description: 'The type of object', default: 'event' }),
      ),
      data: WebsetSchema,
      createdAt: Type.String({
        format: 'date-time',
        description: 'The date and time the event was created',
      }),
      type: Type.Optional(
        Type.Literal('webset.created', {
          description: 'The type of event',
          default: 'webset.created',
        }),
      ),
    }),
    Type.Object({
      id: Type.String({ description: 'The unique identifier for the event' }),
      object: Type.Optional(
        Type.Literal('event', { description: 'The type of object', default: 'event' }),
      ),
      data: WebsetSchema,
      createdAt: Type.String({
        format: 'date-time',
        description: 'The date and time the event was created',
      }),
      type: Type.Optional(
        Type.Literal('webset.deleted', {
          description: 'The type of event',
          default: 'webset.deleted',
        }),
      ),
    }),
    Type.Object({
      id: Type.String({ description: 'The unique identifier for the event' }),
      object: Type.Optional(
        Type.Literal('event', { description: 'The type of object', default: 'event' }),
      ),
      data: WebsetSchema,
      createdAt: Type.String({
        format: 'date-time',
        description: 'The date and time the event was created',
      }),
      type: Type.Optional(
        Type.Literal('webset.idle', { description: 'The type of event', default: 'webset.idle' }),
      ),
    }),
    Type.Object({
      id: Type.String({ description: 'The unique identifier for the event' }),
      object: Type.Optional(
        Type.Literal('event', { description: 'The type of object', default: 'event' }),
      ),
      data: WebsetSchema,
      createdAt: Type.String({
        format: 'date-time',
        description: 'The date and time the event was created',
      }),
      type: Type.Optional(
        Type.Literal('webset.paused', {
          description: 'The type of event',
          default: 'webset.paused',
        }),
      ),
    }),
    Type.Object({
      id: Type.String({ description: 'The unique identifier for the event' }),
      object: Type.Optional(
        Type.Literal('event', { description: 'The type of object', default: 'event' }),
      ),
      data: WebsetItemSchema,
      createdAt: Type.String({
        format: 'date-time',
        description: 'The date and time the event was created',
      }),
      type: Type.Optional(
        Type.Literal('webset.item.created', {
          description: 'The type of event',
          default: 'webset.item.created',
        }),
      ),
    }),
    Type.Object({
      id: Type.String({ description: 'The unique identifier for the event' }),
      object: Type.Optional(
        Type.Literal('event', { description: 'The type of object', default: 'event' }),
      ),
      data: WebsetItemSchema,
      createdAt: Type.String({
        format: 'date-time',
        description: 'The date and time the event was created',
      }),
      type: Type.Optional(
        Type.Literal('webset.item.enriched', {
          description: 'The type of event',
          default: 'webset.item.enriched',
        }),
      ),
    }),
    Type.Object({
      id: Type.String({ description: 'The unique identifier for the event' }),
      object: Type.Optional(
        Type.Literal('event', { description: 'The type of object', default: 'event' }),
      ),
      data: WebsetSearchSchema,
      createdAt: Type.String({
        format: 'date-time',
        description: 'The date and time the event was created',
      }),
      type: Type.Optional(
        Type.Literal('webset.search.created', {
          description: 'The type of event',
          default: 'webset.search.created',
        }),
      ),
    }),
    Type.Object({
      id: Type.String({ description: 'The unique identifier for the event' }),
      object: Type.Optional(
        Type.Literal('event', { description: 'The type of object', default: 'event' }),
      ),
      data: WebsetSearchSchema,
      createdAt: Type.String({
        format: 'date-time',
        description: 'The date and time the event was created',
      }),
      type: Type.Optional(
        Type.Literal('webset.search.updated', {
          description: 'The type of event',
          default: 'webset.search.updated',
        }),
      ),
    }),
    Type.Object({
      id: Type.String({ description: 'The unique identifier for the event' }),
      object: Type.Optional(
        Type.Literal('event', { description: 'The type of object', default: 'event' }),
      ),
      data: WebsetSearchSchema,
      createdAt: Type.String({
        format: 'date-time',
        description: 'The date and time the event was created',
      }),
      type: Type.Optional(
        Type.Literal('webset.search.canceled', {
          description: 'The type of event',
          default: 'webset.search.canceled',
        }),
      ),
    }),
    Type.Object({
      id: Type.String({ description: 'The unique identifier for the event' }),
      object: Type.Optional(
        Type.Literal('event', { description: 'The type of object', default: 'event' }),
      ),
      data: WebsetSearchSchema,
      createdAt: Type.String({
        format: 'date-time',
        description: 'The date and time the event was created',
      }),
      type: Type.Optional(
        Type.Literal('webset.search.completed', {
          description: 'The type of event',
          default: 'webset.search.completed',
        }),
      ),
    }),
    Type.Object({
      id: Type.String({ description: 'The unique identifier for the event' }),
      object: Type.Optional(
        Type.Literal('event', { description: 'The type of object', default: 'event' }),
      ),
      data: ImportSchema,
      createdAt: Type.String({
        format: 'date-time',
        description: 'The date and time the event was created',
      }),
      type: Type.Optional(
        Type.Literal('import.created', {
          description: 'The type of event',
          default: 'import.created',
        }),
      ),
    }),
    Type.Object({
      id: Type.String({ description: 'The unique identifier for the event' }),
      object: Type.Optional(
        Type.Literal('event', { description: 'The type of object', default: 'event' }),
      ),
      data: ImportSchema,
      createdAt: Type.String({
        format: 'date-time',
        description: 'The date and time the event was created',
      }),
      type: Type.Optional(
        Type.Literal('import.completed', {
          description: 'The type of event',
          default: 'import.completed',
        }),
      ),
    }),
    Type.Object({
      id: Type.String({ description: 'The unique identifier for the event' }),
      object: Type.Optional(
        Type.Literal('event', { description: 'The type of object', default: 'event' }),
      ),
      data: MonitorSchema,
      createdAt: Type.String({
        format: 'date-time',
        description: 'The date and time the event was created',
      }),
      type: Type.Optional(
        Type.Literal('monitor.created', {
          description: 'The type of event',
          default: 'monitor.created',
        }),
      ),
    }),
    Type.Object({
      id: Type.String({ description: 'The unique identifier for the event' }),
      object: Type.Optional(
        Type.Literal('event', { description: 'The type of object', default: 'event' }),
      ),
      data: MonitorSchema,
      createdAt: Type.String({
        format: 'date-time',
        description: 'The date and time the event was created',
      }),
      type: Type.Optional(
        Type.Literal('monitor.updated', {
          description: 'The type of event',
          default: 'monitor.updated',
        }),
      ),
    }),
    Type.Object({
      id: Type.String({ description: 'The unique identifier for the event' }),
      object: Type.Optional(
        Type.Literal('event', { description: 'The type of object', default: 'event' }),
      ),
      data: MonitorSchema,
      createdAt: Type.String({
        format: 'date-time',
        description: 'The date and time the event was created',
      }),
      type: Type.Optional(
        Type.Literal('monitor.deleted', {
          description: 'The type of event',
          default: 'monitor.deleted',
        }),
      ),
    }),
    Type.Object({
      id: Type.String({ description: 'The unique identifier for the event' }),
      object: Type.Optional(
        Type.Literal('event', { description: 'The type of object', default: 'event' }),
      ),
      data: MonitorRunSchema,
      createdAt: Type.String({
        format: 'date-time',
        description: 'The date and time the event was created',
      }),
      type: Type.Optional(
        Type.Literal('monitor.run.created', {
          description: 'The type of event',
          default: 'monitor.run.created',
        }),
      ),
    }),
    Type.Object({
      id: Type.String({ description: 'The unique identifier for the event' }),
      object: Type.Optional(
        Type.Literal('event', { description: 'The type of object', default: 'event' }),
      ),
      data: MonitorRunSchema,
      createdAt: Type.String({
        format: 'date-time',
        description: 'The date and time the event was created',
      }),
      type: Type.Optional(
        Type.Literal('monitor.run.completed', {
          description: 'The type of event',
          default: 'monitor.run.completed',
        }),
      ),
    }),
  ],
  { ref: 'Event' },
)

export type Event = Static<typeof EventSchema>

export const ListEventsResponseSchema = Type.Object(
  {
    data: Type.Array(EventSchema, { description: 'The list of events' }),
    hasMore: Type.Boolean({ description: 'Whether there are more results to paginate through' }),
    nextCursor: Type.Union([
      Type.String({ description: 'The cursor to paginate through the next set of results' }),
      Type.Null(),
    ]),
  },
  { ref: 'ListEventsResponse' },
)

export type ListEventsResponse = Static<typeof ListEventsResponseSchema>

export const AcceptHeaderParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('application/json'), Type.Literal('text/event-stream')], {
      description: 'Set to `text/event-stream` to receive server-sent events.',
    }),
  ),
)
export const ExaBetaHeaderParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      description: 'Comma-separated beta feature tokens for opting into experimental features.',
    }),
  ),
)
export const LastEventIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ description: 'For SSE replay, return only events after this event ID.' }),
  ),
)
export const BatchesBetaHeaderParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Literal('batches-2026-06-06', { description: 'Required beta token for the Batch API.' }),
  ),
)

export const XRequestIdHeaderSchema = resolver(toStandardSchemaV1(Type.String()))
export const XExaQueuedHeaderSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('true'), Type.Literal('false')])),
)
export const XExaQueueMsHeaderSchema = resolver(toStandardSchemaV1(Type.String()))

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
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const UnauthorizedResponseResponse = {
  description: 'The API key is missing or invalid.',
  headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const ForbiddenResponseResponse = {
  description:
    'The team is not permitted to use this endpoint (`TEAM_BLOCKED`), or the feature is not enabled for it (`FEATURE_DISABLED`).',
  headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const TooManyRequestsResponseResponse = {
  description: 'A rate limit for this API key, team, or network was exceeded.',
  headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const InternalServerErrorResponseResponse = {
  description: 'An unexpected error occurred while processing the request.',
  headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const ServiceUnavailableResponseResponse = {
  description:
    'Exa is temporarily over capacity or unavailable. The request was not processed; retry with exponential backoff.',
  headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const PaymentRequiredResponseResponse = {
  description: 'The team is out of credits or a spending budget has been exceeded.',
  headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const NotFoundResponseResponse = {
  description: 'The requested resource does not exist.',
  headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const ConflictResponseResponse = {
  description: 'The request conflicts with the current state of the resource.',
  headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
