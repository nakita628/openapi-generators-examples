import { defineHandler } from 'hono/factory'
import * as z from 'zod'

type JsonValueType =
  | null
  | boolean
  | number
  | string
  | JsonValueType[]
  | { [key: string]: JsonValueType }

export const JsonValueSchema: z.ZodType<JsonValueType> = z
  .xor([
    z.null(),
    z.boolean(),
    z.number(),
    z.string(),
    z.array(z.lazy(() => JsonValueSchema)),
    z.record(
      z.string(),
      z.lazy(() => JsonValueSchema),
    ),
  ])
  .meta({ description: 'Any JSON value.' })

export type JsonValue = z.infer<typeof JsonValueSchema>

export const ContentsOptionsSchema = z.object({
  text: z
    .union([
      z
        .xor([
          z
            .boolean()
            .default(false)
            .meta({
              description:
                'If true, returns full page text with default settings. If false, disables text return.',
            }),
          z
            .object({
              maxCharacters: z
                .union([
                  z
                    .int()
                    .min(1)
                    .max(1000000)
                    .meta({
                      description:
                        'Maximum character limit for the full page text. Useful for controlling response size and API costs.',
                    }),
                  z.null(),
                ])
                .exactOptional(),
              includeHtmlTags: z
                .union([
                  z
                    .boolean()
                    .default(false)
                    .meta({
                      description:
                        'If true, include lightweight HTML tags in returned text instead of plain markdown-style text.',
                    }),
                  z.null(),
                ])
                .exactOptional(),
              verbosity: z
                .union([
                  z
                    .enum(['compact', 'standard', 'full'])
                    .default('compact')
                    .meta({
                      description:
                        'Controls text rendering verbosity. compact focuses on main content, standard includes more surrounding page context, and full requests the most complete rendered text. Some pages may produce identical standard and full output.',
                    }),
                  z.null(),
                ])
                .exactOptional(),
              includeSections: z
                .union([
                  z
                    .array(
                      z.enum([
                        'header',
                        'navigation',
                        'banner',
                        'body',
                        'sidebar',
                        'footer',
                        'metadata',
                      ]),
                    )
                    .meta({
                      description:
                        'Best-effort. Only include content classified into these semantic page sections. Section classification may be unavailable or incomplete for some pages; validate output if strict filtering is required.',
                    }),
                  z.null(),
                ])
                .exactOptional(),
              excludeSections: z
                .union([
                  z
                    .array(
                      z.enum([
                        'header',
                        'navigation',
                        'banner',
                        'body',
                        'sidebar',
                        'footer',
                        'metadata',
                      ]),
                    )
                    .meta({
                      description:
                        'Exclude content classified into these semantic page sections. Section classification is best-effort.',
                    }),
                  z.null(),
                ])
                .exactOptional(),
            })
            .meta({
              description:
                'Advanced options for controlling text extraction. Use this when you need to limit text length or include HTML structure. Set `maxAgeHours: 0` to apply `includeHtmlTags`, `verbosity`, and section filters to freshly fetched content.',
            }),
        ])
        .meta({ description: 'Text extraction options for each result.' }),
      z.null(),
    ])
    .exactOptional(),
  highlights: z
    .union([
      z
        .xor([
          z
            .boolean()
            .default(false)
            .meta({
              description:
                'If true, returns highlights with default settings. If false, disables highlights.',
            }),
          z
            .object({
              query: z
                .union([
                  z
                    .string()
                    .meta({
                      description: 'Custom query that guides which highlights the LLM picks.',
                    }),
                  z.null(),
                ])
                .exactOptional(),
              verbosity: z
                .union([
                  z
                    .enum(['low', 'medium', 'high'])
                    .meta({
                      description:
                        'Preset highlight length: `low`, `medium`, and `high` allocate progressively larger token budgets for the returned highlights. With highlights.dynamic, the preset sets a single shared budget across the whole result set instead of a per-URL budget. Exact budgets are tuned by Exa and may change. Not compatible with maxCharacters or numSentences. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `verbosity` without it are rejected.',
                    }),
                  z.null(),
                ])
                .exactOptional(),
              dynamic: z
                .union([
                  z
                    .boolean()
                    .meta({
                      description:
                        'Enable Dynamic Highlights (research preview): considers all results together and allocates a single shared context budget across the result set instead of a per-document budget. Not compatible with maxCharacters. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `dynamic` without it are rejected.',
                    }),
                  z.null(),
                ])
                .exactOptional(),
              maxCharacters: z
                .union([
                  z
                    .int()
                    .min(1)
                    .max(1000000)
                    .meta({
                      description:
                        'Maximum number of characters to return for highlights. Controls the total length of highlight text returned per URL. Not compatible with highlights.dynamic.',
                    }),
                  z.null(),
                ])
                .exactOptional(),
              numSentences: z
                .union([
                  z
                    .int()
                    .min(1)
                    .meta({
                      description:
                        'Deprecated. Use `maxCharacters` instead. Currently mapped to a character budget of about 1333 characters per sentence. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
                      deprecated: true,
                    }),
                  z.null(),
                ])
                .exactOptional(),
              highlightsPerUrl: z
                .union([
                  z
                    .int()
                    .min(1)
                    .meta({
                      description:
                        'Deprecated. Currently ignored. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
                      deprecated: true,
                    }),
                  z.null(),
                ])
                .exactOptional(),
            })
            .meta({
              description:
                'Advanced options for steering highlight extraction. Pass highlights: true for the highest-quality default; supply this object only when you need to guide selection with your own query.',
            }),
        ])
        .meta({ description: 'Text snippets the LLM identifies as most relevant from each page.' }),
      z.null(),
    ])
    .exactOptional(),
  summary: z
    .union([
      z
        .object({
          query: z
            .union([
              z.string().meta({ description: 'Custom query for the LLM-generated summary.' }),
              z.null(),
            ])
            .exactOptional(),
          schema: z
            .union([
              z
                .record(z.string(), JsonValueSchema)
                .meta({
                  description:
                    'JSON schema for structured output from summary. See https://json-schema.org/overview/what-is-jsonschema for JSON Schema documentation.',
                }),
              z.null(),
            ])
            .exactOptional(),
        })
        .meta({ description: 'Summary of the webpage.' }),
      z.null(),
    ])
    .exactOptional(),
  extras: z
    .union([
      z
        .object({
          links: z
            .union([
              z
                .int()
                .min(0)
                .max(1000)
                .default(0)
                .meta({ description: 'Number of URLs to return from each webpage.' }),
              z.null(),
            ])
            .exactOptional(),
          imageLinks: z
            .union([
              z
                .int()
                .min(0)
                .max(1000)
                .default(0)
                .meta({ description: 'Number of images to return for each result.' }),
              z.null(),
            ])
            .exactOptional(),
          richImageLinks: z
            .union([
              z
                .int()
                .min(0)
                .max(1000)
                .default(0)
                .meta({ description: 'Number of rich image links to return for each result.' }),
              z.null(),
            ])
            .exactOptional(),
          richLinks: z
            .union([
              z
                .int()
                .min(0)
                .max(1000)
                .default(0)
                .meta({
                  description: 'Deprecated. Number of rich links to return for each result.',
                  deprecated: true,
                }),
              z.null(),
            ])
            .exactOptional(),
          codeBlocks: z
            .union([
              z
                .int()
                .min(0)
                .max(1000)
                .default(0)
                .meta({
                  description: 'Deprecated. Number of code blocks to return for each result.',
                  deprecated: true,
                }),
              z.null(),
            ])
            .exactOptional(),
        })
        .meta({ description: 'Extra parameters to pass.' }),
      z.null(),
    ])
    .exactOptional(),
  livecrawlTimeout: z
    .union([
      z
        .int()
        .gt(0)
        .max(90000)
        .default(10000)
        .meta({ description: 'The timeout for livecrawling in milliseconds.' }),
      z.null(),
    ])
    .exactOptional(),
  maxAgeHours: z
    .union([
      z
        .int()
        .min(-1)
        .max(720)
        .meta({
          description:
            'Maximum age of cached content, in hours, up to 720. Cached content younger than this is used, and older pages are fetched fresh. `0` always fetches fresh content and `-1` always uses the cache. When omitted, cached content is used when available and pages without it are fetched live.',
        }),
      z.null(),
    ])
    .exactOptional(),
  snapshotAsOf: z
    .union([
      z
        .xor([
          z.iso.datetime({ offset: true }).meta({ description: 'ISO 8601 date-time.' }),
          z.iso
            .date()
            .meta({ description: 'ISO 8601 date (`YYYY-MM-DD`), interpreted as midnight UTC.' }),
        ])
        .meta({
          description:
            'Return the newest stored version of each page as of this instant. Accepts an ISO 8601 date-time (`2026-01-15T00:00:00Z`) or a date-only value (`2026-01-15`), which is interpreted as midnight UTC. Historical requests are served from stored versions only and never fetch the live page.',
        }),
      z.null(),
    ])
    .exactOptional(),
  context: z
    .union([
      z
        .xor([
          z
            .boolean()
            .meta({
              description:
                'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
              deprecated: true,
            }),
          z
            .object({
              maxCharacters: z
                .int()
                .min(1)
                .max(1000000)
                .meta({ description: 'Maximum character limit for the context string.' })
                .exactOptional(),
            })
            .meta({
              description:
                'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
              deprecated: true,
            }),
        ])
        .meta({
          description:
            'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
          deprecated: true,
        }),
      z.null(),
    ])
    .exactOptional(),
  livecrawl: z
    .union([
      z
        .enum(['never', 'always', 'fallback', 'preferred'])
        .meta({
          description:
            'Deprecated. Use `maxAgeHours` instead. Does not guarantee freshly fetched content. Cannot be combined with `maxAgeHours`.',
          deprecated: true,
        }),
      z.null(),
    ])
    .exactOptional(),
  crawledBeforeDate: z
    .union([z.string(), z.null()])
    .meta({
      description:
        'Deprecated. Use `snapshotAsOf` instead. Alias of snapshotAsOf with identical behavior.',
      deprecated: true,
    })
    .exactOptional(),
  subpages: z
    .union([
      z
        .int()
        .min(0)
        .max(100)
        .default(0)
        .meta({
          description:
            'Deprecated. The number of subpages to crawl for each result. The actual number crawled may be limited by system constraints. To crawl subpages, send the result URLs to `/contents` with `subpages`.',
          deprecated: true,
        }),
      z.null(),
    ])
    .exactOptional(),
  subpageTarget: z
    .union([
      z
        .xor([z.string().min(1).max(100), z.array(z.string().min(1).max(100)).min(0).max(100)])
        .meta({
          description:
            'Deprecated. Term to find specific subpages of search results. Can be a single string or an array of strings. To target subpages, send the result URLs to `/contents` with `subpageTarget`.',
          deprecated: true,
        }),
      z.null(),
    ])
    .exactOptional(),
})

export type ContentsOptions = z.infer<typeof ContentsOptionsSchema>

export const OutputSchemaTextSchema = z.object({
  type: z.literal('text'),
  description: z.string().exactOptional(),
})

export type OutputSchemaText = z.infer<typeof OutputSchemaTextSchema>

export const OutputSchemaObjectSchema = z
  .looseObject({
    type: z.literal('object'),
    description: z.string().exactOptional(),
    properties: z.record(z.string(), JsonValueSchema).exactOptional(),
    required: z.array(z.string()).exactOptional(),
    additionalProperties: z.boolean().exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['type', 'description', 'properties', 'required', 'additionalProperties'].includes(key) ||
        JsonValueSchema.safeParse(value).success,
    ),
  )

export type OutputSchemaObject = z.infer<typeof OutputSchemaObjectSchema>

export const SearchRequestSchema = z.object({
  includeDomains: z
    .union([
      z
        .array(z.string())
        .max(1200)
        .meta({
          description:
            'List of domains or domain paths to include in the search. Each entry can be a hostname (for example, `example.com`), a hostname with a path prefix (for example, `example.com/docs`), or a wildcard subdomain (for example, `*.example.com`). If specified, results will only come from the matching domains or paths. Use this parameter for domain or path filtering instead of adding a `site:` operator to the query.',
        }),
      z.null(),
    ])
    .exactOptional(),
  excludeDomains: z
    .union([
      z
        .array(z.string())
        .max(1200)
        .meta({
          description:
            'List of domains or domain paths to exclude from search results. Each entry can be a hostname (for example, `example.com`), a hostname with a path prefix (for example, `example.com/docs`), or a wildcard subdomain (for example, `*.example.com`). If specified, no results will be returned from the matching domains or paths. Use this parameter for domain or path filtering instead of adding a `site:` operator to the query.',
        }),
      z.null(),
    ])
    .exactOptional(),
  startPublishedDate: z
    .union([
      z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Only links with a published date after this will be returned. Must be specified in ISO 8601 format.',
        }),
      z.null(),
    ])
    .exactOptional(),
  endPublishedDate: z
    .union([
      z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Only links with a published date before this will be returned. Must be specified in ISO 8601 format.',
        }),
      z.null(),
    ])
    .exactOptional(),
  numResults: z
    .union([
      z
        .int()
        .min(1)
        .max(100)
        .default(10)
        .meta({
          description:
            'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
        }),
      z.null(),
    ])
    .exactOptional(),
  moderation: z
    .union([
      z
        .boolean()
        .default(false)
        .meta({
          description: 'Enable content moderation to filter unsafe content from search results.',
        }),
      z.null(),
    ])
    .exactOptional(),
  contents: z
    .union([
      ContentsOptionsSchema.meta({
        description:
          'Content options for text, highlights, summary, extras, and freshness controls.',
      }),
      z.null(),
    ])
    .exactOptional(),
  query: z.string().min(1).meta({ description: 'The query string for the search.' }),
  additionalQueries: z
    .union([
      z
        .array(z.string())
        .min(1)
        .max(10)
        .meta({
          description:
            'Additional query variations for deep-search variants. Only works with a deep-search type. When provided, these queries are used alongside the main query for broader results.',
        }),
      z.null(),
    ])
    .exactOptional(),
  type: z
    .union([
      z
        .literal('auto')
        .meta({
          description:
            'The default. A balanced mode that optimizes for both quality and speed and is recommended for most applications.',
        }),
      z
        .literal('lite')
        .meta({
          description:
            'Low-cost, low-latency search for real-time and interactive experiences such as chat, voice agents, and autocomplete. Accepts only `query` (a single string), `objective`, `userIdentifier`, `metadata`, `category`, `numResults`, `contents.highlights`, `contents.text`, `contents.snapshotAsOf`, `userLocation`, `includeDomains`, `excludeDomains`, `startPublishedDate`, `endPublishedDate`, `moderation`, and `compliance`; a request that sets any other parameter is rejected. Serves cached content only; it never fetches live, so the freshness options are rejected.',
        }),
      z
        .literal('deep-lite')
        .meta({
          description:
            'Performs lightweight research with synthesized results and a consistent 4-second latency, lower than full deep search.',
        }),
      z
        .literal('deep')
        .meta({ description: 'Conducts comprehensive multi-step research with synthesis.' }),
      z
        .literal('instant')
        .meta({
          description:
            'Legacy. Use `lite` instead. Runs a minimum-latency search that trades some search depth for speed. Unlike `lite`, it accepts every search parameter.',
        }),
      z
        .literal('fast')
        .meta({
          description:
            'Legacy. Use `lite` instead. Runs a reduced-latency search for user-facing and interactive workflows. Unlike `lite`, it accepts every search parameter.',
        }),
      z
        .literal('deep-reasoning')
        .meta({
          description:
            'Legacy. Use `deep` instead. Runs `deep` with stronger reasoning at each step, for complex analysis and decision-making tasks. For agentic, multi-step research, use the Agent API.',
        }),
      z.string(),
      z.null(),
    ])
    .default('auto')
    .meta({
      description:
        'The search mode to use. Defaults to `auto`, a balanced mode recommended for most applications.\n\n- `auto`: The default. A balanced mode that optimizes for both quality and speed and is recommended for most applications.\n- `lite`: Low-cost, low-latency search for real-time and interactive experiences such as chat, voice agents, and autocomplete. Accepts only `query` (a single string), `objective`, `userIdentifier`, `metadata`, `category`, `numResults`, `contents.highlights`, `contents.text`, `contents.snapshotAsOf`, `userLocation`, `includeDomains`, `excludeDomains`, `startPublishedDate`, `endPublishedDate`, `moderation`, and `compliance`; a request that sets any other parameter is rejected. Serves cached content only; it never fetches live, so the freshness options are rejected.\n- `deep-lite`: Performs lightweight research with synthesized results and a consistent 4-second latency, lower than full deep search.\n- `deep`: Conducts comprehensive multi-step research with synthesis.\n- `instant`: Legacy. Use `lite` instead. Runs a minimum-latency search that trades some search depth for speed. Unlike `lite`, it accepts every search parameter.\n- `fast`: Legacy. Use `lite` instead. Runs a reduced-latency search for user-facing and interactive workflows. Unlike `lite`, it accepts every search parameter.\n- `deep-reasoning`: Legacy. Use `deep` instead. Runs `deep` with stronger reasoning at each step, for complex analysis and decision-making tasks. For agentic, multi-step research, use the Agent API.',
    })
    .exactOptional(),
  category: z
    .union([
      z
        .enum(['company', 'publication', 'news', 'personal site', 'financial report', 'people'])
        .meta({
          description:
            'A data category to focus on. Other strings are accepted and used as category hints. `people` and `company` return higher-quality people profiles and company pages. `publication` returns scholarly publications such as research papers, preprints, and journal articles, with metadata like authors, venue, and citations. `company` and `people` do not support `startPublishedDate` or `endPublishedDate`, and `people` also does not support `excludeDomains`. Requests that set an unsupported filter return a 400 error.',
        }),
      z.null(),
    ])
    .exactOptional(),
  userLocation: z
    .union([
      z
        .xor([
          z
            .string()
            .meta({
              description: 'The two-letter ISO 3166-1 country code of the user, e.g. `US`.',
            }),
          z
            .strictObject({
              country: z
                .string()
                .meta({
                  description: 'The two-letter ISO 3166-1 country code of the user, e.g. `US`.',
                }),
            })
            .meta({ description: "The user's country only. Equivalent to the string form." }),
          z
            .strictObject({
              country: z
                .string()
                .meta({
                  description: 'The two-letter ISO 3166-1 country code of the user, e.g. `US`.',
                })
                .exactOptional(),
              latitude: z
                .number()
                .min(-90)
                .max(90)
                .meta({ description: "The user's latitude in decimal degrees." }),
              longitude: z
                .number()
                .min(-180)
                .max(180)
                .meta({ description: "The user's longitude in decimal degrees." }),
            })
            .meta({ description: "The user's coordinates, with an optional country." }),
        ])
        .meta({
          description:
            'The end user\'s location, as a two-letter ISO 3166-1 country code (e.g. `US`) or an object with `country`, a `latitude` and `longitude` pair, or both. The country localizes results. Coordinates are used only for queries that name no place but depend on where the user is, such as "coffee near me". They do not set a country, so send `country` with them to localize results. Send only the precision your use case needs.',
        }),
      z.null(),
    ])
    .exactOptional(),
  compliance: z
    .union([
      z
        .literal('hipaa')
        .meta({
          description:
            'Enterprise-only compliance mode. Set to `hipaa` for HIPAA mode. Requires cache-only retrieval with supported parameters. See the HIPAA docs for details.',
        }),
      z.null(),
    ])
    .exactOptional(),
  outputSchema: z
    .union([
      z
        .xor([
          z.intersection(OutputSchemaTextSchema, z.object({ type: z.literal('text') })),
          z.intersection(OutputSchemaObjectSchema, z.object({ type: z.literal('object') })),
        ])
        .meta({
          description:
            'JSON schema for synthesized output. Supported root types are "text" and "object". When provided, the response includes an output object whose content matches this schema. Works with every search type and adds about 2 seconds of synthesis latency on top of the selected search type. Object schemas are limited to 10 properties in total (nested and array items properties count toward the limit) and 2 levels of nesting, and every array must define items.',
        }),
      z.null(),
    ])
    .exactOptional(),
  objective: z
    .union([z.string().max(4096), z.null()])
    .meta({
      description:
        'The broader goal this search serves: the task the caller is working on, beyond the query itself. When exposing this field to an agent as a tool parameter, describe it as: "Goal for this search turn; say which documents should rank first, which should be excluded, and what specific facts or figures to pull from them."',
    })
    .exactOptional(),
  userIdentifier: z
    .union([
      z
        .string()
        .regex(/^[A-Za-z0-9_-]+$/)
        .min(1)
        .max(64),
      z.null(),
    ])
    .meta({
      description:
        'An opaque ID your platform assigns to the end user this request is made for, such as a UUID. Lets Exa attribute usage to that end user rather than your whole team. Must not contain personal information such as an email address, phone number, username, or name. Hash such values before sending them. 1 to 64 characters: letters, digits, underscores, and hyphens. Retained even when your team has Zero Data Retention enabled. Does not affect results.',
      examples: ['7f3a9c52-1d4e-4b8a-9e60-2c5d8a1f0b37'],
    })
    .exactOptional(),
  systemPrompt: z
    .union([
      z
        .string()
        .meta({
          description:
            'Additional instructions that guide generated output or agent behavior. Use this for source preferences, novelty constraints, duplication constraints, or other behavior guidance.',
        }),
      z.null(),
    ])
    .exactOptional(),
  stream: z
    .union([
      z
        .boolean()
        .default(false)
        .meta({
          description:
            'Requests server-sent events for synthesized output streaming. Streaming is currently used only when outputSchema is provided; otherwise the endpoint returns the normal JSON search response.',
        }),
      z.null(),
    ])
    .exactOptional(),
  startCrawlDate: z
    .union([
      z.iso
        .datetime({ offset: true })
        .meta({
          description:
            "Deprecated. Ignored by the API. Setting it adds an `IGNORED_FIELD` warning to the response's `warnings`.",
          deprecated: true,
        }),
      z.null(),
    ])
    .exactOptional(),
  endCrawlDate: z
    .union([
      z.iso
        .datetime({ offset: true })
        .meta({
          description:
            "Deprecated. Ignored by the API. Setting it adds an `IGNORED_FIELD` warning to the response's `warnings`.",
          deprecated: true,
        }),
      z.null(),
    ])
    .exactOptional(),
  includeText: z
    .union([z.array(z.string().max(4096)).max(50), z.null()])
    .meta({
      description:
        'Deprecated. List of strings that must be present in the webpage text of results. Matching is approximate (word-level rather than exact phrase), so a multi-word entry can match pages where its words appear separately. Up to 50 strings, each up to 4096 characters.',
      deprecated: true,
    })
    .exactOptional(),
  excludeText: z
    .union([z.array(z.string().max(4096)).max(50), z.null()])
    .meta({
      description:
        'Deprecated. List of strings that must not be present in the webpage text of results. Matching is approximate (word-level rather than exact phrase). Up to 50 strings, each up to 4096 characters.',
      deprecated: true,
    })
    .exactOptional(),
  context: z
    .union([
      z
        .xor([
          z
            .boolean()
            .meta({
              description:
                'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
              deprecated: true,
            }),
          z
            .object({
              maxCharacters: z
                .int()
                .min(1)
                .max(1000000)
                .meta({ description: 'Maximum character limit for the context string.' })
                .exactOptional(),
            })
            .meta({
              description:
                'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
              deprecated: true,
            }),
        ])
        .meta({
          description:
            'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
          deprecated: true,
        }),
      z.null(),
    ])
    .exactOptional(),
})

export type SearchRequest = z.infer<typeof SearchRequestSchema>

export const ContentsRequestSchema = z
  .xor([z.any(), z.any()])
  .meta({ description: 'Provide either `ids` or `urls`, but not both.' })

export type ContentsRequest = z.infer<typeof ContentsRequestSchema>

