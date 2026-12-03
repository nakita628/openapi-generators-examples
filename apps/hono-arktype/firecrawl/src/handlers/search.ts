import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        query: type('string')
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('The search query'),
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Maximum number of results to return (per source type when using multiple sources)',
        ),
        'sources?': type(
          type(
            type(
              type(
                type({
                  type: "'web'",
                  'tbs?': type('string').describe(
                    'Time-based search parameter. Supports predefined time ranges (`qdr:h`, `qdr:d`, `qdr:w`, `qdr:m`, `qdr:y`), custom date ranges (`cdr:1,cd_min:MM/DD/YYYY,cd_max:MM/DD/YYYY`), and sort by date (`sbd:1`). Values can be combined, e.g. `sbd:1,qdr:w`.',
                  ),
                  'location?': type('string').describe('Location parameter for search results'),
                }),
              ).or(type({ type: "'images'" })),
            ).or(type({ type: "'news'" })),
          ).or(type({ type: "'alexandria'", '+': 'reject' })),
        )
          .array()
          .describe(
            'Sources to search. Will determine the arrays available in the response. Defaults to [\'web\']. The plain string form (e.g. `["web", "alexandria"]`) is also accepted. The `alexandria` source returns tool contracts discovered from the Alexandria catalogue in `data.tools` instead of search results; it is free and is never counted in `creditsUsed`. Requires the team\'s Alexandria access to be enabled (403 otherwise).',
          ),
        'domainTools?': type('boolean').describe(
          'Include tool contracts whose provider matches the domains of the returned web results. Defaults to on when `alexandria` is among the sources; set `false` to disable, or `true` alone to add domain-matched tools beside ordinary web results. Free.',
        ),
        'toolDetail?': type("'compact' | 'summary' | 'full'").describe(
          'How much of each tool contract to return in `data.tools`. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`.',
        ),
        'categories?': type(
          type(
            type(type(type({ type: "'developer'" })).or(type({ type: "'gov'" }))).or(
              type({ type: "'research'" }),
            ),
          ).or(type({ type: "'pdf'" })),
        )
          .array()
          .describe(
            'Categories to filter results by. Defaults to [], which means results will not be filtered by any categories.',
          ),
        'includeDomains?': type(
          type(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        )
          .array()
          .describe(
            'Restricts search results to the specified domains. Domains should be hostnames only, without protocol or path. Cannot be used with excludeDomains.',
          ),
        'excludeDomains?': type(
          type(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        )
          .array()
          .describe(
            'Excludes search results from the specified domains. Domains should be hostnames only, without protocol or path. Cannot be used with includeDomains.',
          ),
        'tbs?': type('string').describe(
          'Time-based search parameter. Supports predefined time ranges (`qdr:h`, `qdr:d`, `qdr:w`, `qdr:m`, `qdr:y`), custom date ranges (`cdr:1,cd_min:MM/DD/YYYY,cd_max:MM/DD/YYYY`), and sort by date (`sbd:1`). Values can be combined, e.g. `sbd:1,qdr:w`.',
        ),
        'location?': type('string').describe(
          'Location parameter for search results (e.g. `San Francisco,California,United States`). For best results, set both this and the `country` parameter.',
        ),
        'country?': type('string').describe(
          'ISO country code for geo-targeting search results (e.g. `US`). For best results, set both this and the `location` parameter.',
        ),
        'safe?': type('boolean').describe(
          'When `true`, filters explicit content from search results (SafeSearch). Omit to keep the default behavior, which does not apply the filter.',
        ),
        'timeout?': type('number.integer').describe('Timeout in milliseconds'),
        'ignoreInvalidURLs?': type('boolean').describe(
          'Excludes URLs from the search results that are invalid for other Firecrawl endpoints. This helps reduce errors if you are piping data from search into other Firecrawl API endpoints.',
        ),
        'highlights?': type('boolean').describe(
          'Generate query-relevant highlights for search results. Set to false to return provider descriptions or snippets without highlighting.',
        ),
        'enterprise?': type("'anon' | 'zdr'")
          .array()
          .describe(
            'Enterprise search options for Zero Data Retention (ZDR). Use `["zdr"]` for end-to-end ZDR (10 credits / 10 results) or `["anon"]` for anonymized ZDR (2 credits / 10 results). Must be enabled for your team.',
          ),
        'scrapeOptions?': ScrapeOptionsSchema.describe('Options for scraping search results'),
        'threatProtection?': ThreatProtectionOverrideSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/:jobId/feedback',
    sValidator('param', type({ jobId: 'string.uuid' })),
    sValidator('json', SearchFeedbackRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/research/papers',
    sValidator(
      'query',
      type({
        query: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'k?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'authors?': 'string',
        'categories?': 'string',
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/research/papers/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'query?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'k?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/research/papers/:id/similar',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        intent: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'mode?': "'similar' | 'citers' | 'references'",
        'k?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'rerank?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'anchor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/developer',
    sValidator(
      'query',
      type({
        query: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'k?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'doc' | 'issue' | 'pull_request' | 'readme'").array(),
        ),
        'repos?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sources?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                ),
            ).array(),
          ).and(type('unknown[] <= 20')),
        ),
        'skills?': "'only'",
        'passages?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 5'),
        'language?': 'string',
        'topic?': 'string',
        'license?': 'string',
        'min_stars?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'max_stars?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fork?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/developer',
    sValidator(
      'json',
      type({
        query: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'k?': 'number.integer >= 1 & number.integer <= 100',
        'types?': type("'doc' | 'issue' | 'pull_request' | 'readme'").array(),
        'repos?': type('string[]').describe(
          'Repository slugs to scope the repository half of the index to. Applies to the `issue`, `pull_request`, and `readme` types only. Sent together with `sources`, the two halves are combined rather than intersected. Returns 400 when no repository type is in `types`, reporting that `repos` cannot match any requested type and that you should add repository types or drop `repos`.',
        ),
        'sources?': type(
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
              ),
          ).array(),
        )
          .and(type('unknown[] <= 20'))
          .describe(
            'Documentation source ids to scope the documentation half to, at most 20. Applies to the `doc` type only. Not a fixed enum: ids reflect the documentation sites in the index and the set grows over time. Returns 400 with `sources cannot match any requested type; add doc or drop sources` when `doc` is not in `types`.',
          ),
        'skills?': type("'only'").describe(
          'Set to `only` to limit the search to indexed agent-skill files.',
        ),
        'passages?': 'number.integer >= 1 & number.integer <= 5',
        'language?': type('string').describe(
          'Repository primary language, such as `Rust`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. See [how the repository filters scope a search](/api-reference/endpoint/developer-search#how-the-repository-filters-scope-a-search).',
        ),
        'topic?': type('string').describe(
          'Repository topic, such as `async`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
        ),
        'license?': type('string').describe(
          'Repository license, such as `MIT`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
        ),
        'min_stars?': type('number.integer >= 0').describe(
          'Lower bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
        ),
        'max_stars?': type('number.integer >= 0').describe(
          'Upper bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
        ),
        'archived?': type('boolean').describe(
          'Include or exclude archived repositories. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
        ),
        'fork?': type('boolean').describe(
          'Include or exclude forks. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/gov',
    sValidator(
      'query',
      type({
        query: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'k?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'jurisdiction?': type('string').and(/^us(-[a-zA-Z]{2})?$/),
        'court?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'courtType?':
          "'federal-supreme' | 'federal-appellate' | 'federal-district' | 'federal-bankruptcy' | 'federal-special' | 'military' | 'state-supreme' | 'state-appellate' | 'state-trial' | 'state-special' | 'state-attorney-general'",
        'cites?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'domain?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/gov',
    sValidator(
      'json',
      type({
        query: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Natural-language question or search phrase.'),
        'k?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Number of results to return.',
        ),
        'jurisdiction?': type('string')
          .and(/^us(-[a-zA-Z]{2})?$/)
          .describe(
            'Keep only pages of one jurisdiction: `us` for federal, or `us-` plus a two-letter state or territory code, such as `us-ca` or `us-dc`.',
          ),
        'court?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Keep only pages labeled for one court, by CourtListener court id, such as `scotus`, `ca9` or `nysd`.',
          ),
        'courtType?': type(
          "'federal-supreme' | 'federal-appellate' | 'federal-district' | 'federal-bankruptcy' | 'federal-special' | 'military' | 'state-supreme' | 'state-appellate' | 'state-trial' | 'state-special' | 'state-attorney-general'",
        ).describe(
          'Keep only pages from one type of court: `federal-supreme`, `federal-appellate`, `federal-district`, `federal-bankruptcy`, `federal-special`, `military`, `state-supreme`, `state-appellate`, `state-trial`, `state-special`, `state-attorney-general`.',
        ),
        'cites?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Keep only pages that cite one law or case, as a printed citation such as `42 U.S.C. § 1983` or `5 U.S. 137`, or a citation id such as `us:usc:42:1983`.',
          ),
        'domain?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Keep only pages from one site, such as `irs.gov`.'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
