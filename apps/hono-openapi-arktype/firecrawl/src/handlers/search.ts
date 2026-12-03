import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ScrapeOptionsSchema,
  DiscoveredToolSchema,
  SearchFeedbackRequestSchema,
  ResearchSearchPapersResponseSchema,
  ResearchPaperMetadataResponseSchema,
  ResearchReadPaperResponseSchema,
  ResearchSimilarPapersResponseSchema,
  DeveloperSearchResponseSchema,
  GovSearchResponseSchema,
  FeedbackResponseSchema,
  FeedbackErrorResponseSchema,
  ThreatProtectionOverrideSchema,
} from '../components'

export const searchHandler = new Hono()
  .post(
    '/search',
    describeRoute({
      summary: 'Search and optionally scrape search results',
      operationId: 'searchAndScrape',
      tags: ['Search'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'success?': 'boolean',
                  'data?': type({
                    'web?': type(
                      type({
                        'title?': type('string').describe('Title from search result'),
                        'description?': type('string').describe('Description from search result'),
                        'url?': type('string').describe('URL of the search result'),
                        'markdown?': type('string | null').describe(
                          'Markdown content if scraping was requested',
                        ),
                        'html?': type('string | null').describe(
                          'HTML content if requested in formats',
                        ),
                        'rawHtml?': type('string | null').describe(
                          'Raw HTML content if requested in formats',
                        ),
                        'links?': type('string[]').describe('Links found if requested in formats'),
                        'screenshot?': type('string | null').describe(
                          'Screenshot URL if requested in formats. Screenshots expire after 24 hours and can no longer be downloaded.',
                        ),
                        'audio?': type('string | null').describe(
                          'Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires after 1 hour.',
                        ),
                        'video?': type('string | null').describe(
                          'Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after 1 hour.',
                        ),
                        'metadata?': type({
                          'title?': 'string',
                          'description?': 'string',
                          'sourceURL?': type('string').describe(
                            "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
                          ),
                          'url?': type('string').describe(
                            'The final URL of the page after all redirects have been followed.',
                          ),
                          'statusCode?': 'number.integer',
                          'numPages?': type('number.integer').describe(
                            'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
                          ),
                          'totalPages?': type('number.integer').describe(
                            "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
                          ),
                          'error?': 'string | null',
                        }),
                      }),
                    ).array(),
                    'images?': type(
                      type({
                        'title?': type('string').describe('Title from search result'),
                        'imageUrl?': type('string').describe('URL of the image'),
                        'imageWidth?': type('number.integer').describe('Width of the image'),
                        'imageHeight?': type('number.integer').describe('Height of the image'),
                        'url?': type('string').describe('URL of the search result'),
                        'position?': type('number.integer').describe(
                          'Position of the search result',
                        ),
                      }),
                    ).array(),
                    'news?': type(
                      type({
                        'title?': type('string').describe('Title of the article'),
                        'snippet?': type('string').describe('Snippet from the article'),
                        'url?': type('string').describe('URL of the article'),
                        'date?': type('string').describe('Date of the article'),
                        'imageUrl?': type('string').describe('Image URL of the article'),
                        'position?': type('number.integer').describe('Position of the article'),
                        'markdown?': type('string | null').describe(
                          'Markdown content if scraping was requested',
                        ),
                        'html?': type('string | null').describe(
                          'HTML content if requested in formats',
                        ),
                        'rawHtml?': type('string | null').describe(
                          'Raw HTML content if requested in formats',
                        ),
                        'links?': type('string[]').describe('Links found if requested in formats'),
                        'screenshot?': type('string | null').describe(
                          'Screenshot URL if requested in formats. Screenshots expire after 24 hours and can no longer be downloaded.',
                        ),
                        'audio?': type('string | null').describe(
                          'Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires after 1 hour.',
                        ),
                        'video?': type('string | null').describe(
                          'Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after 1 hour.',
                        ),
                        'metadata?': type({
                          'title?': 'string',
                          'description?': 'string',
                          'sourceURL?': type('string').describe(
                            "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
                          ),
                          'url?': type('string').describe(
                            'The final URL of the page after all redirects have been followed.',
                          ),
                          'statusCode?': 'number.integer',
                          'numPages?': type('number.integer').describe(
                            'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
                          ),
                          'totalPages?': type('number.integer').describe(
                            "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
                          ),
                          'error?': 'string | null',
                        }),
                      }),
                    ).array(),
                    'tools?': type(DiscoveredToolSchema)
                      .array()
                      .describe(
                        'Tool contracts discovered from the Alexandria catalogue. Present when `alexandria` is among the sources or when `domainTools` was requested; up to `limit` results per discovery source (semantic matches from the `alexandria` source, domain matches from `domainTools`).',
                      ),
                  }).describe(
                    'The search results. The arrays available will depend on the sources you specified in the request. By default, the `web` array will be returned.',
                  ),
                  'warning?': type('string | null').describe(
                    'Warning message if any issues occurred. Includes `Some tool discovery results are unavailable.` when Alexandria or domain tool discovery partially failed.',
                  ),
                  'id?': type('string').describe('The ID of the search job'),
                  'creditsUsed?': type('number.integer').describe(
                    'The number of credits used for the search',
                  ),
                }),
              ),
            },
          },
        },
        '408': {
          description: 'Request timeout',
          content: {
            'application/json': {
              schema: resolver(type({ 'success?': 'boolean', 'error?': 'string' })),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'success?': 'boolean', 'code?': 'string', 'error?': 'string' }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Submit feedback for a search job',
      operationId: 'submitSearchFeedback',
      tags: ['Search', 'Feedback'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Feedback recorded',
          content: { 'application/json': { schema: resolver(FeedbackResponseSchema) } },
        },
        '400': {
          description: 'Invalid request body',
          content: { 'application/json': { schema: resolver(FeedbackErrorResponseSchema) } },
        },
        '403': {
          description: 'Feedback is not available for this team',
          content: { 'application/json': { schema: resolver(FeedbackErrorResponseSchema) } },
        },
        '404': {
          description: 'Search not found for this team',
          content: { 'application/json': { schema: resolver(FeedbackErrorResponseSchema) } },
        },
        '409': {
          description: 'Feedback cannot be recorded for this search',
          content: { 'application/json': { schema: resolver(FeedbackErrorResponseSchema) } },
        },
        '500': {
          description: 'Server error',
          content: { 'application/json': { schema: resolver(FeedbackErrorResponseSchema) } },
        },
      },
    }),
    validator('param', type({ jobId: 'string.uuid' })),
    validator('json', SearchFeedbackRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/research/papers',
    describeRoute({
      summary: 'Search papers',
      operationId: 'researchSearchPapers',
      tags: ['Research'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Ranked paper results.',
          content: {
            'application/json': {
              schema: resolver(ResearchSearchPapersResponseSchema),
              example: {
                success: true,
                results: [
                  {
                    paperId: '2014215642691656232',
                    primaryId: 'arxiv:2105.05233',
                    ids: { arxiv: ['2105.05233'] },
                    title: 'Diffusion Models Beat GANs on Image Synthesis',
                    abstract:
                      'We show that diffusion models can achieve image sample quality superior to the current state-of-the-art generative models...',
                    score: 0.0163934,
                  },
                ],
              },
            },
          },
        },
        '400': { description: 'Invalid request' },
        '401': { description: 'Missing or invalid bearer token' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Inspect or read a paper',
      operationId: 'researchGetPaper',
      tags: ['Research'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Paper metadata or read-mode passages.',
          content: {
            'application/json': {
              schema: resolver(
                type(ResearchPaperMetadataResponseSchema).or(ResearchReadPaperResponseSchema),
              ),
              example: {
                success: true,
                paper: {
                  paperId: '2014215642691656232',
                  ids: { arxiv: ['2105.05233'] },
                  title: 'Diffusion Models Beat GANs on Image Synthesis',
                  abstract:
                    'We show that diffusion models can achieve image sample quality superior to the current state-of-the-art generative models...',
                  authors: 'Prafulla Dhariwal, Alexander Nichol',
                  categories: ['cs.LG'],
                  createdDate: 'Wed, 11 May 2021 18:01:01 GMT',
                  updateDate: '2021-06-01',
                },
              },
            },
          },
        },
        '400': { description: 'Invalid request' },
        '401': { description: 'Missing or invalid bearer token' },
        '404': { description: 'Paper not found' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      summary: 'Find related papers',
      operationId: 'researchRelatedPapers',
      tags: ['Research'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Ranked related papers.',
          content: {
            'application/json': {
              schema: resolver(ResearchSimilarPapersResponseSchema),
              example: {
                success: true,
                results: [
                  {
                    paperId: '482107036680302043',
                    primaryId: 'arxiv:2006.11239',
                    ids: { arxiv: ['2006.11239'] },
                    title: 'Denoising Diffusion Probabilistic Models',
                    abstract:
                      'We present high quality image synthesis results using diffusion probabilistic models...',
                    score: 0.032119,
                    signals: {
                      structural: 12,
                      semantic: 0.61,
                      articleRank: 0.00031,
                      seedOverlap: 2,
                    },
                  },
                ],
                poolSize: 40,
                truncated: false,
              },
            },
          },
        },
        '400': { description: 'Invalid request' },
        '401': { description: 'Missing or invalid bearer token' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      summary: 'Search the developer index',
      operationId: 'developerSearch',
      tags: ['Developer'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Ranked developer results with matched passages.',
          content: {
            'application/json': {
              schema: resolver(DeveloperSearchResponseSchema),
              example: {
                success: true,
                results: [
                  {
                    id: 'issue:firecrawl/firecrawl#1234',
                    type: 'issue',
                    url: 'https://github.com/firecrawl/firecrawl/issues/1234',
                    title: 'Retries are not applied to 429 responses',
                    passages: [
                      {
                        text: 'The client treats 429 as a terminal status, so the backoff never runs.',
                      },
                    ],
                  },
                ],
                coverage: { doc: 'ok', issue: 'ok', pull_request: 'ok', readme: 'ok' },
                reranked: true,
              },
            },
          },
        },
        '400': {
          description: 'Invalid request, including a filter that cannot match any requested type',
        },
        '401': { description: 'Missing or invalid bearer token' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Search the developer index',
      operationId: 'developerSearchPost',
      tags: ['Developer'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Ranked developer results with matched passages.',
          content: { 'application/json': { schema: resolver(DeveloperSearchResponseSchema) } },
        },
        '400': {
          description: 'Invalid request, including a filter that cannot match any requested type',
        },
        '401': { description: 'Missing or invalid bearer token' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Search the Government Index',
      operationId: 'govSearch',
      tags: ['Government'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Ranked Government Index results in the `web` group.',
          content: {
            'application/json': {
              schema: resolver(GovSearchResponseSchema),
              example: {
                success: true,
                data: {
                  web: [
                    {
                      url: 'https://www.ecfr.gov/current/title-21/chapter-I/subchapter-B/part-101',
                      title: '21 CFR Part 101 -- Food Labeling',
                      description:
                        'Nutrition labeling of food shall be provided for all products intended for human consumption...',
                      position: 1,
                    },
                  ],
                },
              },
            },
          },
        },
        '400': { description: 'Invalid request, including an unknown field' },
        '401': { description: 'Invalid bearer token' },
        '429': { description: 'Rate limit exceeded' },
        '502': { description: 'Upstream error' },
        '504': { description: 'Upstream timeout' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Search the Government Index',
      operationId: 'govSearchPost',
      tags: ['Government'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Ranked Government Index results in the `web` group.',
          content: { 'application/json': { schema: resolver(GovSearchResponseSchema) } },
        },
        '400': { description: 'Invalid request, including an unknown field' },
        '401': { description: 'Invalid bearer token' },
        '429': { description: 'Rate limit exceeded' },
        '502': { description: 'Upstream error' },
        '504': { description: 'Upstream timeout' },
      },
    }),
    validator(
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