export const AnswerRequestSchema = z.object({
  query: z
    .string()
    .min(1)
    .meta({ description: 'Natural-language question or instructions for the request.' }),
  stream: z
    .boolean()
    .default(false)
    .meta({
      description: 'If true, the response is returned as a server-sent events (SSE) stream.',
    })
    .exactOptional(),
  text: z
    .boolean()
    .default(false)
    .meta({
      description:
        'If true, returns full page text with default settings. If false, disables text return.',
    })
    .exactOptional(),
  model: z
    .enum(['exa', 'exa-pro', 'exa-research', 'exa-fast'])
    .default('exa')
    .meta({ description: 'The model used to generate the answer.' })
    .exactOptional(),
  systemPrompt: z
    .string()
    .meta({
      description:
        'Additional instructions that guide generated output or agent behavior. Use this for source preferences, novelty constraints, duplication constraints, or other behavior guidance.',
    })
    .exactOptional(),
  userLocation: z
    .union([
      z
        .xor([
          z
            .string()
            .meta({
              description: 'The two-letter ISO 3166-1 country code of the user, e.g. `US`.',
            }),
          z
            .strictObject({
              country: z
                .string()
                .meta({
                  description: 'The two-letter ISO 3166-1 country code of the user, e.g. `US`.',
                }),
            })
            .meta({ description: "The user's country only. Equivalent to the string form." }),
          z
            .strictObject({
              country: z
                .string()
                .meta({
                  description: 'The two-letter ISO 3166-1 country code of the user, e.g. `US`.',
                })
                .exactOptional(),
              latitude: z
                .number()
                .min(-90)
                .max(90)
                .meta({ description: "The user's latitude in decimal degrees." }),
              longitude: z
                .number()
                .min(-180)
                .max(180)
                .meta({ description: "The user's longitude in decimal degrees." }),
            })
            .meta({ description: "The user's coordinates, with an optional country." }),
        ])
        .meta({
          description:
            'The end user\'s location, as a two-letter ISO 3166-1 country code (e.g. `US`) or an object with `country`, a `latitude` and `longitude` pair, or both. The country localizes results. Coordinates are used only for queries that name no place but depend on where the user is, such as "coffee near me". They do not set a country, so send `country` with them to localize results. Send only the precision your use case needs.',
        }),
      z.null(),
    ])
    .exactOptional(),
  outputSchema: z
    .looseObject({
      type: z
        .string()
        .meta({ description: 'The root schema type (typically "object").' })
        .exactOptional(),
      properties: z
        .record(z.string(), JsonValueSchema)
        .meta({
          description:
            'An object where each key is a property name and each value is a JSON Schema describing that property (with `type`, `description`, etc).',
        })
        .exactOptional(),
      required: z
        .array(z.string())
        .meta({ description: 'List of required property names.' })
        .exactOptional(),
      description: z.string().meta({ description: 'A description of the schema.' }).exactOptional(),
      additionalProperties: z
        .boolean()
        .default(false)
        .meta({ description: 'Whether to allow properties not listed in `properties`.' })
        .exactOptional(),
    })
    .refine((val) =>
      Object.entries(val).every(
        ([key, value]) =>
          ['type', 'properties', 'required', 'description', 'additionalProperties'].includes(key) ||
          JsonValueSchema.safeParse(value).success,
      ),
    )
    .meta({
      description:
        'A [JSON Schema Draft 7](https://json-schema.org/draft-07) specification for the desired answer structure. When provided, the answer is returned as a structured object matching the schema instead of a plain string.',
    })
    .exactOptional(),
  userIdentifier: z
    .union([
      z
        .string()
        .regex(/^[A-Za-z0-9_-]+$/)
        .min(1)
        .max(64),
      z.null(),
    ])
    .meta({
      description:
        'An opaque ID your platform assigns to the end user this request is made for, such as a UUID. Lets Exa attribute usage to that end user rather than your whole team. Must not contain personal information such as an email address, phone number, username, or name. Hash such values before sending them. 1 to 64 characters: letters, digits, underscores, and hyphens. Retained even when your team has Zero Data Retention enabled. Does not affect results.',
      examples: ['7f3a9c52-1d4e-4b8a-9e60-2c5d8a1f0b37'],
    })
    .exactOptional(),
})

export type AnswerRequest = z.infer<typeof AnswerRequestSchema>

export const FindSimilarRequestSchema = z.object({
  includeDomains: z
    .union([
      z
        .array(z.string())
        .max(1200)
        .meta({
          description:
            'List of domains or domain paths to include in the search. Each entry can be a hostname (for example, `example.com`), a hostname with a path prefix (for example, `example.com/docs`), or a wildcard subdomain (for example, `*.example.com`). If specified, results will only come from the matching domains or paths. Use this parameter for domain or path filtering instead of adding a `site:` operator to the query.',
        }),
      z.null(),
    ])
    .exactOptional(),
  excludeDomains: z
    .union([
      z
        .array(z.string())
        .max(1200)
        .meta({
          description:
            'List of domains or domain paths to exclude from search results. Each entry can be a hostname (for example, `example.com`), a hostname with a path prefix (for example, `example.com/docs`), or a wildcard subdomain (for example, `*.example.com`). If specified, no results will be returned from the matching domains or paths. Use this parameter for domain or path filtering instead of adding a `site:` operator to the query.',
        }),
      z.null(),
    ])
    .exactOptional(),
  startPublishedDate: z
    .union([
      z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Only links with a published date after this will be returned. Must be specified in ISO 8601 format.',
        }),
      z.null(),
    ])
    .exactOptional(),
  endPublishedDate: z
    .union([
      z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Only links with a published date before this will be returned. Must be specified in ISO 8601 format.',
        }),
      z.null(),
    ])
    .exactOptional(),
  numResults: z
    .union([
      z
        .int()
        .min(1)
        .max(100)
        .default(10)
        .meta({
          description:
            'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
        }),
      z.null(),
    ])
    .exactOptional(),
  contents: z
    .union([
      ContentsOptionsSchema.meta({
        description:
          'Content options for text, highlights, summary, extras, and freshness controls.',
      }),
      z.null(),
    ])
    .exactOptional(),
  url: z
    .string()
    .min(3)
    .meta({ description: 'The url for which you would like to find similar links.' }),
  category: z
    .union([
      z
        .enum(['company', 'publication', 'news', 'personal site', 'financial report', 'people'])
        .meta({
          description:
            'A data category to focus on. Other strings are accepted and used as category hints. `people` and `company` return higher-quality people profiles and company pages. `publication` returns scholarly publications such as research papers, preprints, and journal articles, with metadata like authors, venue, and citations. With `company` or `people`, domain, URL, published-date, and text filters are ignored.',
        }),
      z.null(),
    ])
    .exactOptional(),
  excludeSourceDomain: z
    .union([
      z
        .boolean()
        .meta({
          description: 'If true, results from the same domain as the source url are excluded.',
        }),
      z.null(),
    ])
    .exactOptional(),
  startCrawlDate: z
    .union([
      z.iso
        .datetime({ offset: true })
        .meta({ description: 'Deprecated. Ignored by the API.', deprecated: true }),
      z.null(),
    ])
    .exactOptional(),
  endCrawlDate: z
    .union([
      z.iso
        .datetime({ offset: true })
        .meta({ description: 'Deprecated. Ignored by the API.', deprecated: true }),
      z.null(),
    ])
    .exactOptional(),
  includeText: z
    .union([z.array(z.string().max(4096)).max(50), z.null()])
    .meta({
      description:
        'Deprecated. List of strings that must be present in the webpage text of results. Matching is approximate (word-level rather than exact phrase), so a multi-word entry can match pages where its words appear separately. Up to 50 strings, each up to 4096 characters. Ignored for the `company` and `people` categories.',
      deprecated: true,
    })
    .exactOptional(),
  excludeText: z
    .union([z.array(z.string().max(4096)).max(50), z.null()])
    .meta({
      description:
        'Deprecated. List of strings that must not be present in the webpage text of results. Matching is approximate (word-level rather than exact phrase). Up to 50 strings, each up to 4096 characters. Ignored for the `company` and `people` categories.',
      deprecated: true,
    })
    .exactOptional(),
})

export type FindSimilarRequest = z.infer<typeof FindSimilarRequestSchema>

export const SummaryWithMaxTokensOptionsSchema = z.object({
  query: z
    .union([
      z.string().meta({ description: 'Custom query for the LLM-generated summary.' }),
      z.null(),
    ])
    .exactOptional(),
  maxTokens: z
    .int()
    .min(1)
    .meta({
      description: 'Deprecated. Maximum tokens for the generated summary.',
      deprecated: true,
    })
    .exactOptional(),
})

export type SummaryWithMaxTokensOptions = z.infer<typeof SummaryWithMaxTokensOptionsSchema>

export const SearchMonitorContentsSchema = z
  .object({
    text: z
      .xor([
        z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, returns full page text with default settings. If false, disables text return.',
          }),
        z
          .object({
            maxCharacters: z
              .union([
                z
                  .int()
                  .min(1)
                  .max(1000000)
                  .meta({
                    description:
                      'Maximum character limit for the full page text. Useful for controlling response size and API costs.',
                  }),
                z.null(),
              ])
              .exactOptional(),
            includeHtmlTags: z
              .union([
                z
                  .boolean()
                  .default(false)
                  .meta({
                    description:
                      'If true, include lightweight HTML tags in returned text instead of plain markdown-style text.',
                  }),
                z.null(),
              ])
              .exactOptional(),
            verbosity: z
              .union([
                z
                  .enum(['compact', 'standard', 'full'])
                  .default('compact')
                  .meta({
                    description:
                      'Controls text rendering verbosity. compact focuses on main content, standard includes more surrounding page context, and full requests the most complete rendered text. Some pages may produce identical standard and full output.',
                  }),
                z.null(),
              ])
              .exactOptional(),
            includeSections: z
              .union([
                z
                  .array(
                    z.enum([
                      'header',
                      'navigation',
                      'banner',
                      'body',
                      'sidebar',
                      'footer',
                      'metadata',
                    ]),
                  )
                  .meta({
                    description:
                      'Best-effort. Only include content classified into these semantic page sections. Section classification may be unavailable or incomplete for some pages; validate output if strict filtering is required.',
                  }),
                z.null(),
              ])
              .exactOptional(),
            excludeSections: z
              .union([
                z
                  .array(
                    z.enum([
                      'header',
                      'navigation',
                      'banner',
                      'body',
                      'sidebar',
                      'footer',
                      'metadata',
                    ]),
                  )
                  .meta({
                    description:
                      'Exclude content classified into these semantic page sections. Section classification is best-effort.',
                  }),
                z.null(),
              ])
              .exactOptional(),
          })
          .meta({
            description:
              'Advanced options for controlling text extraction. Use this when you need to limit text length or include HTML structure. Set `maxAgeHours: 0` to apply `includeHtmlTags`, `verbosity`, and section filters to freshly fetched content.',
          }),
      ])
      .meta({ description: 'Text extraction options for each result.' })
      .exactOptional(),
    highlights: z
      .xor([
        z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, returns highlights with default settings. If false, disables highlights.',
          }),
        z
          .object({
            query: z
              .union([
                z
                  .string()
                  .meta({
                    description: 'Custom query that guides which highlights the LLM picks.',
                  }),
                z.null(),
              ])
              .exactOptional(),
            verbosity: z
              .union([
                z
                  .enum(['low', 'medium', 'high'])
                  .meta({
                    description:
                      'Preset highlight length: `low`, `medium`, and `high` allocate progressively larger token budgets for the returned highlights. With highlights.dynamic, the preset sets a single shared budget across the whole result set instead of a per-URL budget. Exact budgets are tuned by Exa and may change. Not compatible with maxCharacters or numSentences. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `verbosity` without it are rejected.',
                  }),
                z.null(),
              ])
              .exactOptional(),
            dynamic: z
              .union([
                z
                  .boolean()
                  .meta({
                    description:
                      'Enable Dynamic Highlights (research preview): considers all results together and allocates a single shared context budget across the result set instead of a per-document budget. Not compatible with maxCharacters. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `dynamic` without it are rejected.',
                  }),
                z.null(),
              ])
              .exactOptional(),
            maxCharacters: z
              .union([
                z
                  .int()
                  .min(1)
                  .max(1000000)
                  .meta({
                    description:
                      'Maximum number of characters to return for highlights. Controls the total length of highlight text returned per URL. Not compatible with highlights.dynamic.',
                  }),
                z.null(),
              ])
              .exactOptional(),
            numSentences: z
              .union([
                z
                  .int()
                  .min(1)
                  .meta({
                    description:
                      'Deprecated. Use `maxCharacters` instead. Currently mapped to a character budget of about 1333 characters per sentence. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
                    deprecated: true,
                  }),
                z.null(),
              ])
              .exactOptional(),
            highlightsPerUrl: z
              .union([
                z
                  .int()
                  .min(1)
                  .meta({
                    description:
                      'Deprecated. Currently ignored. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
                    deprecated: true,
                  }),
                z.null(),
              ])
              .exactOptional(),
          })
          .meta({
            description:
              'Advanced options for steering highlight extraction. Pass highlights: true for the highest-quality default; supply this object only when you need to guide selection with your own query.',
          }),
      ])
      .meta({ description: 'Text snippets the LLM identifies as most relevant from each page.' })
      .exactOptional(),
    summary: z
      .xor([z.boolean(), SummaryWithMaxTokensOptionsSchema])
      .meta({
        description:
          'Return an LLM-generated summary. Pass `true` for defaults, or an object with `query`.',
      })
      .exactOptional(),
    extras: z
      .object({
        links: z
          .union([
            z
              .int()
              .min(0)
              .max(1000)
              .default(0)
              .meta({ description: 'Number of URLs to return from each webpage.' }),
            z.null(),
          ])
          .exactOptional(),
        imageLinks: z
          .union([
            z
              .int()
              .min(0)
              .max(1000)
              .default(0)
              .meta({ description: 'Number of images to return for each result.' }),
            z.null(),
          ])
          .exactOptional(),
        richImageLinks: z
          .union([
            z
              .int()
              .min(0)
              .max(1000)
              .default(0)
              .meta({ description: 'Number of rich image links to return for each result.' }),
            z.null(),
          ])
          .exactOptional(),
        richLinks: z
          .union([
            z
              .int()
              .min(0)
              .max(1000)
              .default(0)
              .meta({
                description: 'Deprecated. Number of rich links to return for each result.',
                deprecated: true,
              }),
            z.null(),
          ])
          .exactOptional(),
        codeBlocks: z
          .union([
            z
              .int()
              .min(0)
              .max(1000)
              .default(0)
              .meta({
                description: 'Deprecated. Number of code blocks to return for each result.',
                deprecated: true,
              }),
            z.null(),
          ])
          .exactOptional(),
      })
      .meta({ description: 'Extra parameters to pass.' })
      .exactOptional(),
    livecrawl: z
      .xor([z.enum(['never', 'always', 'fallback', 'preferred']), z.literal('auto')])
      .meta({ description: 'Crawl strategy for fetching page content' })
      .exactOptional(),
    livecrawlTimeout: z
      .int()
      .gt(0)
      .max(90000)
      .default(10000)
      .meta({ description: 'The timeout for livecrawling in milliseconds.' })
      .exactOptional(),
    maxAgeHours: z
      .int()
      .min(-1)
      .max(720)
      .meta({
        description:
          'Maximum age of cached content, in hours, up to 720. Cached content younger than this is used, and older pages are fetched fresh. `0` always fetches fresh content and `-1` always uses the cache. When omitted, cached content is used when available and pages without it are fetched live.',
      })
      .exactOptional(),
    filterEmptyResults: z
      .boolean()
      .meta({ description: 'Filter out results with no content' })
      .exactOptional(),
    subpages: z
      .int()
      .min(0)
      .max(100)
      .default(0)
      .meta({
        description:
          'The number of subpages to crawl. The actual number crawled may be limited by system constraints.',
      })
      .exactOptional(),
    subpageTarget: z
      .xor([z.string().min(1).max(100), z.array(z.string().min(1).max(100)).min(0).max(100)])
      .meta({
        description:
          'Term to find specific subpages of search results. Can be a single string or an array of strings.',
      })
      .exactOptional(),
    context: z
      .xor([
        z
          .boolean()
          .meta({
            description:
              'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
            deprecated: true,
          }),
        z
          .object({
            maxCharacters: z
              .int()
              .min(1)
              .max(1000000)
              .meta({ description: 'Maximum character limit for the context string.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
            deprecated: true,
          }),
      ])
      .meta({
        description:
          'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Content extraction options applied to each search result. All fields are optional.',
  })

export type SearchMonitorContents = z.infer<typeof SearchMonitorContentsSchema>

export const SearchMonitorSearchSchema = z.object({
  query: z.string().min(1).meta({ description: 'The query string for the search.' }),
  numResults: z
    .int()
    .min(1)
    .max(100)
    .default(10)
    .meta({
      description:
        'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
    })
    .exactOptional(),
  includeDomains: z
    .array(z.string())
    .meta({ description: 'Restrict search results to these domains.' })
    .exactOptional(),
  excludeDomains: z
    .array(z.string())
    .meta({ description: 'Exclude these domains from search results.' })
    .exactOptional(),
  contents: SearchMonitorContentsSchema.exactOptional(),
})

export type SearchMonitorSearch = z.infer<typeof SearchMonitorSearchSchema>

export const SearchMonitorTriggerSchema = z.object({
  type: z
    .literal('interval')
    .default('interval')
    .meta({ description: 'The type of trigger. Currently only `interval` is supported.' }),
  period: z
    .string()
    .meta({
      description:
        'A duration string specifying how often the monitor runs (e.g., "1h", "6h", "1d", "7d"). Single-unit only. Minimum interval is 1 hour. The schedule is anchored to the monitor\'s creation time (e.g., a daily monitor created at 2:30 PM runs daily around 2:30 PM).',
    }),
})

export type SearchMonitorTrigger = z.infer<typeof SearchMonitorTriggerSchema>

export const SearchMonitorOutputSchemaSchema = z
  .union([
    z
      .xor([
        z.intersection(OutputSchemaTextSchema, z.object({ type: z.literal('text') })),
        z.intersection(OutputSchemaObjectSchema, z.object({ type: z.literal('object') })),
      ])
      .meta({
        description:
          'JSON schema for synthesized output. Supported root types are "text" and "object". When provided, the response includes an output object whose content matches this schema. Works with every search type and adds about 2 seconds of synthesis latency on top of the selected search type. Object schemas are limited to 10 properties in total (nested and array items properties count toward the limit) and 2 levels of nesting, and every array must define items.',
      }),
    z.null(),
  ])
  .meta({
    description:
      'Controls the format of the run output. Defaults to `{ "type": "text" }` if not specified. When `type` is `"text"`, the output is a plain text summary. When `type` is `"object"`, the output is structured JSON. If no `properties` are specified with `"object"` type, a schema is inferred automatically; otherwise the output adheres to the provided schema.',
  })

export type SearchMonitorOutputSchema = z.infer<typeof SearchMonitorOutputSchemaSchema>

export const SearchMonitorWebhookSchema = z.object({
  url: z
    .url()
    .meta({
      description:
        'The HTTPS URL to receive webhook events. Must not point to localhost or private IP ranges.',
    }),
  events: z
    .array(
      z.enum([
        'monitor.created',
        'monitor.updated',
        'monitor.deleted',
        'monitor.run.created',
        'monitor.run.completed',
      ]),
    )
    .meta({ description: 'Which events to subscribe to. Defaults to all events if not specified.' })
    .exactOptional(),
})

export type SearchMonitorWebhook = z.infer<typeof SearchMonitorWebhookSchema>

export const CreateSearchMonitorParametersSchema = z.object({
  name: z.string().meta({ description: 'An optional name for the monitor' }).exactOptional(),
  search: SearchMonitorSearchSchema,
  trigger: SearchMonitorTriggerSchema.exactOptional(),
  outputSchema: SearchMonitorOutputSchemaSchema.exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Optional key-value metadata. Echoed back in webhook deliveries so you can route updates to systems like Slack.',
    })
    .exactOptional(),
  webhook: SearchMonitorWebhookSchema,
})

export type CreateSearchMonitorParameters = z.infer<typeof CreateSearchMonitorParametersSchema>

export const BatchMonitorsRequestSchema = z.object({
  action: z
    .enum(['delete', 'pause', 'unpause'])
    .meta({
      description:
        'The action to perform on matching monitors. `delete` permanently removes them, `pause` sets their status to paused, and `unpause` sets their status to active.',
    }),
  filter: z
    .object({
      name: z
        .string()
        .max(250)
        .meta({ description: 'Filter by name (case-insensitive substring match)' })
        .exactOptional(),
      status: z
        .enum(['active', 'paused', 'disabled'])
        .meta({ description: 'Filter by monitor status' })
        .exactOptional(),
      metadata: z
        .record(z.string(), z.string().max(1000))
        .meta({ description: 'Filter by metadata key-value pairs (exact match, AND semantics)' })
        .exactOptional(),
    })
    .meta({
      description:
        'At least one filter field must be provided to prevent accidental bulk operations.',
    }),
  dry_run: z
    .boolean()
    .default(true)
    .meta({
      description:
        'When `true`, returns the monitors that would be affected without performing the action. Defaults to `true`.',
    })
    .exactOptional(),
  limit: z
    .int()
    .min(1)
    .max(500)
    .default(50)
    .meta({
      description:
        'Maximum number of monitors to process in a single request. Defaults to 50, maximum 500.',
    })
    .exactOptional(),
})

export type BatchMonitorsRequest = z.infer<typeof BatchMonitorsRequestSchema>

