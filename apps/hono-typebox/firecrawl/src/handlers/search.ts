import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ScrapeOptionsSchema,
  SearchFeedbackRequestSchema,
  ThreatProtectionOverrideSchema,
} from '../components'

export const searchHandler = new Hono()
  .post(
    '/search',
    tbValidator(
      'json',
      Type.Object({
        query: Type.String({ maxLength: 500, description: 'The search query' }),
        limit: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 100,
            description:
              'Maximum number of results to return (per source type when using multiple sources)',
            default: 10,
          }),
        ),
        sources: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Object({
                type: Type.Literal('web'),
                tbs: Type.Optional(
                  Type.String({
                    description:
                      'Time-based search parameter. Supports predefined time ranges (`qdr:h`, `qdr:d`, `qdr:w`, `qdr:m`, `qdr:y`), custom date ranges (`cdr:1,cd_min:MM/DD/YYYY,cd_max:MM/DD/YYYY`), and sort by date (`sbd:1`). Values can be combined, e.g. `sbd:1,qdr:w`.',
                  }),
                ),
                location: Type.Optional(
                  Type.String({ description: 'Location parameter for search results' }),
                ),
              }),
              Type.Object({ type: Type.Literal('images') }),
              Type.Object({ type: Type.Literal('news') }),
              Type.Object({ type: Type.Literal('alexandria') }, { additionalProperties: false }),
            ]),
            {
              description:
                'Sources to search. Will determine the arrays available in the response. Defaults to [\'web\']. The plain string form (e.g. `["web", "alexandria"]`) is also accepted. The `alexandria` source returns tool contracts discovered from the Alexandria catalogue in `data.tools` instead of search results; it is free and is never counted in `creditsUsed`. Requires the team\'s Alexandria access to be enabled (403 otherwise).',
            },
          ),
        ),
        domainTools: Type.Optional(
          Type.Boolean({
            description:
              'Include tool contracts whose provider matches the domains of the returned web results. Defaults to on when `alexandria` is among the sources; set `false` to disable, or `true` alone to add domain-matched tools beside ordinary web results. Free.',
          }),
        ),
        toolDetail: Type.Optional(
          Type.Union([Type.Literal('compact'), Type.Literal('summary'), Type.Literal('full')], {
            description:
              'How much of each tool contract to return in `data.tools`. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`.',
            default: 'compact',
          }),
        ),
        categories: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Object({ type: Type.Literal('developer') }),
              Type.Object({ type: Type.Literal('gov') }),
              Type.Object({ type: Type.Literal('research') }),
              Type.Object({ type: Type.Literal('pdf') }),
            ]),
            {
              description:
                'Categories to filter results by. Defaults to [], which means results will not be filtered by any categories.',
            },
          ),
        ),
        includeDomains: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Restricts search results to the specified domains. Domains should be hostnames only, without protocol or path. Cannot be used with excludeDomains.',
          }),
        ),
        excludeDomains: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Excludes search results from the specified domains. Domains should be hostnames only, without protocol or path. Cannot be used with includeDomains.',
          }),
        ),
        tbs: Type.Optional(
          Type.String({
            description:
              'Time-based search parameter. Supports predefined time ranges (`qdr:h`, `qdr:d`, `qdr:w`, `qdr:m`, `qdr:y`), custom date ranges (`cdr:1,cd_min:MM/DD/YYYY,cd_max:MM/DD/YYYY`), and sort by date (`sbd:1`). Values can be combined, e.g. `sbd:1,qdr:w`.',
          }),
        ),
        location: Type.Optional(
          Type.String({
            description:
              'Location parameter for search results (e.g. `San Francisco,California,United States`). For best results, set both this and the `country` parameter.',
          }),
        ),
        country: Type.Optional(
          Type.String({
            description:
              'ISO country code for geo-targeting search results (e.g. `US`). For best results, set both this and the `location` parameter.',
            default: 'US',
          }),
        ),
        safe: Type.Optional(
          Type.Boolean({
            description:
              'When `true`, filters explicit content from search results (SafeSearch). Omit to keep the default behavior, which does not apply the filter.',
          }),
        ),
        timeout: Type.Optional(
          Type.Integer({ description: 'Timeout in milliseconds', default: 60000 }),
        ),
        ignoreInvalidURLs: Type.Optional(
          Type.Boolean({
            description:
              'Excludes URLs from the search results that are invalid for other Firecrawl endpoints. This helps reduce errors if you are piping data from search into other Firecrawl API endpoints.',
            default: false,
          }),
        ),
        highlights: Type.Optional(
          Type.Boolean({
            description:
              'Generate query-relevant highlights for search results. Set to false to return provider descriptions or snippets without highlighting.',
            default: true,
          }),
        ),
        enterprise: Type.Optional(
          Type.Array(Type.Union([Type.Literal('anon'), Type.Literal('zdr')]), {
            description:
              'Enterprise search options for Zero Data Retention (ZDR). Use `["zdr"]` for end-to-end ZDR (10 credits / 10 results) or `["anon"]` for anonymized ZDR (2 credits / 10 results). Must be enabled for your team.',
          }),
        ),
        scrapeOptions: Type.Optional(
          Type.Intersect([ScrapeOptionsSchema], {
            default: {},
            description: 'Options for scraping search results',
          }),
        ),
        threatProtection: Type.Optional(ThreatProtectionOverrideSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/:jobId/feedback',
    tbValidator('param', Type.Object({ jobId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', SearchFeedbackRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/research/papers',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String({ minLength: 1 }),
        k: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '40' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        authors: Type.Optional(Type.String()),
        categories: Type.Optional(Type.String()),
        from: Type.Optional(Type.String({ format: 'date' })),
        to: Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/research/papers/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String({ minLength: 1 })),
        k: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '4' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/research/papers/:id/similar',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        intent: Type.String({ minLength: 1 }),
        mode: Type.Optional(
          Type.Union(
            [Type.Literal('similar'), Type.Literal('citers'), Type.Literal('references')],
            { default: 'similar' },
          ),
        ),
        k: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '40' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        rerank: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        anchor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/developer',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String({ minLength: 1 }),
        k: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        types: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('doc'),
              Type.Literal('issue'),
              Type.Literal('pull_request'),
              Type.Literal('readme'),
            ]),
          ),
        ),
        repos: Type.Optional(Type.Array(Type.String())),
        sources: Type.Optional(
          Type.Array(Type.String({ minLength: 1, maxLength: 512 }), { maxItems: 20 }),
        ),
        skills: Type.Optional(Type.Literal('only')),
        passages: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 5,
              () => 'must be <= 5',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        language: Type.Optional(Type.String({ examples: ['Rust'] })),
        topic: Type.Optional(Type.String({ examples: ['async'] })),
        license: Type.Optional(Type.String({ examples: ['MIT'] })),
        min_stars: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        max_stars: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        fork: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/developer',
    tbValidator(
      'json',
      Type.Object({
        query: Type.String({ minLength: 1 }),
        k: Type.Optional(Type.Integer({ minimum: 1, maximum: 100, default: 10 })),
        types: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('doc'),
              Type.Literal('issue'),
              Type.Literal('pull_request'),
              Type.Literal('readme'),
            ]),
          ),
        ),
        repos: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Repository slugs to scope the repository half of the index to. Applies to the `issue`, `pull_request`, and `readme` types only. Sent together with `sources`, the two halves are combined rather than intersected. Returns 400 when no repository type is in `types`, reporting that `repos` cannot match any requested type and that you should add repository types or drop `repos`.',
          }),
        ),
        sources: Type.Optional(
          Type.Array(Type.String({ minLength: 1, maxLength: 512 }), {
            maxItems: 20,
            description:
              'Documentation source ids to scope the documentation half to, at most 20. Applies to the `doc` type only. Not a fixed enum: ids reflect the documentation sites in the index and the set grows over time. Returns 400 with `sources cannot match any requested type; add doc or drop sources` when `doc` is not in `types`.',
          }),
        ),
        skills: Type.Optional(
          Type.Literal('only', {
            description: 'Set to `only` to limit the search to indexed agent-skill files.',
          }),
        ),
        passages: Type.Optional(Type.Integer({ minimum: 1, maximum: 5, default: 1 })),
        language: Type.Optional(
          Type.String({
            description:
              'Repository primary language, such as `Rust`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. See [how the repository filters scope a search](/api-reference/endpoint/developer-search#how-the-repository-filters-scope-a-search).',
            examples: ['Rust'],
          }),
        ),
        topic: Type.Optional(
          Type.String({
            description:
              'Repository topic, such as `async`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
            examples: ['async'],
          }),
        ),
        license: Type.Optional(
          Type.String({
            description:
              'Repository license, such as `MIT`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
            examples: ['MIT'],
          }),
        ),
        min_stars: Type.Optional(
          Type.Integer({
            minimum: 0,
            description:
              'Lower bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
          }),
        ),
        max_stars: Type.Optional(
          Type.Integer({
            minimum: 0,
            description:
              'Upper bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
          }),
        ),
        archived: Type.Optional(
          Type.Boolean({
            description:
              'Include or exclude archived repositories. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
          }),
        ),
        fork: Type.Optional(
          Type.Boolean({
            description:
              'Include or exclude forks. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/gov',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String({ minLength: 1 }),
        k: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        jurisdiction: Type.Optional(Type.String({ pattern: '^us(-[a-zA-Z]{2})?$' })),
        court: Type.Optional(Type.String({ minLength: 1 })),
        courtType: Type.Optional(
          Type.Union([
            Type.Literal('federal-supreme'),
            Type.Literal('federal-appellate'),
            Type.Literal('federal-district'),
            Type.Literal('federal-bankruptcy'),
            Type.Literal('federal-special'),
            Type.Literal('military'),
            Type.Literal('state-supreme'),
            Type.Literal('state-appellate'),
            Type.Literal('state-trial'),
            Type.Literal('state-special'),
            Type.Literal('state-attorney-general'),
          ]),
        ),
        cites: Type.Optional(Type.String({ minLength: 1 })),
        domain: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/gov',
    tbValidator(
      'json',
      Type.Object(
        {
          query: Type.String({
            minLength: 1,
            description: 'Natural-language question or search phrase.',
          }),
          k: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 100,
              description: 'Number of results to return.',
              default: 10,
            }),
          ),
          jurisdiction: Type.Optional(
            Type.String({
              pattern: '^us(-[a-zA-Z]{2})?$',
              description:
                'Keep only pages of one jurisdiction: `us` for federal, or `us-` plus a two-letter state or territory code, such as `us-ca` or `us-dc`.',
            }),
          ),
          court: Type.Optional(
            Type.String({
              minLength: 1,
              description:
                'Keep only pages labeled for one court, by CourtListener court id, such as `scotus`, `ca9` or `nysd`.',
            }),
          ),
          courtType: Type.Optional(
            Type.Union(
              [
                Type.Literal('federal-supreme'),
                Type.Literal('federal-appellate'),
                Type.Literal('federal-district'),
                Type.Literal('federal-bankruptcy'),
                Type.Literal('federal-special'),
                Type.Literal('military'),
                Type.Literal('state-supreme'),
                Type.Literal('state-appellate'),
                Type.Literal('state-trial'),
                Type.Literal('state-special'),
                Type.Literal('state-attorney-general'),
              ],
              {
                description:
                  'Keep only pages from one type of court: `federal-supreme`, `federal-appellate`, `federal-district`, `federal-bankruptcy`, `federal-special`, `military`, `state-supreme`, `state-appellate`, `state-trial`, `state-special`, `state-attorney-general`.',
              },
            ),
          ),
          cites: Type.Optional(
            Type.String({
              minLength: 1,
              description:
                'Keep only pages that cite one law or case, as a printed citation such as `42 U.S.C. § 1983` or `5 U.S. 137`, or a citation id such as `us:usc:42:1983`.',
            }),
          ),
          domain: Type.Optional(
            Type.String({
              minLength: 1,
              description: 'Keep only pages from one site, such as `irs.gov`.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
