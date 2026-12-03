import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    success: v.boolean(),
                    data: v.pipe(
                      v.partial(
                        v.object({
                          web: v.array(
                            v.partial(
                              v.object({
                                title: v.pipe(
                                  v.string(),
                                  v.description('Title from search result'),
                                ),
                                description: v.pipe(
                                  v.string(),
                                  v.description('Description from search result'),
                                ),
                                url: v.pipe(v.string(), v.description('URL of the search result')),
                                markdown: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Markdown content if scraping was requested'),
                                ),
                                html: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('HTML content if requested in formats'),
                                ),
                                rawHtml: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Raw HTML content if requested in formats'),
                                ),
                                links: v.pipe(
                                  v.array(v.string()),
                                  v.description('Links found if requested in formats'),
                                ),
                                screenshot: v.pipe(
                                  v.nullable(v.string()),
                                  v.description(
                                    'Screenshot URL if requested in formats. Screenshots expire after 24 hours and can no longer be downloaded.',
                                  ),
                                ),
                                audio: v.pipe(
                                  v.nullable(v.string()),
                                  v.description(
                                    'Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires after 1 hour.',
                                  ),
                                ),
                                video: v.pipe(
                                  v.nullable(v.string()),
                                  v.description(
                                    'Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after 1 hour.',
                                  ),
                                ),
                                metadata: v.partial(
                                  v.object({
                                    title: v.string(),
                                    description: v.string(),
                                    sourceURL: v.pipe(
                                      v.string(),
                                      v.description(
                                        "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
                                      ),
                                    ),
                                    url: v.pipe(
                                      v.string(),
                                      v.description(
                                        'The final URL of the page after all redirects have been followed.',
                                      ),
                                    ),
                                    statusCode: v.pipe(v.number(), v.integer()),
                                    numPages: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
                                      ),
                                    ),
                                    totalPages: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
                                      ),
                                    ),
                                    error: v.nullable(v.string()),
                                  }),
                                ),
                              }),
                            ),
                          ),
                          images: v.array(
                            v.partial(
                              v.object({
                                title: v.pipe(
                                  v.string(),
                                  v.description('Title from search result'),
                                ),
                                imageUrl: v.pipe(v.string(), v.description('URL of the image')),
                                imageWidth: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Width of the image'),
                                ),
                                imageHeight: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Height of the image'),
                                ),
                                url: v.pipe(v.string(), v.description('URL of the search result')),
                                position: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Position of the search result'),
                                ),
                              }),
                            ),
                          ),
                          news: v.array(
                            v.partial(
                              v.object({
                                title: v.pipe(v.string(), v.description('Title of the article')),
                                snippet: v.pipe(
                                  v.string(),
                                  v.description('Snippet from the article'),
                                ),
                                url: v.pipe(v.string(), v.description('URL of the article')),
                                date: v.pipe(v.string(), v.description('Date of the article')),
                                imageUrl: v.pipe(
                                  v.string(),
                                  v.description('Image URL of the article'),
                                ),
                                position: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Position of the article'),
                                ),
                                markdown: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Markdown content if scraping was requested'),
                                ),
                                html: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('HTML content if requested in formats'),
                                ),
                                rawHtml: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Raw HTML content if requested in formats'),
                                ),
                                links: v.pipe(
                                  v.array(v.string()),
                                  v.description('Links found if requested in formats'),
                                ),
                                screenshot: v.pipe(
                                  v.nullable(v.string()),
                                  v.description(
                                    'Screenshot URL if requested in formats. Screenshots expire after 24 hours and can no longer be downloaded.',
                                  ),
                                ),
                                audio: v.pipe(
                                  v.nullable(v.string()),
                                  v.description(
                                    'Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires after 1 hour.',
                                  ),
                                ),
                                video: v.pipe(
                                  v.nullable(v.string()),
                                  v.description(
                                    'Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after 1 hour.',
                                  ),
                                ),
                                metadata: v.partial(
                                  v.object({
                                    title: v.string(),
                                    description: v.string(),
                                    sourceURL: v.pipe(
                                      v.string(),
                                      v.description(
                                        "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
                                      ),
                                    ),
                                    url: v.pipe(
                                      v.string(),
                                      v.description(
                                        'The final URL of the page after all redirects have been followed.',
                                      ),
                                    ),
                                    statusCode: v.pipe(v.number(), v.integer()),
                                    numPages: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
                                      ),
                                    ),
                                    totalPages: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
                                      ),
                                    ),
                                    error: v.nullable(v.string()),
                                  }),
                                ),
                              }),
                            ),
                          ),
                          tools: v.pipe(
                            v.array(DiscoveredToolSchema),
                            v.description(
                              'Tool contracts discovered from the Alexandria catalogue. Present when `alexandria` is among the sources or when `domainTools` was requested; up to `limit` results per discovery source (semantic matches from the `alexandria` source, domain matches from `domainTools`).',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'The search results. The arrays available will depend on the sources you specified in the request. By default, the `web` array will be returned.',
                      ),
                    ),
                    warning: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Warning message if any issues occurred. Includes `Some tool discovery results are unavailable.` when Alexandria or domain tool discovery partially failed.',
                      ),
                    ),
                    id: v.pipe(v.string(), v.description('The ID of the search job')),
                    creditsUsed: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of credits used for the search'),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '408': {
          description: 'Request timeout',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    error: v.pipe(v.string(), v.metadata({ examples: ['Request timed out'] })),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    code: v.pipe(v.string(), v.metadata({ examples: ['UNKNOWN_ERROR'] })),
                    error: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['An unexpected error occurred on the server.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      v.object({
        query: v.pipe(v.pipe(v.string(), v.maxCodePoints(500)), v.description('The search query')),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.description(
            'Maximum number of results to return (per source type when using multiple sources)',
          ),
        ),
        sources: v.optional(
          v.pipe(
            v.array(
              v.union([
                v.object({
                  type: v.literal('web'),
                  tbs: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Time-based search parameter. Supports predefined time ranges (`qdr:h`, `qdr:d`, `qdr:w`, `qdr:m`, `qdr:y`), custom date ranges (`cdr:1,cd_min:MM/DD/YYYY,cd_max:MM/DD/YYYY`), and sort by date (`sbd:1`). Values can be combined, e.g. `sbd:1,qdr:w`.',
                      ),
                    ),
                  ),
                  location: v.optional(
                    v.pipe(v.string(), v.description('Location parameter for search results')),
                  ),
                }),
                v.object({ type: v.literal('images') }),
                v.object({ type: v.literal('news') }),
                v.strictObject({ type: v.literal('alexandria') }),
              ]),
            ),
            v.description(
              'Sources to search. Will determine the arrays available in the response. Defaults to [\'web\']. The plain string form (e.g. `["web", "alexandria"]`) is also accepted. The `alexandria` source returns tool contracts discovered from the Alexandria catalogue in `data.tools` instead of search results; it is free and is never counted in `creditsUsed`. Requires the team\'s Alexandria access to be enabled (403 otherwise).',
            ),
          ),
        ),
        domainTools: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Include tool contracts whose provider matches the domains of the returned web results. Defaults to on when `alexandria` is among the sources; set `false` to disable, or `true` alone to add domain-matched tools beside ordinary web results. Free.',
            ),
          ),
        ),
        toolDetail: v.pipe(
          v.optional(v.picklist(['compact', 'summary', 'full']), 'compact'),
          v.description(
            'How much of each tool contract to return in `data.tools`. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`.',
          ),
        ),
        categories: v.optional(
          v.pipe(
            v.array(
              v.union([
                v.object({ type: v.literal('developer') }),
                v.object({ type: v.literal('gov') }),
                v.object({ type: v.literal('research') }),
                v.object({ type: v.literal('pdf') }),
              ]),
            ),
            v.description(
              'Categories to filter results by. Defaults to [], which means results will not be filtered by any categories.',
            ),
          ),
        ),
        includeDomains: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
                ),
              ),
            ),
            v.description(
              'Restricts search results to the specified domains. Domains should be hostnames only, without protocol or path. Cannot be used with excludeDomains.',
            ),
          ),
        ),
        excludeDomains: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
                ),
              ),
            ),
            v.description(
              'Excludes search results from the specified domains. Domains should be hostnames only, without protocol or path. Cannot be used with includeDomains.',
            ),
          ),
        ),
        tbs: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Time-based search parameter. Supports predefined time ranges (`qdr:h`, `qdr:d`, `qdr:w`, `qdr:m`, `qdr:y`), custom date ranges (`cdr:1,cd_min:MM/DD/YYYY,cd_max:MM/DD/YYYY`), and sort by date (`sbd:1`). Values can be combined, e.g. `sbd:1,qdr:w`.',
            ),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Location parameter for search results (e.g. `San Francisco,California,United States`). For best results, set both this and the `country` parameter.',
            ),
          ),
        ),
        country: v.pipe(
          v.optional(v.string(), 'US'),
          v.description(
            'ISO country code for geo-targeting search results (e.g. `US`). For best results, set both this and the `location` parameter.',
          ),
        ),
        safe: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When `true`, filters explicit content from search results (SafeSearch). Omit to keep the default behavior, which does not apply the filter.',
            ),
          ),
        ),
        timeout: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 60000),
          v.description('Timeout in milliseconds'),
        ),
        ignoreInvalidURLs: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Excludes URLs from the search results that are invalid for other Firecrawl endpoints. This helps reduce errors if you are piping data from search into other Firecrawl API endpoints.',
          ),
        ),
        highlights: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Generate query-relevant highlights for search results. Set to false to return provider descriptions or snippets without highlighting.',
          ),
        ),
        enterprise: v.optional(
          v.pipe(
            v.array(v.picklist(['anon', 'zdr'])),
            v.description(
              'Enterprise search options for Zero Data Retention (ZDR). Use `["zdr"]` for end-to-end ZDR (10 credits / 10 results) or `["anon"]` for anonymized ZDR (2 credits / 10 results). Must be enabled for your team.',
            ),
          ),
        ),
        scrapeOptions: v.pipe(
          v.optional(ScrapeOptionsSchema, {}),
          v.description('Options for scraping search results'),
        ),
        threatProtection: v.optional(ThreatProtectionOverrideSchema),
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
    validator(
      'param',
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
      v.object({
        query: v.pipe(v.string(), v.minCodePoints(1)),
        k: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '40',
          ),
          v.metadata({ default: 40 }),
        ),
        authors: v.optional(v.string()),
        categories: v.optional(v.string()),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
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
                v.union([ResearchPaperMetadataResponseSchema, ResearchReadPaperResponseSchema]),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        query: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        k: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '4',
          ),
          v.metadata({ default: 4 }),
        ),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        intent: v.pipe(v.string(), v.minCodePoints(1)),
        mode: v.optional(v.picklist(['similar', 'citers', 'references']), 'similar'),
        k: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '40',
          ),
          v.metadata({ default: 40 }),
        ),
        rerank: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        anchor: v.optional(v.string()),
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
      v.object({
        query: v.pipe(v.string(), v.minCodePoints(1)),
        k: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['doc', 'issue', 'pull_request', 'readme'])),
          ),
        ),
        repos: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        sources: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))),
            v.maxLength(20),
          ),
        ),
        skills: v.optional(v.literal('only')),
        passages: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 5 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(5),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Rust'] }))),
        topic: v.optional(v.pipe(v.string(), v.metadata({ examples: ['async'] }))),
        license: v.optional(v.pipe(v.string(), v.metadata({ examples: ['MIT'] }))),
        min_stars: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        max_stars: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        archived: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        fork: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
      v.object({
        query: v.pipe(v.string(), v.minCodePoints(1)),
        k: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
        types: v.optional(v.array(v.picklist(['doc', 'issue', 'pull_request', 'readme']))),
        repos: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Repository slugs to scope the repository half of the index to. Applies to the `issue`, `pull_request`, and `readme` types only. Sent together with `sources`, the two halves are combined rather than intersected. Returns 400 when no repository type is in `types`, reporting that `repos` cannot match any requested type and that you should add repository types or drop `repos`.',
            ),
          ),
        ),
        sources: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))),
              v.maxLength(20),
            ),
            v.description(
              'Documentation source ids to scope the documentation half to, at most 20. Applies to the `doc` type only. Not a fixed enum: ids reflect the documentation sites in the index and the set grows over time. Returns 400 with `sources cannot match any requested type; add doc or drop sources` when `doc` is not in `types`.',
            ),
          ),
        ),
        skills: v.optional(
          v.pipe(
            v.literal('only'),
            v.description('Set to `only` to limit the search to indexed agent-skill files.'),
          ),
        ),
        passages: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)), 1),
        language: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Repository primary language, such as `Rust`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. See [how the repository filters scope a search](/api-reference/endpoint/developer-search#how-the-repository-filters-scope-a-search).',
            ),
            v.metadata({ examples: ['Rust'] }),
          ),
        ),
        topic: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Repository topic, such as `async`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
            ),
            v.metadata({ examples: ['async'] }),
          ),
        ),
        license: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Repository license, such as `MIT`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
            ),
            v.metadata({ examples: ['MIT'] }),
          ),
        ),
        min_stars: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              'Lower bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
            ),
          ),
        ),
        max_stars: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              'Upper bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
            ),
          ),
        ),
        archived: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Include or exclude archived repositories. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
            ),
          ),
        ),
        fork: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Include or exclude forks. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
            ),
          ),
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
      v.object({
        query: v.pipe(v.string(), v.minCodePoints(1)),
        k: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        jurisdiction: v.optional(v.pipe(v.string(), v.regex(/^us(-[a-zA-Z]{2})?$/))),
        court: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        courtType: v.optional(
          v.picklist([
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
          ]),
        ),
        cites: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        domain: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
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
      v.strictObject({
        query: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Natural-language question or search phrase.'),
        ),
        k: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.description('Number of results to return.'),
        ),
        jurisdiction: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^us(-[a-zA-Z]{2})?$/)),
            v.description(
              'Keep only pages of one jurisdiction: `us` for federal, or `us-` plus a two-letter state or territory code, such as `us-ca` or `us-dc`.',
            ),
          ),
        ),
        court: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Keep only pages labeled for one court, by CourtListener court id, such as `scotus`, `ca9` or `nysd`.',
            ),
          ),
        ),
        courtType: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'Keep only pages from one type of court: `federal-supreme`, `federal-appellate`, `federal-district`, `federal-bankruptcy`, `federal-special`, `military`, `state-supreme`, `state-appellate`, `state-trial`, `state-special`, `state-attorney-general`.',
            ),
          ),
        ),
        cites: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Keep only pages that cite one law or case, as a printed citation such as `42 U.S.C. § 1983` or `5 U.S. 137`, or a citation id such as `us:usc:42:1983`.',
            ),
          ),
        ),
        domain: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Keep only pages from one site, such as `irs.gov`.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