export const UpdateSearchMonitorParametersSchema = z.object({
  name: z
    .union([z.string(), z.null()])
    .meta({ description: 'Update the monitor name' })
    .exactOptional(),
  status: z
    .enum(['active', 'paused'])
    .meta({ description: 'Update the monitor status (can only set to `active` or `paused`)' })
    .exactOptional(),
  search: z
    .object({
      query: z
        .string()
        .min(1)
        .meta({ description: 'The query string for the search.' })
        .exactOptional(),
      numResults: z
        .int()
        .min(1)
        .max(100)
        .default(10)
        .meta({
          description:
            'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
        })
        .exactOptional(),
      includeDomains: z
        .array(z.string())
        .meta({ description: 'Restrict search results to these domains.' })
        .exactOptional(),
      excludeDomains: z
        .array(z.string())
        .meta({ description: 'Exclude these domains from search results.' })
        .exactOptional(),
      contents: SearchMonitorContentsSchema.exactOptional(),
    })
    .meta({ description: 'Partial search params to merge. All fields are optional for updates.' })
    .exactOptional(),
  trigger: z
    .union([
      z.object({
        type: z
          .literal('interval')
          .default('interval')
          .meta({ description: 'The type of trigger. Currently only `interval` is supported.' })
          .exactOptional(),
        period: z
          .string()
          .meta({
            description:
              'A duration string specifying how often the monitor runs (e.g., "1h", "6h", "1d", "7d"). Single-unit only. Minimum interval is 1 hour.',
          })
          .exactOptional(),
      }),
      z.null(),
    ])
    .meta({ description: 'Update the schedule. Set to null to remove the schedule.' })
    .exactOptional(),
  outputSchema: SearchMonitorOutputSchemaSchema.exactOptional(),
  metadata: z
    .union([
      z
        .record(z.string(), z.string())
        .meta({ description: 'Caller-provided key-value metadata for your own tracking.' }),
      z.null(),
    ])
    .meta({
      description:
        'Update metadata. Set to null to remove. Echoed back in webhook deliveries so you can route updates to systems like Slack.',
    })
    .exactOptional(),
  webhook: z
    .object({
      url: z
        .url()
        .meta({
          description:
            'The HTTPS URL to receive webhook events. Must not point to localhost or private IP ranges.',
        })
        .exactOptional(),
      events: z
        .array(
          z.enum([
            'monitor.created',
            'monitor.updated',
            'monitor.deleted',
            'monitor.run.created',
            'monitor.run.completed',
          ]),
        )
        .meta({
          description: 'Which events to subscribe to. Defaults to all events if not specified.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Partial webhook params to merge. All fields are optional for updates.' })
    .exactOptional(),
})

export type UpdateSearchMonitorParameters = z.infer<typeof UpdateSearchMonitorParametersSchema>

export const AgentEffortSchema = z
  .enum(['minimal', 'low', 'medium', 'high', 'xhigh', 'auto', 'ultra'])
  .default('auto')
  .meta({
    description:
      'Cost and reasoning effort preference for the run. `auto` lets Exa choose the appropriate effort. `ultra` is the highest-effort tier for work where completeness and thoroughness matter more than latency or cost, including large list building, deep multi-source research, and criteria that are hard to verify.',
  })

export type AgentEffort = z.infer<typeof AgentEffortSchema>

export const AgentRunIdSchema = z
  .string()
  .regex(/^[A-Za-z0-9_.:-]+$/)
  .min(1)
  .max(200)
  .meta({ description: 'Agent run ID. New run IDs are returned with the `agent_run_` prefix.' })

export type AgentRunId = z.infer<typeof AgentRunIdSchema>

export const AgentDataSourceProviderSchema = z
  .string()
  .min(1)
  .meta({
    description:
      'Identifier of an Exa Connect data provider, such as `fiber` or `financial_datasets`. A team can use the self-serve providers and any provider enabled for it; requesting any other provider returns a 400.',
  })

export type AgentDataSourceProvider = z.infer<typeof AgentDataSourceProviderSchema>

export const AgentDataSourceSchema = z.object({
  provider: AgentDataSourceProviderSchema.meta({
    description:
      'Exa Connect data provider to enable for the run. All provider tools are available by default.',
  }),
})

export type AgentDataSource = z.infer<typeof AgentDataSourceSchema>

export const AgentBudgetSchema = z
  .object({
    maxCostDollars: z
      .number()
      .meta({
        description:
          'Maximum amount this run can spend in US dollars. Accepts $1–$100 and applies only to `auto` and `ultra`; when omitted, the default cap is $5 for `auto` and $20 for `ultra`.',
      })
      .exactOptional(),
    maxDurationSeconds: z
      .int()
      .meta({
        description:
          'Soft wall-clock ceiling for the run in seconds. Accepts 300–10,800 (5 minutes to 3 hours) and applies only to `ultra`. As the run approaches the limit, the agent stops starting new work and returns what it has found with `stopReason: "time_limit_reached"`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Optional per-run spending and duration limits for the metered `auto` and `ultra` efforts. Runs that finish early may cost less than the limit.',
  })

export type AgentBudget = z.infer<typeof AgentBudgetSchema>

export const CreateAgentRunRequestSchema = z.object({
  query: z
    .string()
    .min(1)
    .meta({ description: 'Natural-language question or instructions for the request.' }),
  systemPrompt: z
    .string()
    .meta({
      description:
        'Additional instructions that guide generated output or agent behavior. Use this for source preferences, novelty constraints, duplication constraints, or other behavior guidance.',
    })
    .exactOptional(),
  effort: AgentEffortSchema.exactOptional(),
  input: z
    .object({
      data: z
        .array(z.record(z.string(), JsonValueSchema).meta({ description: 'A JSON object record.' }))
        .meta({ description: 'Records the agent should process or enrich.' })
        .exactOptional(),
      exclusion: z
        .array(z.record(z.string(), JsonValueSchema).meta({ description: 'A JSON object record.' }))
        .meta({ description: 'Records or entities the agent should avoid returning.' })
        .exactOptional(),
    })
    .meta({ description: 'Records to process and records or entities to exclude from the answer.' })
    .exactOptional(),
  outputSchema: z
    .union([
      z
        .record(z.string(), JsonValueSchema)
        .meta({
          description:
            'JSON Schema for validated structured output in `output.structured`. Fields unsupported by evidence may be returned as `null`. Supports draft-07, 2019-09, and 2020-12 via `$schema`.',
        }),
      z.null(),
    ])
    .exactOptional(),
  previousRunId: AgentRunIdSchema.meta({
    description: 'Completed run ID to continue from. Must belong to the same team.',
  }).exactOptional(),
  metadata: z
    .record(z.string(), z.string())
    .meta({ description: 'Caller-provided metadata stored with the run.' })
    .exactOptional(),
  dataSources: z
    .array(AgentDataSourceSchema)
    .max(5)
    .meta({
      description:
        "Exa Connect data providers to enable for the run. Each entry enables all of that provider's tools.",
    })
    .exactOptional(),
  budget: AgentBudgetSchema.exactOptional(),
  userIdentifier: z
    .union([
      z
        .string()
        .regex(/^[A-Za-z0-9_-]+$/)
        .min(1)
        .max(64),
      z.null(),
    ])
    .meta({
      description:
        'An opaque ID your platform assigns to the end user this request is made for, such as a UUID. Lets Exa attribute usage to that end user rather than your whole team. Must not contain personal information such as an email address, phone number, username, or name. Hash such values before sending them. 1 to 64 characters: letters, digits, underscores, and hyphens. Retained even when your team has Zero Data Retention enabled. Does not affect results.',
      examples: ['7f3a9c52-1d4e-4b8a-9e60-2c5d8a1f0b37'],
    })
    .exactOptional(),
})

export type CreateAgentRunRequest = z.infer<typeof CreateAgentRunRequestSchema>

export const BatchRequestItemSchema = z.object({
  customId: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        'Your unique handle for this request; keys the result and must be unique in the batch.',
    }),
  method: z
    .literal('POST')
    .meta({ description: 'HTTP method of the batched request. POST-only in v1.' }),
  url: z
    .enum(['/search', '/agent/runs'])
    .meta({ description: 'Target API route for the request.' }),
  body: z
    .record(z.string(), JsonValueSchema)
    .meta({
      description:
        'Request body for the target route. Must be a JSON object; `stream: true` is not allowed.',
    }),
})

export type BatchRequestItem = z.infer<typeof BatchRequestItemSchema>

export const CreateBatchRequestSchema = z.object({
  requests: z
    .array(BatchRequestItemSchema)
    .min(1)
    .meta({
      description: 'The requests to enqueue. Each `customId` must be unique within the batch.',
    }),
  metadata: z
    .record(z.string(), z.string())
    .meta({ description: 'Caller-provided metadata stored with the batch.' })
    .exactOptional(),
})

export type CreateBatchRequest = z.infer<typeof CreateBatchRequestSchema>

export const AnswerStreamTextDeltaChunkSchema = z
  .looseObject({
    choices: z
      .array(
        z
          .looseObject({
            index: z.int().min(0).meta({ description: 'Index of this streamed choice.' }),
            delta: z
              .looseObject({
                role: z.literal('assistant').exactOptional(),
                content: z.string().exactOptional(),
                refusal: z.union([z.string(), z.null()]).exactOptional(),
              })
              .refine((val) =>
                Object.entries(val).every(
                  ([key, value]) =>
                    ['role', 'content', 'refusal'].includes(key) ||
                    JsonValueSchema.safeParse(value).success,
                ),
              )
              .meta({ description: 'Incremental answer content emitted by the model.' }),
            finish_reason: z
              .xor([z.string(), z.null()])
              .meta({ description: 'Reason this streamed choice finished, when present.' })
              .exactOptional(),
          })
          .refine((val) =>
            Object.entries(val).every(
              ([key, value]) =>
                ['index', 'delta', 'finish_reason'].includes(key) ||
                JsonValueSchema.safeParse(value).success,
            ),
          ),
      )
      .meta({ description: 'Streamed completion choices in the OpenAI chat completions format.' }),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) => ['choices'].includes(key) || JsonValueSchema.safeParse(value).success,
    ),
  )

export type AnswerStreamTextDeltaChunk = z.infer<typeof AnswerStreamTextDeltaChunkSchema>

export const SearchCompanyEntityOutputSchema = z.strictObject({
  id: z.string().meta({ description: 'Stable company entity identifier.' }),
  type: z.literal('company').meta({ description: 'Entity discriminator.' }),
  version: z.int().min(1).meta({ description: 'Entity schema version.' }),
  properties: z
    .strictObject({
      name: z.union([z.string(), z.null()]).meta({ description: 'Company name.' }),
      foundedYear: z
        .union([z.int(), z.null()])
        .meta({ description: 'Year the company was founded.' }),
      description: z
        .union([z.string(), z.null()])
        .meta({ description: 'Short company description.' }),
      workforce: z
        .union([
          z.strictObject({
            total: z
              .union([z.number(), z.null()])
              .meta({ description: 'Total estimated employee count.' }),
          }),
          z.null(),
        ])
        .meta({ description: 'Company workforce information.' }),
      headquarters: z
        .union([
          z.strictObject({
            address: z
              .union([z.string(), z.null()])
              .meta({ description: 'Company headquarters street address.' }),
            city: z
              .union([z.string(), z.null()])
              .meta({ description: 'Company headquarters city.' }),
            postalCode: z
              .union([z.string(), z.null()])
              .meta({ description: 'Company headquarters postal code.' }),
            country: z
              .union([z.string(), z.null()])
              .meta({ description: 'Company headquarters country.' }),
          }),
          z.null(),
        ])
        .meta({ description: 'Company headquarters information.' }),
      financials: z
        .union([
          z.strictObject({
            revenueAnnual: z
              .union([z.number(), z.null()])
              .meta({ description: 'Estimated annual revenue in USD.' }),
            fundingTotal: z
              .union([z.number(), z.null()])
              .meta({ description: 'Total funding raised in USD.' }),
            fundingLatestRound: z
              .union([
                z.strictObject({
                  name: z
                    .union([z.string(), z.null()])
                    .meta({ description: 'Funding round name.' }),
                  date: z
                    .union([z.string(), z.null()])
                    .meta({ description: 'Funding round date.' }),
                  amount: z
                    .union([z.number(), z.null()])
                    .meta({ description: 'Funding round amount in USD.' }),
                }),
                z.null(),
              ])
              .meta({ description: 'Most recent funding round, when available.' }),
          }),
          z.null(),
        ])
        .meta({ description: 'Company financial information.' }),
      webTraffic: z
        .union([
          z.strictObject({
            visitsMonthly: z
              .union([z.number(), z.null()])
              .meta({ description: 'Estimated monthly website visits.' }),
            countryRank: z
              .union([z.int(), z.null()])
              .meta({
                description: "Estimated website traffic rank within the company's primary country.",
              }),
            avgDurationSeconds: z
              .union([z.number(), z.null()])
              .meta({ description: 'Estimated average visit duration, in seconds.' }),
            history: z
              .array(
                z.strictObject({
                  value: z
                    .number()
                    .meta({ description: 'Estimated monthly visits for this period.' }),
                  dateFrom: z
                    .string()
                    .meta({ description: 'Start month for this value, formatted as YYYY-MM.' }),
                  dateTo: z
                    .string()
                    .meta({ description: 'End month for this value, formatted as YYYY-MM.' }),
                }),
              )
              .meta({ description: 'Historical monthly website visits.' }),
          }),
          z.null(),
        ])
        .meta({ description: 'Company web traffic information.' }),
      research: z
        .union([
          z.strictObject({
            worksCount: z
              .union([z.int(), z.null()])
              .meta({ description: 'Number of works with an affiliated author.' }),
            citationCount: z
              .union([z.int(), z.null()])
              .meta({ description: 'Lifetime citation count.' }),
            areas: z
              .array(z.string())
              .meta({ description: 'Ranked research areas, most active first.' }),
            notableWorks: z
              .array(
                z.strictObject({
                  title: z
                    .union([z.string(), z.null()])
                    .meta({ description: 'Publication title.' }),
                  year: z.union([z.int(), z.null()]).meta({ description: 'Publication year.' }),
                  venue: z
                    .union([z.string(), z.null()])
                    .meta({ description: 'Publication venue.' }),
                  citationCount: z
                    .union([z.int(), z.null()])
                    .meta({ description: 'Number of works citing this publication.' }),
                  doi: z
                    .union([z.string(), z.null()])
                    .meta({ description: 'Digital Object Identifier.' }),
                  id: z
                    .union([z.string(), z.null()])
                    .meta({
                      description: 'Resolved publication entity identifier, when available.',
                    }),
                  type: z
                    .union([
                      z.enum([
                        'article',
                        'book',
                        'book-chapter',
                        'dataset',
                        'dissertation',
                        'preprint',
                        'report',
                        'review',
                      ]),
                      z.null(),
                    ])
                    .meta({ description: 'Publication type.' }),
                }),
              )
              .meta({ description: 'Most-cited notable works.' }),
            topResearchers: z
              .array(
                z.strictObject({
                  person: z
                    .union([
                      z.strictObject({
                        name: z
                          .union([z.string(), z.null()])
                          .meta({ description: 'Referenced person name.' }),
                        id: z
                          .union([z.string(), z.null()])
                          .meta({ description: 'Referenced person entity identifier.' }),
                      }),
                      z.null(),
                    ])
                    .meta({ description: 'Referenced researcher.' }),
                  worksCount: z
                    .union([z.int(), z.null()])
                    .meta({ description: 'Number of works produced at the organization.' }),
                  citationCount: z
                    .union([z.int(), z.null()])
                    .meta({
                      description: 'Number of citations for works produced at the organization.',
                    }),
                }),
              )
              .meta({ description: 'Researchers ordered by works produced at the organization.' }),
          }),
          z.null(),
        ])
        .meta({ description: 'Company research information.' }),
    })
    .meta({ description: 'Company-specific entity fields.' }),
})

export type SearchCompanyEntityOutput = z.infer<typeof SearchCompanyEntityOutputSchema>

export const SearchPersonEntityOutputSchema = z.strictObject({
  id: z.string().meta({ description: 'Stable person entity identifier.' }),
  type: z.literal('person').meta({ description: 'Entity discriminator.' }),
  version: z.int().min(1).meta({ description: 'Entity schema version.' }),
  properties: z
    .strictObject({
      name: z.union([z.string(), z.null()]).meta({ description: 'Person name.' }),
      firstName: z.union([z.string(), z.null()]).meta({ description: 'Person first name.' }),
      lastName: z.union([z.string(), z.null()]).meta({ description: 'Person last name.' }),
      location: z.union([z.string(), z.null()]).meta({ description: 'Person location.' }),
      workHistory: z
        .array(
          z.strictObject({
            title: z.union([z.string(), z.null()]).meta({ description: 'Role title.' }),
            location: z.union([z.string(), z.null()]).meta({ description: 'Role location.' }),
            dates: z
              .union([
                z.strictObject({
                  from: z
                    .union([z.string(), z.null()])
                    .meta({ description: 'Start date for the date range.' }),
                  to: z
                    .union([z.string(), z.null()])
                    .meta({ description: 'End date for the date range.' }),
                }),
                z.null(),
              ])
              .meta({ description: 'Role date range.' }),
            company: z
              .union([
                z.strictObject({
                  id: z
                    .union([z.string(), z.null()])
                    .meta({ description: 'Referenced company identifier.' }),
                  name: z
                    .union([z.string(), z.null()])
                    .meta({ description: 'Referenced company name.' }),
                }),
                z.null(),
              ])
              .meta({ description: 'Company for this role.' }),
          }),
        )
        .meta({ description: 'Known professional roles for this person.' }),
      educationHistory: z
        .array(
          z.strictObject({
            degree: z.union([z.string(), z.null()]).meta({ description: 'Degree or credential.' }),
            dates: z
              .union([
                z.strictObject({
                  from: z
                    .union([z.string(), z.null()])
                    .meta({ description: 'Start date for the date range.' }),
                  to: z
                    .union([z.string(), z.null()])
                    .meta({ description: 'End date for the date range.' }),
                }),
                z.null(),
              ])
              .meta({ description: 'Education date range.' }),
            institution: z
              .union([
                z.strictObject({
                  id: z
                    .union([z.string(), z.null()])
                    .meta({ description: 'Referenced institution identifier.' }),
                  name: z
                    .union([z.string(), z.null()])
                    .meta({ description: 'Referenced institution name.' }),
                }),
                z.null(),
              ])
              .meta({ description: 'Education institution.' }),
          }),
        )
        .meta({ description: 'Known education history for this person.' }),
      research: z
        .union([
          z.strictObject({
            worksCount: z
              .union([z.int(), z.null()])
              .meta({ description: 'Lifetime number of works.' }),
            citationCount: z
              .union([z.int(), z.null()])
              .meta({ description: 'Lifetime citation count.' }),
            hIndex: z.union([z.int(), z.null()]).meta({ description: 'Research h-index.' }),
            firstPublicationYear: z
              .union([z.int(), z.null()])
              .meta({ description: 'Year of the first publication.' }),
            latestPublicationYear: z
              .union([z.int(), z.null()])
              .meta({ description: 'Year of the latest publication.' }),
            areas: z
              .array(z.string())
              .meta({ description: 'Ranked research areas, most active first.' }),
            notableWorks: z
              .array(
                z.strictObject({
                  title: z
                    .union([z.string(), z.null()])
                    .meta({ description: 'Publication title.' }),
                  year: z.union([z.int(), z.null()]).meta({ description: 'Publication year.' }),
                  venue: z
                    .union([z.string(), z.null()])
                    .meta({ description: 'Publication venue.' }),
                  citationCount: z
                    .union([z.int(), z.null()])
                    .meta({ description: 'Number of works citing this publication.' }),
                  doi: z
                    .union([z.string(), z.null()])
                    .meta({ description: 'Digital Object Identifier.' }),
                  id: z
                    .union([z.string(), z.null()])
                    .meta({
                      description: 'Resolved publication entity identifier, when available.',
                    }),
                  type: z
                    .union([
                      z.enum([
                        'article',
                        'book',
                        'book-chapter',
                        'dataset',
                        'dissertation',
                        'preprint',
                        'report',
                        'review',
                      ]),
                      z.null(),
                    ])
                    .meta({ description: 'Publication type.' }),
                }),
              )
              .meta({ description: 'Most-cited notable works.' }),
          }),
          z.null(),
        ])
        .meta({ description: 'Person research information.' }),
    })
    .meta({ description: 'Person-specific entity fields.' }),
})

export type SearchPersonEntityOutput = z.infer<typeof SearchPersonEntityOutputSchema>

export const SearchPublicationEntityOutputSchema = z.strictObject({
  id: z.string().meta({ description: 'Stable publication entity identifier.' }),
  type: z.literal('publication').meta({ description: 'Entity discriminator.' }),
  version: z.int().min(1).meta({ description: 'Entity schema version.' }),
  properties: z
    .strictObject({
      title: z.union([z.string(), z.null()]).meta({ description: 'Publication title.' }),
      year: z.union([z.int(), z.null()]).meta({ description: 'Publication year.' }),
      date: z.union([z.string(), z.null()]).meta({ description: 'Publication date.' }),
      type: z
        .union([
          z.enum([
            'article',
            'book',
            'book-chapter',
            'dataset',
            'dissertation',
            'preprint',
            'report',
            'review',
          ]),
          z.null(),
        ])
        .meta({ description: 'Publication type.' }),
      language: z.union([z.string(), z.null()]).meta({ description: 'Publication language.' }),
      citationCount: z
        .union([z.int(), z.null()])
        .meta({ description: 'Number of works citing this publication (incoming references).' }),
      authors: z
        .array(
          z.strictObject({
            name: z.union([z.string(), z.null()]).meta({ description: 'Author display name.' }),
            id: z
              .union([z.string(), z.null()])
              .meta({ description: 'Resolved person entity identifier, when available.' }),
          }),
        )
        .meta({ description: 'Ordered list of authors.' }),
      referenceCount: z
        .union([z.int(), z.null()])
        .meta({ description: 'Number of works this publication cites (outgoing references).' }),
      abstract: z.union([z.string(), z.null()]).meta({ description: 'Publication abstract text.' }),
      doi: z
        .union([z.string(), z.null()])
        .meta({ description: 'Bare DOI identifier (e.g. 10.1234/abcd).' }),
    })
    .meta({ description: 'Publication-specific entity fields.' }),
})

export type SearchPublicationEntityOutput = z.infer<typeof SearchPublicationEntityOutputSchema>

export const SearchResultOutputSchema = z.strictObject({
  title: z.string().meta({ description: 'The title of the search result.' }),
  url: z.url().meta({ description: 'The URL of the search result.' }),
  publishedDate: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
    })
    .exactOptional(),
  author: z
    .union([z.string(), z.null()])
    .meta({ description: 'If available, the author of the content.' })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'The temporary ID for the document. Useful for the /contents endpoint.' })
    .exactOptional(),
  image: z
    .url()
    .meta({ description: 'The URL of an image associated with the search result, if available.' })
    .exactOptional(),
  favicon: z
    .url()
    .meta({ description: "The URL of the favicon for the search result's domain." })
    .exactOptional(),
  text: z
    .string()
    .meta({ description: 'The full content text of the search result.' })
    .exactOptional(),
  highlights: z
    .array(z.string())
    .meta({ description: 'Array of highlights extracted from the search result content.' })
    .exactOptional(),
  highlightScores: z
    .array(z.float32())
    .meta({ description: 'Array of cosine similarity scores for each highlighted snippet.' })
    .exactOptional(),
  summary: z.string().meta({ description: 'Summary of the webpage.' }).exactOptional(),
  subpages: z
    .array(
      z.strictObject({
        title: z.string().meta({ description: 'The title of the search result.' }),
        url: z.url().meta({ description: 'The URL of the search result.' }),
        publishedDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
          })
          .exactOptional(),
        author: z
          .union([z.string(), z.null()])
          .meta({ description: 'If available, the author of the content.' })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'The temporary ID for the document. Useful for the /contents endpoint.',
          })
          .exactOptional(),
        image: z
          .url()
          .meta({
            description: 'The URL of an image associated with the search result, if available.',
          })
          .exactOptional(),
        favicon: z
          .url()
          .meta({ description: "The URL of the favicon for the search result's domain." })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Array of subpages for the search result.' })
    .exactOptional(),
  entities: z
    .array(
      z.xor([
        z.intersection(SearchCompanyEntityOutputSchema, z.object({ type: z.literal('company') })),
        z.intersection(SearchPersonEntityOutputSchema, z.object({ type: z.literal('person') })),
        z.intersection(
          SearchPublicationEntityOutputSchema,
          z.object({ type: z.literal('publication') }),
        ),
      ]),
    )
    .meta({
      description:
        'Structured entity data for company, person, publication, or product search results. Returned for supported entity-backed categories and for product listing pages.',
    })
    .exactOptional(),
  extras: z
    .strictObject({
      links: z
        .array(z.string())
        .meta({ description: 'Array of links from the search result.' })
        .exactOptional(),
      imageLinks: z
        .array(z.string())
        .meta({ description: 'Array of image URLs from the search result.' })
        .exactOptional(),
      richImageLinks: z
        .array(
          z.strictObject({
            url: z.string().meta({ description: 'The URL of the image.' }),
            alt: z
              .string()
              .meta({ description: 'The alt text of the image, when the page provides one.' })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'Array of images with their alt text, in the order the images appear on the page.',
        })
        .exactOptional(),
      richLinks: z
        .array(
          z.strictObject({
            url: z.string().meta({ description: 'The URL of the link.' }),
            anchor: z
              .string()
              .meta({ description: 'The anchor text of the link, when the page provides one.' })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'Array of links with their anchor text, in the order they appear on the page.',
        })
        .exactOptional(),
      codeBlocks: z
        .array(
          z.strictObject({
            text: z.string().meta({ description: 'The contents of the code block.' }),
            source: z
              .string()
              .meta({ description: 'The language the code block is annotated with, if any.' }),
          }),
        )
        .meta({ description: 'Array of code blocks from the search result.' })
        .exactOptional(),
    })
    .meta({
      description:
        'Results from extras. Each field is returned only when requested via contents.extras.',
    })
    .exactOptional(),
})

export type SearchResultOutput = z.infer<typeof SearchResultOutputSchema>

