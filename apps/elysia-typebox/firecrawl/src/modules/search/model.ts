import { t, type UnwrapSchema } from 'elysia'
import {
  DiscoveredToolSchema,
  ResearchPaperMetadataResponseSchema,
  ResearchReadPaperResponseSchema,
  ScrapeOptionsSchema,
  ThreatProtectionOverrideSchema,
} from '../../components/schemas'

export const SearchModel = {
  searchAndScrapeBody: t.Object({
    query: t.String({ maxLength: 500, description: 'The search query' }),
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          'Maximum number of results to return (per source type when using multiple sources)',
        default: 10,
      }),
    ),
    sources: t.Optional(
      t.Array(
        t.Union([
          t.Object(
            {
              type: t.Literal('web'),
              tbs: t.Optional(
                t.String({
                  description:
                    'Time-based search parameter. Supports predefined time ranges (`qdr:h`, `qdr:d`, `qdr:w`, `qdr:m`, `qdr:y`), custom date ranges (`cdr:1,cd_min:MM/DD/YYYY,cd_max:MM/DD/YYYY`), and sort by date (`sbd:1`). Values can be combined, e.g. `sbd:1,qdr:w`.',
                }),
              ),
              location: t.Optional(
                t.String({ description: 'Location parameter for search results' }),
              ),
            },
            { title: 'Web' },
          ),
          t.Object({ type: t.Literal('images') }, { title: 'Images' }),
          t.Object({ type: t.Literal('news') }, { title: 'News' }),
          t.Object(
            { type: t.Literal('alexandria') },
            { additionalProperties: false, title: 'Alexandria' },
          ),
        ]),
        {
          description:
            'Sources to search. Will determine the arrays available in the response. Defaults to [\'web\']. The plain string form (e.g. `["web", "alexandria"]`) is also accepted. The `alexandria` source returns tool contracts discovered from the Alexandria catalogue in `data.tools` instead of search results; it is free and is never counted in `creditsUsed`. Requires the team\'s Alexandria access to be enabled (403 otherwise).',
          default: ['web'],
        },
      ),
    ),
    domainTools: t.Optional(
      t.Boolean({
        description:
          'Include tool contracts whose provider matches the domains of the returned web results. Defaults to on when `alexandria` is among the sources; set `false` to disable, or `true` alone to add domain-matched tools beside ordinary web results. Free.',
      }),
    ),
    toolDetail: t.Optional(
      t.UnionEnum(['compact', 'summary', 'full'], {
        description:
          'How much of each tool contract to return in `data.tools`. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`.',
        default: 'compact',
      }),
    ),
    categories: t.Optional(
      t.Array(
        t.Union([
          t.Object({ type: t.Literal('developer') }, { title: 'Developer' }),
          t.Object({ type: t.Literal('gov') }, { title: 'Gov' }),
          t.Object({ type: t.Literal('research') }, { title: 'Research' }),
          t.Object({ type: t.Literal('pdf') }, { title: 'PDF' }),
        ]),
        {
          description:
            'Categories to filter results by. Defaults to [], which means results will not be filtered by any categories.',
        },
      ),
    ),
    includeDomains: t.Optional(
      t.Array(t.String({ format: 'hostname' }), {
        description:
          'Restricts search results to the specified domains. Domains should be hostnames only, without protocol or path. Cannot be used with excludeDomains.',
      }),
    ),
    excludeDomains: t.Optional(
      t.Array(t.String({ format: 'hostname' }), {
        description:
          'Excludes search results from the specified domains. Domains should be hostnames only, without protocol or path. Cannot be used with includeDomains.',
      }),
    ),
    tbs: t.Optional(
      t.String({
        description:
          'Time-based search parameter. Supports predefined time ranges (`qdr:h`, `qdr:d`, `qdr:w`, `qdr:m`, `qdr:y`), custom date ranges (`cdr:1,cd_min:MM/DD/YYYY,cd_max:MM/DD/YYYY`), and sort by date (`sbd:1`). Values can be combined, e.g. `sbd:1,qdr:w`.',
      }),
    ),
    location: t.Optional(
      t.String({
        description:
          'Location parameter for search results (e.g. `San Francisco,California,United States`). For best results, set both this and the `country` parameter.',
      }),
    ),
    country: t.Optional(
      t.String({
        description:
          'ISO country code for geo-targeting search results (e.g. `US`). For best results, set both this and the `location` parameter.',
        default: 'US',
      }),
    ),
    safe: t.Optional(
      t.Boolean({
        description:
          'When `true`, filters explicit content from search results (SafeSearch). Omit to keep the default behavior, which does not apply the filter.',
      }),
    ),
    timeout: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Timeout in milliseconds',
        default: 60000,
      }),
    ),
    ignoreInvalidURLs: t.Optional(
      t.Boolean({
        description:
          'Excludes URLs from the search results that are invalid for other Firecrawl endpoints. This helps reduce errors if you are piping data from search into other Firecrawl API endpoints.',
        default: false,
      }),
    ),
    highlights: t.Optional(
      t.Boolean({
        description:
          'Generate query-relevant highlights for search results. Set to false to return provider descriptions or snippets without highlighting.',
        default: true,
      }),
    ),
    enterprise: t.Optional(
      t.Array(t.UnionEnum(['anon', 'zdr'], { default: undefined }), {
        description:
          'Enterprise search options for Zero Data Retention (ZDR). Use `["zdr"]` for end-to-end ZDR (10 credits / 10 results) or `["anon"]` for anonymized ZDR (2 credits / 10 results). Must be enabled for your team.',
      }),
    ),
    scrapeOptions: t.Optional(ScrapeOptionsSchema),
    threatProtection: t.Optional(ThreatProtectionOverrideSchema),
  }),
  searchAndScrapeResponse200: t.Object({
    success: t.Optional(t.Boolean()),
    data: t.Optional(
      t.Object(
        {
          web: t.Optional(
            t.Array(
              t.Object({
                title: t.Optional(t.String({ description: 'Title from search result' })),
                description: t.Optional(
                  t.String({ description: 'Description from search result' }),
                ),
                url: t.Optional(t.String({ description: 'URL of the search result' })),
                markdown: t.Optional(
                  t.Union([
                    t.String({ description: 'Markdown content if scraping was requested' }),
                    t.Null(),
                  ]),
                ),
                html: t.Optional(
                  t.Union([
                    t.String({ description: 'HTML content if requested in formats' }),
                    t.Null(),
                  ]),
                ),
                rawHtml: t.Optional(
                  t.Union([
                    t.String({ description: 'Raw HTML content if requested in formats' }),
                    t.Null(),
                  ]),
                ),
                links: t.Optional(
                  t.Array(t.String(), { description: 'Links found if requested in formats' }),
                ),
                screenshot: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'Screenshot URL if requested in formats. Screenshots expire after 24 hours and can no longer be downloaded.',
                    }),
                    t.Null(),
                  ]),
                ),
                audio: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires after 1 hour.',
                    }),
                    t.Null(),
                  ]),
                ),
                video: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after 1 hour.',
                    }),
                    t.Null(),
                  ]),
                ),
                metadata: t.Optional(
                  t.Object({
                    title: t.Optional(t.String()),
                    description: t.Optional(t.String()),
                    sourceURL: t.Optional(
                      t.String({
                        description:
                          "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
                      }),
                    ),
                    url: t.Optional(
                      t.String({
                        description:
                          'The final URL of the page after all redirects have been followed.',
                      }),
                    ),
                    statusCode: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                    numPages: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description:
                          'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
                      }),
                    ),
                    totalPages: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description:
                          "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
                      }),
                    ),
                    error: t.Optional(t.Union([t.String(), t.Null()])),
                  }),
                ),
              }),
            ),
          ),
          images: t.Optional(
            t.Array(
              t.Object({
                title: t.Optional(t.String({ description: 'Title from search result' })),
                imageUrl: t.Optional(t.String({ description: 'URL of the image' })),
                imageWidth: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Width of the image' }),
                ),
                imageHeight: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Height of the image' }),
                ),
                url: t.Optional(t.String({ description: 'URL of the search result' })),
                position: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Position of the search result',
                  }),
                ),
              }),
            ),
          ),
          news: t.Optional(
            t.Array(
              t.Object({
                title: t.Optional(t.String({ description: 'Title of the article' })),
                snippet: t.Optional(t.String({ description: 'Snippet from the article' })),
                url: t.Optional(t.String({ description: 'URL of the article' })),
                date: t.Optional(t.String({ description: 'Date of the article' })),
                imageUrl: t.Optional(t.String({ description: 'Image URL of the article' })),
                position: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Position of the article' }),
                ),
                markdown: t.Optional(
                  t.Union([
                    t.String({ description: 'Markdown content if scraping was requested' }),
                    t.Null(),
                  ]),
                ),
                html: t.Optional(
                  t.Union([
                    t.String({ description: 'HTML content if requested in formats' }),
                    t.Null(),
                  ]),
                ),
                rawHtml: t.Optional(
                  t.Union([
                    t.String({ description: 'Raw HTML content if requested in formats' }),
                    t.Null(),
                  ]),
                ),
                links: t.Optional(
                  t.Array(t.String(), { description: 'Links found if requested in formats' }),
                ),
                screenshot: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'Screenshot URL if requested in formats. Screenshots expire after 24 hours and can no longer be downloaded.',
                    }),
                    t.Null(),
                  ]),
                ),
                audio: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires after 1 hour.',
                    }),
                    t.Null(),
                  ]),
                ),
                video: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after 1 hour.',
                    }),
                    t.Null(),
                  ]),
                ),
                metadata: t.Optional(
                  t.Object({
                    title: t.Optional(t.String()),
                    description: t.Optional(t.String()),
                    sourceURL: t.Optional(
                      t.String({
                        description:
                          "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
                      }),
                    ),
                    url: t.Optional(
                      t.String({
                        description:
                          'The final URL of the page after all redirects have been followed.',
                      }),
                    ),
                    statusCode: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                    numPages: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description:
                          'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
                      }),
                    ),
                    totalPages: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description:
                          "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
                      }),
                    ),
                    error: t.Optional(t.Union([t.String(), t.Null()])),
                  }),
                ),
              }),
            ),
          ),
          tools: t.Optional(
            t.Array(DiscoveredToolSchema, {
              description:
                'Tool contracts discovered from the Alexandria catalogue. Present when `alexandria` is among the sources or when `domainTools` was requested; up to `limit` results per discovery source (semantic matches from the `alexandria` source, domain matches from `domainTools`).',
            }),
          ),
        },
        {
          description:
            'The search results. The arrays available will depend on the sources you specified in the request. By default, the `web` array will be returned.',
        },
      ),
    ),
    warning: t.Optional(
      t.Union([
        t.String({
          description:
            'Warning message if any issues occurred. Includes `Some tool discovery results are unavailable.` when Alexandria or domain tool discovery partially failed.',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.String({ description: 'The ID of the search job' })),
    creditsUsed: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of credits used for the search',
      }),
    ),
  }),
  searchAndScrapeResponse408: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'Request timed out' })),
  }),
  searchAndScrapeResponse500: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    code: t.Optional(t.String({ example: 'UNKNOWN_ERROR' })),
    error: t.Optional(t.String({ example: 'An unexpected error occurred on the server.' })),
  }),
  submitSearchFeedbackParams: t.Object({ jobId: t.String({ format: 'uuid' }) }),
  researchSearchPapersQuery: t.Object({
    query: t.String({ minLength: 1 }),
    k: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 40 })),
    authors: t.Optional(t.String()),
    categories: t.Optional(t.String()),
    from: t.Optional(t.Date()),
    to: t.Optional(t.Date()),
  }),
  researchGetPaperParams: t.Object({ id: t.String() }),
  researchGetPaperQuery: t.Object({
    query: t.Optional(t.String({ minLength: 1 })),
    k: t.Optional(t.Integer({ minimum: 1, maximum: 50, default: 4 })),
  }),
  researchGetPaperResponse200: t.Union([
    ResearchPaperMetadataResponseSchema,
    ResearchReadPaperResponseSchema,
  ]),
  researchRelatedPapersParams: t.Object({ id: t.String() }),
  researchRelatedPapersQuery: t.Object({
    intent: t.String({ minLength: 1 }),
    mode: t.Optional(t.UnionEnum(['similar', 'citers', 'references'], { default: 'similar' })),
    k: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 40 })),
    rerank: t.Optional(t.Boolean()),
    anchor: t.Optional(t.String()),
  }),
  developerSearchQuery: t.Object({
    query: t.String({ minLength: 1 }),
    k: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 10 })),
    types: t.Optional(
      t.Array(t.UnionEnum(['doc', 'issue', 'pull_request', 'readme'], { default: undefined })),
    ),
    repos: t.Optional(t.Array(t.String())),
    sources: t.Optional(t.Array(t.String({ minLength: 1, maxLength: 512 }), { maxItems: 20 })),
    skills: t.Optional(t.Literal('only')),
    passages: t.Optional(t.Integer({ minimum: 1, maximum: 5, default: 1 })),
    language: t.Optional(t.String({ example: 'Rust' })),
    topic: t.Optional(t.String({ example: 'async' })),
    license: t.Optional(t.String({ example: 'MIT' })),
    min_stars: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    max_stars: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    archived: t.Optional(t.Boolean()),
    fork: t.Optional(t.Boolean()),
  }),
  developerSearchPostBody: t.Object({
    query: t.String({ minLength: 1 }),
    k: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 10 })),
    types: t.Optional(
      t.Array(t.UnionEnum(['doc', 'issue', 'pull_request', 'readme'], { default: undefined })),
    ),
    repos: t.Optional(
      t.Array(t.String(), {
        description:
          'Repository slugs to scope the repository half of the index to. Applies to the `issue`, `pull_request`, and `readme` types only. Sent together with `sources`, the two halves are combined rather than intersected. Returns 400 when no repository type is in `types`, reporting that `repos` cannot match any requested type and that you should add repository types or drop `repos`.',
      }),
    ),
    sources: t.Optional(
      t.Array(t.String({ minLength: 1, maxLength: 512 }), {
        maxItems: 20,
        description:
          'Documentation source ids to scope the documentation half to, at most 20. Applies to the `doc` type only. Not a fixed enum: ids reflect the documentation sites in the index and the set grows over time. Returns 400 with `sources cannot match any requested type; add doc or drop sources` when `doc` is not in `types`.',
      }),
    ),
    skills: t.Optional(
      t.Literal('only', {
        description: 'Set to `only` to limit the search to indexed agent-skill files.',
      }),
    ),
    passages: t.Optional(t.Integer({ minimum: 1, maximum: 5, default: 1 })),
    language: t.Optional(
      t.String({
        example: 'Rust',
        description:
          'Repository primary language, such as `Rust`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. See [how the repository filters scope a search](/api-reference/endpoint/developer-search#how-the-repository-filters-scope-a-search).',
      }),
    ),
    topic: t.Optional(
      t.String({
        example: 'async',
        description:
          'Repository topic, such as `async`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
      }),
    ),
    license: t.Optional(
      t.String({
        example: 'MIT',
        description:
          'Repository license, such as `MIT`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
      }),
    ),
    min_stars: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Lower bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
      }),
    ),
    max_stars: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Upper bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
      }),
    ),
    archived: t.Optional(
      t.Boolean({
        description:
          'Include or exclude archived repositories. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
      }),
    ),
    fork: t.Optional(
      t.Boolean({
        description:
          'Include or exclude forks. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
      }),
    ),
  }),
  govSearchQuery: t.Object({
    query: t.String({ minLength: 1 }),
    k: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 10 })),
    jurisdiction: t.Optional(t.String({ pattern: '^us(-[a-zA-Z]{2})?$' })),
    court: t.Optional(t.String({ minLength: 1 })),
    courtType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    cites: t.Optional(t.String({ minLength: 1 })),
    domain: t.Optional(t.String({ minLength: 1 })),
  }),
  govSearchPostBody: t.Object(
    {
      query: t.String({ minLength: 1, description: 'Natural-language question or search phrase.' }),
      k: t.Optional(
        t.Integer({
          minimum: 1,
          maximum: 100,
          description: 'Number of results to return.',
          default: 10,
        }),
      ),
      jurisdiction: t.Optional(
        t.String({
          pattern: '^us(-[a-zA-Z]{2})?$',
          description:
            'Keep only pages of one jurisdiction: `us` for federal, or `us-` plus a two-letter state or territory code, such as `us-ca` or `us-dc`.',
        }),
      ),
      court: t.Optional(
        t.String({
          minLength: 1,
          description:
            'Keep only pages labeled for one court, by CourtListener court id, such as `scotus`, `ca9` or `nysd`.',
        }),
      ),
      courtType: t.Optional(
        t.UnionEnum(
          [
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
          ],
          {
            description:
              'Keep only pages from one type of court: `federal-supreme`, `federal-appellate`, `federal-district`, `federal-bankruptcy`, `federal-special`, `military`, `state-supreme`, `state-appellate`, `state-trial`, `state-special`, `state-attorney-general`.',
            default: undefined,
          },
        ),
      ),
      cites: t.Optional(
        t.String({
          minLength: 1,
          description:
            'Keep only pages that cite one law or case, as a printed citation such as `42 U.S.C. § 1983` or `5 U.S. 137`, or a citation id such as `us:usc:42:1983`.',
        }),
      ),
      domain: t.Optional(
        t.String({
          minLength: 1,
          description: 'Keep only pages from one site, such as `irs.gov`.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
