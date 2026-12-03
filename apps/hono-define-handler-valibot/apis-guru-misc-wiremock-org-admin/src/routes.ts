import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const RequestPatternRequestBody = {
  content: {
    'application/json': {
      example: {
        headers: { 'Content-Type': { matches: '.*/xml' } },
        method: 'POST',
        url: '/resource',
      },
      schema: v.pipe(
        v.partial(
          v.object({
            basicAuthCredentials: v.pipe(
              v.object({ password: v.string(), username: v.string() }),
              v.description('Pre-emptive basic auth credentials to match against'),
            ),
            bodyPatterns: v.pipe(
              v.array(v.object({})),
              v.description(
                'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
            ),
            cookies: v.pipe(
              v.object({}),
              v.description(
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
            ),
            headers: v.pipe(
              v.object({}),
              v.description(
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
            ),
            method: v.pipe(v.string(), v.description('The HTTP request method e.g. GET')),
            queryParameters: v.pipe(
              v.object({}),
              v.description(
                'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
            ),
            url: v.pipe(
              v.string(),
              v.description(
                'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            ),
            urlPath: v.pipe(
              v.string(),
              v.description(
                'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            ),
            urlPathPattern: v.pipe(
              v.string(),
              v.description(
                'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            ),
            urlPattern: v.pipe(
              v.string(),
              v.description(
                'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
              headers: { 'Content-Type': { equalTo: 'application/json' } },
              method: 'POST',
              url: '/some/thing',
            },
          ],
        }),
      ),
    },
  },
  required: true,
}
export const SnapshotRecordingRequestBody = {
  content: {
    'application/json': {
      example: {
        captureHeaders: { Accept: {}, 'Content-Type': { caseInsensitive: true } },
        extractBodyCriteria: { binarySizeThreshold: '1 Mb', textSizeThreshold: '2 kb' },
        filters: {
          ids: ['40a93c4a-d378-4e07-8321-6158d5dbcb29'],
          method: 'GET',
          urlPathPattern: '/api/.*',
        },
        outputFormat: 'FULL',
        persist: false,
        repeatsAsScenarios: false,
        requestBodyPattern: {
          ignoreArrayOrder: false,
          ignoreExtraElements: true,
          matcher: 'equalToJson',
        },
        transformerParameters: { headerValue: '123' },
        transformers: ['modify-response-header'],
      },
      schema: v.intersect([
        v.object({
          captureHeaders: v.optional(
            v.pipe(
              v.record(v.string(), v.partial(v.strictObject({ caseInsensitive: v.boolean() }))),
              v.description(
                'Headers from the request to include in the generated stub mappings, mapped to parameter objects. The only parameter available is "caseInsensitive", which defaults to false',
              ),
              v.metadata({ examples: [{ Accept: {}, 'Content-Type': { caseInsensitive: true } }] }),
            ),
          ),
          extractBodyCriteria: v.optional(
            v.pipe(
              v.object({
                binarySizeThreshold: v.pipe(
                  v.optional(v.string(), '0'),
                  v.description(
                    'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
                  ),
                  v.metadata({ examples: ['18.2 GB'] }),
                ),
                textSizeThreshold: v.pipe(
                  v.optional(v.string(), '0'),
                  v.description(
                    'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
                  ),
                  v.metadata({ examples: ['18.2 GB'] }),
                ),
              }),
              v.description(
                'Criteria for extracting response bodies to a separate file instead of including it in the stub mapping',
              ),
              v.metadata({
                examples: [[{ binarySizeThreshold: '1 Mb', textSizeThreshold: '2 kb' }]],
              }),
            ),
          ),
          persist: v.pipe(
            v.optional(v.boolean(), true),
            v.description('Whether to save stub mappings to the file system or just return them'),
          ),
          repeatsAsScenarios: v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'When true, duplicate requests will be added to a Scenario. When false, duplicates are discarded',
            ),
          ),
          requestBodyPattern: v.optional(
            v.pipe(
              v.union([
                v.pipe(
                  v.object({
                    caseInsensitive: v.pipe(
                      v.optional(v.boolean(), false),
                      v.description(
                        'If equalTo is used, match body use case-insensitive string comparison',
                      ),
                    ),
                    ignoreArrayOrder: v.pipe(
                      v.optional(v.boolean(), true),
                      v.description('If equalToJson is used, ignore order of array elements'),
                    ),
                    ignoreExtraElements: v.pipe(
                      v.optional(v.boolean(), true),
                      v.description(
                        'If equalToJson is used, matcher ignores extra elements in objects',
                      ),
                    ),
                    matcher: v.optional(v.literal('auto')),
                  }),
                  v.description(
                    'Automatically determine matcher based on content type (the default)',
                  ),
                ),
                v.pipe(
                  v.object({
                    caseInsensitive: v.pipe(
                      v.optional(v.boolean(), false),
                      v.description('Match body using case-insensitive string comparison'),
                    ),
                    matcher: v.optional(v.literal('equalTo')),
                  }),
                  v.description('Always match request bodies using equalTo'),
                ),
                v.pipe(
                  v.object({
                    ignoreArrayOrder: v.pipe(
                      v.optional(v.boolean(), true),
                      v.description('Ignore order of array elements'),
                    ),
                    ignoreExtraElements: v.pipe(
                      v.optional(v.boolean(), true),
                      v.description('Ignore extra elements in objects'),
                    ),
                    matcher: v.optional(v.literal('equalToJson')),
                  }),
                  v.description('Always match request bodies using equalToJson'),
                ),
                v.pipe(
                  v.partial(v.object({ matcher: v.literal('equalToXml') })),
                  v.description('Always match request bodies using equalToXml'),
                ),
              ]),
              v.description('Control the request body matcher used in generated stub mappings'),
            ),
          ),
          transformerParameters: v.optional(
            v.pipe(
              v.object({}),
              v.description(
                'List of names of stub mappings transformers to apply to generated stubs',
              ),
            ),
          ),
          transformers: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('Parameters to pass to stub mapping transformers'),
            ),
          ),
        }),
        v.partial(
          v.object({
            filters: v.intersect([
              v.pipe(
                v.partial(v.object({ ids: v.array(v.string()) })),
                v.description('Filter requests for which to create stub mapping'),
              ),
              v.pipe(
                v.partial(
                  v.object({
                    basicAuthCredentials: v.pipe(
                      v.object({ password: v.string(), username: v.string() }),
                      v.description('Pre-emptive basic auth credentials to match against'),
                    ),
                    bodyPatterns: v.pipe(
                      v.array(v.object({})),
                      v.description(
                        'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                      ),
                    ),
                    cookies: v.pipe(
                      v.object({}),
                      v.description(
                        'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                      ),
                    ),
                    headers: v.pipe(
                      v.object({}),
                      v.description(
                        'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                      ),
                    ),
                    method: v.pipe(v.string(), v.description('The HTTP request method e.g. GET')),
                    queryParameters: v.pipe(
                      v.object({}),
                      v.description(
                        'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                      ),
                    ),
                    urlPath: v.pipe(
                      v.string(),
                      v.description(
                        'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                      ),
                    ),
                    urlPathPattern: v.pipe(
                      v.string(),
                      v.description(
                        'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                      ),
                    ),
                    urlPattern: v.pipe(
                      v.string(),
                      v.description(
                        'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                      ),
                    ),
                  }),
                ),
                v.metadata({
                  examples: [
                    {
                      bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                      headers: { 'Content-Type': { equalTo: 'application/json' } },
                      method: 'POST',
                      url: '/some/thing',
                    },
                  ],
                }),
              ),
            ]),
          }),
        ),
      ]),
    },
  },
  required: true,
}
export const StartRecordingRequestBody = {
  content: {
    'application/json': {
      example: {
        captureHeaders: { Accept: {}, 'Content-Type': { caseInsensitive: true } },
        extractBodyCriteria: { binarySizeThreshold: '10240', textSizeThreshold: '2048' },
        filters: { method: 'GET', urlPathPattern: '/api/.*' },
        persist: false,
        repeatsAsScenarios: false,
        requestBodyPattern: {
          ignoreArrayOrder: false,
          ignoreExtraElements: true,
          matcher: 'equalToJson',
        },
        targetBaseUrl: 'http://example.mocklab.io',
        transformerParameters: { headerValue: '123' },
        transformers: ['modify-response-header'],
      },
      schema: v.intersect([
        v.object({
          captureHeaders: v.optional(
            v.pipe(
              v.record(v.string(), v.partial(v.strictObject({ caseInsensitive: v.boolean() }))),
              v.description(
                'Headers from the request to include in the generated stub mappings, mapped to parameter objects. The only parameter available is "caseInsensitive", which defaults to false',
              ),
              v.metadata({ examples: [{ Accept: {}, 'Content-Type': { caseInsensitive: true } }] }),
            ),
          ),
          extractBodyCriteria: v.optional(
            v.pipe(
              v.object({
                binarySizeThreshold: v.pipe(
                  v.optional(v.string(), '0'),
                  v.description(
                    'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
                  ),
                  v.metadata({ examples: ['18.2 GB'] }),
                ),
                textSizeThreshold: v.pipe(
                  v.optional(v.string(), '0'),
                  v.description(
                    'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
                  ),
                  v.metadata({ examples: ['18.2 GB'] }),
                ),
              }),
              v.description(
                'Criteria for extracting response bodies to a separate file instead of including it in the stub mapping',
              ),
              v.metadata({
                examples: [[{ binarySizeThreshold: '1 Mb', textSizeThreshold: '2 kb' }]],
              }),
            ),
          ),
          persist: v.pipe(
            v.optional(v.boolean(), true),
            v.description('Whether to save stub mappings to the file system or just return them'),
          ),
          repeatsAsScenarios: v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'When true, duplicate requests will be added to a Scenario. When false, duplicates are discarded',
            ),
          ),
          requestBodyPattern: v.optional(
            v.pipe(
              v.union([
                v.pipe(
                  v.object({
                    caseInsensitive: v.pipe(
                      v.optional(v.boolean(), false),
                      v.description(
                        'If equalTo is used, match body use case-insensitive string comparison',
                      ),
                    ),
                    ignoreArrayOrder: v.pipe(
                      v.optional(v.boolean(), true),
                      v.description('If equalToJson is used, ignore order of array elements'),
                    ),
                    ignoreExtraElements: v.pipe(
                      v.optional(v.boolean(), true),
                      v.description(
                        'If equalToJson is used, matcher ignores extra elements in objects',
                      ),
                    ),
                    matcher: v.optional(v.literal('auto')),
                  }),
                  v.description(
                    'Automatically determine matcher based on content type (the default)',
                  ),
                ),
                v.pipe(
                  v.object({
                    caseInsensitive: v.pipe(
                      v.optional(v.boolean(), false),
                      v.description('Match body using case-insensitive string comparison'),
                    ),
                    matcher: v.optional(v.literal('equalTo')),
                  }),
                  v.description('Always match request bodies using equalTo'),
                ),
                v.pipe(
                  v.object({
                    ignoreArrayOrder: v.pipe(
                      v.optional(v.boolean(), true),
                      v.description('Ignore order of array elements'),
                    ),
                    ignoreExtraElements: v.pipe(
                      v.optional(v.boolean(), true),
                      v.description('Ignore extra elements in objects'),
                    ),
                    matcher: v.optional(v.literal('equalToJson')),
                  }),
                  v.description('Always match request bodies using equalToJson'),
                ),
                v.pipe(
                  v.partial(v.object({ matcher: v.literal('equalToXml') })),
                  v.description('Always match request bodies using equalToXml'),
                ),
              ]),
              v.description('Control the request body matcher used in generated stub mappings'),
            ),
          ),
          transformerParameters: v.optional(
            v.pipe(
              v.object({}),
              v.description(
                'List of names of stub mappings transformers to apply to generated stubs',
              ),
            ),
          ),
          transformers: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('Parameters to pass to stub mapping transformers'),
            ),
          ),
        }),
        v.partial(
          v.object({
            filters: v.intersect([
              v.pipe(
                v.partial(
                  v.object({
                    basicAuthCredentials: v.pipe(
                      v.object({ password: v.string(), username: v.string() }),
                      v.description('Pre-emptive basic auth credentials to match against'),
                    ),
                    bodyPatterns: v.pipe(
                      v.array(v.object({})),
                      v.description(
                        'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                      ),
                    ),
                    cookies: v.pipe(
                      v.object({}),
                      v.description(
                        'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                      ),
                    ),
                    headers: v.pipe(
                      v.object({}),
                      v.description(
                        'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                      ),
                    ),
                    method: v.pipe(v.string(), v.description('The HTTP request method e.g. GET')),
                    queryParameters: v.pipe(
                      v.object({}),
                      v.description(
                        'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                      ),
                    ),
                    urlPath: v.pipe(
                      v.string(),
                      v.description(
                        'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                      ),
                    ),
                    urlPathPattern: v.pipe(
                      v.string(),
                      v.description(
                        'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                      ),
                    ),
                    urlPattern: v.pipe(
                      v.string(),
                      v.description(
                        'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                      ),
                    ),
                  }),
                ),
                v.metadata({
                  examples: [
                    {
                      bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                      headers: { 'Content-Type': { equalTo: 'application/json' } },
                      method: 'POST',
                      url: '/some/thing',
                    },
                  ],
                }),
              ),
              v.pipe(v.any(), v.description('Filter requests for which to create stub mapping')),
            ]),
            targetBaseUrl: v.pipe(
              v.string(),
              v.description('Target URL when using the record and playback API'),
              v.metadata({ examples: ['http://example.mocklab.io'] }),
            ),
          }),
        ),
      ]),
    },
  },
  required: true,
}
export const StubMappingRequestBody = {
  content: {
    'application/json': {
      example: {
        request: { method: 'GET', url: '/some/thing' },
        response: { body: 'Hello world!', headers: { 'Content-Type': 'text/plain' }, status: 200 },
      },
      schema: v.partial(
        v.strictObject({
          id: v.pipe(v.string(), v.description("This stub mapping's unique identifier")),
          metadata: v.pipe(
            v.object({}),
            v.description(
              'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
            ),
          ),
          name: v.pipe(v.string(), v.description("The stub mapping's name")),
          newScenarioState: v.pipe(
            v.string(),
            v.description(
              'The new state for the scenario to be updated to after this stub is served.',
            ),
          ),
          persistent: v.pipe(
            v.boolean(),
            v.description(
              'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
            ),
          ),
          postServeActions: v.pipe(
            v.object({}),
            v.description(
              'A map of the names of post serve action extensions to trigger and their parameters.',
            ),
          ),
          priority: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description("This stub mapping's priority relative to others. 1 is highest."),
          ),
          request: v.pipe(
            v.partial(
              v.object({
                basicAuthCredentials: v.pipe(
                  v.object({ password: v.string(), username: v.string() }),
                  v.description('Pre-emptive basic auth credentials to match against'),
                ),
                bodyPatterns: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  ),
                ),
                cookies: v.pipe(
                  v.object({}),
                  v.description(
                    'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  ),
                ),
                headers: v.pipe(
                  v.object({}),
                  v.description(
                    'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  ),
                ),
                method: v.pipe(v.string(), v.description('The HTTP request method e.g. GET')),
                queryParameters: v.pipe(
                  v.object({}),
                  v.description(
                    'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  ),
                ),
                url: v.pipe(
                  v.string(),
                  v.description(
                    'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  ),
                ),
                urlPath: v.pipe(
                  v.string(),
                  v.description(
                    'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  ),
                ),
                urlPathPattern: v.pipe(
                  v.string(),
                  v.description(
                    'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  ),
                ),
                urlPattern: v.pipe(
                  v.string(),
                  v.description(
                    'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  ),
                ),
              }),
            ),
            v.metadata({
              examples: [
                {
                  bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                  headers: { 'Content-Type': { equalTo: 'application/json' } },
                  method: 'POST',
                  url: '/some/thing',
                },
              ],
            }),
          ),
          requiredScenarioState: v.pipe(
            v.string(),
            v.description(
              'The required state of the scenario in order for this stub to be matched.',
            ),
          ),
          response: v.partial(
            v.object({
              additionalProxyRequestHeaders: v.pipe(
                v.object({}),
                v.description('Extra request headers to send when proxying to another host.'),
              ),
              base64Body: v.pipe(
                v.string(),
                v.description(
                  'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                ),
              ),
              body: v.pipe(
                v.string(),
                v.description(
                  'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                ),
              ),
              bodyFileName: v.pipe(
                v.string(),
                v.description(
                  'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                ),
              ),
              delayDistribution: v.pipe(
                v.union([
                  v.pipe(
                    v.partial(
                      v.object({
                        median: v.pipe(v.number(), v.integer()),
                        sigma: v.number(),
                        type: v.literal('lognormal'),
                      }),
                    ),
                    v.description('Log normal randomly distributed response delay.'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        lower: v.pipe(v.number(), v.integer()),
                        type: v.literal('uniform'),
                        upper: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                    v.description('Uniformly distributed random response delay.'),
                  ),
                ]),
                v.description(
                  'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                ),
              ),
              fault: v.pipe(
                v.picklist([
                  'CONNECTION_RESET_BY_PEER',
                  'EMPTY_RESPONSE',
                  'MALFORMED_RESPONSE_CHUNK',
                  'RANDOM_DATA_THEN_CLOSE',
                ]),
                v.description('The fault to apply (instead of a full, valid response).'),
              ),
              fixedDelayMilliseconds: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of milliseconds to delay be before sending the response.'),
              ),
              fromConfiguredStub: v.pipe(
                v.boolean(),
                v.description(
                  'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                ),
              ),
              headers: v.pipe(v.object({}), v.description('Map of response headers to send')),
              jsonBody: v.pipe(
                v.object({}),
                v.description(
                  'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                ),
              ),
              proxyBaseUrl: v.pipe(
                v.string(),
                v.description('The base URL of the target to proxy matching requests to.'),
              ),
              status: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The HTTP status code to be returned'),
              ),
              statusMessage: v.pipe(
                v.string(),
                v.description('The HTTP status message to be returned'),
              ),
              transformerParameters: v.pipe(
                v.object({}),
                v.description('Parameters to apply to response transformers.'),
              ),
              transformers: v.pipe(
                v.array(v.string()),
                v.description('List of names of transformers to apply to this response.'),
              ),
            }),
          ),
          scenarioName: v.pipe(
            v.string(),
            v.description('The name of the scenario that this stub mapping is part of'),
          ),
          uuid: v.pipe(v.string(), v.description('Alias for the id')),
        }),
      ),
    },
  },
}

export const NearMissesResponse = {
  content: {
    'application/json': {
      example: {
        nearMisses: [
          {
            matchResult: { distance: 0.06944444444444445 },
            request: {
              absoluteUrl: 'http://localhost:8080/nomatch',
              body: '',
              bodyAsBase64: '',
              browserProxyRequest: false,
              clientIp: '0:0:0:0:0:0:0:1',
              cookies: {},
              headers: { Accept: '*/*', Host: 'localhost:8080', 'User-Agent': 'curl/7.30.0' },
              loggedDate: 1467402464520,
              loggedDateString: '2016-07-01T19:47:44Z',
              method: 'GET',
              url: '/nomatch',
            },
            requestPattern: { method: 'GET', url: '/almostmatch' },
          },
        ],
      },
      schema: v.partial(
        v.object({
          nearMisses: v.array(
            v.partial(
              v.object({
                absoluteUrl: v.pipe(
                  v.string(),
                  v.description('The full URL to match against'),
                  v.metadata({ examples: ['http://localhost:56738/received-request/2'] }),
                ),
                body: v.pipe(
                  v.string(),
                  v.description('Body string to match against'),
                  v.metadata({ examples: ['Hello world'] }),
                ),
                cookies: v.pipe(
                  v.object({}),
                  v.description(
                    'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  ),
                  v.metadata({ examples: [{}] }),
                ),
                headers: v.pipe(
                  v.object({}),
                  v.description(
                    'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  ),
                  v.metadata({
                    examples: [
                      {
                        Connection: 'keep-alive',
                        Host: 'localhost:56738',
                        'User-Agent': 'Apache-HttpClient/4.5.1 (Java/1.7.0_51)',
                      },
                    ],
                  }),
                ),
                method: v.pipe(
                  v.string(),
                  v.description('The HTTP request method'),
                  v.metadata({ examples: ['GET'] }),
                ),
                url: v.pipe(
                  v.string(),
                  v.description('The path and query to match exactly against'),
                  v.metadata({ examples: ['/received-request/2'] }),
                ),
              }),
            ),
          ),
        }),
      ),
    },
  },
  description: 'Near misses matching criteria',
}
export const StubMappingResponse = {
  content: {
    'application/json': {
      example: {
        id: '76ada7b0-49ae-4229-91c4-396a36f18e09',
        priority: 3,
        request: {
          headers: { Accept: { equalTo: 'text/plain' } },
          method: 'GET',
          url: '/some/thing',
        },
        response: { body: 'Hello world!', headers: { 'Content-Type': 'text/plain' }, status: 200 },
      },
      schema: v.partial(
        v.strictObject({
          id: v.pipe(v.string(), v.description("This stub mapping's unique identifier")),
          metadata: v.pipe(
            v.object({}),
            v.description(
              'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
            ),
          ),
          name: v.pipe(v.string(), v.description("The stub mapping's name")),
          newScenarioState: v.pipe(
            v.string(),
            v.description(
              'The new state for the scenario to be updated to after this stub is served.',
            ),
          ),
          persistent: v.pipe(
            v.boolean(),
            v.description(
              'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
            ),
          ),
          postServeActions: v.pipe(
            v.object({}),
            v.description(
              'A map of the names of post serve action extensions to trigger and their parameters.',
            ),
          ),
          priority: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description("This stub mapping's priority relative to others. 1 is highest."),
          ),
          request: v.pipe(
            v.partial(
              v.object({
                basicAuthCredentials: v.pipe(
                  v.object({ password: v.string(), username: v.string() }),
                  v.description('Pre-emptive basic auth credentials to match against'),
                ),
                bodyPatterns: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  ),
                ),
                cookies: v.pipe(
                  v.object({}),
                  v.description(
                    'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  ),
                ),
                headers: v.pipe(
                  v.object({}),
                  v.description(
                    'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  ),
                ),
                method: v.pipe(v.string(), v.description('The HTTP request method e.g. GET')),
                queryParameters: v.pipe(
                  v.object({}),
                  v.description(
                    'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  ),
                ),
                url: v.pipe(
                  v.string(),
                  v.description(
                    'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  ),
                ),
                urlPath: v.pipe(
                  v.string(),
                  v.description(
                    'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  ),
                ),
                urlPathPattern: v.pipe(
                  v.string(),
                  v.description(
                    'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  ),
                ),
                urlPattern: v.pipe(
                  v.string(),
                  v.description(
                    'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  ),
                ),
              }),
            ),
            v.metadata({
              examples: [
                {
                  bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                  headers: { 'Content-Type': { equalTo: 'application/json' } },
                  method: 'POST',
                  url: '/some/thing',
                },
              ],
            }),
          ),
          requiredScenarioState: v.pipe(
            v.string(),
            v.description(
              'The required state of the scenario in order for this stub to be matched.',
            ),
          ),
          response: v.partial(
            v.object({
              additionalProxyRequestHeaders: v.pipe(
                v.object({}),
                v.description('Extra request headers to send when proxying to another host.'),
              ),
              base64Body: v.pipe(
                v.string(),
                v.description(
                  'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                ),
              ),
              body: v.pipe(
                v.string(),
                v.description(
                  'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                ),
              ),
              bodyFileName: v.pipe(
                v.string(),
                v.description(
                  'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                ),
              ),
              delayDistribution: v.pipe(
                v.union([
                  v.pipe(
                    v.partial(
                      v.object({
                        median: v.pipe(v.number(), v.integer()),
                        sigma: v.number(),
                        type: v.literal('lognormal'),
                      }),
                    ),
                    v.description('Log normal randomly distributed response delay.'),
                  ),
                  v.pipe(
                    v.partial(
                      v.object({
                        lower: v.pipe(v.number(), v.integer()),
                        type: v.literal('uniform'),
                        upper: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                    v.description('Uniformly distributed random response delay.'),
                  ),
                ]),
                v.description(
                  'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                ),
              ),
              fault: v.pipe(
                v.picklist([
                  'CONNECTION_RESET_BY_PEER',
                  'EMPTY_RESPONSE',
                  'MALFORMED_RESPONSE_CHUNK',
                  'RANDOM_DATA_THEN_CLOSE',
                ]),
                v.description('The fault to apply (instead of a full, valid response).'),
              ),
              fixedDelayMilliseconds: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of milliseconds to delay be before sending the response.'),
              ),
              fromConfiguredStub: v.pipe(
                v.boolean(),
                v.description(
                  'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                ),
              ),
              headers: v.pipe(v.object({}), v.description('Map of response headers to send')),
              jsonBody: v.pipe(
                v.object({}),
                v.description(
                  'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                ),
              ),
              proxyBaseUrl: v.pipe(
                v.string(),
                v.description('The base URL of the target to proxy matching requests to.'),
              ),
              status: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The HTTP status code to be returned'),
              ),
              statusMessage: v.pipe(
                v.string(),
                v.description('The HTTP status message to be returned'),
              ),
              transformerParameters: v.pipe(
                v.object({}),
                v.description('Parameters to apply to response transformers.'),
              ),
              transformers: v.pipe(
                v.array(v.string()),
                v.description('List of names of transformers to apply to this response.'),
              ),
            }),
          ),
          scenarioName: v.pipe(
            v.string(),
            v.description('The name of the scenario that this stub mapping is part of'),
          ),
          uuid: v.pipe(v.string(), v.description('Alias for the id')),
        }),
      ),
    },
  },
  description: 'The stub mapping',
}

export const getAdminMappingsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.partial(
    v.strictObject({
      mappings: v.array(
        v.partial(
          v.strictObject({
            id: v.pipe(v.string(), v.description("This stub mapping's unique identifier")),
            metadata: v.pipe(
              v.object({}),
              v.description(
                'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
              ),
            ),
            name: v.pipe(v.string(), v.description("The stub mapping's name")),
            newScenarioState: v.pipe(
              v.string(),
              v.description(
                'The new state for the scenario to be updated to after this stub is served.',
              ),
            ),
            persistent: v.pipe(
              v.boolean(),
              v.description(
                'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
              ),
            ),
            postServeActions: v.pipe(
              v.object({}),
              v.description(
                'A map of the names of post serve action extensions to trigger and their parameters.',
              ),
            ),
            priority: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(1)),
              v.description("This stub mapping's priority relative to others. 1 is highest."),
            ),
            request: v.pipe(
              v.partial(
                v.object({
                  basicAuthCredentials: v.pipe(
                    v.object({ password: v.string(), username: v.string() }),
                    v.description('Pre-emptive basic auth credentials to match against'),
                  ),
                  bodyPatterns: v.pipe(
                    v.array(v.object({})),
                    v.description(
                      'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    ),
                  ),
                  cookies: v.pipe(
                    v.object({}),
                    v.description(
                      'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    ),
                  ),
                  headers: v.pipe(
                    v.object({}),
                    v.description(
                      'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    ),
                  ),
                  method: v.pipe(v.string(), v.description('The HTTP request method e.g. GET')),
                  queryParameters: v.pipe(
                    v.object({}),
                    v.description(
                      'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    ),
                  ),
                  url: v.pipe(
                    v.string(),
                    v.description(
                      'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    ),
                  ),
                  urlPath: v.pipe(
                    v.string(),
                    v.description(
                      'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    ),
                  ),
                  urlPathPattern: v.pipe(
                    v.string(),
                    v.description(
                      'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    ),
                  ),
                  urlPattern: v.pipe(
                    v.string(),
                    v.description(
                      'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    ),
                  ),
                }),
              ),
              v.metadata({
                examples: [
                  {
                    bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                    headers: { 'Content-Type': { equalTo: 'application/json' } },
                    method: 'POST',
                    url: '/some/thing',
                  },
                ],
              }),
            ),
            requiredScenarioState: v.pipe(
              v.string(),
              v.description(
                'The required state of the scenario in order for this stub to be matched.',
              ),
            ),
            response: v.partial(
              v.object({
                additionalProxyRequestHeaders: v.pipe(
                  v.object({}),
                  v.description('Extra request headers to send when proxying to another host.'),
                ),
                base64Body: v.pipe(
                  v.string(),
                  v.description(
                    'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  ),
                ),
                body: v.pipe(
                  v.string(),
                  v.description(
                    'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  ),
                ),
                bodyFileName: v.pipe(
                  v.string(),
                  v.description(
                    'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  ),
                ),
                delayDistribution: v.pipe(
                  v.union([
                    v.pipe(
                      v.partial(
                        v.object({
                          median: v.pipe(v.number(), v.integer()),
                          sigma: v.number(),
                          type: v.literal('lognormal'),
                        }),
                      ),
                      v.description('Log normal randomly distributed response delay.'),
                    ),
                    v.pipe(
                      v.partial(
                        v.object({
                          lower: v.pipe(v.number(), v.integer()),
                          type: v.literal('uniform'),
                          upper: v.pipe(v.number(), v.integer()),
                        }),
                      ),
                      v.description('Uniformly distributed random response delay.'),
                    ),
                  ]),
                  v.description(
                    'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                  ),
                ),
                fault: v.pipe(
                  v.picklist([
                    'CONNECTION_RESET_BY_PEER',
                    'EMPTY_RESPONSE',
                    'MALFORMED_RESPONSE_CHUNK',
                    'RANDOM_DATA_THEN_CLOSE',
                  ]),
                  v.description('The fault to apply (instead of a full, valid response).'),
                ),
                fixedDelayMilliseconds: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of milliseconds to delay be before sending the response.'),
                ),
                fromConfiguredStub: v.pipe(
                  v.boolean(),
                  v.description(
                    'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                  ),
                ),
                headers: v.pipe(v.object({}), v.description('Map of response headers to send')),
                jsonBody: v.pipe(
                  v.object({}),
                  v.description(
                    'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  ),
                ),
                proxyBaseUrl: v.pipe(
                  v.string(),
                  v.description('The base URL of the target to proxy matching requests to.'),
                ),
                status: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The HTTP status code to be returned'),
                ),
                statusMessage: v.pipe(
                  v.string(),
                  v.description('The HTTP status message to be returned'),
                ),
                transformerParameters: v.pipe(
                  v.object({}),
                  v.description('Parameters to apply to response transformers.'),
                ),
                transformers: v.pipe(
                  v.array(v.string()),
                  v.description('List of names of transformers to apply to this response.'),
                ),
              }),
            ),
            scenarioName: v.pipe(
              v.string(),
              v.description('The name of the scenario that this stub mapping is part of'),
            ),
            uuid: v.pipe(v.string(), v.description('Alias for the id')),
          }),
        ),
      ),
      meta: v.object({
        total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [4] })),
      }),
    }),
  ),
})

export const postAdminMappingsHandler = defineHandler({
  json: v.partial(
    v.strictObject({
      id: v.pipe(v.string(), v.description("This stub mapping's unique identifier")),
      metadata: v.pipe(
        v.object({}),
        v.description(
          'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
        ),
      ),
      name: v.pipe(v.string(), v.description("The stub mapping's name")),
      newScenarioState: v.pipe(
        v.string(),
        v.description('The new state for the scenario to be updated to after this stub is served.'),
      ),
      persistent: v.pipe(
        v.boolean(),
        v.description(
          'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
        ),
      ),
      postServeActions: v.pipe(
        v.object({}),
        v.description(
          'A map of the names of post serve action extensions to trigger and their parameters.',
        ),
      ),
      priority: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description("This stub mapping's priority relative to others. 1 is highest."),
      ),
      request: v.pipe(
        v.partial(
          v.object({
            basicAuthCredentials: v.pipe(
              v.object({ password: v.string(), username: v.string() }),
              v.description('Pre-emptive basic auth credentials to match against'),
            ),
            bodyPatterns: v.pipe(
              v.array(v.object({})),
              v.description(
                'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
            ),
            cookies: v.pipe(
              v.object({}),
              v.description(
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
            ),
            headers: v.pipe(
              v.object({}),
              v.description(
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
            ),
            method: v.pipe(v.string(), v.description('The HTTP request method e.g. GET')),
            queryParameters: v.pipe(
              v.object({}),
              v.description(
                'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
            ),
            url: v.pipe(
              v.string(),
              v.description(
                'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            ),
            urlPath: v.pipe(
              v.string(),
              v.description(
                'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            ),
            urlPathPattern: v.pipe(
              v.string(),
              v.description(
                'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            ),
            urlPattern: v.pipe(
              v.string(),
              v.description(
                'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
              headers: { 'Content-Type': { equalTo: 'application/json' } },
              method: 'POST',
              url: '/some/thing',
            },
          ],
        }),
      ),
      requiredScenarioState: v.pipe(
        v.string(),
        v.description('The required state of the scenario in order for this stub to be matched.'),
      ),
      response: v.partial(
        v.object({
          additionalProxyRequestHeaders: v.pipe(
            v.object({}),
            v.description('Extra request headers to send when proxying to another host.'),
          ),
          base64Body: v.pipe(
            v.string(),
            v.description(
              'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
            ),
          ),
          body: v.pipe(
            v.string(),
            v.description(
              'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
            ),
          ),
          bodyFileName: v.pipe(
            v.string(),
            v.description(
              'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
            ),
          ),
          delayDistribution: v.pipe(
            v.union([
              v.pipe(
                v.partial(
                  v.object({
                    median: v.pipe(v.number(), v.integer()),
                    sigma: v.number(),
                    type: v.literal('lognormal'),
                  }),
                ),
                v.description('Log normal randomly distributed response delay.'),
              ),
              v.pipe(
                v.partial(
                  v.object({
                    lower: v.pipe(v.number(), v.integer()),
                    type: v.literal('uniform'),
                    upper: v.pipe(v.number(), v.integer()),
                  }),
                ),
                v.description('Uniformly distributed random response delay.'),
              ),
            ]),
            v.description(
              'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
            ),
          ),
          fault: v.pipe(
            v.picklist([
              'CONNECTION_RESET_BY_PEER',
              'EMPTY_RESPONSE',
              'MALFORMED_RESPONSE_CHUNK',
              'RANDOM_DATA_THEN_CLOSE',
            ]),
            v.description('The fault to apply (instead of a full, valid response).'),
          ),
          fixedDelayMilliseconds: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of milliseconds to delay be before sending the response.'),
          ),
          fromConfiguredStub: v.pipe(
            v.boolean(),
            v.description(
              'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
            ),
          ),
          headers: v.pipe(v.object({}), v.description('Map of response headers to send')),
          jsonBody: v.pipe(
            v.object({}),
            v.description(
              'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
            ),
          ),
          proxyBaseUrl: v.pipe(
            v.string(),
            v.description('The base URL of the target to proxy matching requests to.'),
          ),
          status: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The HTTP status code to be returned'),
          ),
          statusMessage: v.pipe(
            v.string(),
            v.description('The HTTP status message to be returned'),
          ),
          transformerParameters: v.pipe(
            v.object({}),
            v.description('Parameters to apply to response transformers.'),
          ),
          transformers: v.pipe(
            v.array(v.string()),
            v.description('List of names of transformers to apply to this response.'),
          ),
        }),
      ),
      scenarioName: v.pipe(
        v.string(),
        v.description('The name of the scenario that this stub mapping is part of'),
      ),
      uuid: v.pipe(v.string(), v.description('Alias for the id')),
    }),
  ),
  response: v.partial(
    v.strictObject({
      id: v.pipe(v.string(), v.description("This stub mapping's unique identifier")),
      metadata: v.pipe(
        v.object({}),
        v.description(
          'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
        ),
      ),
      name: v.pipe(v.string(), v.description("The stub mapping's name")),
      newScenarioState: v.pipe(
        v.string(),
        v.description('The new state for the scenario to be updated to after this stub is served.'),
      ),
      persistent: v.pipe(
        v.boolean(),
        v.description(
          'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
        ),
      ),
      postServeActions: v.pipe(
        v.object({}),
        v.description(
          'A map of the names of post serve action extensions to trigger and their parameters.',
        ),
      ),
      priority: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description("This stub mapping's priority relative to others. 1 is highest."),
      ),
      request: v.pipe(
        v.partial(
          v.object({
            basicAuthCredentials: v.pipe(
              v.object({ password: v.string(), username: v.string() }),
              v.description('Pre-emptive basic auth credentials to match against'),
            ),
            bodyPatterns: v.pipe(
              v.array(v.object({})),
              v.description(
                'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
            ),
            cookies: v.pipe(
              v.object({}),
              v.description(
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
            ),
            headers: v.pipe(
              v.object({}),
              v.description(
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
            ),
            method: v.pipe(v.string(), v.description('The HTTP request method e.g. GET')),
            queryParameters: v.pipe(
              v.object({}),
              v.description(
                'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
            ),
            url: v.pipe(
              v.string(),
              v.description(
                'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            ),
            urlPath: v.pipe(
              v.string(),
              v.description(
                'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            ),
            urlPathPattern: v.pipe(
              v.string(),
              v.description(
                'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            ),
            urlPattern: v.pipe(
              v.string(),
              v.description(
                'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
              headers: { 'Content-Type': { equalTo: 'application/json' } },
              method: 'POST',
              url: '/some/thing',
            },
          ],
        }),
      ),
      requiredScenarioState: v.pipe(
        v.string(),
        v.description('The required state of the scenario in order for this stub to be matched.'),
      ),
      response: v.partial(
        v.object({
          additionalProxyRequestHeaders: v.pipe(
            v.object({}),
            v.description('Extra request headers to send when proxying to another host.'),
          ),
          base64Body: v.pipe(
            v.string(),
            v.description(
              'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
            ),
          ),
          body: v.pipe(
            v.string(),
            v.description(
              'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
            ),
          ),
          bodyFileName: v.pipe(
            v.string(),
            v.description(
              'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
            ),
          ),
          delayDistribution: v.pipe(
            v.union([
              v.pipe(
                v.partial(
                  v.object({
                    median: v.pipe(v.number(), v.integer()),
                    sigma: v.number(),
                    type: v.literal('lognormal'),
                  }),
                ),
                v.description('Log normal randomly distributed response delay.'),
              ),
              v.pipe(
                v.partial(
                  v.object({
                    lower: v.pipe(v.number(), v.integer()),
                    type: v.literal('uniform'),
                    upper: v.pipe(v.number(), v.integer()),
                  }),
                ),
                v.description('Uniformly distributed random response delay.'),
              ),
            ]),
            v.description(
              'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
            ),
          ),
          fault: v.pipe(
            v.picklist([
              'CONNECTION_RESET_BY_PEER',
              'EMPTY_RESPONSE',
              'MALFORMED_RESPONSE_CHUNK',
              'RANDOM_DATA_THEN_CLOSE',
            ]),
            v.description('The fault to apply (instead of a full, valid response).'),
          ),
          fixedDelayMilliseconds: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of milliseconds to delay be before sending the response.'),
          ),
          fromConfiguredStub: v.pipe(
            v.boolean(),
            v.description(
              'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
            ),
          ),
          headers: v.pipe(v.object({}), v.description('Map of response headers to send')),
          jsonBody: v.pipe(
            v.object({}),
            v.description(
              'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
            ),
          ),
          proxyBaseUrl: v.pipe(
            v.string(),
            v.description('The base URL of the target to proxy matching requests to.'),
          ),
          status: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The HTTP status code to be returned'),
          ),
          statusMessage: v.pipe(
            v.string(),
            v.description('The HTTP status message to be returned'),
          ),
          transformerParameters: v.pipe(
            v.object({}),
            v.description('Parameters to apply to response transformers.'),
          ),
          transformers: v.pipe(
            v.array(v.string()),
            v.description('List of names of transformers to apply to this response.'),
          ),
        }),
      ),
      scenarioName: v.pipe(
        v.string(),
        v.description('The name of the scenario that this stub mapping is part of'),
      ),
      uuid: v.pipe(v.string(), v.description('Alias for the id')),
    }),
  ),
})

export const deleteAdminMappingsHandler = defineHandler({})

export const postAdminMappingsFindByMetadataHandler = defineHandler({
  json: v.union([
    v.object({ caseInsensitive: v.optional(v.boolean()), equalTo: v.boolean() }),
    v.object({ contains: v.string() }),
    v.object({ matches: v.string() }),
    v.object({ doesNotMatch: v.string() }),
    v.object({ equalToJson: v.string() }),
    v.object({
      ignoreArrayOrder: v.optional(v.boolean()),
      ignoreExtraElements: v.optional(v.boolean()),
      matchesJsonPath: v.string(),
    }),
    v.object({ equalToXml: v.string() }),
    v.object({
      matchesXpath: v.string(),
      namespaces: v.optional(v.object({})),
      valuePattern: v.optional(v.object({})),
    }),
  ]),
  response: v.partial(
    v.strictObject({
      mappings: v.array(
        v.partial(
          v.strictObject({
            id: v.pipe(v.string(), v.description("This stub mapping's unique identifier")),
            metadata: v.pipe(
              v.object({}),
              v.description(
                'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
              ),
            ),
            name: v.pipe(v.string(), v.description("The stub mapping's name")),
            newScenarioState: v.pipe(
              v.string(),
              v.description(
                'The new state for the scenario to be updated to after this stub is served.',
              ),
            ),
            persistent: v.pipe(
              v.boolean(),
              v.description(
                'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
              ),
            ),
            postServeActions: v.pipe(
              v.object({}),
              v.description(
                'A map of the names of post serve action extensions to trigger and their parameters.',
              ),
            ),
            priority: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(1)),
              v.description("This stub mapping's priority relative to others. 1 is highest."),
            ),
            request: v.pipe(
              v.partial(
                v.object({
                  basicAuthCredentials: v.pipe(
                    v.object({ password: v.string(), username: v.string() }),
                    v.description('Pre-emptive basic auth credentials to match against'),
                  ),
                  bodyPatterns: v.pipe(
                    v.array(v.object({})),
                    v.description(
                      'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    ),
                  ),
                  cookies: v.pipe(
                    v.object({}),
                    v.description(
                      'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    ),
                  ),
                  headers: v.pipe(
                    v.object({}),
                    v.description(
                      'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    ),
                  ),
                  method: v.pipe(v.string(), v.description('The HTTP request method e.g. GET')),
                  queryParameters: v.pipe(
                    v.object({}),
                    v.description(
                      'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    ),
                  ),
                  url: v.pipe(
                    v.string(),
                    v.description(
                      'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    ),
                  ),
                  urlPath: v.pipe(
                    v.string(),
                    v.description(
                      'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    ),
                  ),
                  urlPathPattern: v.pipe(
                    v.string(),
                    v.description(
                      'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    ),
                  ),
                  urlPattern: v.pipe(
                    v.string(),
                    v.description(
                      'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    ),
                  ),
                }),
              ),
              v.metadata({
                examples: [
                  {
                    bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                    headers: { 'Content-Type': { equalTo: 'application/json' } },
                    method: 'POST',
                    url: '/some/thing',
                  },
                ],
              }),
            ),
            requiredScenarioState: v.pipe(
              v.string(),
              v.description(
                'The required state of the scenario in order for this stub to be matched.',
              ),
            ),
            response: v.partial(
              v.object({
                additionalProxyRequestHeaders: v.pipe(
                  v.object({}),
                  v.description('Extra request headers to send when proxying to another host.'),
                ),
                base64Body: v.pipe(
                  v.string(),
                  v.description(
                    'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  ),
                ),
                body: v.pipe(
                  v.string(),
                  v.description(
                    'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  ),
                ),
                bodyFileName: v.pipe(
                  v.string(),
                  v.description(
                    'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  ),
                ),
                delayDistribution: v.pipe(
                  v.union([
                    v.pipe(
                      v.partial(
                        v.object({
                          median: v.pipe(v.number(), v.integer()),
                          sigma: v.number(),
                          type: v.literal('lognormal'),
                        }),
                      ),
                      v.description('Log normal randomly distributed response delay.'),
                    ),
                    v.pipe(
                      v.partial(
                        v.object({
                          lower: v.pipe(v.number(), v.integer()),
                          type: v.literal('uniform'),
                          upper: v.pipe(v.number(), v.integer()),
                        }),
                      ),
                      v.description('Uniformly distributed random response delay.'),
                    ),
                  ]),
                  v.description(
                    'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                  ),
                ),
                fault: v.pipe(
                  v.picklist([
                    'CONNECTION_RESET_BY_PEER',
                    'EMPTY_RESPONSE',
                    'MALFORMED_RESPONSE_CHUNK',
                    'RANDOM_DATA_THEN_CLOSE',
                  ]),
                  v.description('The fault to apply (instead of a full, valid response).'),
                ),
                fixedDelayMilliseconds: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of milliseconds to delay be before sending the response.'),
                ),
                fromConfiguredStub: v.pipe(
                  v.boolean(),
                  v.description(
                    'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                  ),
                ),
                headers: v.pipe(v.object({}), v.description('Map of response headers to send')),
                jsonBody: v.pipe(
                  v.object({}),
                  v.description(
                    'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  ),
                ),
                proxyBaseUrl: v.pipe(
                  v.string(),
                  v.description('The base URL of the target to proxy matching requests to.'),
                ),
                status: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The HTTP status code to be returned'),
                ),
                statusMessage: v.pipe(
                  v.string(),
                  v.description('The HTTP status message to be returned'),
                ),
                transformerParameters: v.pipe(
                  v.object({}),
                  v.description('Parameters to apply to response transformers.'),
                ),
                transformers: v.pipe(
                  v.array(v.string()),
                  v.description('List of names of transformers to apply to this response.'),
                ),
              }),
            ),
            scenarioName: v.pipe(
              v.string(),
              v.description('The name of the scenario that this stub mapping is part of'),
            ),
            uuid: v.pipe(v.string(), v.description('Alias for the id')),
          }),
        ),
      ),
      meta: v.object({
        total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [4] })),
      }),
    }),
  ),
})

export const postAdminMappingsImportHandler = defineHandler({})

export const postAdminMappingsRemoveByMetadataHandler = defineHandler({
  json: v.union([
    v.object({ caseInsensitive: v.optional(v.boolean()), equalTo: v.boolean() }),
    v.object({ contains: v.string() }),
    v.object({ matches: v.string() }),
    v.object({ doesNotMatch: v.string() }),
    v.object({ equalToJson: v.string() }),
    v.object({
      ignoreArrayOrder: v.optional(v.boolean()),
      ignoreExtraElements: v.optional(v.boolean()),
      matchesJsonPath: v.string(),
    }),
    v.object({ equalToXml: v.string() }),
    v.object({
      matchesXpath: v.string(),
      namespaces: v.optional(v.object({})),
      valuePattern: v.optional(v.object({})),
    }),
  ]),
})

export const postAdminMappingsResetHandler = defineHandler({})

export const postAdminMappingsSaveHandler = defineHandler({})

export const getAdminMappingsStubMappingIdHandler = defineHandler({
  param: v.object({ stubMappingId: v.string() }),
  response: v.partial(
    v.strictObject({
      id: v.pipe(v.string(), v.description("This stub mapping's unique identifier")),
      metadata: v.pipe(
        v.object({}),
        v.description(
          'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
        ),
      ),
      name: v.pipe(v.string(), v.description("The stub mapping's name")),
      newScenarioState: v.pipe(
        v.string(),
        v.description('The new state for the scenario to be updated to after this stub is served.'),
      ),
      persistent: v.pipe(
        v.boolean(),
        v.description(
          'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
        ),
      ),
      postServeActions: v.pipe(
        v.object({}),
        v.description(
          'A map of the names of post serve action extensions to trigger and their parameters.',
        ),
      ),
      priority: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description("This stub mapping's priority relative to others. 1 is highest."),
      ),
      request: v.pipe(
        v.partial(
          v.object({
            basicAuthCredentials: v.pipe(
              v.object({ password: v.string(), username: v.string() }),
              v.description('Pre-emptive basic auth credentials to match against'),
            ),
            bodyPatterns: v.pipe(
              v.array(v.object({})),
              v.description(
                'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
            ),
            cookies: v.pipe(
              v.object({}),
              v.description(
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
            ),
            headers: v.pipe(
              v.object({}),
              v.description(
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
            ),
            method: v.pipe(v.string(), v.description('The HTTP request method e.g. GET')),
            queryParameters: v.pipe(
              v.object({}),
              v.description(
                'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
            ),
            url: v.pipe(
              v.string(),
              v.description(
                'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            ),
            urlPath: v.pipe(
              v.string(),
              v.description(
                'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            ),
            urlPathPattern: v.pipe(
              v.string(),
              v.description(
                'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            ),
            urlPattern: v.pipe(
              v.string(),
              v.description(
                'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
              headers: { 'Content-Type': { equalTo: 'application/json' } },
              method: 'POST',
              url: '/some/thing',
            },
          ],
        }),
      ),
      requiredScenarioState: v.pipe(
        v.string(),
        v.description('The required state of the scenario in order for this stub to be matched.'),
      ),
      response: v.partial(
        v.object({
          additionalProxyRequestHeaders: v.pipe(
            v.object({}),
            v.description('Extra request headers to send when proxying to another host.'),
          ),
          base64Body: v.pipe(
            v.string(),
            v.description(
              'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
            ),
          ),
          body: v.pipe(
            v.string(),
            v.description(
              'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
            ),
          ),
          bodyFileName: v.pipe(
            v.string(),
            v.description(
              'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
            ),
          ),
          delayDistribution: v.pipe(
            v.union([
              v.pipe(
                v.partial(
                  v.object({
                    median: v.pipe(v.number(), v.integer()),
                    sigma: v.number(),
                    type: v.literal('lognormal'),
                  }),
                ),
                v.description('Log normal randomly distributed response delay.'),
              ),
              v.pipe(
                v.partial(
                  v.object({
                    lower: v.pipe(v.number(), v.integer()),
                    type: v.literal('uniform'),
                    upper: v.pipe(v.number(), v.integer()),
                  }),
                ),
                v.description('Uniformly distributed random response delay.'),
              ),
            ]),
            v.description(
              'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
            ),
          ),
          fault: v.pipe(
            v.picklist([
              'CONNECTION_RESET_BY_PEER',
              'EMPTY_RESPONSE',
              'MALFORMED_RESPONSE_CHUNK',
              'RANDOM_DATA_THEN_CLOSE',
            ]),
            v.description('The fault to apply (instead of a full, valid response).'),
          ),
          fixedDelayMilliseconds: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of milliseconds to delay be before sending the response.'),
          ),
          fromConfiguredStub: v.pipe(
            v.boolean(),
            v.description(
              'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
            ),
          ),
          headers: v.pipe(v.object({}), v.description('Map of response headers to send')),
          jsonBody: v.pipe(
            v.object({}),
            v.description(
              'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
            ),
          ),
          proxyBaseUrl: v.pipe(
            v.string(),
            v.description('The base URL of the target to proxy matching requests to.'),
          ),
          status: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The HTTP status code to be returned'),
          ),
          statusMessage: v.pipe(
            v.string(),
            v.description('The HTTP status message to be returned'),
          ),
          transformerParameters: v.pipe(
            v.object({}),
            v.description('Parameters to apply to response transformers.'),
          ),
          transformers: v.pipe(
            v.array(v.string()),
            v.description('List of names of transformers to apply to this response.'),
          ),
        }),
      ),
      scenarioName: v.pipe(
        v.string(),
        v.description('The name of the scenario that this stub mapping is part of'),
      ),
      uuid: v.pipe(v.string(), v.description('Alias for the id')),
    }),
  ),
})

export const putAdminMappingsStubMappingIdHandler = defineHandler({
  param: v.object({ stubMappingId: v.string() }),
  json: v.partial(
    v.strictObject({
      id: v.pipe(v.string(), v.description("This stub mapping's unique identifier")),
      metadata: v.pipe(
        v.object({}),
        v.description(
          'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
        ),
      ),
      name: v.pipe(v.string(), v.description("The stub mapping's name")),
      newScenarioState: v.pipe(
        v.string(),
        v.description('The new state for the scenario to be updated to after this stub is served.'),
      ),
      persistent: v.pipe(
        v.boolean(),
        v.description(
          'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
        ),
      ),
      postServeActions: v.pipe(
        v.object({}),
        v.description(
          'A map of the names of post serve action extensions to trigger and their parameters.',
        ),
      ),
      priority: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description("This stub mapping's priority relative to others. 1 is highest."),
      ),
      request: v.pipe(
        v.partial(
          v.object({
            basicAuthCredentials: v.pipe(
              v.object({ password: v.string(), username: v.string() }),
              v.description('Pre-emptive basic auth credentials to match against'),
            ),
            bodyPatterns: v.pipe(
              v.array(v.object({})),
              v.description(
                'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
            ),
            cookies: v.pipe(
              v.object({}),
              v.description(
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
            ),
            headers: v.pipe(
              v.object({}),
              v.description(
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
            ),
            method: v.pipe(v.string(), v.description('The HTTP request method e.g. GET')),
            queryParameters: v.pipe(
              v.object({}),
              v.description(
                'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
            ),
            url: v.pipe(
              v.string(),
              v.description(
                'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            ),
            urlPath: v.pipe(
              v.string(),
              v.description(
                'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            ),
            urlPathPattern: v.pipe(
              v.string(),
              v.description(
                'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            ),
            urlPattern: v.pipe(
              v.string(),
              v.description(
                'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
              headers: { 'Content-Type': { equalTo: 'application/json' } },
              method: 'POST',
              url: '/some/thing',
            },
          ],
        }),
      ),
      requiredScenarioState: v.pipe(
        v.string(),
        v.description('The required state of the scenario in order for this stub to be matched.'),
      ),
      response: v.partial(
        v.object({
          additionalProxyRequestHeaders: v.pipe(
            v.object({}),
            v.description('Extra request headers to send when proxying to another host.'),
          ),
          base64Body: v.pipe(
            v.string(),
            v.description(
              'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
            ),
          ),
          body: v.pipe(
            v.string(),
            v.description(
              'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
            ),
          ),
          bodyFileName: v.pipe(
            v.string(),
            v.description(
              'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
            ),
          ),
          delayDistribution: v.pipe(
            v.union([
              v.pipe(
                v.partial(
                  v.object({
                    median: v.pipe(v.number(), v.integer()),
                    sigma: v.number(),
                    type: v.literal('lognormal'),
                  }),
                ),
                v.description('Log normal randomly distributed response delay.'),
              ),
              v.pipe(
                v.partial(
                  v.object({
                    lower: v.pipe(v.number(), v.integer()),
                    type: v.literal('uniform'),
                    upper: v.pipe(v.number(), v.integer()),
                  }),
                ),
                v.description('Uniformly distributed random response delay.'),
              ),
            ]),
            v.description(
              'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
            ),
          ),
          fault: v.pipe(
            v.picklist([
              'CONNECTION_RESET_BY_PEER',
              'EMPTY_RESPONSE',
              'MALFORMED_RESPONSE_CHUNK',
              'RANDOM_DATA_THEN_CLOSE',
            ]),
            v.description('The fault to apply (instead of a full, valid response).'),
          ),
          fixedDelayMilliseconds: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of milliseconds to delay be before sending the response.'),
          ),
          fromConfiguredStub: v.pipe(
            v.boolean(),
            v.description(
              'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
            ),
          ),
          headers: v.pipe(v.object({}), v.description('Map of response headers to send')),
          jsonBody: v.pipe(
            v.object({}),
            v.description(
              'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
            ),
          ),
          proxyBaseUrl: v.pipe(
            v.string(),
            v.description('The base URL of the target to proxy matching requests to.'),
          ),
          status: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The HTTP status code to be returned'),
          ),
          statusMessage: v.pipe(
            v.string(),
            v.description('The HTTP status message to be returned'),
          ),
          transformerParameters: v.pipe(
            v.object({}),
            v.description('Parameters to apply to response transformers.'),
          ),
          transformers: v.pipe(
            v.array(v.string()),
            v.description('List of names of transformers to apply to this response.'),
          ),
        }),
      ),
      scenarioName: v.pipe(
        v.string(),
        v.description('The name of the scenario that this stub mapping is part of'),
      ),
      uuid: v.pipe(v.string(), v.description('Alias for the id')),
    }),
  ),
  response: v.partial(
    v.strictObject({
      id: v.pipe(v.string(), v.description("This stub mapping's unique identifier")),
      metadata: v.pipe(
        v.object({}),
        v.description(
          'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
        ),
      ),
      name: v.pipe(v.string(), v.description("The stub mapping's name")),
      newScenarioState: v.pipe(
        v.string(),
        v.description('The new state for the scenario to be updated to after this stub is served.'),
      ),
      persistent: v.pipe(
        v.boolean(),
        v.description(
          'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
        ),
      ),
      postServeActions: v.pipe(
        v.object({}),
        v.description(
          'A map of the names of post serve action extensions to trigger and their parameters.',
        ),
      ),
      priority: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description("This stub mapping's priority relative to others. 1 is highest."),
      ),
      request: v.pipe(
        v.partial(
          v.object({
            basicAuthCredentials: v.pipe(
              v.object({ password: v.string(), username: v.string() }),
              v.description('Pre-emptive basic auth credentials to match against'),
            ),
            bodyPatterns: v.pipe(
              v.array(v.object({})),
              v.description(
                'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
            ),
            cookies: v.pipe(
              v.object({}),
              v.description(
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
            ),
            headers: v.pipe(
              v.object({}),
              v.description(
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
            ),
            method: v.pipe(v.string(), v.description('The HTTP request method e.g. GET')),
            queryParameters: v.pipe(
              v.object({}),
              v.description(
                'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
            ),
            url: v.pipe(
              v.string(),
              v.description(
                'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            ),
            urlPath: v.pipe(
              v.string(),
              v.description(
                'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            ),
            urlPathPattern: v.pipe(
              v.string(),
              v.description(
                'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            ),
            urlPattern: v.pipe(
              v.string(),
              v.description(
                'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
              headers: { 'Content-Type': { equalTo: 'application/json' } },
              method: 'POST',
              url: '/some/thing',
            },
          ],
        }),
      ),
      requiredScenarioState: v.pipe(
        v.string(),
        v.description('The required state of the scenario in order for this stub to be matched.'),
      ),
      response: v.partial(
        v.object({
          additionalProxyRequestHeaders: v.pipe(
            v.object({}),
            v.description('Extra request headers to send when proxying to another host.'),
          ),
          base64Body: v.pipe(
            v.string(),
            v.description(
              'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
            ),
          ),
          body: v.pipe(
            v.string(),
            v.description(
              'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
            ),
          ),
          bodyFileName: v.pipe(
            v.string(),
            v.description(
              'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
            ),
          ),
          delayDistribution: v.pipe(
            v.union([
              v.pipe(
                v.partial(
                  v.object({
                    median: v.pipe(v.number(), v.integer()),
                    sigma: v.number(),
                    type: v.literal('lognormal'),
                  }),
                ),
                v.description('Log normal randomly distributed response delay.'),
              ),
              v.pipe(
                v.partial(
                  v.object({
                    lower: v.pipe(v.number(), v.integer()),
                    type: v.literal('uniform'),
                    upper: v.pipe(v.number(), v.integer()),
                  }),
                ),
                v.description('Uniformly distributed random response delay.'),
              ),
            ]),
            v.description(
              'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
            ),
          ),
          fault: v.pipe(
            v.picklist([
              'CONNECTION_RESET_BY_PEER',
              'EMPTY_RESPONSE',
              'MALFORMED_RESPONSE_CHUNK',
              'RANDOM_DATA_THEN_CLOSE',
            ]),
            v.description('The fault to apply (instead of a full, valid response).'),
          ),
          fixedDelayMilliseconds: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of milliseconds to delay be before sending the response.'),
          ),
          fromConfiguredStub: v.pipe(
            v.boolean(),
            v.description(
              'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
            ),
          ),
          headers: v.pipe(v.object({}), v.description('Map of response headers to send')),
          jsonBody: v.pipe(
            v.object({}),
            v.description(
              'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
            ),
          ),
          proxyBaseUrl: v.pipe(
            v.string(),
            v.description('The base URL of the target to proxy matching requests to.'),
          ),
          status: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The HTTP status code to be returned'),
          ),
          statusMessage: v.pipe(
            v.string(),
            v.description('The HTTP status message to be returned'),
          ),
          transformerParameters: v.pipe(
            v.object({}),
            v.description('Parameters to apply to response transformers.'),
          ),
          transformers: v.pipe(
            v.array(v.string()),
            v.description('List of names of transformers to apply to this response.'),
          ),
        }),
      ),
      scenarioName: v.pipe(
        v.string(),
        v.description('The name of the scenario that this stub mapping is part of'),
      ),
      uuid: v.pipe(v.string(), v.description('Alias for the id')),
    }),
  ),
})

export const deleteAdminMappingsStubMappingIdHandler = defineHandler({
  param: v.object({ stubMappingId: v.string() }),
})

export const postAdminNearMissesRequestHandler = defineHandler({
  json: v.partial(
    v.object({
      absoluteUrl: v.pipe(
        v.string(),
        v.description('The full URL to match against'),
        v.metadata({ examples: ['http://localhost:56738/received-request/2'] }),
      ),
      body: v.pipe(
        v.string(),
        v.description('Body string to match against'),
        v.metadata({ examples: ['Hello world'] }),
      ),
      cookies: v.pipe(
        v.object({}),
        v.description(
          'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        ),
        v.metadata({ examples: [{}] }),
      ),
      headers: v.pipe(
        v.object({}),
        v.description(
          'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        ),
        v.metadata({
          examples: [
            {
              Connection: 'keep-alive',
              Host: 'localhost:56738',
              'User-Agent': 'Apache-HttpClient/4.5.1 (Java/1.7.0_51)',
            },
          ],
        }),
      ),
      method: v.pipe(
        v.string(),
        v.description('The HTTP request method'),
        v.metadata({ examples: ['GET'] }),
      ),
      url: v.pipe(
        v.string(),
        v.description('The path and query to match exactly against'),
        v.metadata({ examples: ['/received-request/2'] }),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      nearMisses: v.array(
        v.partial(
          v.object({
            absoluteUrl: v.pipe(
              v.string(),
              v.description('The full URL to match against'),
              v.metadata({ examples: ['http://localhost:56738/received-request/2'] }),
            ),
            body: v.pipe(
              v.string(),
              v.description('Body string to match against'),
              v.metadata({ examples: ['Hello world'] }),
            ),
            cookies: v.pipe(
              v.object({}),
              v.description(
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
              v.metadata({ examples: [{}] }),
            ),
            headers: v.pipe(
              v.object({}),
              v.description(
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
              v.metadata({
                examples: [
                  {
                    Connection: 'keep-alive',
                    Host: 'localhost:56738',
                    'User-Agent': 'Apache-HttpClient/4.5.1 (Java/1.7.0_51)',
                  },
                ],
              }),
            ),
            method: v.pipe(
              v.string(),
              v.description('The HTTP request method'),
              v.metadata({ examples: ['GET'] }),
            ),
            url: v.pipe(
              v.string(),
              v.description('The path and query to match exactly against'),
              v.metadata({ examples: ['/received-request/2'] }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const postAdminNearMissesRequestPatternHandler = defineHandler({
  json: v.pipe(
    v.partial(
      v.object({
        basicAuthCredentials: v.pipe(
          v.object({ password: v.string(), username: v.string() }),
          v.description('Pre-emptive basic auth credentials to match against'),
        ),
        bodyPatterns: v.pipe(
          v.array(v.object({})),
          v.description(
            'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
        ),
        cookies: v.pipe(
          v.object({}),
          v.description(
            'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
        ),
        headers: v.pipe(
          v.object({}),
          v.description(
            'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
        ),
        method: v.pipe(v.string(), v.description('The HTTP request method e.g. GET')),
        queryParameters: v.pipe(
          v.object({}),
          v.description(
            'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
        ),
        url: v.pipe(
          v.string(),
          v.description(
            'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
        ),
        urlPath: v.pipe(
          v.string(),
          v.description(
            'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
        ),
        urlPathPattern: v.pipe(
          v.string(),
          v.description(
            'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
        ),
        urlPattern: v.pipe(
          v.string(),
          v.description(
            'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
          headers: { 'Content-Type': { equalTo: 'application/json' } },
          method: 'POST',
          url: '/some/thing',
        },
      ],
    }),
  ),
  response: v.partial(
    v.object({
      nearMisses: v.array(
        v.partial(
          v.object({
            absoluteUrl: v.pipe(
              v.string(),
              v.description('The full URL to match against'),
              v.metadata({ examples: ['http://localhost:56738/received-request/2'] }),
            ),
            body: v.pipe(
              v.string(),
              v.description('Body string to match against'),
              v.metadata({ examples: ['Hello world'] }),
            ),
            cookies: v.pipe(
              v.object({}),
              v.description(
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
              v.metadata({ examples: [{}] }),
            ),
            headers: v.pipe(
              v.object({}),
              v.description(
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
              v.metadata({
                examples: [
                  {
                    Connection: 'keep-alive',
                    Host: 'localhost:56738',
                    'User-Agent': 'Apache-HttpClient/4.5.1 (Java/1.7.0_51)',
                  },
                ],
              }),
            ),
            method: v.pipe(
              v.string(),
              v.description('The HTTP request method'),
              v.metadata({ examples: ['GET'] }),
            ),
            url: v.pipe(
              v.string(),
              v.description('The path and query to match exactly against'),
              v.metadata({ examples: ['/received-request/2'] }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const postAdminRecordingsSnapshotHandler = defineHandler({
  json: v.intersect([
    v.object({
      captureHeaders: v.optional(
        v.pipe(
          v.record(v.string(), v.partial(v.strictObject({ caseInsensitive: v.boolean() }))),
          v.description(
            'Headers from the request to include in the generated stub mappings, mapped to parameter objects. The only parameter available is "caseInsensitive", which defaults to false',
          ),
          v.metadata({ examples: [{ Accept: {}, 'Content-Type': { caseInsensitive: true } }] }),
        ),
      ),
      extractBodyCriteria: v.optional(
        v.pipe(
          v.object({
            binarySizeThreshold: v.pipe(
              v.optional(v.string(), '0'),
              v.description(
                'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
              ),
              v.metadata({ examples: ['18.2 GB'] }),
            ),
            textSizeThreshold: v.pipe(
              v.optional(v.string(), '0'),
              v.description(
                'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
              ),
              v.metadata({ examples: ['18.2 GB'] }),
            ),
          }),
          v.description(
            'Criteria for extracting response bodies to a separate file instead of including it in the stub mapping',
          ),
          v.metadata({ examples: [[{ binarySizeThreshold: '1 Mb', textSizeThreshold: '2 kb' }]] }),
        ),
      ),
      persist: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Whether to save stub mappings to the file system or just return them'),
      ),
      repeatsAsScenarios: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'When true, duplicate requests will be added to a Scenario. When false, duplicates are discarded',
        ),
      ),
      requestBodyPattern: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.object({
                caseInsensitive: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description(
                    'If equalTo is used, match body use case-insensitive string comparison',
                  ),
                ),
                ignoreArrayOrder: v.pipe(
                  v.optional(v.boolean(), true),
                  v.description('If equalToJson is used, ignore order of array elements'),
                ),
                ignoreExtraElements: v.pipe(
                  v.optional(v.boolean(), true),
                  v.description(
                    'If equalToJson is used, matcher ignores extra elements in objects',
                  ),
                ),
                matcher: v.optional(v.literal('auto')),
              }),
              v.description('Automatically determine matcher based on content type (the default)'),
            ),
            v.pipe(
              v.object({
                caseInsensitive: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Match body using case-insensitive string comparison'),
                ),
                matcher: v.optional(v.literal('equalTo')),
              }),
              v.description('Always match request bodies using equalTo'),
            ),
            v.pipe(
              v.object({
                ignoreArrayOrder: v.pipe(
                  v.optional(v.boolean(), true),
                  v.description('Ignore order of array elements'),
                ),
                ignoreExtraElements: v.pipe(
                  v.optional(v.boolean(), true),
                  v.description('Ignore extra elements in objects'),
                ),
                matcher: v.optional(v.literal('equalToJson')),
              }),
              v.description('Always match request bodies using equalToJson'),
            ),
            v.pipe(
              v.partial(v.object({ matcher: v.literal('equalToXml') })),
              v.description('Always match request bodies using equalToXml'),
            ),
          ]),
          v.description('Control the request body matcher used in generated stub mappings'),
        ),
      ),
      transformerParameters: v.optional(
        v.pipe(
          v.object({}),
          v.description('List of names of stub mappings transformers to apply to generated stubs'),
        ),
      ),
      transformers: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Parameters to pass to stub mapping transformers'),
        ),
      ),
    }),
    v.partial(
      v.object({
        filters: v.intersect([
          v.pipe(
            v.partial(v.object({ ids: v.array(v.string()) })),
            v.description('Filter requests for which to create stub mapping'),
          ),
          v.pipe(
            v.partial(
              v.object({
                basicAuthCredentials: v.pipe(
                  v.object({ password: v.string(), username: v.string() }),
                  v.description('Pre-emptive basic auth credentials to match against'),
                ),
                bodyPatterns: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  ),
                ),
                cookies: v.pipe(
                  v.object({}),
                  v.description(
                    'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  ),
                ),
                headers: v.pipe(
                  v.object({}),
                  v.description(
                    'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  ),
                ),
                method: v.pipe(v.string(), v.description('The HTTP request method e.g. GET')),
                queryParameters: v.pipe(
                  v.object({}),
                  v.description(
                    'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  ),
                ),
                url: v.pipe(
                  v.string(),
                  v.description(
                    'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  ),
                ),
                urlPath: v.pipe(
                  v.string(),
                  v.description(
                    'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  ),
                ),
                urlPathPattern: v.pipe(
                  v.string(),
                  v.description(
                    'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  ),
                ),
                urlPattern: v.pipe(
                  v.string(),
                  v.description(
                    'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  ),
                ),
              }),
            ),
            v.metadata({
              examples: [
                {
                  bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                  headers: { 'Content-Type': { equalTo: 'application/json' } },
                  method: 'POST',
                  url: '/some/thing',
                },
              ],
            }),
          ),
        ]),
      }),
    ),
  ]),
  response: v.partial(
    v.strictObject({
      mappings: v.array(
        v.partial(
          v.strictObject({
            id: v.pipe(v.string(), v.description("This stub mapping's unique identifier")),
            metadata: v.pipe(
              v.object({}),
              v.description(
                'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
              ),
            ),
            name: v.pipe(v.string(), v.description("The stub mapping's name")),
            newScenarioState: v.pipe(
              v.string(),
              v.description(
                'The new state for the scenario to be updated to after this stub is served.',
              ),
            ),
            persistent: v.pipe(
              v.boolean(),
              v.description(
                'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
              ),
            ),
            postServeActions: v.pipe(
              v.object({}),
              v.description(
                'A map of the names of post serve action extensions to trigger and their parameters.',
              ),
            ),
            priority: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(1)),
              v.description("This stub mapping's priority relative to others. 1 is highest."),
            ),
            request: v.pipe(
              v.partial(
                v.object({
                  basicAuthCredentials: v.pipe(
                    v.object({ password: v.string(), username: v.string() }),
                    v.description('Pre-emptive basic auth credentials to match against'),
                  ),
                  bodyPatterns: v.pipe(
                    v.array(v.object({})),
                    v.description(
                      'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    ),
                  ),
                  cookies: v.pipe(
                    v.object({}),
                    v.description(
                      'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    ),
                  ),
                  headers: v.pipe(
                    v.object({}),
                    v.description(
                      'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    ),
                  ),
                  method: v.pipe(v.string(), v.description('The HTTP request method e.g. GET')),
                  queryParameters: v.pipe(
                    v.object({}),
                    v.description(
                      'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    ),
                  ),
                  url: v.pipe(
                    v.string(),
                    v.description(
                      'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    ),
                  ),
                  urlPath: v.pipe(
                    v.string(),
                    v.description(
                      'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    ),
                  ),
                  urlPathPattern: v.pipe(
                    v.string(),
                    v.description(
                      'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    ),
                  ),
                  urlPattern: v.pipe(
                    v.string(),
                    v.description(
                      'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    ),
                  ),
                }),
              ),
              v.metadata({
                examples: [
                  {
                    bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                    headers: { 'Content-Type': { equalTo: 'application/json' } },
                    method: 'POST',
                    url: '/some/thing',
                  },
                ],
              }),
            ),
            requiredScenarioState: v.pipe(
              v.string(),
              v.description(
                'The required state of the scenario in order for this stub to be matched.',
              ),
            ),
            response: v.partial(
              v.object({
                additionalProxyRequestHeaders: v.pipe(
                  v.object({}),
                  v.description('Extra request headers to send when proxying to another host.'),
                ),
                base64Body: v.pipe(
                  v.string(),
                  v.description(
                    'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  ),
                ),
                body: v.pipe(
                  v.string(),
                  v.description(
                    'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  ),
                ),
                bodyFileName: v.pipe(
                  v.string(),
                  v.description(
                    'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  ),
                ),
                delayDistribution: v.pipe(
                  v.union([
                    v.pipe(
                      v.partial(
                        v.object({
                          median: v.pipe(v.number(), v.integer()),
                          sigma: v.number(),
                          type: v.literal('lognormal'),
                        }),
                      ),
                      v.description('Log normal randomly distributed response delay.'),
                    ),
                    v.pipe(
                      v.partial(
                        v.object({
                          lower: v.pipe(v.number(), v.integer()),
                          type: v.literal('uniform'),
                          upper: v.pipe(v.number(), v.integer()),
                        }),
                      ),
                      v.description('Uniformly distributed random response delay.'),
                    ),
                  ]),
                  v.description(
                    'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                  ),
                ),
                fault: v.pipe(
                  v.picklist([
                    'CONNECTION_RESET_BY_PEER',
                    'EMPTY_RESPONSE',
                    'MALFORMED_RESPONSE_CHUNK',
                    'RANDOM_DATA_THEN_CLOSE',
                  ]),
                  v.description('The fault to apply (instead of a full, valid response).'),
                ),
                fixedDelayMilliseconds: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of milliseconds to delay be before sending the response.'),
                ),
                fromConfiguredStub: v.pipe(
                  v.boolean(),
                  v.description(
                    'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                  ),
                ),
                headers: v.pipe(v.object({}), v.description('Map of response headers to send')),
                jsonBody: v.pipe(
                  v.object({}),
                  v.description(
                    'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  ),
                ),
                proxyBaseUrl: v.pipe(
                  v.string(),
                  v.description('The base URL of the target to proxy matching requests to.'),
                ),
                status: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The HTTP status code to be returned'),
                ),
                statusMessage: v.pipe(
                  v.string(),
                  v.description('The HTTP status message to be returned'),
                ),
                transformerParameters: v.pipe(
                  v.object({}),
                  v.description('Parameters to apply to response transformers.'),
                ),
                transformers: v.pipe(
                  v.array(v.string()),
                  v.description('List of names of transformers to apply to this response.'),
                ),
              }),
            ),
            scenarioName: v.pipe(
              v.string(),
              v.description('The name of the scenario that this stub mapping is part of'),
            ),
            uuid: v.pipe(v.string(), v.description('Alias for the id')),
          }),
        ),
      ),
      meta: v.object({
        total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [4] })),
      }),
    }),
  ),
})

export const postAdminRecordingsStartHandler = defineHandler({
  json: v.intersect([
    v.object({
      captureHeaders: v.optional(
        v.pipe(
          v.record(v.string(), v.partial(v.strictObject({ caseInsensitive: v.boolean() }))),
          v.description(
            'Headers from the request to include in the generated stub mappings, mapped to parameter objects. The only parameter available is "caseInsensitive", which defaults to false',
          ),
          v.metadata({ examples: [{ Accept: {}, 'Content-Type': { caseInsensitive: true } }] }),
        ),
      ),
      extractBodyCriteria: v.optional(
        v.pipe(
          v.object({
            binarySizeThreshold: v.pipe(
              v.optional(v.string(), '0'),
              v.description(
                'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
              ),
              v.metadata({ examples: ['18.2 GB'] }),
            ),
            textSizeThreshold: v.pipe(
              v.optional(v.string(), '0'),
              v.description(
                'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
              ),
              v.metadata({ examples: ['18.2 GB'] }),
            ),
          }),
          v.description(
            'Criteria for extracting response bodies to a separate file instead of including it in the stub mapping',
          ),
          v.metadata({ examples: [[{ binarySizeThreshold: '1 Mb', textSizeThreshold: '2 kb' }]] }),
        ),
      ),
      persist: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Whether to save stub mappings to the file system or just return them'),
      ),
      repeatsAsScenarios: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'When true, duplicate requests will be added to a Scenario. When false, duplicates are discarded',
        ),
      ),
      requestBodyPattern: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.object({
                caseInsensitive: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description(
                    'If equalTo is used, match body use case-insensitive string comparison',
                  ),
                ),
                ignoreArrayOrder: v.pipe(
                  v.optional(v.boolean(), true),
                  v.description('If equalToJson is used, ignore order of array elements'),
                ),
                ignoreExtraElements: v.pipe(
                  v.optional(v.boolean(), true),
                  v.description(
                    'If equalToJson is used, matcher ignores extra elements in objects',
                  ),
                ),
                matcher: v.optional(v.literal('auto')),
              }),
              v.description('Automatically determine matcher based on content type (the default)'),
            ),
            v.pipe(
              v.object({
                caseInsensitive: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description('Match body using case-insensitive string comparison'),
                ),
                matcher: v.optional(v.literal('equalTo')),
              }),
              v.description('Always match request bodies using equalTo'),
            ),
            v.pipe(
              v.object({
                ignoreArrayOrder: v.pipe(
                  v.optional(v.boolean(), true),
                  v.description('Ignore order of array elements'),
                ),
                ignoreExtraElements: v.pipe(
                  v.optional(v.boolean(), true),
                  v.description('Ignore extra elements in objects'),
                ),
                matcher: v.optional(v.literal('equalToJson')),
              }),
              v.description('Always match request bodies using equalToJson'),
            ),
            v.pipe(
              v.partial(v.object({ matcher: v.literal('equalToXml') })),
              v.description('Always match request bodies using equalToXml'),
            ),
          ]),
          v.description('Control the request body matcher used in generated stub mappings'),
        ),
      ),
      transformerParameters: v.optional(
        v.pipe(
          v.object({}),
          v.description('List of names of stub mappings transformers to apply to generated stubs'),
        ),
      ),
      transformers: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('Parameters to pass to stub mapping transformers'),
        ),
      ),
    }),
    v.partial(
      v.object({
        filters: v.intersect([
          v.pipe(
            v.partial(
              v.object({
                basicAuthCredentials: v.pipe(
                  v.object({ password: v.string(), username: v.string() }),
                  v.description('Pre-emptive basic auth credentials to match against'),
                ),
                bodyPatterns: v.pipe(
                  v.array(v.object({})),
                  v.description(
                    'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  ),
                ),
                cookies: v.pipe(
                  v.object({}),
                  v.description(
                    'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  ),
                ),
                headers: v.pipe(
                  v.object({}),
                  v.description(
                    'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  ),
                ),
                method: v.pipe(v.string(), v.description('The HTTP request method e.g. GET')),
                queryParameters: v.pipe(
                  v.object({}),
                  v.description(
                    'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  ),
                ),
                url: v.pipe(
                  v.string(),
                  v.description(
                    'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  ),
                ),
                urlPath: v.pipe(
                  v.string(),
                  v.description(
                    'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  ),
                ),
                urlPathPattern: v.pipe(
                  v.string(),
                  v.description(
                    'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  ),
                ),
                urlPattern: v.pipe(
                  v.string(),
                  v.description(
                    'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  ),
                ),
              }),
            ),
            v.metadata({
              examples: [
                {
                  bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                  headers: { 'Content-Type': { equalTo: 'application/json' } },
                  method: 'POST',
                  url: '/some/thing',
                },
              ],
            }),
          ),
          v.pipe(v.any(), v.description('Filter requests for which to create stub mapping')),
        ]),
        targetBaseUrl: v.pipe(
          v.string(),
          v.description('Target URL when using the record and playback API'),
          v.metadata({ examples: ['http://example.mocklab.io'] }),
        ),
      }),
    ),
  ]),
})

export const getAdminRecordingsStatusHandler = defineHandler({
  response: v.partial(
    v.object({
      status: v.pipe(
        v.picklist(['NeverStarted', 'Recording', 'Stopped']),
        v.metadata({ examples: ['Stopped'] }),
      ),
    }),
  ),
})

export const postAdminRecordingsStopHandler = defineHandler({
  response: v.partial(
    v.strictObject({
      mappings: v.array(
        v.partial(
          v.strictObject({
            id: v.pipe(v.string(), v.description("This stub mapping's unique identifier")),
            metadata: v.pipe(
              v.object({}),
              v.description(
                'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
              ),
            ),
            name: v.pipe(v.string(), v.description("The stub mapping's name")),
            newScenarioState: v.pipe(
              v.string(),
              v.description(
                'The new state for the scenario to be updated to after this stub is served.',
              ),
            ),
            persistent: v.pipe(
              v.boolean(),
              v.description(
                'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
              ),
            ),
            postServeActions: v.pipe(
              v.object({}),
              v.description(
                'A map of the names of post serve action extensions to trigger and their parameters.',
              ),
            ),
            priority: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(1)),
              v.description("This stub mapping's priority relative to others. 1 is highest."),
            ),
            request: v.pipe(
              v.partial(
                v.object({
                  basicAuthCredentials: v.pipe(
                    v.object({ password: v.string(), username: v.string() }),
                    v.description('Pre-emptive basic auth credentials to match against'),
                  ),
                  bodyPatterns: v.pipe(
                    v.array(v.object({})),
                    v.description(
                      'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    ),
                  ),
                  cookies: v.pipe(
                    v.object({}),
                    v.description(
                      'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    ),
                  ),
                  headers: v.pipe(
                    v.object({}),
                    v.description(
                      'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    ),
                  ),
                  method: v.pipe(v.string(), v.description('The HTTP request method e.g. GET')),
                  queryParameters: v.pipe(
                    v.object({}),
                    v.description(
                      'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    ),
                  ),
                  url: v.pipe(
                    v.string(),
                    v.description(
                      'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    ),
                  ),
                  urlPath: v.pipe(
                    v.string(),
                    v.description(
                      'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    ),
                  ),
                  urlPathPattern: v.pipe(
                    v.string(),
                    v.description(
                      'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    ),
                  ),
                  urlPattern: v.pipe(
                    v.string(),
                    v.description(
                      'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    ),
                  ),
                }),
              ),
              v.metadata({
                examples: [
                  {
                    bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                    headers: { 'Content-Type': { equalTo: 'application/json' } },
                    method: 'POST',
                    url: '/some/thing',
                  },
                ],
              }),
            ),
            requiredScenarioState: v.pipe(
              v.string(),
              v.description(
                'The required state of the scenario in order for this stub to be matched.',
              ),
            ),
            response: v.partial(
              v.object({
                additionalProxyRequestHeaders: v.pipe(
                  v.object({}),
                  v.description('Extra request headers to send when proxying to another host.'),
                ),
                base64Body: v.pipe(
                  v.string(),
                  v.description(
                    'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  ),
                ),
                body: v.pipe(
                  v.string(),
                  v.description(
                    'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  ),
                ),
                bodyFileName: v.pipe(
                  v.string(),
                  v.description(
                    'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  ),
                ),
                delayDistribution: v.pipe(
                  v.union([
                    v.pipe(
                      v.partial(
                        v.object({
                          median: v.pipe(v.number(), v.integer()),
                          sigma: v.number(),
                          type: v.literal('lognormal'),
                        }),
                      ),
                      v.description('Log normal randomly distributed response delay.'),
                    ),
                    v.pipe(
                      v.partial(
                        v.object({
                          lower: v.pipe(v.number(), v.integer()),
                          type: v.literal('uniform'),
                          upper: v.pipe(v.number(), v.integer()),
                        }),
                      ),
                      v.description('Uniformly distributed random response delay.'),
                    ),
                  ]),
                  v.description(
                    'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                  ),
                ),
                fault: v.pipe(
                  v.picklist([
                    'CONNECTION_RESET_BY_PEER',
                    'EMPTY_RESPONSE',
                    'MALFORMED_RESPONSE_CHUNK',
                    'RANDOM_DATA_THEN_CLOSE',
                  ]),
                  v.description('The fault to apply (instead of a full, valid response).'),
                ),
                fixedDelayMilliseconds: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of milliseconds to delay be before sending the response.'),
                ),
                fromConfiguredStub: v.pipe(
                  v.boolean(),
                  v.description(
                    'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                  ),
                ),
                headers: v.pipe(v.object({}), v.description('Map of response headers to send')),
                jsonBody: v.pipe(
                  v.object({}),
                  v.description(
                    'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  ),
                ),
                proxyBaseUrl: v.pipe(
                  v.string(),
                  v.description('The base URL of the target to proxy matching requests to.'),
                ),
                status: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The HTTP status code to be returned'),
                ),
                statusMessage: v.pipe(
                  v.string(),
                  v.description('The HTTP status message to be returned'),
                ),
                transformerParameters: v.pipe(
                  v.object({}),
                  v.description('Parameters to apply to response transformers.'),
                ),
                transformers: v.pipe(
                  v.array(v.string()),
                  v.description('List of names of transformers to apply to this response.'),
                ),
              }),
            ),
            scenarioName: v.pipe(
              v.string(),
              v.description('The name of the scenario that this stub mapping is part of'),
            ),
            uuid: v.pipe(v.string(), v.description('Alias for the id')),
          }),
        ),
      ),
      meta: v.object({
        total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [4] })),
      }),
    }),
  ),
})

export const getAdminRequestsHandler = defineHandler({
  query: v.partial(v.object({ limit: v.string(), since: v.string() })),
})

export const deleteAdminRequestsHandler = defineHandler({})

export const postAdminRequestsCountHandler = defineHandler({
  json: v.pipe(
    v.partial(
      v.object({
        basicAuthCredentials: v.pipe(
          v.object({ password: v.string(), username: v.string() }),
          v.description('Pre-emptive basic auth credentials to match against'),
        ),
        bodyPatterns: v.pipe(
          v.array(v.object({})),
          v.description(
            'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
        ),
        cookies: v.pipe(
          v.object({}),
          v.description(
            'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
        ),
        headers: v.pipe(
          v.object({}),
          v.description(
            'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
        ),
        method: v.pipe(v.string(), v.description('The HTTP request method e.g. GET')),
        queryParameters: v.pipe(
          v.object({}),
          v.description(
            'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
        ),
        url: v.pipe(
          v.string(),
          v.description(
            'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
        ),
        urlPath: v.pipe(
          v.string(),
          v.description(
            'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
        ),
        urlPathPattern: v.pipe(
          v.string(),
          v.description(
            'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
        ),
        urlPattern: v.pipe(
          v.string(),
          v.description(
            'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
          headers: { 'Content-Type': { equalTo: 'application/json' } },
          method: 'POST',
          url: '/some/thing',
        },
      ],
    }),
  ),
  response: v.partial(
    v.object({ count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [4] })) }),
  ),
})

export const postAdminRequestsFindHandler = defineHandler({
  json: v.pipe(
    v.partial(
      v.object({
        basicAuthCredentials: v.pipe(
          v.object({ password: v.string(), username: v.string() }),
          v.description('Pre-emptive basic auth credentials to match against'),
        ),
        bodyPatterns: v.pipe(
          v.array(v.object({})),
          v.description(
            'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
        ),
        cookies: v.pipe(
          v.object({}),
          v.description(
            'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
        ),
        headers: v.pipe(
          v.object({}),
          v.description(
            'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
        ),
        method: v.pipe(v.string(), v.description('The HTTP request method e.g. GET')),
        queryParameters: v.pipe(
          v.object({}),
          v.description(
            'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
        ),
        url: v.pipe(
          v.string(),
          v.description(
            'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
        ),
        urlPath: v.pipe(
          v.string(),
          v.description(
            'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
        ),
        urlPathPattern: v.pipe(
          v.string(),
          v.description(
            'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
        ),
        urlPattern: v.pipe(
          v.string(),
          v.description(
            'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
          headers: { 'Content-Type': { equalTo: 'application/json' } },
          method: 'POST',
          url: '/some/thing',
        },
      ],
    }),
  ),
})

export const postAdminRequestsRemoveHandler = defineHandler({
  json: v.pipe(
    v.partial(
      v.object({
        basicAuthCredentials: v.pipe(
          v.object({ password: v.string(), username: v.string() }),
          v.description('Pre-emptive basic auth credentials to match against'),
        ),
        bodyPatterns: v.pipe(
          v.array(v.object({})),
          v.description(
            'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
        ),
        cookies: v.pipe(
          v.object({}),
          v.description(
            'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
        ),
        headers: v.pipe(
          v.object({}),
          v.description(
            'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
        ),
        method: v.pipe(v.string(), v.description('The HTTP request method e.g. GET')),
        queryParameters: v.pipe(
          v.object({}),
          v.description(
            'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
        ),
        url: v.pipe(
          v.string(),
          v.description(
            'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
        ),
        urlPath: v.pipe(
          v.string(),
          v.description(
            'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
        ),
        urlPathPattern: v.pipe(
          v.string(),
          v.description(
            'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
        ),
        urlPattern: v.pipe(
          v.string(),
          v.description(
            'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
          headers: { 'Content-Type': { equalTo: 'application/json' } },
          method: 'POST',
          url: '/some/thing',
        },
      ],
    }),
  ),
})

export const postAdminRequestsRemoveByMetadataHandler = defineHandler({
  json: v.union([
    v.object({ caseInsensitive: v.optional(v.boolean()), equalTo: v.boolean() }),
    v.object({ contains: v.string() }),
    v.object({ matches: v.string() }),
    v.object({ doesNotMatch: v.string() }),
    v.object({ equalToJson: v.string() }),
    v.object({
      ignoreArrayOrder: v.optional(v.boolean()),
      ignoreExtraElements: v.optional(v.boolean()),
      matchesJsonPath: v.string(),
    }),
    v.object({ equalToXml: v.string() }),
    v.object({
      matchesXpath: v.string(),
      namespaces: v.optional(v.object({})),
      valuePattern: v.optional(v.object({})),
    }),
  ]),
})

export const postAdminRequestsResetHandler = defineHandler({})

export const getAdminRequestsUnmatchedHandler = defineHandler({})

export const getAdminRequestsUnmatchedNearMissesHandler = defineHandler({
  response: v.partial(
    v.object({
      nearMisses: v.array(
        v.partial(
          v.object({
            absoluteUrl: v.pipe(
              v.string(),
              v.description('The full URL to match against'),
              v.metadata({ examples: ['http://localhost:56738/received-request/2'] }),
            ),
            body: v.pipe(
              v.string(),
              v.description('Body string to match against'),
              v.metadata({ examples: ['Hello world'] }),
            ),
            cookies: v.pipe(
              v.object({}),
              v.description(
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
              v.metadata({ examples: [{}] }),
            ),
            headers: v.pipe(
              v.object({}),
              v.description(
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
              v.metadata({
                examples: [
                  {
                    Connection: 'keep-alive',
                    Host: 'localhost:56738',
                    'User-Agent': 'Apache-HttpClient/4.5.1 (Java/1.7.0_51)',
                  },
                ],
              }),
            ),
            method: v.pipe(
              v.string(),
              v.description('The HTTP request method'),
              v.metadata({ examples: ['GET'] }),
            ),
            url: v.pipe(
              v.string(),
              v.description('The path and query to match exactly against'),
              v.metadata({ examples: ['/received-request/2'] }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const getAdminRequestsRequestIdHandler = defineHandler({
  param: v.object({ requestId: v.string() }),
})

export const deleteAdminRequestsRequestIdHandler = defineHandler({
  param: v.object({ requestId: v.string() }),
})

export const postAdminResetHandler = defineHandler({})

export const getAdminScenariosHandler = defineHandler({
  response: v.partial(
    v.object({
      scenarios: v.array(
        v.object({
          id: v.optional(
            v.pipe(
              v.string(),
              v.description('The scenario ID'),
              v.metadata({ examples: ['c8d249ec-d86d-48b1-88a8-a660e6848042'] }),
            ),
          ),
          name: v.optional(
            v.pipe(
              v.string(),
              v.description('The scenario name'),
              v.metadata({ examples: ['my_scenario'] }),
            ),
          ),
          possibleStates: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.optional(v.string(), 'Started'),
                  v.description('All the states this scenario can be in'),
                ),
              ),
              v.metadata({ examples: [['Started', 'state_1', 'state_2']] }),
            ),
          ),
          state: v.pipe(
            v.optional(v.string(), 'Started'),
            v.description('The current state of this scenario'),
            v.metadata({ examples: ['state_2'] }),
          ),
        }),
      ),
    }),
  ),
})

export const postAdminScenariosResetHandler = defineHandler({})

export const postAdminSettingsHandler = defineHandler({
  json: v.intersect([
    v.union([
      v.pipe(
        v.partial(
          v.object({
            median: v.pipe(v.number(), v.integer()),
            sigma: v.number(),
            type: v.literal('lognormal'),
          }),
        ),
        v.description('Log normal randomly distributed response delay.'),
      ),
      v.pipe(
        v.partial(
          v.object({
            lower: v.pipe(v.number(), v.integer()),
            type: v.literal('uniform'),
            upper: v.pipe(v.number(), v.integer()),
          }),
        ),
        v.description('Uniformly distributed random response delay.'),
      ),
    ]),
    v.pipe(
      v.partial(v.object({ fixedDelay: v.number() })),
      v.metadata({ examples: [{ fixedDelay: 500 }] }),
    ),
  ]),
})

export const postAdminShutdownHandler = defineHandler({})