export const CostDollarsOutputSchema = z
  .strictObject({
    total: z
      .float32()
      .meta({
        description:
          'Estimated total dollar cost for the completed request. This response value is not an invoice record.',
      })
      .exactOptional(),
    search: z
      .strictObject({
        neural: z
          .float32()
          .meta({ description: 'Cost of neural search operations.' })
          .exactOptional(),
        keyword: z
          .float32()
          .meta({ description: 'Cost of keyword search operations.' })
          .exactOptional(),
      })
      .meta({
        description:
          'Estimated search cost by retrieval mode. Some search types report their cost only in `total`.',
      })
      .exactOptional(),
    summary: z
      .float32()
      .meta({ description: 'Cost of synthesized summary generation for search requests.' })
      .exactOptional(),
    contents: z
      .strictObject({
        text: z.float32().meta({ description: 'Cost of text extraction.' }).exactOptional(),
        highlights: z
          .float32()
          .meta({ description: 'Cost of highlight extraction.' })
          .exactOptional(),
        summary: z
          .float32()
          .meta({ description: 'Cost of per-result summary generation.' })
          .exactOptional(),
      })
      .meta({
        description:
          'Estimated cost breakdown for standalone content retrieval (text, highlights, and summaries billed outside the bundled search price).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Estimated dollar cost of the request. Which fields appear depends on the endpoint.',
  })

export type CostDollarsOutput = z.infer<typeof CostDollarsOutputSchema>

export const SearchWarningOutputSchema = z
  .strictObject({
    code: z
      .string()
      .meta({
        description:
          'Machine-readable warning code, UPPER_SNAKE. `IGNORED_FIELD`: the field at `path` is accepted and has no effect. Codes are an open set: tolerate codes you do not recognize.',
        examples: ['IGNORED_FIELD'],
      }),
    path: z
      .string()
      .meta({
        description: 'JSON Pointer to the request field the warning is about.',
        examples: ['/startCrawlDate'],
      }),
    message: z
      .string()
      .meta({
        description: 'Human-readable and complete on its own: what to change in the request.',
      }),
  })
  .meta({
    description:
      'A note about the request itself, for whoever maintains the code that builds it. Log it; do not pass it to a model. A warning never changes the status code or the results.',
  })

export type SearchWarningOutput = z.infer<typeof SearchWarningOutputSchema>

export const SearchNoticeOutputSchema = z
  .strictObject({
    code: z
      .string()
      .meta({
        description:
          'Machine-readable notice code, UPPER_SNAKE. `RESTRICTIONS_RELAXED`: the `site:` or exact-phrase restrictions written in the query matched nothing, so the results come from a search with them removed; filters set in the request body were kept. Codes are an open set: tolerate codes you do not recognize.',
        examples: ['RESTRICTIONS_RELAXED'],
      }),
    path: z
      .string()
      .meta({
        description: 'JSON Pointer to the request field the notice is about.',
        examples: ['/query'],
      }),
    message: z
      .string()
      .meta({
        description: 'Human-readable and complete on its own; written to be shown to a model.',
      }),
    details: z
      .record(z.string(), z.any())
      .meta({
        description:
          'Optional extra context for a harness or model. An open object: no schema is promised for its keys, and it never carries information that `message` lacks.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A note about how the results were produced, written to be passed to a model with the results.',
  })

export type SearchNoticeOutput = z.infer<typeof SearchNoticeOutputSchema>

export const SearchSynthesisOutputOutputSchema = z
  .strictObject({
    content: z
      .xor([z.string(), z.record(z.string(), JsonValueSchema)])
      .meta({
        description:
          'Synthesized content. String by default, or object when outputSchema is provided.',
      }),
    grounding: z
      .array(
        z.strictObject({
          field: z
            .string()
            .meta({
              description:
                'Field path in output.content, for example content or companies[0].funding.',
            }),
          citations: z
            .array(
              z.strictObject({
                url: z.url().meta({ description: 'Source URL.' }),
                title: z.string().meta({ description: 'Source title.' }),
              }),
            )
            .meta({ description: 'Sources supporting this output field.' }),
          confidence: z
            .enum(['low', 'medium', 'high'])
            .meta({ description: 'Model-reported reliability for this field.' }),
        }),
      )
      .meta({ description: 'Field-level grounding for synthesized output.' }),
  })
  .meta({ description: 'Synthesized output. Returned when outputSchema is provided.' })

export type SearchSynthesisOutputOutput = z.infer<typeof SearchSynthesisOutputOutputSchema>

export const SearchSynthesisResponseSchema = z.strictObject({
  requestId: z.string().meta({ description: 'Unique identifier for the request.' }).exactOptional(),
  results: z
    .array(SearchResultOutputSchema)
    .meta({
      description: 'A list of search results containing title, URL, published date, and author.',
    }),
  costDollars: CostDollarsOutputSchema.exactOptional(),
  searchTime: z
    .number()
    .meta({
      description:
        'Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency.',
    })
    .exactOptional(),
  warnings: z
    .array(SearchWarningOutputSchema)
    .meta({
      description:
        'Warnings about the request, such as a field that has no effect. Log them; do not pass them to a model. Omitted when there are none.',
    })
    .exactOptional(),
  notices: z
    .array(SearchNoticeOutputSchema)
    .meta({
      description:
        'Notices about how the results were produced. Pass them to your model with the results. Omitted when there are none.',
    })
    .exactOptional(),
  output: SearchSynthesisOutputOutputSchema,
  resolvedSearchType: z
    .string()
    .meta({
      description: 'Deprecated. May be an empty string. Do not branch on this value.',
      deprecated: true,
    })
    .exactOptional(),
  context: z
    .string()
    .meta({
      description:
        'Deprecated. Use `results[].highlights` or `results[].text` instead. Combined context string from search results.',
      deprecated: true,
    })
    .exactOptional(),
})

export type SearchSynthesisResponse = z.infer<typeof SearchSynthesisResponseSchema>

export const SearchResultsResponseSchema = z.strictObject({
  requestId: z.string().meta({ description: 'Unique identifier for the request.' }).exactOptional(),
  results: z
    .array(SearchResultOutputSchema)
    .meta({
      description: 'A list of search results containing title, URL, published date, and author.',
    }),
  costDollars: CostDollarsOutputSchema.exactOptional(),
  searchTime: z
    .number()
    .meta({
      description:
        'Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency.',
    })
    .exactOptional(),
  warnings: z
    .array(SearchWarningOutputSchema)
    .meta({
      description:
        'Warnings about the request, such as a field that has no effect. Log them; do not pass them to a model. Omitted when there are none.',
    })
    .exactOptional(),
  notices: z
    .array(SearchNoticeOutputSchema)
    .meta({
      description:
        'Notices about how the results were produced. Pass them to your model with the results. Omitted when there are none.',
    })
    .exactOptional(),
  resolvedSearchType: z
    .string()
    .meta({
      description: 'Deprecated. May be an empty string. Do not branch on this value.',
      deprecated: true,
    })
    .exactOptional(),
  context: z
    .string()
    .meta({
      description:
        'Deprecated. Use `results[].highlights` or `results[].text` instead. Combined context string from search results.',
      deprecated: true,
    })
    .exactOptional(),
})

export type SearchResultsResponse = z.infer<typeof SearchResultsResponseSchema>

export const SearchResponseSchema = z.xor([
  SearchSynthesisResponseSchema,
  SearchResultsResponseSchema,
])

export type SearchResponse = z.infer<typeof SearchResponseSchema>

export const ErrorResponseSchema = z
  .strictObject({
    requestId: z.string().meta({ description: 'Unique identifier for the request.' }),
    error: z.string().meta({ description: 'Human-readable message describing the error.' }),
    tag: z
      .string()
      .meta({
        description:
          "Machine-readable error tag identifying the failure. The set of tags is open-ended: new tags may be added at any time, so treat unrecognized tags as a generic error of the response's HTTP status. Known tags are listed as examples.",
      }),
  })
  .meta({ description: 'Standard error envelope returned by the Exa API for failed requests.' })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const X402PaymentChallengeSchema = z
  .strictObject({
    requestId: z.string().meta({ description: 'Unique identifier for the request.' }),
    error: z.string().meta({ description: 'Human-readable message describing the error.' }),
    tag: z
      .string()
      .meta({
        description:
          "Machine-readable error tag identifying the failure. The set of tags is open-ended: new tags may be added at any time, so treat unrecognized tags as a generic error of the response's HTTP status. Known tags are listed as examples.",
      }),
    x402Version: z
      .number()
      .meta({ description: 'Version of the x402 protocol used to build this challenge.' }),
    resource: z
      .strictObject({
        url: z.string().meta({ description: 'URL of the priced resource being requested.' }),
        description: z.string().meta({ description: 'Human-readable resource description.' }),
        mimeType: z.string().meta({ description: 'MIME type of the priced resource.' }),
      })
      .meta({ description: 'The priced resource this challenge applies to.' }),
    accepts: z
      .array(
        z
          .record(z.string(), z.any())
          .meta({
            description:
              'An accepted x402 payment requirement (scheme, network, amount, payTo, asset, maxTimeoutSeconds, and scheme-specific `extra` fields).',
          }),
      )
      .meta({ description: 'Payment requirements the server accepts, one per supported rail.' }),
    extensions: z
      .record(z.string(), z.any())
      .meta({
        description:
          'Optional x402 protocol extensions (e.g. Bazaar or AgentKit discovery metadata).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'x402 payment challenge: the standard error envelope extended with x402 payment metadata.',
  })

export type X402PaymentChallenge = z.infer<typeof X402PaymentChallengeSchema>

export const ContentsResponseSchema = z.strictObject({
  requestId: z.string().meta({ description: 'Unique identifier for the request.' }).exactOptional(),
  results: z.array(SearchResultOutputSchema).exactOptional(),
  statuses: z
    .array(
      z.strictObject({
        id: z.string().meta({ description: 'The URL or document ID that was requested.' }),
        status: z
          .enum(['success', 'error'])
          .meta({ description: 'Status of the content fetch operation.' }),
        source: z
          .enum(['cached', 'crawled'])
          .meta({ description: 'Where the returned content was sourced from.' })
          .exactOptional(),
        error: z
          .union([
            z.strictObject({
              tag: z.string().meta({ description: 'Specific error type.' }).exactOptional(),
              httpStatusCode: z
                .union([z.int().min(100).max(599), z.null()])
                .meta({ description: 'The corresponding HTTP status code.' })
                .exactOptional(),
            }),
            z.null(),
          ])
          .meta({ description: 'Error details, only present when status is "error".' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Status information for each requested URL or document ID.' })
    .exactOptional(),
  costDollars: CostDollarsOutputSchema.exactOptional(),
  searchTime: z
    .number()
    .meta({
      description:
        'Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency.',
    })
    .exactOptional(),
  context: z
    .string()
    .meta({
      description:
        'Deprecated. Use `results[].highlights` or `results[].text` instead. Combined context string from search results.',
      deprecated: true,
    })
    .exactOptional(),
})

export type ContentsResponse = z.infer<typeof ContentsResponseSchema>

export const AnswerResponseSchema = z.strictObject({
  requestId: z.string().meta({ description: 'Unique identifier for the request.' }).exactOptional(),
  answer: z
    .xor([z.string(), z.record(z.string(), JsonValueSchema)])
    .meta({
      description:
        'The generated answer based on search results. Returns a string by default, or a structured object matching the provided outputSchema.',
    }),
  citations: z
    .array(
      z.strictObject({
        title: z.string().meta({ description: 'The title of the search result.' }),
        url: z.url().meta({ description: 'The URL of the search result.' }),
        publishedDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
          })
          .exactOptional(),
        author: z
          .union([z.string(), z.null()])
          .meta({ description: 'If available, the author of the content.' })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'The temporary ID for the document. Useful for the /contents endpoint.',
          })
          .exactOptional(),
        image: z
          .url()
          .meta({
            description: 'The URL of an image associated with the search result, if available.',
          })
          .exactOptional(),
        favicon: z
          .url()
          .meta({ description: "The URL of the favicon for the search result's domain." })
          .exactOptional(),
        text: z
          .string()
          .meta({
            description:
              'The full text content of each source. Only present when text contents are requested.',
          })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Search results used to generate the answer.' })
    .exactOptional(),
  costDollars: CostDollarsOutputSchema.exactOptional(),
})

export type AnswerResponse = z.infer<typeof AnswerResponseSchema>

export const FindSimilarResultSchema = z.strictObject({
  title: z.string().meta({ description: 'The title of the search result.' }),
  url: z.url().meta({ description: 'The URL of the search result.' }),
  publishedDate: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
    })
    .exactOptional(),
  author: z
    .union([z.string(), z.null()])
    .meta({ description: 'If available, the author of the content.' })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'The temporary ID for the document. Useful for the /contents endpoint.' })
    .exactOptional(),
  image: z
    .url()
    .meta({ description: 'The URL of an image associated with the search result, if available.' })
    .exactOptional(),
  favicon: z
    .url()
    .meta({ description: "The URL of the favicon for the search result's domain." })
    .exactOptional(),
  text: z
    .string()
    .meta({ description: 'The full content text of the search result.' })
    .exactOptional(),
  highlights: z
    .array(z.string())
    .meta({ description: 'Array of highlights extracted from the search result content.' })
    .exactOptional(),
  highlightScores: z
    .array(z.float32())
    .meta({ description: 'Array of cosine similarity scores for each highlighted snippet.' })
    .exactOptional(),
  summary: z.string().meta({ description: 'Summary of the webpage.' }).exactOptional(),
  subpages: z
    .array(
      z.strictObject({
        title: z.string().meta({ description: 'The title of the search result.' }),
        url: z.url().meta({ description: 'The URL of the search result.' }),
        publishedDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
          })
          .exactOptional(),
        author: z
          .union([z.string(), z.null()])
          .meta({ description: 'If available, the author of the content.' })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'The temporary ID for the document. Useful for the /contents endpoint.',
          })
          .exactOptional(),
        image: z
          .url()
          .meta({
            description: 'The URL of an image associated with the search result, if available.',
          })
          .exactOptional(),
        favicon: z
          .url()
          .meta({ description: "The URL of the favicon for the search result's domain." })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Array of subpages for the search result.' })
    .exactOptional(),
  entities: z
    .array(
      z.xor([
        z.intersection(SearchCompanyEntityOutputSchema, z.object({ type: z.literal('company') })),
        z.intersection(SearchPersonEntityOutputSchema, z.object({ type: z.literal('person') })),
        z.intersection(
          SearchPublicationEntityOutputSchema,
          z.object({ type: z.literal('publication') }),
        ),
      ]),
    )
    .meta({
      description:
        'Structured entity data for company, person, publication, or product search results. Returned for supported entity-backed categories and for product listing pages.',
    })
    .exactOptional(),
  extras: z
    .strictObject({
      links: z
        .array(z.string())
        .meta({ description: 'Array of links from the search result.' })
        .exactOptional(),
      imageLinks: z
        .array(z.string())
        .meta({ description: 'Array of image URLs from the search result.' })
        .exactOptional(),
      richImageLinks: z
        .array(
          z.strictObject({
            url: z.string().meta({ description: 'The URL of the image.' }),
            alt: z
              .string()
              .meta({ description: 'The alt text of the image, when the page provides one.' })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'Array of images with their alt text, in the order the images appear on the page.',
        })
        .exactOptional(),
      richLinks: z
        .array(
          z.strictObject({
            url: z.string().meta({ description: 'The URL of the link.' }),
            anchor: z
              .string()
              .meta({ description: 'The anchor text of the link, when the page provides one.' })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'Array of links with their anchor text, in the order they appear on the page.',
        })
        .exactOptional(),
      codeBlocks: z
        .array(
          z.strictObject({
            text: z.string().meta({ description: 'The contents of the code block.' }),
            source: z
              .string()
              .meta({ description: 'The language the code block is annotated with, if any.' }),
          }),
        )
        .meta({ description: 'Array of code blocks from the search result.' })
        .exactOptional(),
    })
    .meta({
      description:
        'Results from extras. Each field is returned only when requested via contents.extras.',
    })
    .exactOptional(),
  score: z
    .float32()
    .meta({
      description:
        'Similarity score between the source url and the result. Higher values mean more similar; the scale is not normalized, so compare scores only within a single response.',
    })
    .exactOptional(),
})

export type FindSimilarResult = z.infer<typeof FindSimilarResultSchema>

export const FindSimilarResponseSchema = z.strictObject({
  requestId: z.string().meta({ description: 'Unique identifier for the request.' }).exactOptional(),
  results: z
    .array(FindSimilarResultSchema)
    .meta({
      description: 'A list of search results containing title, URL, published date, and author.',
    })
    .exactOptional(),
  costDollars: CostDollarsOutputSchema.exactOptional(),
  searchTime: z
    .number()
    .meta({
      description:
        'Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency.',
    })
    .exactOptional(),
  context: z
    .string()
    .meta({
      description:
        'Deprecated. Use `results[].highlights` or `results[].text` instead. Combined context string from search results.',
      deprecated: true,
    })
    .exactOptional(),
})

export type FindSimilarResponse = z.infer<typeof FindSimilarResponseSchema>

export const SummaryWithMaxTokensOptionsOutputSchema = z.strictObject({
  query: z
    .union([
      z.string().meta({ description: 'Custom query for the LLM-generated summary.' }),
      z.null(),
    ])
    .exactOptional(),
  maxTokens: z
    .int()
    .min(1)
    .meta({
      description: 'Deprecated. Maximum tokens for the generated summary.',
      deprecated: true,
    })
    .exactOptional(),
})

export type SummaryWithMaxTokensOptionsOutput = z.infer<
  typeof SummaryWithMaxTokensOptionsOutputSchema
>

export const SearchMonitorContentsOutputSchema = z
  .strictObject({
    text: z
      .xor([
        z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, returns full page text with default settings. If false, disables text return.',
          }),
        z
          .strictObject({
            maxCharacters: z
              .union([
                z
                  .int()
                  .min(1)
                  .max(1000000)
                  .meta({
                    description:
                      'Maximum character limit for the full page text. Useful for controlling response size and API costs.',
                  }),
                z.null(),
              ])
              .exactOptional(),
            includeHtmlTags: z
              .union([
                z
                  .boolean()
                  .default(false)
                  .meta({
                    description:
                      'If true, include lightweight HTML tags in returned text instead of plain markdown-style text.',
                  }),
                z.null(),
              ])
              .exactOptional(),
            verbosity: z
              .union([
                z
                  .enum(['compact', 'standard', 'full'])
                  .default('compact')
                  .meta({
                    description:
                      'Controls text rendering verbosity. compact focuses on main content, standard includes more surrounding page context, and full requests the most complete rendered text. Some pages may produce identical standard and full output.',
                  }),
                z.null(),
              ])
              .exactOptional(),
            includeSections: z
              .union([
                z
                  .array(
                    z.enum([
                      'header',
                      'navigation',
                      'banner',
                      'body',
                      'sidebar',
                      'footer',
                      'metadata',
                    ]),
                  )
                  .meta({
                    description:
                      'Best-effort. Only include content classified into these semantic page sections. Section classification may be unavailable or incomplete for some pages; validate output if strict filtering is required.',
                  }),
                z.null(),
              ])
              .exactOptional(),
            excludeSections: z
              .union([
                z
                  .array(
                    z.enum([
                      'header',
                      'navigation',
                      'banner',
                      'body',
                      'sidebar',
                      'footer',
                      'metadata',
                    ]),
                  )
                  .meta({
                    description:
                      'Exclude content classified into these semantic page sections. Section classification is best-effort.',
                  }),
                z.null(),
              ])
              .exactOptional(),
          })
          .meta({
            description:
              'Advanced options for controlling text extraction. Use this when you need to limit text length or include HTML structure. Set `maxAgeHours: 0` to apply `includeHtmlTags`, `verbosity`, and section filters to freshly fetched content.',
          }),
      ])
      .meta({ description: 'Text extraction options for each result.' })
      .exactOptional(),
    highlights: z
      .xor([
        z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, returns highlights with default settings. If false, disables highlights.',
          }),
        z
          .strictObject({
            query: z
              .union([
                z
                  .string()
                  .meta({
                    description: 'Custom query that guides which highlights the LLM picks.',
                  }),
                z.null(),
              ])
              .exactOptional(),
            verbosity: z
              .union([
                z
                  .enum(['low', 'medium', 'high'])
                  .meta({
                    description:
                      'Preset highlight length: `low`, `medium`, and `high` allocate progressively larger token budgets for the returned highlights. With highlights.dynamic, the preset sets a single shared budget across the whole result set instead of a per-URL budget. Exact budgets are tuned by Exa and may change. Not compatible with maxCharacters or numSentences. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `verbosity` without it are rejected.',
                  }),
                z.null(),
              ])
              .exactOptional(),
            dynamic: z
              .union([
                z
                  .boolean()
                  .meta({
                    description:
                      'Enable Dynamic Highlights (research preview): considers all results together and allocates a single shared context budget across the result set instead of a per-document budget. Not compatible with maxCharacters. Beta: requires the `Exa-Beta: dynamic-highlights-2026-08-28` request header; requests setting `dynamic` without it are rejected.',
                  }),
                z.null(),
              ])
              .exactOptional(),
            maxCharacters: z
              .union([
                z
                  .int()
                  .min(1)
                  .max(1000000)
                  .meta({
                    description:
                      'Maximum number of characters to return for highlights. Controls the total length of highlight text returned per URL. Not compatible with highlights.dynamic.',
                  }),
                z.null(),
              ])
              .exactOptional(),
            numSentences: z
              .union([
                z
                  .int()
                  .min(1)
                  .meta({
                    description:
                      'Deprecated. Use `maxCharacters` instead. Currently mapped to a character budget of about 1333 characters per sentence. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
                    deprecated: true,
                  }),
                z.null(),
              ])
              .exactOptional(),
            highlightsPerUrl: z
              .union([
                z
                  .int()
                  .min(1)
                  .meta({
                    description:
                      'Deprecated. Currently ignored. Pass highlights: true for default highlights, or { query } to guide selection with your own query.',
                    deprecated: true,
                  }),
                z.null(),
              ])
              .exactOptional(),
          })
          .meta({
            description:
              'Advanced options for steering highlight extraction. Pass highlights: true for the highest-quality default; supply this object only when you need to guide selection with your own query.',
          }),
      ])
      .meta({ description: 'Text snippets the LLM identifies as most relevant from each page.' })
      .exactOptional(),
    summary: z
      .xor([z.boolean(), SummaryWithMaxTokensOptionsOutputSchema])
      .meta({
        description:
          'Return an LLM-generated summary. Pass `true` for defaults, or an object with `query`.',
      })
      .exactOptional(),
    extras: z
      .strictObject({
        links: z
          .union([
            z
              .int()
              .min(0)
              .max(1000)
              .default(0)
              .meta({ description: 'Number of URLs to return from each webpage.' }),
            z.null(),
          ])
          .exactOptional(),
        imageLinks: z
          .union([
            z
              .int()
              .min(0)
              .max(1000)
              .default(0)
              .meta({ description: 'Number of images to return for each result.' }),
            z.null(),
          ])
          .exactOptional(),
        richImageLinks: z
          .union([
            z
              .int()
              .min(0)
              .max(1000)
              .default(0)
              .meta({ description: 'Number of rich image links to return for each result.' }),
            z.null(),
          ])
          .exactOptional(),
        richLinks: z
          .union([
            z
              .int()
              .min(0)
              .max(1000)
              .default(0)
              .meta({
                description: 'Deprecated. Number of rich links to return for each result.',
                deprecated: true,
              }),
            z.null(),
          ])
          .exactOptional(),
        codeBlocks: z
          .union([
            z
              .int()
              .min(0)
              .max(1000)
              .default(0)
              .meta({
                description: 'Deprecated. Number of code blocks to return for each result.',
                deprecated: true,
              }),
            z.null(),
          ])
          .exactOptional(),
      })
      .meta({ description: 'Extra parameters to pass.' })
      .exactOptional(),
    livecrawl: z
      .xor([z.enum(['never', 'always', 'fallback', 'preferred']), z.literal('auto')])
      .meta({ description: 'Crawl strategy for fetching page content' })
      .exactOptional(),
    livecrawlTimeout: z
      .int()
      .gt(0)
      .max(90000)
      .default(10000)
      .meta({ description: 'The timeout for livecrawling in milliseconds.' })
      .exactOptional(),
    maxAgeHours: z
      .int()
      .min(-1)
      .max(720)
      .meta({
        description:
          'Maximum age of cached content, in hours, up to 720. Cached content younger than this is used, and older pages are fetched fresh. `0` always fetches fresh content and `-1` always uses the cache. When omitted, cached content is used when available and pages without it are fetched live.',
      })
      .exactOptional(),
    filterEmptyResults: z
      .boolean()
      .meta({ description: 'Filter out results with no content' })
      .exactOptional(),
    subpages: z
      .int()
      .min(0)
      .max(100)
      .default(0)
      .meta({
        description:
          'The number of subpages to crawl. The actual number crawled may be limited by system constraints.',
      })
      .exactOptional(),
    subpageTarget: z
      .xor([z.string().min(1).max(100), z.array(z.string().min(1).max(100)).min(0).max(100)])
      .meta({
        description:
          'Term to find specific subpages of search results. Can be a single string or an array of strings.',
      })
      .exactOptional(),
    context: z
      .xor([
        z
          .boolean()
          .meta({
            description:
              'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
            deprecated: true,
          }),
        z
          .strictObject({
            maxCharacters: z
              .int()
              .min(1)
              .max(1000000)
              .meta({ description: 'Maximum character limit for the context string.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
            deprecated: true,
          }),
      ])
      .meta({
        description:
          'Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Content extraction options applied to each search result. All fields are optional.',
  })

export type SearchMonitorContentsOutput = z.infer<typeof SearchMonitorContentsOutputSchema>

export const SearchMonitorSearchOutputSchema = z.strictObject({
  query: z.string().min(1).meta({ description: 'The query string for the search.' }),
  numResults: z
    .int()
    .min(1)
    .max(100)
    .default(10)
    .meta({
      description:
        'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
    })
    .exactOptional(),
  includeDomains: z
    .array(z.string())
    .meta({ description: 'Restrict search results to these domains.' })
    .exactOptional(),
  excludeDomains: z
    .array(z.string())
    .meta({ description: 'Exclude these domains from search results.' })
    .exactOptional(),
  contents: SearchMonitorContentsOutputSchema.exactOptional(),
})

export type SearchMonitorSearchOutput = z.infer<typeof SearchMonitorSearchOutputSchema>

export const SearchMonitorTriggerOutputSchema = z.strictObject({
  type: z
    .literal('interval')
    .default('interval')
    .meta({ description: 'The type of trigger. Currently only `interval` is supported.' }),
  period: z
    .string()
    .meta({
      description:
        'A duration string specifying how often the monitor runs (e.g., "1h", "6h", "1d", "7d"). Single-unit only. Minimum interval is 1 hour. The schedule is anchored to the monitor\'s creation time (e.g., a daily monitor created at 2:30 PM runs daily around 2:30 PM).',
    }),
})

export type SearchMonitorTriggerOutput = z.infer<typeof SearchMonitorTriggerOutputSchema>

export const OutputSchemaTextOutputSchema = z.strictObject({
  type: z.literal('text'),
  description: z.string().exactOptional(),
})

export type OutputSchemaTextOutput = z.infer<typeof OutputSchemaTextOutputSchema>

export const SearchMonitorOutputSchemaOutputSchema = z
  .union([
    z
      .xor([
        z.intersection(OutputSchemaTextOutputSchema, z.object({ type: z.literal('text') })),
        z.intersection(OutputSchemaObjectSchema, z.object({ type: z.literal('object') })),
      ])
      .meta({
        description:
          'JSON schema for synthesized output. Supported root types are "text" and "object". When provided, the response includes an output object whose content matches this schema. Works with every search type and adds about 2 seconds of synthesis latency on top of the selected search type. Object schemas are limited to 10 properties in total (nested and array items properties count toward the limit) and 2 levels of nesting, and every array must define items.',
      }),
    z.null(),
  ])
  .meta({
    description:
      'Controls the format of the run output. Defaults to `{ "type": "text" }` if not specified. When `type` is `"text"`, the output is a plain text summary. When `type` is `"object"`, the output is structured JSON. If no `properties` are specified with `"object"` type, a schema is inferred automatically; otherwise the output adheres to the provided schema.',
  })

export type SearchMonitorOutputSchemaOutput = z.infer<typeof SearchMonitorOutputSchemaOutputSchema>

export const SearchMonitorWebhookOutputSchema = z.strictObject({
  url: z
    .url()
    .meta({
      description:
        'The HTTPS URL to receive webhook events. Must not point to localhost or private IP ranges.',
    }),
  events: z
    .array(
      z.enum([
        'monitor.created',
        'monitor.updated',
        'monitor.deleted',
        'monitor.run.created',
        'monitor.run.completed',
      ]),
    )
    .meta({ description: 'Which events to subscribe to. Defaults to all events if not specified.' })
    .exactOptional(),
})

export type SearchMonitorWebhookOutput = z.infer<typeof SearchMonitorWebhookOutputSchema>

export const CreateSearchMonitorResponseSchema = z.strictObject({
  id: z.string().meta({ description: 'The unique identifier for the monitor' }),
  name: z.union([z.string(), z.null()]).meta({ description: 'An optional display name' }),
  status: z
    .enum(['active', 'paused', 'disabled'])
    .meta({
      description:
        'The status of the monitor. `active` monitors run on schedule and can be triggered manually. `paused` monitors can only be triggered manually. `disabled` monitors are auto-disabled after 10 consecutive authentication failures.',
    }),
  search: SearchMonitorSearchOutputSchema,
  trigger: z
    .union([SearchMonitorTriggerOutputSchema, z.null()])
    .meta({
      description: 'The interval-based schedule for automatic runs. Null if no schedule is set.',
    }),
  outputSchema: SearchMonitorOutputSchemaOutputSchema,
  metadata: z
    .union([
      z
        .record(z.string(), z.string())
        .meta({ description: 'Caller-provided key-value metadata for your own tracking.' }),
      z.null(),
    ])
    .meta({
      description:
        'Optional key-value metadata for your own tracking. Echoed back in webhook deliveries so you can route updates to systems like Slack.',
    }),
  webhook: SearchMonitorWebhookOutputSchema,
  nextRunAt: z
    .union([z.iso.datetime({ offset: true }), z.null()])
    .meta({ description: 'When the next scheduled run will occur. Null if no trigger is set.' }),
  createdAt: z.iso.datetime({ offset: true }).meta({ description: 'When the monitor was created' }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the monitor was last updated' }),
  webhookSecret: z
    .string()
    .meta({
      description:
        'The secret used to verify webhook signatures. This is only returned once at creation time. Store it securely.',
    }),
})

export type CreateSearchMonitorResponse = z.infer<typeof CreateSearchMonitorResponseSchema>

export const SearchMonitorSchema = z.strictObject({
  id: z.string().meta({ description: 'The unique identifier for the monitor' }),
  name: z.union([z.string(), z.null()]).meta({ description: 'An optional display name' }),
  status: z
    .enum(['active', 'paused', 'disabled'])
    .meta({
      description:
        'The status of the monitor. `active` monitors run on schedule and can be triggered manually. `paused` monitors can only be triggered manually. `disabled` monitors are auto-disabled after 10 consecutive authentication failures.',
    }),
  search: SearchMonitorSearchOutputSchema,
  trigger: z
    .union([SearchMonitorTriggerOutputSchema, z.null()])
    .meta({
      description: 'The interval-based schedule for automatic runs. Null if no schedule is set.',
    }),
  outputSchema: SearchMonitorOutputSchemaOutputSchema,
  metadata: z
    .union([
      z
        .record(z.string(), z.string())
        .meta({ description: 'Caller-provided key-value metadata for your own tracking.' }),
      z.null(),
    ])
    .meta({
      description:
        'Optional key-value metadata for your own tracking. Echoed back in webhook deliveries so you can route updates to systems like Slack.',
    }),
  webhook: SearchMonitorWebhookOutputSchema,
  nextRunAt: z
    .union([z.iso.datetime({ offset: true }), z.null()])
    .meta({ description: 'When the next scheduled run will occur. Null if no trigger is set.' }),
  createdAt: z.iso.datetime({ offset: true }).meta({ description: 'When the monitor was created' }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the monitor was last updated' }),
})

export type SearchMonitor = z.infer<typeof SearchMonitorSchema>

export const ListSearchMonitorsResponseSchema = z.strictObject({
  data: z.array(SearchMonitorSchema).meta({ description: 'The list of monitors' }),
  hasMore: z.boolean().meta({ description: 'Whether there are more results' }),
  nextCursor: z
    .union([z.string(), z.null()])
    .meta({ description: 'Cursor for the next page' })
    .exactOptional(),
})

export type ListSearchMonitorsResponse = z.infer<typeof ListSearchMonitorsResponseSchema>

export const BatchMonitorsResponseSchema = z.strictObject({
  action: z
    .enum(['delete', 'pause', 'unpause'])
    .meta({ description: 'The action that was performed' }),
  affected: z.int().meta({ description: 'The number of monitors affected by the action' }),
  ids: z.array(z.string()).meta({ description: 'The IDs of the monitors that were affected' }),
  dry_run: z.boolean().meta({ description: 'Whether this was a dry run' }),
  has_more: z
    .boolean()
    .meta({
      description:
        'Whether there are more monitors matching the filter. If `true`, repeat the request to process the next batch.',
    }),
})

export type BatchMonitorsResponse = z.infer<typeof BatchMonitorsResponseSchema>

export const TriggerSearchMonitorResponseSchema = z.strictObject({
  triggered: z.boolean().meta({ description: 'Whether the monitor was successfully triggered' }),
})

export type TriggerSearchMonitorResponse = z.infer<typeof TriggerSearchMonitorResponseSchema>

export const SearchMonitorRunOutputSchema = z.strictObject({
  results: z
    .union([z.array(z.record(z.string(), JsonValueSchema)), z.null()])
    .meta({ description: 'The search results' })
    .exactOptional(),
  content: z
    .xor([JsonValueSchema, z.null()])
    .meta({
      description:
        'Synthesized content from the search results. Shape depends on `outputSchema.type`.',
    })
    .exactOptional(),
  grounding: z
    .union([
      z.array(
        z.strictObject({
          field: z.string().meta({ description: 'The output field this citation applies to' }),
          citations: z.array(
            z.strictObject({
              url: z.url().meta({ description: 'Source URL.' }),
              title: z.string().meta({ description: 'Source title.' }),
            }),
          ),
          confidence: z
            .enum(['low', 'medium', 'high'])
            .meta({ description: 'Model-reported reliability for this field.' }),
        }),
      ),
      z.null(),
    ])
    .meta({ description: 'Field-level citations with confidence levels' })
    .exactOptional(),
})

export type SearchMonitorRunOutput = z.infer<typeof SearchMonitorRunOutputSchema>

export const SearchMonitorRunSchema = z.strictObject({
  id: z.string().meta({ description: 'The unique identifier for the run' }),
  monitorId: z.string().meta({ description: 'The monitor this run belongs to' }),
  status: z
    .enum(['pending', 'running', 'completed', 'failed', 'cancelled'])
    .meta({ description: 'The status of the run' }),
  output: z
    .union([SearchMonitorRunOutputSchema, z.null()])
    .meta({ description: 'The output of the run. Null until the run completes.' }),
  failReason: z
    .union([
      z.enum([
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
      z.null(),
    ])
    .meta({
      description:
        'The reason the run failed. Null unless status is `failed`. `source_not_available` means the search requested a domain Exa cannot return (remove it from the search), and `forbidden` means the request was otherwise not permitted.',
    }),
  startedAt: z
    .union([z.iso.datetime({ offset: true }), z.null()])
    .meta({ description: 'When the run started executing' }),
  completedAt: z
    .union([z.iso.datetime({ offset: true }), z.null()])
    .meta({ description: 'When the run completed successfully' }),
  failedAt: z
    .union([z.iso.datetime({ offset: true }), z.null()])
    .meta({ description: 'When the run failed' }),
  cancelledAt: z
    .union([z.iso.datetime({ offset: true }), z.null()])
    .meta({ description: 'When the run was cancelled' }),
  durationMs: z
    .union([z.int(), z.null()])
    .meta({ description: 'Total execution time in milliseconds' }),
  createdAt: z.iso.datetime({ offset: true }).meta({ description: 'When the run was created' }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the run was last updated' }),
})

export type SearchMonitorRun = z.infer<typeof SearchMonitorRunSchema>

export const ListSearchMonitorRunsResponseSchema = z.strictObject({
  data: z.array(SearchMonitorRunSchema).meta({ description: 'The list of runs' }),
  hasMore: z.boolean().meta({ description: 'Whether there are more results' }),
  nextCursor: z
    .union([z.string(), z.null()])
    .meta({ description: 'Cursor for the next page' })
    .exactOptional(),
})

export type ListSearchMonitorRunsResponse = z.infer<typeof ListSearchMonitorRunsResponseSchema>

export const AgentRunStatusSchema = z.enum([
  'queued',
  'running',
  'completed',
  'failed',
  'cancelled',
])

export type AgentRunStatus = z.infer<typeof AgentRunStatusSchema>

export const AgentStopReasonSchema = z.union([
  z.literal('schema_satisfied').meta({ description: 'The agent finished the task.' }),
  z.literal('budget_reached').meta({ description: 'The run reached `budget.maxCostDollars`.' }),
  z
    .literal('time_limit_reached')
    .meta({ description: 'The run reached `budget.maxDurationSeconds`.' }),
  z
    .literal('iteration_limit_reached')
    .meta({ description: 'The run reached its maximum number of agent steps.' }),
  z
    .literal('token_limit_reached')
    .meta({ description: 'The run reached its limit on model tokens.' }),
  z.literal('stopped').meta({ description: 'You stopped the run.' }),
  z.literal('error').meta({ description: 'The run failed.' }),
  z.literal('cancelled').meta({ description: 'The run was cancelled.' }),
  z.string(),
])

export type AgentStopReason = z.infer<typeof AgentStopReasonSchema>

export const AgentDataSourceOutputSchema = z.strictObject({
  provider: AgentDataSourceProviderSchema.meta({
    description:
      'Exa Connect data provider to enable for the run. All provider tools are available by default.',
  }),
})

export type AgentDataSourceOutput = z.infer<typeof AgentDataSourceOutputSchema>

export const AgentBudgetOutputSchema = z
  .strictObject({
    maxCostDollars: z
      .number()
      .meta({
        description:
          'Maximum amount this run can spend in US dollars. Accepts $1–$100 and applies only to `auto` and `ultra`; when omitted, the default cap is $5 for `auto` and $20 for `ultra`.',
      })
      .exactOptional(),
    maxDurationSeconds: z
      .int()
      .meta({
        description:
          'Soft wall-clock ceiling for the run in seconds. Accepts 300–10,800 (5 minutes to 3 hours) and applies only to `ultra`. As the run approaches the limit, the agent stops starting new work and returns what it has found with `stopReason: "time_limit_reached"`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Optional per-run spending and duration limits for the metered `auto` and `ultra` efforts. Runs that finish early may cost less than the limit.',
  })

export type AgentBudgetOutput = z.infer<typeof AgentBudgetOutputSchema>

export const AgentRunRequestSchema = z
  .looseObject({
    query: z
      .string()
      .min(1)
      .meta({ description: 'Natural-language question or instructions for the request.' })
      .exactOptional(),
    systemPrompt: z
      .string()
      .meta({
        description:
          'Additional instructions that guide generated output or agent behavior. Use this for source preferences, novelty constraints, duplication constraints, or other behavior guidance.',
      })
      .exactOptional(),
    effort: AgentEffortSchema.exactOptional(),
    input: z
      .strictObject({
        data: z
          .array(
            z.record(z.string(), JsonValueSchema).meta({ description: 'A JSON object record.' }),
          )
          .meta({ description: 'Records the agent should process or enrich.' })
          .exactOptional(),
        exclusion: z
          .array(
            z.record(z.string(), JsonValueSchema).meta({ description: 'A JSON object record.' }),
          )
          .meta({ description: 'Records or entities the agent should avoid returning.' })
          .exactOptional(),
      })
      .exactOptional(),
    outputSchema: z
      .union([
        z
          .record(z.string(), JsonValueSchema)
          .meta({
            description:
              'JSON Schema for validated structured output in `output.structured`. Fields unsupported by evidence may be returned as `null`. Supports draft-07, 2019-09, and 2020-12 via `$schema`.',
          }),
        z.null(),
      ])
      .exactOptional(),
    previousRunId: AgentRunIdSchema.exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({ description: 'Caller-provided key-value metadata for your own tracking.' })
      .exactOptional(),
    dataSources: z
      .array(AgentDataSourceOutputSchema)
      .meta({ description: 'Exa Connect data providers configured for the run.' })
      .exactOptional(),
    budget: AgentBudgetOutputSchema.exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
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
        ].includes(key) || JsonValueSchema.safeParse(value).success,
    ),
  )
  .meta({ description: 'Canonicalized request fields stored with the run.' })

export type AgentRunRequest = z.infer<typeof AgentRunRequestSchema>

export const AgentCitationSchema = z.strictObject({
  url: z.url().meta({ description: 'Source URL.' }),
  title: z.string().meta({ description: 'Source title.' }).exactOptional(),
})

export type AgentCitation = z.infer<typeof AgentCitationSchema>

export const AgentGroundingSchema = z.strictObject({
  field: z.string().meta({ description: 'Output field the citations support.' }),
  citations: z.array(AgentCitationSchema),
  confidence: z
    .union([
      z
        .enum(['low', 'medium', 'high'])
        .meta({ description: 'Model-reported reliability for this field.' }),
      z.null(),
    ])
    .exactOptional(),
})

export type AgentGrounding = z.infer<typeof AgentGroundingSchema>

export const AgentRunOutputSchema = z.strictObject({
  text: z.string().meta({ description: 'Natural-language answer or summary.' }),
  structured: z
    .union([JsonValueSchema, z.null()])
    .meta({
      description:
        'JSON shaped by `outputSchema`; fields unsupported by evidence may be `null`. `null` when no schema was provided.',
    }),
  grounding: z
    .array(AgentGroundingSchema)
    .meta({ description: 'Field-level citations emitted by the run.' }),
})

export type AgentRunOutput = z.infer<typeof AgentRunOutputSchema>

export const AgentDataSourceUsageSchema = z
  .record(z.string(), z.int().min(0))
  .meta({
    description:
      'Per-provider tool call counts for Exa Connect data sources used during the run. Keys are provider names (e.g. `fiber`, `similarweb`). Only providers with non-zero usage are included.',
  })

export type AgentDataSourceUsage = z.infer<typeof AgentDataSourceUsageSchema>

export const AgentUsageSchema = z
  .strictObject({
    agentComputeUnits: z.number().min(0),
    searches: z.number().min(0),
    emails: z.number().min(0),
    phoneNumbers: z.number().min(0),
    dataSources: AgentDataSourceUsageSchema.exactOptional(),
  })
  .meta({
    description:
      "Billed usage for the run. When an `auto` or `ultra` run's metered cost exceeds `budget.maxCostDollars`, the run is billed the budget and each quantity except `dataSources` is scaled down in proportion, so quantities can be fractional.",
  })

export type AgentUsage = z.infer<typeof AgentUsageSchema>

export const AgentDataSourceCostSchema = z
  .record(z.string(), z.number().min(0))
  .meta({
    description:
      'Per-provider cost in dollars for Exa Connect data sources used during the run. Keys are provider names (e.g. `fiber`, `similarweb`). Only providers with non-zero usage are included.',
  })

export type AgentDataSourceCost = z.infer<typeof AgentDataSourceCostSchema>

export const AgentCostDollarsSchema = z.strictObject({
  total: z.number().min(0),
  agentCompute: z.number().min(0),
  search: z.number().min(0),
  emails: z.number().min(0),
  phoneNumbers: z.number().min(0),
  dataSources: AgentDataSourceCostSchema.exactOptional(),
})

export type AgentCostDollars = z.infer<typeof AgentCostDollarsSchema>

export const AgentRunSchema = z.strictObject({
  id: AgentRunIdSchema,
  object: z.literal('agent_run'),
  status: AgentRunStatusSchema,
  stopReason: z
    .union([AgentStopReasonSchema, z.null()])
    .meta({
      description:
        'Why the run stopped. `null` while the run is queued or running. Every reason except `error` and `cancelled` means the run completed and returned what it found. Clients should accept values not listed here.',
    }),
  createdAt: z.iso.datetime({ offset: true }).meta({ description: 'When the run was created' }),
  completedAt: z.union([z.iso.datetime({ offset: true }), z.null()]),
  request: z.union([AgentRunRequestSchema, z.null()]),
  output: AgentRunOutputSchema,
  usage: AgentUsageSchema,
  costDollars: AgentCostDollarsSchema,
})

export type AgentRun = z.infer<typeof AgentRunSchema>

export const AgentErrorSchema = z
  .looseObject({
    type: z.enum([
      'INVALID_REQUEST',
      'AUTHENTICATION_ERROR',
      'RATE_LIMIT_ERROR',
      'NOT_FOUND',
      'SERVER_ERROR',
    ]),
    code: z.enum([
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
    message: z.string(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['type', 'code', 'message'].includes(key) || JsonValueSchema.safeParse(value).success,
    ),
  )

export type AgentError = z.infer<typeof AgentErrorSchema>

export const AgentErrorResponseSchema = z.strictObject({ error: AgentErrorSchema })

export type AgentErrorResponse = z.infer<typeof AgentErrorResponseSchema>

export const AgentRunListSchema = z.strictObject({
  object: z.literal('list'),
  data: z.array(AgentRunSchema),
  hasMore: z.boolean().meta({ description: 'Whether there are more results' }),
  nextCursor: z.union([AgentRunIdSchema, z.null()]),
})

export type AgentRunList = z.infer<typeof AgentRunListSchema>

export const DeleteAgentRunResponseSchema = z.strictObject({
  id: AgentRunIdSchema,
  object: z.literal('agent_run.deleted'),
  deleted: z.literal(true),
})

export type DeleteAgentRunResponse = z.infer<typeof DeleteAgentRunResponseSchema>

export const AgentRunEventSchema = z.strictObject({
  id: z.string().meta({ description: 'Event ID within the run.' }),
  event: z.enum([
    'agent_run.created',
    'agent_run.started',
    'agent_run.completed',
    'agent_run.failed',
    'agent_run.cancelled',
  ]),
  data: JsonValueSchema,
  createdAt: z.iso.datetime({ offset: true }).meta({ description: 'When the event was created' }),
})

export type AgentRunEvent = z.infer<typeof AgentRunEventSchema>

export const AgentRunEventListSchema = z.strictObject({
  object: z.literal('list'),
  data: z.array(AgentRunEventSchema),
  hasMore: z.boolean().meta({ description: 'Whether there are more results' }),
  nextCursor: z.union([z.string(), z.null()]),
})

export type AgentRunEventList = z.infer<typeof AgentRunEventListSchema>

export const BatchStatusSchema = z
  .enum(['in_progress', 'completed', 'cancelling', 'cancelled', 'expired'])
  .meta({ description: 'Lifecycle status of the batch.' })

export type BatchStatus = z.infer<typeof BatchStatusSchema>

export const BatchRequestCountsSchema = z.strictObject({
  total: z.int().min(0).meta({ description: 'Total requests in the batch.' }),
  completed: z.int().min(0).meta({ description: 'Requests that have completed successfully.' }),
  failed: z.int().min(0).meta({ description: 'Requests that have failed.' }),
})

export type BatchRequestCounts = z.infer<typeof BatchRequestCountsSchema>

export const BatchSchema = z.strictObject({
  id: z
    .string()
    .meta({ description: 'Batch ID. New batch IDs are returned with the `batch_` prefix.' }),
  object: z.literal('batch').meta({ description: 'The object type, always `batch`.' }),
  status: BatchStatusSchema,
  requestCounts: BatchRequestCountsSchema,
  createdAt: z.iso.datetime({ offset: true }).meta({ description: 'When the batch was created.' }),
  expiresAt: z
    .union([z.iso.datetime({ offset: true }), z.null()])
    .meta({ description: 'When the batch expires, or `null` if it does not expire.' }),
  endedAt: z
    .union([z.iso.datetime({ offset: true }), z.null()])
    .meta({
      description: 'When the batch reached a terminal status, or `null` while it is still running.',
    }),
  resultsUrl: z
    .union([z.string(), z.null()])
    .meta({
      description:
        'Short-lived download URL for the batch results file (JSONL), or `null` until the batch completes. Fetch it directly, without an API key. Retrieve the batch again for a fresh URL after it expires.',
    }),
  metadata: z
    .record(z.string(), z.string())
    .meta({ description: 'Caller-provided key-value metadata for your own tracking.' }),
})

export type Batch = z.infer<typeof BatchSchema>

export const BatchListSchema = z.strictObject({
  object: z.literal('list').meta({ description: 'The object type, always `list`.' }),
  data: z.array(BatchSchema).meta({ description: 'The page of batches, newest first.' }),
  hasMore: z.boolean().meta({ description: 'Whether there are more results' }),
  nextCursor: z.union([z.string(), z.null()]).meta({ description: 'Cursor for the next page' }),
})

export type BatchList = z.infer<typeof BatchListSchema>

export const DeletedBatchSchema = z.strictObject({
  id: z.string().meta({ description: 'ID of the deleted batch.' }),
  object: z
    .literal('batch.deleted')
    .meta({ description: 'The object type, always `batch.deleted`.' }),
  deleted: z.literal(true).meta({ description: 'Always `true` for a successful delete.' }),
})

export type DeletedBatch = z.infer<typeof DeletedBatchSchema>

export const WebsetsTeamInfoSchema = z.strictObject({
  object: z.literal('team').meta({ description: 'The object type, always `"team"`.' }),
  id: z.string().meta({ description: 'Unique identifier for the team.' }),
  name: z.string().meta({ description: 'Name of the team.' }),
  concurrency: z
    .strictObject({
      active: z.int().meta({ description: 'Number of requests currently being processed.' }),
      queued: z.int().meta({ description: 'Number of requests currently queued.' }),
    })
    .meta({ description: 'Current concurrency usage.' }),
  limits: z
    .strictObject({
      maxConcurrent: z
        .union([z.int(), z.null()])
        .meta({
          description: 'Maximum number of concurrent requests allowed. Null means unlimited.',
        }),
      maxQueued: z
        .union([z.int(), z.null()])
        .meta({ description: 'Maximum number of queued requests allowed. Null means unlimited.' }),
    })
    .meta({ description: 'Concurrency limits for the team.' }),
})

export type WebsetsTeamInfo = z.infer<typeof WebsetsTeamInfoSchema>

export const AnswerStreamCitationsChunkOutputSchema = z.strictObject({
  citations: z
    .array(
      z.strictObject({
        title: z.string().meta({ description: 'The title of the search result.' }),
        url: z.url().meta({ description: 'The URL of the search result.' }),
        publishedDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'An estimate of the creation date, from parsing HTML content. Format is YYYY-MM-DD.',
          })
          .exactOptional(),
        author: z
          .union([z.string(), z.null()])
          .meta({ description: 'If available, the author of the content.' })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'The temporary ID for the document. Useful for the /contents endpoint.',
          })
          .exactOptional(),
        image: z
          .url()
          .meta({
            description: 'The URL of an image associated with the search result, if available.',
          })
          .exactOptional(),
        favicon: z
          .url()
          .meta({ description: "The URL of the favicon for the search result's domain." })
          .exactOptional(),
        text: z
          .string()
          .meta({
            description:
              'The full text content of each source. Only present when text contents are requested.',
          })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Search results cited by the final streamed answer.' }),
})

export type AnswerStreamCitationsChunkOutput = z.infer<
  typeof AnswerStreamCitationsChunkOutputSchema
>

export const AnswerStreamCostChunkOutputSchema = z.strictObject({
  costDollars: CostDollarsOutputSchema,
  requestId: z.string().meta({ description: 'Unique identifier for the request.' }).exactOptional(),
})

export type AnswerStreamCostChunkOutput = z.infer<typeof AnswerStreamCostChunkOutputSchema>

export const AnswerStreamErrorChunkOutputSchema = z.strictObject({
  tag: z.literal('ERROR'),
  payload: z.strictObject({
    error: z.strictObject({ code: z.int(), message: z.string() }),
    requestId: z
      .string()
      .meta({ description: 'Unique identifier for the request.' })
      .exactOptional(),
  }),
})

export type AnswerStreamErrorChunkOutput = z.infer<typeof AnswerStreamErrorChunkOutputSchema>

export const AnswerStreamChunkSchema = z
  .xor([
    AnswerStreamTextDeltaChunkSchema,
    AnswerStreamCitationsChunkOutputSchema,
    AnswerStreamCostChunkOutputSchema,
    AnswerStreamErrorChunkOutputSchema,
  ])
  .meta({
    description:
      'Schema for each JSON payload emitted in an `/answer` server-sent event stream. Each event is emitted as `data: <json>`.',
  })

export type AnswerStreamChunk = z.infer<typeof AnswerStreamChunkSchema>

export const SearchStreamTextDeltaChunkOutputSchema = z.strictObject({
  requestId: z.string().meta({ description: 'Unique identifier for the request.' }).exactOptional(),
  type: z.literal('text-delta'),
  delta: z.string(),
  choices: z
    .array(
      z.strictObject({
        index: z.int().min(0),
        delta: z.strictObject({
          role: z.literal('assistant').exactOptional(),
          content: z.string().exactOptional(),
          citations: z
            .array(
              z.strictObject({
                url: z.url().meta({ description: 'Source URL.' }),
                title: z.string().meta({ description: 'Source title.' }),
                id: z.string(),
              }),
            )
            .exactOptional(),
        }),
        finish_reason: z.xor([z.literal('stop'), z.null()]),
      }),
    )
    .exactOptional(),
})

export type SearchStreamTextDeltaChunkOutput = z.infer<
  typeof SearchStreamTextDeltaChunkOutputSchema
>

export const SearchStreamGroundingChunkOutputSchema = z.strictObject({
  requestId: z.string().meta({ description: 'Unique identifier for the request.' }).exactOptional(),
  type: z.literal('grounding'),
  grounding: z
    .array(
      z.strictObject({
        field: z
          .string()
          .meta({
            description:
              'Field path in output.content, for example content or companies[0].funding.',
          }),
        citations: z
          .array(
            z.strictObject({
              url: z.url().meta({ description: 'Source URL.' }),
              title: z.string().meta({ description: 'Source title.' }),
            }),
          )
          .meta({ description: 'Sources supporting this output field.' }),
        confidence: z
          .enum(['low', 'medium', 'high'])
          .meta({ description: 'Model-reported reliability for this field.' }),
      }),
    )
    .meta({ description: 'Field-level grounding for synthesized output.' }),
  citations: z
    .array(
      z.strictObject({
        url: z.url().meta({ description: 'Source URL.' }),
        title: z.string().meta({ description: 'Source title.' }),
        id: z.string(),
      }),
    )
    .exactOptional(),
  choices: z
    .array(
      z.strictObject({
        index: z.int().min(0),
        delta: z.strictObject({
          role: z.literal('assistant').exactOptional(),
          content: z.string().exactOptional(),
          citations: z
            .array(
              z.strictObject({
                url: z.url().meta({ description: 'Source URL.' }),
                title: z.string().meta({ description: 'Source title.' }),
                id: z.string(),
              }),
            )
            .exactOptional(),
        }),
        finish_reason: z.xor([z.literal('stop'), z.null()]),
      }),
    )
    .exactOptional(),
})

export type SearchStreamGroundingChunkOutput = z.infer<
  typeof SearchStreamGroundingChunkOutputSchema
>

export const SearchStreamResultsChunkOutputSchema = z.strictObject({
  requestId: z.string().meta({ description: 'Unique identifier for the request.' }).exactOptional(),
  type: z.literal('results'),
  results: z.array(SearchResultOutputSchema),
  warnings: z
    .array(SearchWarningOutputSchema)
    .meta({
      description:
        'Warnings about the request, such as a field that has no effect. Log them; do not pass them to a model. Omitted when there are none.',
    })
    .exactOptional(),
  notices: z
    .array(SearchNoticeOutputSchema)
    .meta({
      description:
        'Notices about how the results were produced. Pass them to your model with the results. Omitted when there are none.',
    })
    .exactOptional(),
})

export type SearchStreamResultsChunkOutput = z.infer<typeof SearchStreamResultsChunkOutputSchema>

export const SearchStreamResetChunkOutputSchema = z.strictObject({
  requestId: z.string().meta({ description: 'Unique identifier for the request.' }).exactOptional(),
  type: z.literal('stream-reset'),
  streamReset: z.literal(true),
})

export type SearchStreamResetChunkOutput = z.infer<typeof SearchStreamResetChunkOutputSchema>

export const SearchStreamDoneChunkOutputSchema = z.strictObject({
  requestId: z.string().meta({ description: 'Unique identifier for the request.' }).exactOptional(),
  type: z.literal('done'),
  output: z.union([SearchSynthesisOutputOutputSchema, z.null()]),
  searchTime: z
    .number()
    .meta({
      description:
        'Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency.',
    }),
  costDollars: CostDollarsOutputSchema.exactOptional(),
  choices: z
    .array(
      z.strictObject({
        index: z.int().min(0),
        delta: z.strictObject({
          role: z.literal('assistant').exactOptional(),
          content: z.string().exactOptional(),
          citations: z
            .array(
              z.strictObject({
                url: z.url().meta({ description: 'Source URL.' }),
                title: z.string().meta({ description: 'Source title.' }),
                id: z.string(),
              }),
            )
            .exactOptional(),
        }),
        finish_reason: z.xor([z.literal('stop'), z.null()]),
      }),
    )
    .exactOptional(),
})

export type SearchStreamDoneChunkOutput = z.infer<typeof SearchStreamDoneChunkOutputSchema>

export const SearchStreamErrorChunkOutputSchema = z.strictObject({
  requestId: z.string().meta({ description: 'Unique identifier for the request.' }).exactOptional(),
  type: z.literal('error'),
  error: z.strictObject({ message: z.string() }),
})

export type SearchStreamErrorChunkOutput = z.infer<typeof SearchStreamErrorChunkOutputSchema>

export const SearchStreamChunkSchema = z
  .xor([
    z.intersection(
      SearchStreamTextDeltaChunkOutputSchema,
      z.object({ type: z.literal('text-delta') }),
    ),
    z.intersection(
      SearchStreamGroundingChunkOutputSchema,
      z.object({ type: z.literal('grounding') }),
    ),
    z.intersection(SearchStreamResultsChunkOutputSchema, z.object({ type: z.literal('results') })),
    z.intersection(
      SearchStreamResetChunkOutputSchema,
      z.object({ type: z.literal('stream-reset') }),
    ),
    z.intersection(SearchStreamDoneChunkOutputSchema, z.object({ type: z.literal('done') })),
    z.intersection(SearchStreamErrorChunkOutputSchema, z.object({ type: z.literal('error') })),
  ])
  .meta({
    description:
      'Schema for each JSON payload emitted in a `/search` server-sent event stream. Each event is emitted as `data: <json>` and the stream terminates with `data: [DONE]`, which is not represented by this JSON schema.',
  })

export type SearchStreamChunk = z.infer<typeof SearchStreamChunkSchema>

export const CompanyEntitySchema = z.object({ type: z.literal('company').default('company') })

export type CompanyEntity = z.infer<typeof CompanyEntitySchema>

export const PersonEntitySchema = z.object({ type: z.literal('person').default('person') })

export type PersonEntity = z.infer<typeof PersonEntitySchema>

export const ArticleEntitySchema = z.object({ type: z.literal('article').default('article') })

export type ArticleEntity = z.infer<typeof ArticleEntitySchema>

export const ResearchPaperEntitySchema = z.object({
  type: z.literal('research_paper').default('research_paper'),
})

export type ResearchPaperEntity = z.infer<typeof ResearchPaperEntitySchema>

export const CustomEntitySchema = z.object({
  description: z.string().min(2).max(200),
  type: z.literal('custom').default('custom'),
})

export type CustomEntity = z.infer<typeof CustomEntitySchema>

export const EntitySchema = z.xor([
  CompanyEntitySchema,
  PersonEntitySchema,
  ArticleEntitySchema,
  ResearchPaperEntitySchema,
  CustomEntitySchema,
])

export type Entity = z.infer<typeof EntitySchema>

export const CreateCriterionParametersSchema = z.object({
  description: z
    .string()
    .min(1)
    .max(1000)
    .meta({ description: 'The description of the criterion' }),
})

export type CreateCriterionParameters = z.infer<typeof CreateCriterionParametersSchema>

export const WebsetEnrichmentFormatSchema = z.enum([
  'text',
  'date',
  'number',
  'options',
  'email',
  'phone',
  'url',
])

export type WebsetEnrichmentFormat = z.infer<typeof WebsetEnrichmentFormatSchema>

export const CreateEnrichmentParametersSchema = z.object({
  description: z
    .string()
    .min(1)
    .max(5000)
    .meta({
      description:
        'Provide a description of the enrichment task you want to perform to each Webset Item.',
    }),
  format: WebsetEnrichmentFormatSchema.meta({
    description:
      'Format of the enrichment response.\n\nWe automatically select the best format based on the description. If you want to explicitly specify the format, you can do so here.',
  }).exactOptional(),
  options: z
    .array(z.object({ label: z.string().meta({ description: 'The label of the option' }) }))
    .min(1)
    .max(150)
    .meta({
      description:
        'When the format is options, the different options for the enrichment agent to choose from.',
    })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string().max(1000))
    .meta({ description: 'Set of key-value pairs you want to associate with this object.' })
    .exactOptional(),
})

export type CreateEnrichmentParameters = z.infer<typeof CreateEnrichmentParametersSchema>

export const CreateWebsetParametersSchema = z
  .object({
    title: z
      .string()
      .min(1)
      .nullable()
      .meta({
        description:
          'Optional name that appears anywhere the Webset is displayed. Leave empty to have Exa generate one automatically.',
        examples: ['Leading climate tech startups'],
      })
      .exactOptional(),
    search: z
      .object({
        query: z
          .string()
          .min(1)
          .max(5000)
          .meta({
            description:
              'Natural language search query describing what you are looking for.\n\nBe specific and descriptive about your requirements, characteristics, and any constraints that help narrow down the results.\n\nAny URLs provided will be crawled and used as additional context for the search.',
            examples: [
              'Marketing agencies based in the US, that focus on consumer products.',
              'AI startups in Europe that raised Series A funding in 2024',
              'SaaS companies with 50-200 employees in the fintech space',
            ],
          }),
        count: z
          .number()
          .min(1)
          .default(10)
          .meta({
            description:
              'Number of Items the Webset will attempt to find.\n\nThe actual number of Items found may be less than this number depending on the search complexity.',
          })
          .exactOptional(),
        entity: EntitySchema.meta({
          description:
            'Entity the Webset returns results for. Detected from the query when omitted.',
        }).exactOptional(),
        criteria: z
          .array(CreateCriterionParametersSchema)
          .min(1)
          .max(5)
          .meta({
            description:
              'Criteria every Item is evaluated against. Generated from the query when omitted.',
          })
          .exactOptional(),
        maxPeoplePerCompany: z
          .int()
          .min(1)
          .meta({
            description:
              'Optional soft cap for people searches. When set, the search will try to include at most this many matching people from the same current employer company.',
          })
          .exactOptional(),
        recall: z
          .boolean()
          .meta({
            description:
              "Whether to estimate how many relevant results exist for this search. The estimate is returned in the search's `recall` field.",
          })
          .exactOptional(),
        exclude: z
          .array(
            z.object({
              source: z.enum(['import', 'webset']),
              id: z.string().min(1).meta({ description: 'The ID of the source to exclude.' }),
            }),
          )
          .meta({
            description: "Imports or Websets whose items are left out of this search's results.",
          })
          .exactOptional(),
        scope: z
          .array(
            z.object({
              source: z.enum(['import', 'webset']),
              id: z.string().min(1).meta({ description: 'The ID of the source to search.' }),
              relationship: z
                .object({
                  definition: z
                    .string()
                    .meta({
                      description:
                        'What the relationship of the entities you hope to find is relative to the entities contained in the provided source.',
                    }),
                  limit: z.number().min(1).max(10),
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Limit the search to specific sources (existing imports or websets). Any results found within these sources matching the search criteria will be included in the Webset.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Create initial search for the Webset.' })
      .exactOptional(),
    import: z
      .array(
        z.object({
          source: z.enum(['import', 'webset']),
          id: z.string().min(1).meta({ description: 'The ID of the source to import.' }),
          evaluate: z
            .boolean()
            .meta({
              description:
                'When true, items from this import will be evaluated against the search criteria. Requires a search to be provided.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Import data from existing Websets and Imports into this Webset.' })
      .exactOptional(),
    enrichments: z
      .array(CreateEnrichmentParametersSchema)
      .meta({
        description: 'Enrichments that extract additional data from each Item added to the Webset.',
      })
      .exactOptional(),
    exclude: z
      .array(
        z.object({
          source: z.enum(['import', 'webset']),
          id: z.string().min(1).meta({ description: 'The ID of the source to exclude.' }),
        }),
      )
      .meta({
        description:
          'Global exclusion sources (existing imports or websets) that apply to all operations within this Webset. Any results found within these sources will be omitted across all search and import operations.',
      })
      .exactOptional(),
    externalId: z
      .string()
      .max(300)
      .meta({
        description:
          'The external identifier for the webset.\n\nYou can use this to reference the Webset by your own internal identifiers.',
      })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string().max(1000))
      .meta({ description: 'Set of key-value pairs you want to associate with this object.' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        search: {
          query: 'Marketing agencies based in the US, that focus on consumer products.',
          count: 10,
        },
      },
    ],
  })

export type CreateWebsetParameters = z.infer<typeof CreateWebsetParametersSchema>

export const UpdateWebsetRequestSchema = z.object({
  metadata: z
    .record(z.string(), z.string().max(1000))
    .nullable()
    .meta({ description: 'Set of key-value pairs you want to associate with this object.' })
    .exactOptional(),
  title: z
    .string()
    .min(1)
    .meta({
      description: 'Optional name that appears anywhere the Webset is displayed.',
      examples: ['Leading climate tech startups'],
    })
    .exactOptional(),
})

export type UpdateWebsetRequest = z.infer<typeof UpdateWebsetRequestSchema>

export const WebsetSearchBehaviorSchema = z.enum(['override', 'append'])

export type WebsetSearchBehavior = z.infer<typeof WebsetSearchBehaviorSchema>

export const CreateWebsetSearchParametersSchema = z.object({
  count: z
    .number()
    .min(1)
    .meta({
      description:
        'Number of Items the Search will attempt to find.\n\nThe actual number of Items found may be less than this number depending on the query complexity.',
    }),
  query: z
    .string()
    .min(1)
    .max(5000)
    .meta({
      description:
        'Natural language search query describing what you are looking for.\n\nBe specific and descriptive about your requirements, characteristics, and any constraints that help narrow down the results.\n\nAny URLs provided will be crawled and used as additional context for the search.',
      examples: [
        'Marketing agencies based in the US, that focus on consumer products. Get brands worked with and city',
        'AI startups in Europe that raised Series A funding in 2024',
        'SaaS companies with 50-200 employees in the fintech space',
      ],
    }),
  entity: EntitySchema.meta({
    description: 'Entity the search returns results for. Detected from the query when omitted.',
  }).exactOptional(),
  criteria: z
    .array(CreateCriterionParametersSchema)
    .min(1)
    .max(5)
    .meta({
      description:
        'Criteria every Item is evaluated against. Generated from the query when omitted.',
    })
    .exactOptional(),
  maxPeoplePerCompany: z
    .int()
    .min(1)
    .meta({
      description:
        'Optional soft cap for people searches. When set, the search will try to include at most this many matching people from the same current employer company.',
    })
    .exactOptional(),
  exclude: z
    .array(
      z.object({
        source: z.enum(['import', 'webset']),
        id: z.string().min(1).meta({ description: 'The ID of the source to exclude.' }),
      }),
    )
    .meta({ description: "Imports or Websets whose items are left out of this search's results." })
    .exactOptional(),
  scope: z
    .array(
      z.object({
        source: z.enum(['import', 'webset']),
        id: z.string().min(1).meta({ description: 'The ID of the source to search.' }),
        relationship: z
          .object({
            definition: z
              .string()
              .meta({
                description:
                  'What the relationship of the entities you hope to find is relative to the entities contained in the provided source.',
              }),
            limit: z.number().min(1).max(10),
          })
          .exactOptional(),
      }),
    )
    .meta({
      description:
        'Limit the search to specific sources (existing imports). Any results found within these sources matching the search criteria will be included in the Webset.',
    })
    .exactOptional(),
  recall: z
    .boolean()
    .meta({
      description:
        "Whether to estimate how many relevant results exist for this search. The estimate is returned in the search's `recall` field.",
    })
    .exactOptional(),
  behavior: WebsetSearchBehaviorSchema.default('override')
    .meta({
      description:
        'How this search interacts with existing items in the Webset:\n\n- **override**: Replace existing items and evaluate all items against new criteria\n- **append**: Add new items to existing ones, keeping items that match the new criteria',
    })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string().max(1000))
    .meta({ description: 'Set of key-value pairs you want to associate with this object.' })
    .exactOptional(),
})

export type CreateWebsetSearchParameters = z.infer<typeof CreateWebsetSearchParametersSchema>

export const UpdateEnrichmentParametersSchema = z.object({
  description: z
    .string()
    .min(1)
    .max(5000)
    .meta({
      description:
        'Provide a description of the enrichment task you want to perform to each Webset Item.',
    })
    .exactOptional(),
  format: WebsetEnrichmentFormatSchema.meta({
    description:
      'Format of the enrichment response.\n\nWe automatically select the best format based on the description. If you want to explicitly specify the format, you can do so here.',
  }).exactOptional(),
  options: z
    .array(z.object({ label: z.string().meta({ description: 'The label of the option' }) }))
    .min(1)
    .max(150)
    .meta({
      description:
        'When the format is options, the different options for the enrichment agent to choose from.',
    })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string().max(1000))
    .nullable()
    .meta({ description: 'Set of key-value pairs you want to associate with this object.' })
    .exactOptional(),
})

export type UpdateEnrichmentParameters = z.infer<typeof UpdateEnrichmentParametersSchema>

export const PreviewWebsetParametersSchema = z.object({
  search: z.object({
    query: z
      .string()
      .min(1)
      .max(5000)
      .meta({
        description:
          'Natural language search query describing what you are looking for.\n\nBe specific and descriptive about your requirements, characteristics, and any constraints that help narrow down the results.',
        examples: [
          'Marketing agencies based in the US, that focus on consumer products. Get brands worked with and city',
          'AI startups in Europe that raised Series A funding in 2024',
          'SaaS companies with 50-200 employees in the fintech space',
        ],
      }),
    entity: EntitySchema.meta({
      description: 'Entity to search for. Detected from the query when omitted.',
    }).exactOptional(),
    count: z
      .number()
      .min(1)
      .max(10)
      .default(10)
      .meta({
        description: 'When query parameter search=true, the number of preview items to return.',
      })
      .exactOptional(),
  }),
})

export type PreviewWebsetParameters = z.infer<typeof PreviewWebsetParametersSchema>

export const MonitorCadenceSchema = z.object({
  cron: z
    .string()
    .meta({
      description:
        'Cron expression for monitor cadence (must be a valid Unix cron with 5 fields). The schedule must trigger at most once per day.',
    }),
  timezone: z
    .string()
    .default('Etc/UTC')
    .meta({ description: 'IANA timezone (e.g., "America/New_York")' })
    .exactOptional(),
})

export type MonitorCadence = z.infer<typeof MonitorCadenceSchema>

export const MonitorBehaviorSchema = z.object({
  config: z
    .object({
      query: z
        .string()
        .min(2)
        .max(10000)
        .meta({
          description:
            'The query to search for. By default, the query from the last search is used.',
        })
        .exactOptional(),
      criteria: z
        .array(z.object({ description: z.string().min(2).max(1000) }))
        .max(5)
        .meta({
          description:
            'The criteria to search for. By default, the criteria from the last search is used.',
        })
        .exactOptional(),
      entity: EntitySchema.meta({
        description:
          'The entity to search for. By default, the entity from the last search/import is used.',
      }).exactOptional(),
      count: z.number().gt(0).meta({ description: 'The maximum number of results to find' }),
      behavior: WebsetSearchBehaviorSchema.default('append')
        .meta({ description: 'The behaviour of the Search when it is added to a Webset.' })
        .exactOptional(),
    })
    .meta({ description: 'Search parameters for each Monitor run.' }),
  type: z
    .literal('search')
    .default('search')
    .meta({ description: 'Configure the Monitor to find new Items matching your search criteria' }),
})

export type MonitorBehavior = z.infer<typeof MonitorBehaviorSchema>

export const CreateMonitorParametersSchema = z.object({
  websetId: z.string().meta({ description: 'The id of the Webset' }),
  cadence: MonitorCadenceSchema.meta({ description: 'How often the monitor will run' }),
  behavior: MonitorBehaviorSchema.meta({ description: 'Behavior to perform when monitor runs' }),
  metadata: z.record(z.string(), z.string()).exactOptional(),
})

export type CreateMonitorParameters = z.infer<typeof CreateMonitorParametersSchema>

export const UpdateMonitorSchema = z.object({
  metadata: z.record(z.string(), z.string()).exactOptional(),
  status: z
    .enum(['enabled', 'disabled'])
    .meta({ description: 'The status of the monitor.' })
    .exactOptional(),
  cadence: MonitorCadenceSchema.exactOptional(),
  behavior: MonitorBehaviorSchema.exactOptional(),
})

export type UpdateMonitor = z.infer<typeof UpdateMonitorSchema>

export const CreateImportParametersSchema = z.discriminatedUnion('format', [
  z.object({
    size: z
      .number()
      .max(50000000)
      .meta({ description: 'The size of the file in bytes. Maximum size is 50 MB.' }),
    count: z.number().meta({ description: 'The number of records to import' }),
    title: z.string().meta({ description: 'The title of the import' }).exactOptional(),
    format: z
      .literal('csv')
      .meta({
        description:
          'The file format. The CSV must include a column that identifies each entity, or the import fails.',
      }),
    metadata: z
      .record(z.string(), z.string().max(1000))
      .meta({ description: 'Set of key-value pairs you want to associate with this object.' })
      .exactOptional(),
    entity: EntitySchema.meta({ description: 'The type of entity each row describes.' }),
    csv: z
      .object({
        identifier: z
          .int()
          .min(0)
          .meta({
            description:
              'Column containing the key identifier for the entity (e.g. URL, Name, etc.). If not provided, we will try to infer it from the file.',
          })
          .exactOptional(),
      })
      .meta({ description: 'When format is `csv`, these are the specific import parameters.' })
      .exactOptional(),
  }),
])

export type CreateImportParameters = z.infer<typeof CreateImportParametersSchema>

export const UpdateImportSchema = z.object({
  metadata: z.record(z.string(), z.string()).exactOptional(),
  title: z.string().exactOptional(),
})

export type UpdateImport = z.infer<typeof UpdateImportSchema>

export const EventTypeSchema = z.enum([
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

export type EventType = z.infer<typeof EventTypeSchema>

export const CreateWebhookParametersSchema = z.object({
  events: z
    .array(EventTypeSchema)
    .min(1)
    .max(19)
    .meta({ description: 'The events to trigger the webhook' }),
  url: z.url().meta({ description: 'The URL to send the webhook to' }),
  metadata: z
    .record(z.string(), z.string().max(1000))
    .meta({ description: 'Set of key-value pairs you want to associate with this object.' })
    .exactOptional(),
})

export type CreateWebhookParameters = z.infer<typeof CreateWebhookParametersSchema>

export const UpdateWebhookParametersSchema = z.object({
  events: z
    .array(EventTypeSchema)
    .min(1)
    .max(19)
    .meta({ description: 'The events to trigger the webhook' })
    .exactOptional(),
  url: z.url().meta({ description: 'The URL to send the webhook to' }).exactOptional(),
  metadata: z
    .record(z.string(), z.string().max(1000))
    .meta({ description: 'Set of key-value pairs you want to associate with this object.' })
    .exactOptional(),
})

export type UpdateWebhookParameters = z.infer<typeof UpdateWebhookParametersSchema>

export const WebsetSearchCanceledReasonSchema = z.enum([
  'webset_deleted',
  'webset_canceled',
  'out_of_credits',
])

export type WebsetSearchCanceledReason = z.infer<typeof WebsetSearchCanceledReasonSchema>

export const WebsetSearchSchema = z.object({
  id: z.string().meta({ description: 'The unique identifier for the search' }),
  object: z
    .literal('webset_search')
    .default('webset_search')
    .meta({ description: 'The type of object' }),
  websetId: z
    .string()
    .meta({ description: 'The unique identifier for the Webset this search belongs to' }),
  status: z
    .enum(['created', 'pending', 'running', 'completed', 'canceled'])
    .meta({ description: 'The status of the search' }),
  query: z.string().min(1).max(5000).meta({ description: 'The query used to create the search.' }),
  entity: EntitySchema.nullable().meta({
    description:
      'The entity the search will return results for.\n\nWhen no entity is provided during creation, we will automatically select the best entity based on the query.',
  }),
  criteria: z
    .array(
      z.object({
        description: z
          .string()
          .min(1)
          .max(1000)
          .meta({ description: 'The description of the criterion' }),
        successRate: z
          .number()
          .min(0)
          .max(100)
          .meta({
            description:
              'Value between 0 and 100 representing the percentage of results that meet the criterion.',
          }),
      }),
    )
    .meta({
      description:
        'The criteria the search will use to evaluate the results. If not provided, we will automatically generate them for you.',
    }),
  count: z
    .number()
    .min(1)
    .meta({
      description:
        'The number of results the search will attempt to find. The actual number of results may be less than this number depending on the search complexity.',
    }),
  maxPeoplePerCompany: z
    .int()
    .min(1)
    .nullable()
    .meta({
      description:
        'The soft cap requested for matching people from the same current employer company, or null when no cap was requested.',
    }),
  behavior: WebsetSearchBehaviorSchema.default('override')
    .meta({
      description:
        "The behavior of the search when it is added to a Webset.\n\n- `override`: the search will replace the existing Items found in the Webset and evaluate them against the new criteria. Any Items that don't match the new criteria will be discarded.\n- `append`: the search will add the new Items found to the existing Webset. Any Items that don't match the new criteria will be discarded.",
    })
    .exactOptional(),
  exclude: z
    .array(z.object({ source: z.enum(['import', 'webset']), id: z.string() }))
    .meta({
      description:
        'Sources (existing imports or websets) used to omit certain results to be found during the search.',
    }),
  scope: z
    .array(
      z.object({
        source: z.enum(['import', 'webset']),
        id: z.string(),
        relationship: z
          .object({
            definition: z
              .string()
              .meta({
                description:
                  'What the relationship of the entities you hope to find is relative to the entities contained in the provided source.',
              }),
            limit: z.number().min(1).max(10),
          })
          .exactOptional(),
      }),
    )
    .meta({
      description: 'Sources the search is limited to. Empty when the search covers the whole web.',
    }),
  progress: z
    .object({
      found: z.number().meta({ description: 'The number of results found so far' }),
      analyzed: z.number().meta({ description: 'The number of results analyzed so far' }),
      completion: z
        .number()
        .min(0)
        .max(100)
        .meta({ description: 'The completion percentage of the search' }),
      timeLeft: z
        .number()
        .nullable()
        .meta({ description: 'The estimated time remaining in seconds, null if unknown' }),
    })
    .meta({ description: 'The progress of the search' }),
  recall: z
    .object({
      expected: z.object({
        total: z.number().meta({ description: 'The estimated total number of potential matches' }),
        confidence: z
          .enum(['high', 'medium', 'low'])
          .meta({ description: 'The confidence in the estimate' }),
        bounds: z.object({
          min: z
            .number()
            .meta({ description: 'The minimum estimated total number of potential matches' }),
          max: z
            .number()
            .meta({ description: 'The maximum estimated total number of potential matches' }),
        }),
      }),
      reasoning: z.string().meta({ description: 'The reasoning for the estimate' }),
    })
    .nullable()
    .meta({ description: 'Recall metrics for the search, null if not yet computed or requested.' }),
  metadata: z
    .record(z.string(), z.string().max(1000))
    .default({})
    .meta({ description: 'Set of key-value pairs you want to associate with this object.' })
    .exactOptional(),
  canceledAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'The date and time the search was canceled' }),
  canceledReason: WebsetSearchCanceledReasonSchema.nullable().meta({
    description: 'The reason the search was canceled',
  }),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time the search was created' }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time the search was updated' }),
})

export type WebsetSearch = z.infer<typeof WebsetSearchSchema>

export const ImportSchema = z.object({
  id: z.string().meta({ description: 'The unique identifier for the Import' }),
  object: z.literal('import').meta({ description: 'The type of object' }),
  status: z
    .enum(['pending', 'processing', 'completed', 'failed', 'canceled'])
    .meta({ description: 'The status of the Import' }),
  format: z.enum(['csv', 'webset']).meta({ description: 'The format of the import.' }),
  entity: EntitySchema.nullable().meta({ description: 'The type of entity the import contains.' }),
  title: z.string().meta({ description: 'The title of the import' }),
  count: z.number().meta({ description: 'The number of entities in the import' }),
  metadata: z
    .record(z.string(), z.string().max(1000))
    .meta({ description: 'Set of key-value pairs you want to associate with this object.' }),
  failedReason: z
    .enum(['invalid_format', 'invalid_file_content', 'missing_identifier'])
    .nullable()
    .meta({ description: 'The reason the import failed' }),
  failedAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'When the import failed' }),
  failedMessage: z
    .string()
    .nullable()
    .meta({ description: 'A human readable message of the import failure' }),
  createdAt: z.iso.datetime({ offset: true }).meta({ description: 'When the import was created' }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the import was last updated' }),
})

export type Import = z.infer<typeof ImportSchema>

export const WebsetEnrichmentSchema = z.object({
  id: z.string().meta({ description: 'The unique identifier for the enrichment' }),
  object: z
    .literal('webset_enrichment')
    .default('webset_enrichment')
    .meta({ description: 'The type of object' }),
  status: z
    .enum(['pending', 'canceled', 'completed'])
    .meta({ description: 'The status of the enrichment' }),
  websetId: z
    .string()
    .meta({ description: 'The unique identifier for the Webset this enrichment belongs to.' }),
  title: z
    .string()
    .nullable()
    .meta({
      description:
        'The title of the enrichment.\n\nThis will be automatically generated based on the description and format.',
    }),
  description: z
    .string()
    .meta({
      description:
        'The description of the enrichment task provided during the creation of the enrichment.',
    }),
  format: WebsetEnrichmentFormatSchema.nullable().meta({
    description: 'The format of the enrichment response.',
  }),
  options: z
    .array(z.object({ label: z.string().meta({ description: 'The label of the option' }) }))
    .nullable()
    .meta({
      description:
        'When the format is options, the different options for the enrichment agent to choose from.',
    }),
  instructions: z
    .string()
    .nullable()
    .meta({
      description:
        'The instructions for the enrichment Agent.\n\nThis will be automatically generated based on the description and format.',
    }),
  metadata: z
    .record(z.string(), z.string().max(1000))
    .default({})
    .meta({ description: 'The metadata of the enrichment' })
    .exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time the enrichment was created' }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time the enrichment was updated' }),
})

export type WebsetEnrichment = z.infer<typeof WebsetEnrichmentSchema>

export const MonitorRunSchema = z.object({
  id: z.string().meta({ description: 'The unique identifier for the Monitor Run' }),
  object: z.literal('monitor_run').meta({ description: 'The type of object' }),
  monitorId: z.string().meta({ description: 'The monitor that the run is associated with' }),
  status: z
    .enum(['created', 'running', 'completed', 'canceled', 'failed'])
    .meta({ description: 'The status of the Monitor Run' }),
  completedAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'When the run completed' }),
  failedAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'When the run failed' }),
  failedReason: z.string().nullable().meta({ description: 'The reason the run failed' }),
  canceledAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'When the run was canceled' }),
  createdAt: z.iso.datetime({ offset: true }).meta({ description: 'When the run was created' }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the run was last updated' }),
  type: z.enum(['search', 'refresh']).meta({ description: 'The type of the Monitor Run' }),
})

export type MonitorRun = z.infer<typeof MonitorRunSchema>

export const MonitorSchema = z.object({
  id: z.string().meta({ description: 'The unique identifier for the Monitor' }),
  object: z.literal('monitor').meta({ description: 'The type of object' }),
  status: z.enum(['enabled', 'disabled']).meta({ description: 'The status of the Monitor' }),
  websetId: z.string().meta({ description: 'The id of the Webset the Monitor belongs to' }),
  cadence: MonitorCadenceSchema.meta({ description: 'How often the monitor will run' }),
  behavior: MonitorBehaviorSchema.meta({ description: 'Behavior to perform when monitor runs' }),
  lastRun: MonitorRunSchema.nullable().meta({ description: 'The last run of the monitor' }),
  nextRunAt: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Date and time when the next run will occur in' }),
  metadata: z
    .record(z.string(), z.string().max(1000))
    .meta({ description: 'Set of key-value pairs you want to associate with this object.' }),
  createdAt: z.iso.datetime({ offset: true }).meta({ description: 'When the monitor was created' }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the monitor was last updated' }),
})

export type Monitor = z.infer<typeof MonitorSchema>

export const WebsetSchema = z.object({
  id: z.string().meta({ description: 'The unique identifier for the webset' }),
  object: z.literal('webset').default('webset').meta({ description: 'The type of object' }),
  status: z
    .enum(['idle', 'pending', 'running', 'paused'])
    .meta({ description: 'The status of the webset' }),
  externalId: z.string().nullable().meta({ description: 'The external identifier for the webset' }),
  title: z.string().nullable().meta({ description: 'The title of the webset' }),
  searches: z
    .array(WebsetSearchSchema)
    .meta({ description: 'The searches that have been performed on the webset.' }),
  imports: z
    .array(ImportSchema)
    .meta({ description: 'Imports that have been performed on the webset.' }),
  enrichments: z
    .array(WebsetEnrichmentSchema)
    .meta({ description: 'The Enrichments to apply to the Webset Items.' }),
  monitors: z.array(MonitorSchema).meta({ description: 'The Monitors for the Webset.' }),
  excludes: z
    .array(z.object({ source: z.enum(['import', 'webset']), id: z.string() }))
    .meta({
      description:
        'The Excludes sources (existing imports or websets) that apply to all operations within this Webset. Any results found within these sources will be omitted across all search and import operations.',
    })
    .exactOptional(),
  metadata: z
    .record(z.string(), z.string().max(1000))
    .default({})
    .meta({ description: 'Set of key-value pairs you want to associate with this object.' })
    .exactOptional(),
  dashboardUrl: z.url().meta({ description: 'The URL to view the webset in the Exa dashboard' }),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time the webset was created' }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time the webset was updated' }),
})

export type Webset = z.infer<typeof WebsetSchema>

export const ListWebsetsResponseSchema = z.object({
  data: z.array(WebsetSchema).meta({ description: 'The list of websets' }),
  hasMore: z.boolean().meta({ description: 'Whether there are more results to paginate through' }),
  nextCursor: z
    .string()
    .nullable()
    .meta({ description: 'The cursor to paginate through the next set of results' }),
})

export type ListWebsetsResponse = z.infer<typeof ListWebsetsResponseSchema>

export const WebsetItemPersonPropertiesSchema = z.object({
  url: z.url().meta({ description: 'The URL of the person profile' }),
  description: z.string().meta({ description: 'Short description of the relevance of the person' }),
  person: z.object({
    name: z.string().meta({ description: 'The name of the person' }),
    location: z.string().nullable().meta({ description: 'The location of the person' }),
    position: z
      .string()
      .nullable()
      .meta({ description: 'The current work position of the person' }),
    company: z
      .object({
        name: z.string().meta({ description: 'The name of the company' }),
        location: z
          .string()
          .nullable()
          .meta({ description: 'The location the person is working at the company' }),
      })
      .nullable(),
    pictureUrl: z.url().nullable().meta({ description: 'The image URL of the person' }),
    workHistory: z
      .array(
        z.object({
          title: z.string().nullable().meta({ description: 'Job title or position' }),
          location: z.string().nullable().meta({ description: 'Work location' }),
          dates: z
            .object({
              from: z.string().nullable().meta({ description: 'Start date' }),
              to: z.string().nullable().meta({ description: 'End date' }),
            })
            .nullable()
            .meta({ description: 'Employment dates' }),
          company: z
            .object({
              id: z.string().nullable().meta({ description: 'Entity ID of the company' }),
              name: z.string().nullable().meta({ description: 'Company name' }),
              linkedinUrl: z
                .string()
                .nullable()
                .meta({ description: 'LinkedIn URL of the company' }),
            })
            .nullable(),
        }),
      )
      .meta({ description: 'The work history of the person' }),
    educationHistory: z
      .array(
        z.object({
          degree: z.string().nullable().meta({ description: 'Degree obtained' }),
          dates: z
            .object({
              from: z.string().nullable().meta({ description: 'Start date' }),
              to: z.string().nullable().meta({ description: 'End date' }),
            })
            .nullable()
            .meta({ description: 'Education dates' }),
          institution: z
            .object({
              id: z.string().nullable().meta({ description: 'Entity ID of the institution' }),
              name: z.string().nullable().meta({ description: 'Institution name' }),
              linkedinUrl: z
                .string()
                .nullable()
                .meta({ description: 'LinkedIn URL of the institution' }),
            })
            .nullable(),
        }),
      )
      .meta({ description: 'The education history of the person' }),
  }),
  type: z.literal('person').default('person'),
})

export type WebsetItemPersonProperties = z.infer<typeof WebsetItemPersonPropertiesSchema>

export const WebsetItemCompanyPropertiesSchema = z.object({
  url: z.url().meta({ description: 'The URL of the company website' }),
  description: z
    .string()
    .meta({ description: 'Short description of the relevance of the company' }),
  content: z.string().nullable().meta({ description: 'The text content of the company website' }),
  company: z.object({
    name: z.string().meta({ description: 'The name of the company' }),
    location: z.string().nullable().meta({ description: 'The main location of the company' }),
    employees: z.int().nullable().meta({ description: 'The number of employees of the company' }),
    industry: z.string().nullable().meta({ description: 'The industry of the company' }),
    about: z.string().nullable().meta({ description: 'A short description of the company' }),
    logoUrl: z.url().nullable().meta({ description: 'The logo URL of the company' }),
    foundedYear: z.number().nullable().meta({ description: 'The year the company was founded' }),
    headquarters: z
      .object({
        address: z
          .string()
          .nullable()
          .meta({ description: 'The street address of the headquarters' }),
        city: z.string().nullable().meta({ description: 'The city of the headquarters' }),
        state: z
          .string()
          .nullable()
          .meta({ description: 'The state or region of the headquarters' }),
        postalCode: z
          .string()
          .nullable()
          .meta({ description: 'The postal code of the headquarters' }),
        country: z.string().nullable().meta({ description: 'The country of the headquarters' }),
        countryCode: z
          .string()
          .nullable()
          .meta({ description: 'The ISO country code of the headquarters' }),
      })
      .nullable()
      .meta({ description: 'The structured headquarters address of the company' }),
    financials: z
      .object({
        revenueAnnual: z
          .number()
          .nullable()
          .meta({ description: 'The annual revenue of the company (USD)' }),
        fundingTotal: z
          .number()
          .nullable()
          .meta({ description: 'The total funding raised by the company (USD)' }),
        fundingLatestRound: z
          .object({
            name: z
              .string()
              .nullable()
              .meta({ description: 'The name of the funding round (e.g. Series A)' }),
            date: z.string().nullable().meta({ description: 'The date of the funding round' }),
            amount: z
              .number()
              .nullable()
              .meta({ description: 'The amount raised in the funding round (USD)' }),
          })
          .nullable()
          .meta({ description: 'The latest funding round' }),
      })
      .nullable()
      .meta({ description: 'Financial information about the company' }),
    webTraffic: z
      .object({
        visitsMonthly: z
          .number()
          .nullable()
          .meta({ description: 'The estimated monthly website visits' }),
        uniqueVisitors: z
          .number()
          .nullable()
          .meta({ description: 'The estimated monthly unique visitors' }),
      })
      .nullable()
      .meta({ description: 'Web traffic metrics for the company' }),
  }),
  type: z.literal('company').default('company'),
})

export type WebsetItemCompanyProperties = z.infer<typeof WebsetItemCompanyPropertiesSchema>

export const WebsetItemArticlePropertiesSchema = z.object({
  url: z.url().meta({ description: 'The URL of the article' }),
  description: z
    .string()
    .meta({ description: 'Short description of the relevance of the article' }),
  content: z.string().nullable().meta({ description: 'The text content for the article' }),
  article: z.object({
    title: z.string().nullable().meta({ description: 'The title of the article' }),
    author: z.string().nullable().meta({ description: 'The author(s) of the article' }),
    publishedAt: z
      .string()
      .nullable()
      .meta({ description: 'The date and time the article was published' }),
  }),
  type: z.literal('article').default('article'),
})

export type WebsetItemArticleProperties = z.infer<typeof WebsetItemArticlePropertiesSchema>

export const WebsetItemResearchPaperPropertiesSchema = z.object({
  url: z.url().meta({ description: 'The URL of the research paper' }),
  description: z
    .string()
    .meta({ description: 'Short description of the relevance of the research paper' }),
  content: z.string().nullable().meta({ description: 'The text content of the research paper' }),
  researchPaper: z.object({
    title: z.string().nullable().meta({ description: 'The title of the research paper' }),
    author: z.string().nullable().meta({ description: 'The author(s) of the research paper' }),
    publishedAt: z
      .string()
      .nullable()
      .meta({ description: 'The date and time the research paper was published' }),
  }),
  type: z.literal('research_paper').default('research_paper'),
})

export type WebsetItemResearchPaperProperties = z.infer<
  typeof WebsetItemResearchPaperPropertiesSchema
>

export const WebsetItemCustomPropertiesSchema = z.object({
  url: z.url().meta({ description: 'The URL of the Item' }),
  description: z.string().meta({ description: 'Short description of the Item' }),
  content: z.string().nullable().meta({ description: 'The text content of the Item' }),
  custom: z.object({
    title: z.string().nullable().meta({ description: 'The title of the website' }),
    author: z.string().nullable().meta({ description: 'The author(s) of the website' }),
    publishedAt: z
      .string()
      .nullable()
      .meta({ description: 'The date and time the website was published' }),
  }),
  type: z.literal('custom').default('custom'),
})

export type WebsetItemCustomProperties = z.infer<typeof WebsetItemCustomPropertiesSchema>

export const WebsetItemEvaluationSchema = z.object({
  criterion: z.string().meta({ description: 'The description of the criterion' }),
  reasoning: z.string().meta({ description: 'The reasoning for the result of the evaluation' }),
  satisfied: z
    .enum(['yes', 'no', 'unclear'])
    .meta({ description: 'The satisfaction of the criterion' }),
  references: z
    .array(
      z.object({
        title: z.string().nullable().meta({ description: 'The title of the reference' }),
        snippet: z
          .string()
          .nullable()
          .meta({ description: 'The relevant snippet of the reference content' }),
        url: z.url().meta({ description: 'The URL of the reference' }),
      }),
    )
    .default([])
    .meta({ description: 'The references used to generate the result.' })
    .exactOptional(),
})

export type WebsetItemEvaluation = z.infer<typeof WebsetItemEvaluationSchema>

export const EnrichmentResultSchema = z.object({
  object: z
    .literal('enrichment_result')
    .default('enrichment_result')
    .meta({ description: 'The type of object' }),
  status: z
    .enum(['pending', 'completed', 'canceled'])
    .meta({ description: 'The status of the enrichment result.' }),
  format: WebsetEnrichmentFormatSchema,
  result: z.array(z.string()).nullable().meta({ description: 'The result of the enrichment.' }),
  reasoning: z
    .string()
    .nullable()
    .meta({ description: 'The reasoning for the result when an Agent is used.' }),
  references: z
    .array(
      z.object({
        title: z.string().nullable().meta({ description: 'The title of the reference' }),
        snippet: z
          .string()
          .nullable()
          .meta({ description: 'The relevant snippet of the reference content' }),
        url: z.url().meta({ description: 'The URL of the reference' }),
      }),
    )
    .meta({ description: 'The references used to generate the result.' }),
  enrichmentId: z
    .string()
    .meta({ description: 'The id of the Enrichment that generated the result' }),
})

export type EnrichmentResult = z.infer<typeof EnrichmentResultSchema>

export const WebsetItemSchema = z.object({
  id: z.string().meta({ description: 'The unique identifier for the Webset Item' }),
  object: z
    .literal('webset_item')
    .default('webset_item')
    .meta({ description: 'The type of object' }),
  source: z.enum(['search', 'import']).meta({ description: 'The source of the Item' }),
  sourceId: z.string().meta({ description: 'The unique identifier for the source' }),
  sourceEntityId: z
    .string()
    .meta({
      description:
        'The original identifier used to resolve this item (e.g., email, name, or URL). Only relevant when the source is import.',
    })
    .exactOptional(),
  scopeId: z
    .string()
    .meta({
      description:
        'The import that sourced this item, when the item came from a scoped search with evaluate enabled on the import.',
    })
    .exactOptional(),
  websetId: z
    .string()
    .meta({ description: 'The unique identifier for the Webset this Item belongs to.' }),
  properties: z
    .xor([
      WebsetItemPersonPropertiesSchema,
      WebsetItemCompanyPropertiesSchema,
      WebsetItemArticlePropertiesSchema,
      WebsetItemResearchPaperPropertiesSchema,
      WebsetItemCustomPropertiesSchema,
    ])
    .meta({ description: 'The properties of the Item' }),
  evaluations: z
    .array(WebsetItemEvaluationSchema)
    .meta({ description: 'The criteria evaluations of the item' }),
  enrichments: z
    .array(EnrichmentResultSchema)
    .nullable()
    .meta({ description: 'The enrichments results of the Webset item' }),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time the item was created' }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time the item was last updated' }),
})

export type WebsetItem = z.infer<typeof WebsetItemSchema>

export const GetWebsetResponseSchema = z.intersection(
  WebsetSchema,
  z.object({
    items: z
      .array(WebsetItemSchema)
      .meta({
        description:
          'When expand query parameter contains `items`, this will contain the items in the webset',
      })
      .exactOptional(),
  }),
)

export type GetWebsetResponse = z.infer<typeof GetWebsetResponseSchema>

export const ListWebsetItemResponseSchema = z.object({
  data: z.array(WebsetItemSchema).meta({ description: 'The list of webset items' }),
  hasMore: z.boolean().meta({ description: 'Whether there are more Items to paginate through' }),
  nextCursor: z
    .string()
    .nullable()
    .meta({ description: 'The cursor to paginate through the next set of Items' }),
})

export type ListWebsetItemResponse = z.infer<typeof ListWebsetItemResponseSchema>

export const WebsetItemPreviewSchema = z.object({
  id: z.string().meta({ description: 'The unique identifier for the preview item' }),
  properties: z
    .xor([
      WebsetItemPersonPropertiesSchema,
      WebsetItemCompanyPropertiesSchema,
      WebsetItemArticlePropertiesSchema,
      WebsetItemResearchPaperPropertiesSchema,
      WebsetItemCustomPropertiesSchema,
    ])
    .meta({ description: 'The properties of the preview item' }),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time the preview was created' }),
})

export type WebsetItemPreview = z.infer<typeof WebsetItemPreviewSchema>

export const PreviewWebsetResponseSchema = z.object({
  search: z.object({
    entity: z
      .xor([
        CompanyEntitySchema,
        PersonEntitySchema,
        ArticleEntitySchema,
        ResearchPaperEntitySchema,
        CustomEntitySchema,
      ])
      .meta({ description: 'Detected entity from the query.' }),
    criteria: z
      .array(z.object({ description: z.string() }))
      .meta({ description: 'Detected criteria from the query.' }),
  }),
  enrichments: z
    .array(
      z.object({
        description: z.string().meta({ description: 'Description of the enrichment.' }),
        format: z
          .enum(['text', 'date', 'number', 'options', 'email', 'phone', 'url'])
          .meta({ description: 'Format of the enrichment.' }),
        options: z
          .array(z.object({ label: z.string().meta({ description: 'Label of the option.' }) }))
          .meta({ description: 'When format is options, the options detected from the query.' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Detected enrichments from the query.' }),
  items: z
    .array(WebsetItemPreviewSchema)
    .meta({ description: 'Preview items matching the search criteria.' }),
})

export type PreviewWebsetResponse = z.infer<typeof PreviewWebsetResponseSchema>

export const ListMonitorsResponseSchema = z.object({
  data: z.array(MonitorSchema).meta({ description: 'The list of monitors' }),
  hasMore: z.boolean().meta({ description: 'Whether there are more results to paginate through' }),
  nextCursor: z
    .string()
    .nullable()
    .meta({ description: 'The cursor to paginate through the next set of results' }),
})

export type ListMonitorsResponse = z.infer<typeof ListMonitorsResponseSchema>

export const ListMonitorRunsResponseSchema = z.object({
  data: z.array(MonitorRunSchema).meta({ description: 'The list of monitor runs' }),
  hasMore: z.boolean().meta({ description: 'Whether there are more results to paginate through' }),
  nextCursor: z
    .string()
    .nullable()
    .meta({ description: 'The cursor to paginate through the next set of results' }),
})

export type ListMonitorRunsResponse = z.infer<typeof ListMonitorRunsResponseSchema>

export const CreateImportResponseSchema = z
  .object({
    id: z.string().meta({ description: 'The unique identifier for the Import' }),
    object: z.literal('import').meta({ description: 'The type of object' }),
    status: z
      .enum(['pending', 'processing', 'completed', 'failed', 'canceled'])
      .meta({ description: 'The status of the Import' }),
    format: z.enum(['csv', 'webset']).meta({ description: 'The format of the import.' }),
    entity: EntitySchema.nullable().meta({
      description: 'The type of entity the import contains.',
    }),
    title: z.string().meta({ description: 'The title of the import' }),
    count: z.number().meta({ description: 'The number of entities in the import' }),
    metadata: z
      .record(z.string(), z.string().max(1000))
      .meta({ description: 'Set of key-value pairs you want to associate with this object.' }),
    failedReason: z
      .enum(['invalid_format', 'invalid_file_content', 'missing_identifier'])
      .nullable()
      .meta({ description: 'The reason the import failed' }),
    failedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'When the import failed' }),
    failedMessage: z
      .string()
      .nullable()
      .meta({ description: 'A human readable message of the import failure' }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the import was created' }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the import was last updated' }),
    uploadUrl: z.string().meta({ description: 'The URL to upload the file to' }),
    uploadValidUntil: z
      .string()
      .meta({
        description:
          'The date and time until the upload URL is valid. The upload URL will be valid for 1 hour.',
      }),
  })
  .meta({ description: 'An Import with the URL to upload your file to.' })

export type CreateImportResponse = z.infer<typeof CreateImportResponseSchema>

export const ListImportsResponseSchema = z.object({
  data: z.array(ImportSchema).meta({ description: 'The list of imports' }),
  hasMore: z.boolean().meta({ description: 'Whether there are more results to paginate through' }),
  nextCursor: z
    .string()
    .nullable()
    .meta({ description: 'The cursor to paginate through the next set of results' }),
})

export type ListImportsResponse = z.infer<typeof ListImportsResponseSchema>

export const WebhookSchema = z.object({
  id: z.string().meta({ description: 'The unique identifier for the webhook' }),
  object: z.literal('webhook').default('webhook').meta({ description: 'The type of object' }),
  status: z.enum(['active', 'inactive']).meta({ description: 'The status of the webhook' }),
  events: z
    .array(EventTypeSchema)
    .min(1)
    .meta({ description: 'The events to trigger the webhook' }),
  url: z.url().meta({ description: 'The URL to send the webhook to' }),
  secret: z
    .string()
    .nullable()
    .meta({
      description: 'The secret to verify the webhook signature. Only returned on Webhook creation.',
    }),
  metadata: z
    .record(z.string(), z.string().max(1000))
    .default({})
    .meta({ description: 'The metadata of the webhook' })
    .exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time the webhook was created' }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time the webhook was last updated' }),
})

export type Webhook = z.infer<typeof WebhookSchema>

export const ListWebhooksResponseSchema = z.object({
  data: z.array(WebhookSchema).meta({ description: 'The list of webhooks' }),
  hasMore: z.boolean().meta({ description: 'Whether there are more results to paginate through' }),
  nextCursor: z
    .string()
    .nullable()
    .meta({ description: 'The cursor to paginate through the next set of results' }),
})

export type ListWebhooksResponse = z.infer<typeof ListWebhooksResponseSchema>

export const WebhookAttemptSchema = z.object({
  id: z.string().meta({ description: 'The unique identifier for the webhook attempt' }),
  object: z
    .literal('webhook_attempt')
    .default('webhook_attempt')
    .meta({ description: 'The type of object' }),
  eventId: z.string().meta({ description: 'The unique identifier for the event' }),
  eventType: EventTypeSchema.meta({ description: 'The type of event' }),
  webhookId: z.string().meta({ description: 'The unique identifier for the webhook' }),
  url: z.string().meta({ description: 'The URL that was used during the attempt' }),
  successful: z.boolean().meta({ description: 'Whether the attempt was successful' }),
  responseHeaders: z
    .record(z.string(), z.string())
    .meta({ description: 'The headers of the response' }),
  responseBody: z.string().nullable().meta({ description: 'The body of the response' }),
  responseStatusCode: z.number().meta({ description: 'The status code of the response' }),
  attempt: z.number().meta({ description: 'The attempt number of the webhook' }),
  attemptedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time the webhook attempt was made' }),
})

export type WebhookAttempt = z.infer<typeof WebhookAttemptSchema>

export const ListWebhookAttemptsResponseSchema = z.object({
  data: z.array(WebhookAttemptSchema).meta({ description: 'The list of webhook attempts' }),
  hasMore: z.boolean().meta({ description: 'Whether there are more results to paginate through' }),
  nextCursor: z
    .string()
    .nullable()
    .meta({ description: 'The cursor to paginate through the next set of results' }),
})

export type ListWebhookAttemptsResponse = z.infer<typeof ListWebhookAttemptsResponseSchema>

export const EventSchema = z.discriminatedUnion('type', [
  z.object({
    id: z.string().meta({ description: 'The unique identifier for the event' }),
    object: z.literal('event').default('event').meta({ description: 'The type of object' }),
    data: WebsetSchema,
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the event was created' }),
    type: z
      .literal('webset.created')
      .default('webset.created')
      .meta({ description: 'The type of event' }),
  }),
  z.object({
    id: z.string().meta({ description: 'The unique identifier for the event' }),
    object: z.literal('event').default('event').meta({ description: 'The type of object' }),
    data: WebsetSchema,
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the event was created' }),
    type: z
      .literal('webset.deleted')
      .default('webset.deleted')
      .meta({ description: 'The type of event' }),
  }),
  z.object({
    id: z.string().meta({ description: 'The unique identifier for the event' }),
    object: z.literal('event').default('event').meta({ description: 'The type of object' }),
    data: WebsetSchema,
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the event was created' }),
    type: z
      .literal('webset.idle')
      .default('webset.idle')
      .meta({ description: 'The type of event' }),
  }),
  z.object({
    id: z.string().meta({ description: 'The unique identifier for the event' }),
    object: z.literal('event').default('event').meta({ description: 'The type of object' }),
    data: WebsetSchema,
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the event was created' }),
    type: z
      .literal('webset.paused')
      .default('webset.paused')
      .meta({ description: 'The type of event' }),
  }),
  z.object({
    id: z.string().meta({ description: 'The unique identifier for the event' }),
    object: z.literal('event').default('event').meta({ description: 'The type of object' }),
    data: WebsetItemSchema,
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the event was created' }),
    type: z
      .literal('webset.item.created')
      .default('webset.item.created')
      .meta({ description: 'The type of event' }),
  }),
  z.object({
    id: z.string().meta({ description: 'The unique identifier for the event' }),
    object: z.literal('event').default('event').meta({ description: 'The type of object' }),
    data: WebsetItemSchema,
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the event was created' }),
    type: z
      .literal('webset.item.enriched')
      .default('webset.item.enriched')
      .meta({ description: 'The type of event' }),
  }),
  z.object({
    id: z.string().meta({ description: 'The unique identifier for the event' }),
    object: z.literal('event').default('event').meta({ description: 'The type of object' }),
    data: WebsetSearchSchema,
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the event was created' }),
    type: z
      .literal('webset.search.created')
      .default('webset.search.created')
      .meta({ description: 'The type of event' }),
  }),
  z.object({
    id: z.string().meta({ description: 'The unique identifier for the event' }),
    object: z.literal('event').default('event').meta({ description: 'The type of object' }),
    data: WebsetSearchSchema,
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the event was created' }),
    type: z
      .literal('webset.search.updated')
      .default('webset.search.updated')
      .meta({ description: 'The type of event' }),
  }),
  z.object({
    id: z.string().meta({ description: 'The unique identifier for the event' }),
    object: z.literal('event').default('event').meta({ description: 'The type of object' }),
    data: WebsetSearchSchema,
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the event was created' }),
    type: z
      .literal('webset.search.canceled')
      .default('webset.search.canceled')
      .meta({ description: 'The type of event' }),
  }),
  z.object({
    id: z.string().meta({ description: 'The unique identifier for the event' }),
    object: z.literal('event').default('event').meta({ description: 'The type of object' }),
    data: WebsetSearchSchema,
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the event was created' }),
    type: z
      .literal('webset.search.completed')
      .default('webset.search.completed')
      .meta({ description: 'The type of event' }),
  }),
  z.object({
    id: z.string().meta({ description: 'The unique identifier for the event' }),
    object: z.literal('event').default('event').meta({ description: 'The type of object' }),
    data: ImportSchema,
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the event was created' }),
    type: z
      .literal('import.created')
      .default('import.created')
      .meta({ description: 'The type of event' }),
  }),
  z.object({
    id: z.string().meta({ description: 'The unique identifier for the event' }),
    object: z.literal('event').default('event').meta({ description: 'The type of object' }),
    data: ImportSchema,
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the event was created' }),
    type: z
      .literal('import.completed')
      .default('import.completed')
      .meta({ description: 'The type of event' }),
  }),
  z.object({
    id: z.string().meta({ description: 'The unique identifier for the event' }),
    object: z.literal('event').default('event').meta({ description: 'The type of object' }),
    data: MonitorSchema,
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the event was created' }),
    type: z
      .literal('monitor.created')
      .default('monitor.created')
      .meta({ description: 'The type of event' }),
  }),
  z.object({
    id: z.string().meta({ description: 'The unique identifier for the event' }),
    object: z.literal('event').default('event').meta({ description: 'The type of object' }),
    data: MonitorSchema,
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the event was created' }),
    type: z
      .literal('monitor.updated')
      .default('monitor.updated')
      .meta({ description: 'The type of event' }),
  }),
  z.object({
    id: z.string().meta({ description: 'The unique identifier for the event' }),
    object: z.literal('event').default('event').meta({ description: 'The type of object' }),
    data: MonitorSchema,
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the event was created' }),
    type: z
      .literal('monitor.deleted')
      .default('monitor.deleted')
      .meta({ description: 'The type of event' }),
  }),
  z.object({
    id: z.string().meta({ description: 'The unique identifier for the event' }),
    object: z.literal('event').default('event').meta({ description: 'The type of object' }),
    data: MonitorRunSchema,
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the event was created' }),
    type: z
      .literal('monitor.run.created')
      .default('monitor.run.created')
      .meta({ description: 'The type of event' }),
  }),
  z.object({
    id: z.string().meta({ description: 'The unique identifier for the event' }),
    object: z.literal('event').default('event').meta({ description: 'The type of object' }),
    data: MonitorRunSchema,
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the event was created' }),
    type: z
      .literal('monitor.run.completed')
      .default('monitor.run.completed')
      .meta({ description: 'The type of event' }),
  }),
])

export type Event = z.infer<typeof EventSchema>

export const ListEventsResponseSchema = z.object({
  data: z.array(EventSchema).meta({ description: 'The list of events' }),
  hasMore: z.boolean().meta({ description: 'Whether there are more results to paginate through' }),
  nextCursor: z
    .string()
    .nullable()
    .meta({ description: 'The cursor to paginate through the next set of results' }),
})

export type ListEventsResponse = z.infer<typeof ListEventsResponseSchema>

export const AcceptHeaderParamsSchema = z
  .enum(['application/json', 'text/event-stream'])
  .meta({ description: 'Set to `text/event-stream` to receive server-sent events.' })
export const ExaBetaHeaderParamsSchema = z
  .string()
  .meta({
    description: 'Comma-separated beta feature tokens for opting into experimental features.',
  })
export const LastEventIdParamsSchema = z
  .string()
  .meta({ description: 'For SSE replay, return only events after this event ID.' })
export const BatchesBetaHeaderParamsSchema = z
  .literal('batches-2026-06-06')
  .meta({ description: 'Required beta token for the Batch API.' })

export const XRequestIdHeaderSchema = z.string()
export const XExaQueuedHeaderSchema = z.enum(['true', 'false'])
export const XExaQueueMsHeaderSchema = z.string()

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
  json: SearchRequestSchema,
  response: SearchResponseSchema,
})

export const postContentsHandler = defineHandler({
  json: ContentsRequestSchema,
  response: ContentsResponseSchema,
})

export const postAnswerHandler = defineHandler({
  json: AnswerRequestSchema,
  response: AnswerResponseSchema,
})

export const postFindSimilarHandler = defineHandler({
  json: FindSimilarRequestSchema,
  response: FindSimilarResponseSchema,
})

export const getMonitorsHandler = defineHandler({
  query: z.object({
    status: z
      .enum(['active', 'paused', 'disabled'])
      .meta({ description: 'Filter monitors by status' })
      .exactOptional(),
    cursor: z
      .string()
      .meta({ description: 'Pagination cursor from a previous response' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(50)
      .meta({ description: 'Number of results per page' })
      .exactOptional(),
    name: z
      .string()
      .max(250)
      .meta({ description: 'Filter monitors by name (case-insensitive substring match)' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Filter monitors by metadata key-value pairs (exact match, AND semantics). Use bracket notation: `metadata[key]=value`.',
      })
      .exactOptional(),
  }),
  response: ListSearchMonitorsResponseSchema,
})

export const postMonitorsHandler = defineHandler({
  json: CreateSearchMonitorParametersSchema,
  response: CreateSearchMonitorResponseSchema,
})

export const postMonitorsBatchHandler = defineHandler({
  json: BatchMonitorsRequestSchema,
  response: BatchMonitorsResponseSchema,
})

export const getMonitorsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: 'The monitor ID' }) }),
  response: SearchMonitorSchema,
})

export const deleteMonitorsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: 'The monitor ID' }) }),
  response: SearchMonitorSchema,
})

