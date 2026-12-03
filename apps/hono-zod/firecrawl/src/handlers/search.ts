import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ScrapeOptionsSchema,
  SearchFeedbackRequestSchema,
  ThreatProtectionOverrideSchema,
} from '../components'

export const searchHandler = new Hono()
  .post(
    '/search',
    sValidator(
      'json',
      z.object({
        query: z.string().max(500).meta({ description: 'The search query' }),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(10)
          .meta({
            description:
              'Maximum number of results to return (per source type when using multiple sources)',
          })
          .exactOptional(),
        sources: z
          .array(
            z.xor([
              z.object({
                type: z.literal('web'),
                tbs: z
                  .string()
                  .meta({
                    description:
                      'Time-based search parameter. Supports predefined time ranges (`qdr:h`, `qdr:d`, `qdr:w`, `qdr:m`, `qdr:y`), custom date ranges (`cdr:1,cd_min:MM/DD/YYYY,cd_max:MM/DD/YYYY`), and sort by date (`sbd:1`). Values can be combined, e.g. `sbd:1,qdr:w`.',
                  })
                  .exactOptional(),
                location: z
                  .string()
                  .meta({ description: 'Location parameter for search results' })
                  .exactOptional(),
              }),
              z.object({ type: z.literal('images') }),
              z.object({ type: z.literal('news') }),
              z.strictObject({ type: z.literal('alexandria') }),
            ]),
          )
          .meta({
            description:
              'Sources to search. Will determine the arrays available in the response. Defaults to [\'web\']. The plain string form (e.g. `["web", "alexandria"]`) is also accepted. The `alexandria` source returns tool contracts discovered from the Alexandria catalogue in `data.tools` instead of search results; it is free and is never counted in `creditsUsed`. Requires the team\'s Alexandria access to be enabled (403 otherwise).',
          })
          .exactOptional(),
        domainTools: z
          .boolean()
          .meta({
            description:
              'Include tool contracts whose provider matches the domains of the returned web results. Defaults to on when `alexandria` is among the sources; set `false` to disable, or `true` alone to add domain-matched tools beside ordinary web results. Free.',
          })
          .exactOptional(),
        toolDetail: z
          .enum(['compact', 'summary', 'full'])
          .default('compact')
          .meta({
            description:
              'How much of each tool contract to return in `data.tools`. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`.',
          })
          .exactOptional(),
        categories: z
          .array(
            z.xor([
              z.object({ type: z.literal('developer') }),
              z.object({ type: z.literal('gov') }),
              z.object({ type: z.literal('research') }),
              z.object({ type: z.literal('pdf') }),
            ]),
          )
          .meta({
            description:
              'Categories to filter results by. Defaults to [], which means results will not be filtered by any categories.',
          })
          .exactOptional(),
        includeDomains: z
          .array(z.hostname())
          .meta({
            description:
              'Restricts search results to the specified domains. Domains should be hostnames only, without protocol or path. Cannot be used with excludeDomains.',
          })
          .exactOptional(),
        excludeDomains: z
          .array(z.hostname())
          .meta({
            description:
              'Excludes search results from the specified domains. Domains should be hostnames only, without protocol or path. Cannot be used with includeDomains.',
          })
          .exactOptional(),
        tbs: z
          .string()
          .meta({
            description:
              'Time-based search parameter. Supports predefined time ranges (`qdr:h`, `qdr:d`, `qdr:w`, `qdr:m`, `qdr:y`), custom date ranges (`cdr:1,cd_min:MM/DD/YYYY,cd_max:MM/DD/YYYY`), and sort by date (`sbd:1`). Values can be combined, e.g. `sbd:1,qdr:w`.',
          })
          .exactOptional(),
        location: z
          .string()
          .meta({
            description:
              'Location parameter for search results (e.g. `San Francisco,California,United States`). For best results, set both this and the `country` parameter.',
          })
          .exactOptional(),
        country: z
          .string()
          .default('US')
          .meta({
            description:
              'ISO country code for geo-targeting search results (e.g. `US`). For best results, set both this and the `location` parameter.',
          })
          .exactOptional(),
        safe: z
          .boolean()
          .meta({
            description:
              'When `true`, filters explicit content from search results (SafeSearch). Omit to keep the default behavior, which does not apply the filter.',
          })
          .exactOptional(),
        timeout: z
          .int()
          .default(60000)
          .meta({ description: 'Timeout in milliseconds' })
          .exactOptional(),
        ignoreInvalidURLs: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Excludes URLs from the search results that are invalid for other Firecrawl endpoints. This helps reduce errors if you are piping data from search into other Firecrawl API endpoints.',
          })
          .exactOptional(),
        highlights: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Generate query-relevant highlights for search results. Set to false to return provider descriptions or snippets without highlighting.',
          })
          .exactOptional(),
        enterprise: z
          .array(z.enum(['anon', 'zdr']))
          .meta({
            description:
              'Enterprise search options for Zero Data Retention (ZDR). Use `["zdr"]` for end-to-end ZDR (10 credits / 10 results) or `["anon"]` for anonymized ZDR (2 credits / 10 results). Must be enabled for your team.',
          })
          .exactOptional(),
        scrapeOptions: ScrapeOptionsSchema.default({})
          .meta({ description: 'Options for scraping search results' })
          .exactOptional(),
        threatProtection: ThreatProtectionOverrideSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/:jobId/feedback',
    sValidator('param', z.object({ jobId: z.uuid() })),
    sValidator('json', SearchFeedbackRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/research/papers',
    sValidator(
      'query',
      z.object({
        query: z.string().min(1),
        k: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(40)
          .exactOptional(),
        authors: z.string().exactOptional(),
        categories: z.string().exactOptional(),
        from: z.iso.date().exactOptional(),
        to: z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/research/papers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        query: z.string().min(1).exactOptional(),
        k: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .default(4)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/research/papers/:id/similar',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        intent: z.string().min(1),
        mode: z.enum(['similar', 'citers', 'references']).default('similar').exactOptional(),
        k: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(40)
          .exactOptional(),
        rerank: z.stringbool().exactOptional(),
        anchor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/developer',
    sValidator(
      'query',
      z.object({
        query: z.string().min(1),
        k: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['doc', 'issue', 'pull_request', 'readme'])),
          )
          .exactOptional(),
        repos: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sources: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().min(1).max(512)).max(20),
          )
          .exactOptional(),
        skills: z.literal('only').exactOptional(),
        passages: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(5),
          )
          .default(1)
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['Rust'] })
          .exactOptional(),
        topic: z
          .string()
          .meta({ examples: ['async'] })
          .exactOptional(),
        license: z
          .string()
          .meta({ examples: ['MIT'] })
          .exactOptional(),
        min_stars: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        max_stars: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        archived: z.stringbool().exactOptional(),
        fork: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/developer',
    sValidator(
      'json',
      z.object({
        query: z.string().min(1),
        k: z.int().min(1).max(100).default(10).exactOptional(),
        types: z.array(z.enum(['doc', 'issue', 'pull_request', 'readme'])).exactOptional(),
        repos: z
          .array(z.string())
          .meta({
            description:
              'Repository slugs to scope the repository half of the index to. Applies to the `issue`, `pull_request`, and `readme` types only. Sent together with `sources`, the two halves are combined rather than intersected. Returns 400 when no repository type is in `types`, reporting that `repos` cannot match any requested type and that you should add repository types or drop `repos`.',
          })
          .exactOptional(),
        sources: z
          .array(z.string().min(1).max(512))
          .max(20)
          .meta({
            description:
              'Documentation source ids to scope the documentation half to, at most 20. Applies to the `doc` type only. Not a fixed enum: ids reflect the documentation sites in the index and the set grows over time. Returns 400 with `sources cannot match any requested type; add doc or drop sources` when `doc` is not in `types`.',
          })
          .exactOptional(),
        skills: z
          .literal('only')
          .meta({ description: 'Set to `only` to limit the search to indexed agent-skill files.' })
          .exactOptional(),
        passages: z.int().min(1).max(5).default(1).exactOptional(),
        language: z
          .string()
          .meta({
            description:
              'Repository primary language, such as `Rust`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. See [how the repository filters scope a search](/api-reference/endpoint/developer-search#how-the-repository-filters-scope-a-search).',
            examples: ['Rust'],
          })
          .exactOptional(),
        topic: z
          .string()
          .meta({
            description:
              'Repository topic, such as `async`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
            examples: ['async'],
          })
          .exactOptional(),
        license: z
          .string()
          .meta({
            description:
              'Repository license, such as `MIT`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
            examples: ['MIT'],
          })
          .exactOptional(),
        min_stars: z
          .int()
          .min(0)
          .meta({
            description:
              'Lower bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
          })
          .exactOptional(),
        max_stars: z
          .int()
          .min(0)
          .meta({
            description:
              'Upper bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
          })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({
            description:
              'Include or exclude archived repositories. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
          })
          .exactOptional(),
        fork: z
          .boolean()
          .meta({
            description:
              'Include or exclude forks. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/gov',
    sValidator(
      'query',
      z.object({
        query: z.string().min(1),
        k: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        jurisdiction: z
          .string()
          .regex(/^us(-[a-zA-Z]{2})?$/)
          .exactOptional(),
        court: z.string().min(1).exactOptional(),
        courtType: z
          .enum([
            'federal-supreme',
            'federal-appellate',
            'federal-district',
            'federal-bankruptcy',
            'federal-special',
            'military',
            'state-supreme',
            'state-appellate',
            'state-trial',
            'state-special',
            'state-attorney-general',
          ])
          .exactOptional(),
        cites: z.string().min(1).exactOptional(),
        domain: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/gov',
    sValidator(
      'json',
      z.strictObject({
        query: z
          .string()
          .min(1)
          .meta({ description: 'Natural-language question or search phrase.' }),
        k: z
          .int()
          .min(1)
          .max(100)
          .default(10)
          .meta({ description: 'Number of results to return.' })
          .exactOptional(),
        jurisdiction: z
          .string()
          .regex(/^us(-[a-zA-Z]{2})?$/)
          .meta({
            description:
              'Keep only pages of one jurisdiction: `us` for federal, or `us-` plus a two-letter state or territory code, such as `us-ca` or `us-dc`.',
          })
          .exactOptional(),
        court: z
          .string()
          .min(1)
          .meta({
            description:
              'Keep only pages labeled for one court, by CourtListener court id, such as `scotus`, `ca9` or `nysd`.',
          })
          .exactOptional(),
        courtType: z
          .enum([
            'federal-supreme',
            'federal-appellate',
            'federal-district',
            'federal-bankruptcy',
            'federal-special',
            'military',
            'state-supreme',
            'state-appellate',
            'state-trial',
            'state-special',
            'state-attorney-general',
          ])
          .meta({
            description:
              'Keep only pages from one type of court: `federal-supreme`, `federal-appellate`, `federal-district`, `federal-bankruptcy`, `federal-special`, `military`, `state-supreme`, `state-appellate`, `state-trial`, `state-special`, `state-attorney-general`.',
          })
          .exactOptional(),
        cites: z
          .string()
          .min(1)
          .meta({
            description:
              'Keep only pages that cite one law or case, as a printed citation such as `42 U.S.C. § 1983` or `5 U.S. 137`, or a citation id such as `us:usc:42:1983`.',
          })
          .exactOptional(),
        domain: z
          .string()
          .min(1)
          .meta({ description: 'Keep only pages from one site, such as `irs.gov`.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
