import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    data: Type.Optional(
                      Type.Object(
                        {
                          web: Type.Optional(
                            Type.Array(
                              Type.Object({
                                title: Type.Optional(
                                  Type.String({ description: 'Title from search result' }),
                                ),
                                description: Type.Optional(
                                  Type.String({ description: 'Description from search result' }),
                                ),
                                url: Type.Optional(
                                  Type.String({ description: 'URL of the search result' }),
                                ),
                                markdown: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'Markdown content if scraping was requested',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                html: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'HTML content if requested in formats',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                rawHtml: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'Raw HTML content if requested in formats',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                links: Type.Optional(
                                  Type.Array(Type.String(), {
                                    description: 'Links found if requested in formats',
                                  }),
                                ),
                                screenshot: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'Screenshot URL if requested in formats. Screenshots expire after 24 hours and can no longer be downloaded.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                audio: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires after 1 hour.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                video: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after 1 hour.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                metadata: Type.Optional(
                                  Type.Object({
                                    title: Type.Optional(Type.String()),
                                    description: Type.Optional(Type.String()),
                                    sourceURL: Type.Optional(
                                      Type.String({
                                        description:
                                          "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
                                      }),
                                    ),
                                    url: Type.Optional(
                                      Type.String({
                                        description:
                                          'The final URL of the page after all redirects have been followed.',
                                      }),
                                    ),
                                    statusCode: Type.Optional(Type.Integer()),
                                    numPages: Type.Optional(
                                      Type.Integer({
                                        description:
                                          'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
                                      }),
                                    ),
                                    totalPages: Type.Optional(
                                      Type.Integer({
                                        description:
                                          "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
                                      }),
                                    ),
                                    error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                  }),
                                ),
                              }),
                            ),
                          ),
                          images: Type.Optional(
                            Type.Array(
                              Type.Object({
                                title: Type.Optional(
                                  Type.String({ description: 'Title from search result' }),
                                ),
                                imageUrl: Type.Optional(
                                  Type.String({ description: 'URL of the image' }),
                                ),
                                imageWidth: Type.Optional(
                                  Type.Integer({ description: 'Width of the image' }),
                                ),
                                imageHeight: Type.Optional(
                                  Type.Integer({ description: 'Height of the image' }),
                                ),
                                url: Type.Optional(
                                  Type.String({ description: 'URL of the search result' }),
                                ),
                                position: Type.Optional(
                                  Type.Integer({ description: 'Position of the search result' }),
                                ),
                              }),
                            ),
                          ),
                          news: Type.Optional(
                            Type.Array(
                              Type.Object({
                                title: Type.Optional(
                                  Type.String({ description: 'Title of the article' }),
                                ),
                                snippet: Type.Optional(
                                  Type.String({ description: 'Snippet from the article' }),
                                ),
                                url: Type.Optional(
                                  Type.String({ description: 'URL of the article' }),
                                ),
                                date: Type.Optional(
                                  Type.String({ description: 'Date of the article' }),
                                ),
                                imageUrl: Type.Optional(
                                  Type.String({ description: 'Image URL of the article' }),
                                ),
                                position: Type.Optional(
                                  Type.Integer({ description: 'Position of the article' }),
                                ),
                                markdown: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'Markdown content if scraping was requested',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                html: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'HTML content if requested in formats',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                rawHtml: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'Raw HTML content if requested in formats',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                links: Type.Optional(
                                  Type.Array(Type.String(), {
                                    description: 'Links found if requested in formats',
                                  }),
                                ),
                                screenshot: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'Screenshot URL if requested in formats. Screenshots expire after 24 hours and can no longer be downloaded.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                audio: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires after 1 hour.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                video: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after 1 hour.',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                metadata: Type.Optional(
                                  Type.Object({
                                    title: Type.Optional(Type.String()),
                                    description: Type.Optional(Type.String()),
                                    sourceURL: Type.Optional(
                                      Type.String({
                                        description:
                                          "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
                                      }),
                                    ),
                                    url: Type.Optional(
                                      Type.String({
                                        description:
                                          'The final URL of the page after all redirects have been followed.',
                                      }),
                                    ),
                                    statusCode: Type.Optional(Type.Integer()),
                                    numPages: Type.Optional(
                                      Type.Integer({
                                        description:
                                          'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
                                      }),
                                    ),
                                    totalPages: Type.Optional(
                                      Type.Integer({
                                        description:
                                          "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
                                      }),
                                    ),
                                    error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                  }),
                                ),
                              }),
                            ),
                          ),
                          tools: Type.Optional(
                            Type.Array(DiscoveredToolSchema, {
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
                    warning: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'Warning message if any issues occurred. Includes `Some tool discovery results are unavailable.` when Alexandria or domain tool discovery partially failed.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    id: Type.Optional(Type.String({ description: 'The ID of the search job' })),
                    creditsUsed: Type.Optional(
                      Type.Integer({ description: 'The number of credits used for the search' }),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                    error: Type.Optional(Type.String({ examples: ['Request timed out'] })),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                    code: Type.Optional(Type.String({ examples: ['UNKNOWN_ERROR'] })),
                    error: Type.Optional(
                      Type.String({ examples: ['An unexpected error occurred on the server.'] }),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FeedbackResponseSchema)) },
          },
        },
        '400': {
          description: 'Invalid request body',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FeedbackErrorResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Feedback is not available for this team',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FeedbackErrorResponseSchema)),
            },
          },
        },
        '404': {
          description: 'Search not found for this team',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FeedbackErrorResponseSchema)),
            },
          },
        },
        '409': {
          description: 'Feedback cannot be recorded for this search',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FeedbackErrorResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FeedbackErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(SearchFeedbackRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(ResearchSearchPapersResponseSchema)),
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
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Union([
                    ResearchPaperMetadataResponseSchema,
                    ResearchReadPaperResponseSchema,
                  ]),
                ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
              schema: resolver(toStandardSchemaV1(ResearchSimilarPapersResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
              schema: resolver(toStandardSchemaV1(DeveloperSearchResponseSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeveloperSearchResponseSchema)),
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
      'json',
      toStandardSchemaV1(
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
              schema: resolver(toStandardSchemaV1(GovSearchResponseSchema)),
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
      toStandardSchemaV1(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GovSearchResponseSchema)) },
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
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