export const patchMonitorsIdHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: 'The monitor ID' }) }),
  json: UpdateSearchMonitorParametersSchema,
  response: SearchMonitorSchema,
})

export const postMonitorsIdTriggerHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: 'The monitor ID' }) }),
  response: TriggerSearchMonitorResponseSchema,
})

export const getMonitorsIdRunsHandler = defineHandler({
  param: z.object({ id: z.string().meta({ description: 'The monitor ID' }) }),
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Pagination cursor from a previous response' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(50)
      .meta({ description: 'Number of results per page' })
      .exactOptional(),
  }),
  response: ListSearchMonitorRunsResponseSchema,
})

export const getMonitorsIdRunsRunIdHandler = defineHandler({
  param: z.object({
    id: z.string().meta({ description: 'The monitor ID' }),
    runId: z.string().meta({ description: 'The run ID' }),
  }),
  response: SearchMonitorRunSchema,
})

export const getAgentRunsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Number of results per page' })
      .exactOptional(),
    cursor: AgentRunIdSchema.meta({
      description:
        'Cursor for pagination. Use the `nextCursor` value from the previous run list response.',
    }).exactOptional(),
  }),
  response: AgentRunListSchema,
})

export const postAgentRunsHandler = defineHandler({
  header: z.object({
    accept: z
      .enum(['application/json', 'text/event-stream'])
      .meta({ description: 'Set to `text/event-stream` to receive server-sent events.' })
      .exactOptional(),
    'exa-beta': z
      .string()
      .meta({
        description: 'Comma-separated beta feature tokens for opting into experimental features.',
      })
      .exactOptional(),
  }),
  json: CreateAgentRunRequestSchema,
  response: AgentRunSchema,
})

export const getAgentRunsIdHandler = defineHandler({
  param: z.object({ id: AgentRunIdSchema.meta({ description: 'Agent run ID.' }) }),
  response: AgentRunSchema,
})

export const deleteAgentRunsIdHandler = defineHandler({
  param: z.object({ id: AgentRunIdSchema.meta({ description: 'Agent run ID.' }) }),
  response: DeleteAgentRunResponseSchema,
})

export const postAgentRunsIdCancelHandler = defineHandler({
  param: z.object({ id: AgentRunIdSchema.meta({ description: 'Agent run ID.' }) }),
  response: AgentRunSchema,
})

export const postAgentRunsIdStopHandler = defineHandler({
  param: z.object({ id: AgentRunIdSchema.meta({ description: 'Agent run ID.' }) }),
  response: AgentRunSchema,
})

export const getAgentRunsIdEventsHandler = defineHandler({
  param: z.object({ id: AgentRunIdSchema.meta({ description: 'Agent run ID.' }) }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .meta({ description: 'Number of results per page' })
      .exactOptional(),
    cursor: z
      .string()
      .meta({
        description:
          'Cursor for pagination. Use the `nextCursor` value from the previous event list response.',
      })
      .exactOptional(),
  }),
  header: z.object({
    accept: z
      .enum(['application/json', 'text/event-stream'])
      .meta({ description: 'Set to `text/event-stream` to receive server-sent events.' })
      .exactOptional(),
    'last-event-id': z
      .string()
      .meta({ description: 'For SSE replay, return only events after this event ID.' })
      .exactOptional(),
  }),
  response: AgentRunEventListSchema,
})

export const getBatchesHandler = defineHandler({
  query: z.object({
    cursor: z
      .string()
      .meta({ description: 'Pagination cursor from a previous response' })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(100)
      .meta({
        description:
          'Maximum number of batches to return per page. Defaults to 100 when omitted; there is no upper bound.',
      })
      .exactOptional(),
    status: z
      .literal('completed')
      .meta({
        description:
          'Return only completed batches, ordered by expiry. Send it on every page request when paginating.',
      })
      .exactOptional(),
  }),
  header: z.object({
    'exa-beta': z
      .literal('batches-2026-06-06')
      .meta({ description: 'Required beta token for the Batch API.' }),
  }),
  response: BatchListSchema,
})

export const postBatchesHandler = defineHandler({
  header: z.object({
    'exa-beta': z
      .literal('batches-2026-06-06')
      .meta({ description: 'Required beta token for the Batch API.' }),
  }),
  json: CreateBatchRequestSchema,
  response: BatchSchema,
})

export const getBatchesIdHandler = defineHandler({
  param: z.object({ id: z.string().min(1).meta({ description: 'Batch ID.' }) }),
  header: z.object({
    'exa-beta': z
      .literal('batches-2026-06-06')
      .meta({ description: 'Required beta token for the Batch API.' }),
  }),
  response: BatchSchema,
})

export const deleteBatchesIdHandler = defineHandler({
  param: z.object({ id: z.string().min(1).meta({ description: 'Batch ID.' }) }),
  header: z.object({
    'exa-beta': z
      .literal('batches-2026-06-06')
      .meta({ description: 'Required beta token for the Batch API.' }),
  }),
  response: DeletedBatchSchema,
})

export const postBatchesIdCancelHandler = defineHandler({
  param: z.object({ id: z.string().min(1).meta({ description: 'Batch ID.' }) }),
  header: z.object({
    'exa-beta': z
      .literal('batches-2026-06-06')
      .meta({ description: 'Required beta token for the Batch API.' }),
  }),
  response: BatchSchema,
})

export const getV0TeamsMeHandler = defineHandler({ response: WebsetsTeamInfoSchema })

export const getV0WebsetsHandler = defineHandler({
  query: z.object({
    cursor: z.string().min(1).exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    search: z.string().min(2).max(50).exactOptional(),
  }),
  response: ListWebsetsResponseSchema,
})

export const postV0WebsetsHandler = defineHandler({
  json: CreateWebsetParametersSchema,
  response: WebsetSchema,
})

export const getV0WebsetsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('items')),
      )
      .exactOptional(),
  }),
  response: GetWebsetResponseSchema,
})

export const postV0WebsetsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: UpdateWebsetRequestSchema,
  response: WebsetSchema,
})

export const deleteV0WebsetsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: WebsetSchema,
})

export const postV0WebsetsIdCancelHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: WebsetSchema,
})

export const postV0WebsetsWebsetSearchesHandler = defineHandler({
  param: z.object({ webset: z.string() }),
  json: CreateWebsetSearchParametersSchema,
  response: WebsetSearchSchema,
})

export const getV0WebsetsWebsetSearchesIdHandler = defineHandler({
  param: z.object({ webset: z.string(), id: z.string() }),
  response: WebsetSearchSchema,
})

export const postV0WebsetsWebsetSearchesIdCancelHandler = defineHandler({
  param: z.object({ webset: z.string(), id: z.string() }),
  response: WebsetSearchSchema,
})

export const postV0WebsetsWebsetEnrichmentsHandler = defineHandler({
  param: z.object({ webset: z.string() }),
  json: CreateEnrichmentParametersSchema,
  response: WebsetEnrichmentSchema,
})

export const getV0WebsetsWebsetEnrichmentsIdHandler = defineHandler({
  param: z.object({ webset: z.string(), id: z.string() }),
  response: WebsetEnrichmentSchema,
})

export const deleteV0WebsetsWebsetEnrichmentsIdHandler = defineHandler({
  param: z.object({ webset: z.string(), id: z.string() }),
  response: WebsetEnrichmentSchema,
})

export const patchV0WebsetsWebsetEnrichmentsIdHandler = defineHandler({
  param: z.object({ webset: z.string(), id: z.string() }),
  json: UpdateEnrichmentParametersSchema,
})

export const postV0WebsetsWebsetEnrichmentsIdCancelHandler = defineHandler({
  param: z.object({ webset: z.string(), id: z.string() }),
  response: WebsetEnrichmentSchema,
})

export const getV0WebsetsWebsetItemsIdHandler = defineHandler({
  param: z.object({ webset: z.string(), id: z.string() }),
  response: WebsetItemSchema,
})

export const deleteV0WebsetsWebsetItemsIdHandler = defineHandler({
  param: z.object({ webset: z.string(), id: z.string() }),
  response: WebsetItemSchema,
})

export const getV0WebsetsWebsetItemsHandler = defineHandler({
  param: z.object({ webset: z.string() }),
  query: z.object({
    cursor: z.string().min(1).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    sourceId: z.string().exactOptional(),
  }),
  response: ListWebsetItemResponseSchema,
})

export const postV0WebsetsPreviewHandler = defineHandler({
  query: z.object({ search: z.stringbool().exactOptional() }),
  json: PreviewWebsetParametersSchema,
  response: PreviewWebsetResponseSchema,
})

export const getV0MonitorsHandler = defineHandler({
  query: z.object({
    cursor: z.string().min(1).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(25)
      .exactOptional(),
    websetId: z.string().exactOptional(),
  }),
  response: ListMonitorsResponseSchema,
})

export const postV0MonitorsHandler = defineHandler({
  json: CreateMonitorParametersSchema,
  response: MonitorSchema,
})

export const getV0MonitorsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: MonitorSchema,
})

export const deleteV0MonitorsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: MonitorSchema,
})

export const patchV0MonitorsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: UpdateMonitorSchema,
  response: MonitorSchema,
})

export const getV0MonitorsMonitorRunsHandler = defineHandler({
  param: z.object({ monitor: z.string() }),
  response: ListMonitorRunsResponseSchema,
})

export const getV0MonitorsMonitorRunsIdHandler = defineHandler({
  param: z.object({ monitor: z.string(), id: z.string() }),
  response: MonitorRunSchema,
})

export const getV0ImportsHandler = defineHandler({
  query: z.object({
    cursor: z.string().min(1).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(25)
      .exactOptional(),
  }),
  response: ListImportsResponseSchema,
})

export const postV0ImportsHandler = defineHandler({
  json: CreateImportParametersSchema,
  response: CreateImportResponseSchema,
})

export const getV0ImportsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ImportSchema,
})

export const deleteV0ImportsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ImportSchema,
})

export const patchV0ImportsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: UpdateImportSchema,
  response: ImportSchema,
})

export const getV0WebhooksHandler = defineHandler({
  query: z.object({
    cursor: z.string().min(1).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(25)
      .exactOptional(),
  }),
  response: ListWebhooksResponseSchema,
})

export const postV0WebhooksHandler = defineHandler({
  json: CreateWebhookParametersSchema,
  response: WebhookSchema,
})

export const getV0WebhooksIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: WebhookSchema,
})

export const deleteV0WebhooksIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: WebhookSchema,
})

export const patchV0WebhooksIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: UpdateWebhookParametersSchema,
  response: WebhookSchema,
})

export const getV0WebhooksIdAttemptsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    cursor: z.string().min(1).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(25)
      .exactOptional(),
    eventType: EventTypeSchema.exactOptional(),
    successful: z.stringbool().exactOptional(),
  }),
  response: ListWebhookAttemptsResponseSchema,
})

export const getV0EventsHandler = defineHandler({
  query: z.object({
    cursor: z.string().min(1).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(25)
      .exactOptional(),
    types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
    createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: ListEventsResponseSchema,
})

export const getV0EventsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: EventSchema,
})
