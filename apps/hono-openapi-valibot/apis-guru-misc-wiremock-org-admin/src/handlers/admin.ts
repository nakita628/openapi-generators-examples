import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const adminHandler = new Hono()
  .get(
    '/__admin/mappings',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                mappings: [
                  {
                    id: '76ada7b0-49ae-4229-91c4-396a36f18e09',
                    request: {
                      headers: { Accept: { equalTo: 'application/json' } },
                      method: 'GET',
                      url: '/search?q=things',
                    },
                    response: {
                      headers: { 'Content-Type': 'application/json' },
                      jsonBody: ['thing1', 'thing2'],
                      status: 200,
                    },
                    uuid: '76ada7b0-49ae-4229-91c4-396a36f18e09',
                  },
                  {
                    request: {
                      bodyPatterns: [{ equalToXml: '<stuff />' }],
                      method: 'POST',
                      urlPath: '/some/things',
                    },
                    response: { status: 201 },
                  },
                ],
                meta: { total: 2 },
              },
              schema: resolver(
                v.partial(
                  v.strictObject({
                    mappings: v.array(
                      v.partial(
                        v.strictObject({
                          id: v.pipe(
                            v.string(),
                            v.description("This stub mapping's unique identifier"),
                          ),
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
                            v.description(
                              "This stub mapping's priority relative to others. 1 is highest.",
                            ),
                          ),
                          request: v.pipe(
                            v.partial(
                              v.object({
                                basicAuthCredentials: v.pipe(
                                  v.object({ password: v.string(), username: v.string() }),
                                  v.description(
                                    'Pre-emptive basic auth credentials to match against',
                                  ),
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
                                method: v.pipe(
                                  v.string(),
                                  v.description('The HTTP request method e.g. GET'),
                                ),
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
                                v.description(
                                  'Extra request headers to send when proxying to another host.',
                                ),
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
                                    v.description(
                                      'Log normal randomly distributed response delay.',
                                    ),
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
                                v.description(
                                  'The fault to apply (instead of a full, valid response).',
                                ),
                              ),
                              fixedDelayMilliseconds: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'Number of milliseconds to delay be before sending the response.',
                                ),
                              ),
                              fromConfiguredStub: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                                ),
                              ),
                              headers: v.pipe(
                                v.object({}),
                                v.description('Map of response headers to send'),
                              ),
                              jsonBody: v.pipe(
                                v.object({}),
                                v.description(
                                  'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                ),
                              ),
                              proxyBaseUrl: v.pipe(
                                v.string(),
                                v.description(
                                  'The base URL of the target to proxy matching requests to.',
                                ),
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
                                v.description(
                                  'List of names of transformers to apply to this response.',
                                ),
                              ),
                            }),
                          ),
                          scenarioName: v.pipe(
                            v.string(),
                            v.description(
                              'The name of the scenario that this stub mapping is part of',
                            ),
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
              ),
            },
          },
          description: 'All stub mappings',
        },
      },
      summary: 'Get all stub mappings',
      tags: ['Stub Mappings'],
    }),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/__admin/mappings',
    describeRoute({
      responses: {
        '201': {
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
                response: {
                  body: 'Hello world!',
                  headers: { 'Content-Type': 'text/plain' },
                  status: 200,
                },
              },
              schema: resolver(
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
                      v.description(
                        "This stub mapping's priority relative to others. 1 is highest.",
                      ),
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
                          method: v.pipe(
                            v.string(),
                            v.description('The HTTP request method e.g. GET'),
                          ),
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
                          v.description(
                            'Extra request headers to send when proxying to another host.',
                          ),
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
                          v.description(
                            'Number of milliseconds to delay be before sending the response.',
                          ),
                        ),
                        fromConfiguredStub: v.pipe(
                          v.boolean(),
                          v.description(
                            'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                          ),
                        ),
                        headers: v.pipe(
                          v.object({}),
                          v.description('Map of response headers to send'),
                        ),
                        jsonBody: v.pipe(
                          v.object({}),
                          v.description(
                            'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                          ),
                        ),
                        proxyBaseUrl: v.pipe(
                          v.string(),
                          v.description(
                            'The base URL of the target to proxy matching requests to.',
                          ),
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
            },
          },
          description: 'The stub mapping',
        },
      },
      summary: 'Create a new stub mapping',
      tags: ['Stub Mappings'],
    }),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/__admin/mappings',
    describeRoute({
      responses: { '200': { description: 'Successfully deleted' } },
      summary: 'Delete all stub mappings',
      tags: ['Stub Mappings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/__admin/mappings/find-by-metadata',
    describeRoute({
      description: 'Find stubs by matching on their metadata',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                mappings: [
                  {
                    id: '76ada7b0-49ae-4229-91c4-396a36f18e09',
                    request: {
                      headers: { Accept: { equalTo: 'application/json' } },
                      method: 'GET',
                      url: '/search?q=things',
                    },
                    response: {
                      headers: { 'Content-Type': 'application/json' },
                      jsonBody: ['thing1', 'thing2'],
                      status: 200,
                    },
                    uuid: '76ada7b0-49ae-4229-91c4-396a36f18e09',
                  },
                  {
                    request: {
                      bodyPatterns: [{ equalToXml: '<stuff />' }],
                      method: 'POST',
                      urlPath: '/some/things',
                    },
                    response: { status: 201 },
                  },
                ],
                meta: { total: 2 },
              },
              schema: resolver(
                v.partial(
                  v.strictObject({
                    mappings: v.array(
                      v.partial(
                        v.strictObject({
                          id: v.pipe(
                            v.string(),
                            v.description("This stub mapping's unique identifier"),
                          ),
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
                            v.description(
                              "This stub mapping's priority relative to others. 1 is highest.",
                            ),
                          ),
                          request: v.pipe(
                            v.partial(
                              v.object({
                                basicAuthCredentials: v.pipe(
                                  v.object({ password: v.string(), username: v.string() }),
                                  v.description(
                                    'Pre-emptive basic auth credentials to match against',
                                  ),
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
                                method: v.pipe(
                                  v.string(),
                                  v.description('The HTTP request method e.g. GET'),
                                ),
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
                                v.description(
                                  'Extra request headers to send when proxying to another host.',
                                ),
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
                                    v.description(
                                      'Log normal randomly distributed response delay.',
                                    ),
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
                                v.description(
                                  'The fault to apply (instead of a full, valid response).',
                                ),
                              ),
                              fixedDelayMilliseconds: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'Number of milliseconds to delay be before sending the response.',
                                ),
                              ),
                              fromConfiguredStub: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                                ),
                              ),
                              headers: v.pipe(
                                v.object({}),
                                v.description('Map of response headers to send'),
                              ),
                              jsonBody: v.pipe(
                                v.object({}),
                                v.description(
                                  'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                ),
                              ),
                              proxyBaseUrl: v.pipe(
                                v.string(),
                                v.description(
                                  'The base URL of the target to proxy matching requests to.',
                                ),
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
                                v.description(
                                  'List of names of transformers to apply to this response.',
                                ),
                              ),
                            }),
                          ),
                          scenarioName: v.pipe(
                            v.string(),
                            v.description(
                              'The name of the scenario that this stub mapping is part of',
                            ),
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
              ),
            },
          },
          description: 'Matched stub mappings',
        },
      },
      tags: ['Stub Mappings'],
    }),
    validator(
      'json',
      v.union([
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/__admin/mappings/import',
    describeRoute({
      description: 'Import given stub mappings to the backing store',
      responses: { '200': { description: 'Successfully imported' } },
      summary: 'Import stub mappings',
      tags: ['Stub Mappings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/__admin/mappings/remove-by-metadata',
    describeRoute({
      responses: { '200': { description: 'The stub mappings were successfully removed' } },
      summary: 'Delete stub mappings matching metadata',
      tags: ['Stub Mappings'],
    }),
    validator(
      'json',
      v.union([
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/__admin/mappings/reset',
    describeRoute({
      description: 'Restores stub mappings to the defaults defined back in the backing store',
      responses: { '200': { description: 'Successfully reset' } },
      summary: 'Reset stub mappings',
      tags: ['Stub Mappings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/__admin/mappings/save',
    describeRoute({
      description: 'Save all persistent stub mappings to the backing store',
      responses: { '200': { description: 'Successfully saved' } },
      summary: 'Persist stub mappings',
      tags: ['Stub Mappings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/__admin/mappings/:stubMappingId',
    describeRoute({
      responses: {
        '200': {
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
                response: {
                  body: 'Hello world!',
                  headers: { 'Content-Type': 'text/plain' },
                  status: 200,
                },
              },
              schema: resolver(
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
                      v.description(
                        "This stub mapping's priority relative to others. 1 is highest.",
                      ),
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
                          method: v.pipe(
                            v.string(),
                            v.description('The HTTP request method e.g. GET'),
                          ),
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
                          v.description(
                            'Extra request headers to send when proxying to another host.',
                          ),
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
                          v.description(
                            'Number of milliseconds to delay be before sending the response.',
                          ),
                        ),
                        fromConfiguredStub: v.pipe(
                          v.boolean(),
                          v.description(
                            'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                          ),
                        ),
                        headers: v.pipe(
                          v.object({}),
                          v.description('Map of response headers to send'),
                        ),
                        jsonBody: v.pipe(
                          v.object({}),
                          v.description(
                            'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                          ),
                        ),
                        proxyBaseUrl: v.pipe(
                          v.string(),
                          v.description(
                            'The base URL of the target to proxy matching requests to.',
                          ),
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
            },
          },
          description: 'The stub mapping',
        },
        '404': { description: 'Stub mapping not found' },
      },
      summary: 'Get stub mapping by ID',
      tags: ['Stub Mappings'],
    }),
    validator('param', v.object({ stubMappingId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/__admin/mappings/:stubMappingId',
    describeRoute({
      responses: {
        '200': {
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
                response: {
                  body: 'Hello world!',
                  headers: { 'Content-Type': 'text/plain' },
                  status: 200,
                },
              },
              schema: resolver(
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
                      v.description(
                        "This stub mapping's priority relative to others. 1 is highest.",
                      ),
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
                          method: v.pipe(
                            v.string(),
                            v.description('The HTTP request method e.g. GET'),
                          ),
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
                          v.description(
                            'Extra request headers to send when proxying to another host.',
                          ),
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
                          v.description(
                            'Number of milliseconds to delay be before sending the response.',
                          ),
                        ),
                        fromConfiguredStub: v.pipe(
                          v.boolean(),
                          v.description(
                            'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                          ),
                        ),
                        headers: v.pipe(
                          v.object({}),
                          v.description('Map of response headers to send'),
                        ),
                        jsonBody: v.pipe(
                          v.object({}),
                          v.description(
                            'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                          ),
                        ),
                        proxyBaseUrl: v.pipe(
                          v.string(),
                          v.description(
                            'The base URL of the target to proxy matching requests to.',
                          ),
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
            },
          },
          description: 'The stub mapping',
        },
        '404': { description: 'Stub mapping not found' },
      },
      summary: 'Update a stub mapping',
      tags: ['Stub Mappings'],
    }),
    validator('param', v.object({ stubMappingId: v.string() })),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/__admin/mappings/:stubMappingId',
    describeRoute({
      responses: { '200': { description: 'OK' }, '404': { description: 'Stub mapping not found' } },
      summary: 'Delete a stub mapping',
      tags: ['Stub Mappings'],
    }),
    validator('param', v.object({ stubMappingId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/__admin/near-misses/request',
    describeRoute({
      description: 'Find at most 3 near misses for closest stub mappings to the specified request',
      responses: {
        '200': {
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
                      headers: {
                        Accept: '*/*',
                        Host: 'localhost:8080',
                        'User-Agent': 'curl/7.30.0',
                      },
                      loggedDate: 1467402464520,
                      loggedDateString: '2016-07-01T19:47:44Z',
                      method: 'GET',
                      url: '/nomatch',
                    },
                    requestPattern: { method: 'GET', url: '/almostmatch' },
                  },
                ],
              },
              schema: resolver(
                v.partial(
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
              ),
            },
          },
          description: 'Near misses matching criteria',
        },
      },
      summary: 'Find near misses matching specific request',
      tags: ['Near Misses'],
    }),
    validator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/__admin/near-misses/request-pattern',
    describeRoute({
      description:
        'Find at most 3 near misses for closest logged requests to the specified request pattern',
      responses: {
        '200': {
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
                      headers: {
                        Accept: '*/*',
                        Host: 'localhost:8080',
                        'User-Agent': 'curl/7.30.0',
                      },
                      loggedDate: 1467402464520,
                      loggedDateString: '2016-07-01T19:47:44Z',
                      method: 'GET',
                      url: '/nomatch',
                    },
                    requestPattern: { method: 'GET', url: '/almostmatch' },
                  },
                ],
              },
              schema: resolver(
                v.partial(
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
              ),
            },
          },
          description: 'Near misses matching criteria',
        },
      },
      summary: 'Find near misses matching request pattern',
      tags: ['Near Misses'],
    }),
    validator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/__admin/recordings/snapshot',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                mappings: [
                  {
                    id: '093f1027-e5e0-4921-9e6d-e619dfd5d2c7',
                    name: 'recordables_123',
                    persistent: true,
                    request: { method: 'GET', url: '/recordables/123' },
                    response: {
                      body: '{\n  "message": "Congratulations on your first recording!"\n}',
                      headers: { 'Content-Type': 'application/json' },
                      status: 200,
                    },
                    uuid: '093f1027-e5e0-4921-9e6d-e619dfd5d2c7',
                  },
                ],
              },
              schema: resolver(
                v.partial(
                  v.strictObject({
                    mappings: v.array(
                      v.partial(
                        v.strictObject({
                          id: v.pipe(
                            v.string(),
                            v.description("This stub mapping's unique identifier"),
                          ),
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
                            v.description(
                              "This stub mapping's priority relative to others. 1 is highest.",
                            ),
                          ),
                          request: v.pipe(
                            v.partial(
                              v.object({
                                basicAuthCredentials: v.pipe(
                                  v.object({ password: v.string(), username: v.string() }),
                                  v.description(
                                    'Pre-emptive basic auth credentials to match against',
                                  ),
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
                                method: v.pipe(
                                  v.string(),
                                  v.description('The HTTP request method e.g. GET'),
                                ),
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
                                v.description(
                                  'Extra request headers to send when proxying to another host.',
                                ),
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
                                    v.description(
                                      'Log normal randomly distributed response delay.',
                                    ),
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
                                v.description(
                                  'The fault to apply (instead of a full, valid response).',
                                ),
                              ),
                              fixedDelayMilliseconds: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'Number of milliseconds to delay be before sending the response.',
                                ),
                              ),
                              fromConfiguredStub: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                                ),
                              ),
                              headers: v.pipe(
                                v.object({}),
                                v.description('Map of response headers to send'),
                              ),
                              jsonBody: v.pipe(
                                v.object({}),
                                v.description(
                                  'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                ),
                              ),
                              proxyBaseUrl: v.pipe(
                                v.string(),
                                v.description(
                                  'The base URL of the target to proxy matching requests to.',
                                ),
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
                                v.description(
                                  'List of names of transformers to apply to this response.',
                                ),
                              ),
                            }),
                          ),
                          scenarioName: v.pipe(
                            v.string(),
                            v.description(
                              'The name of the scenario that this stub mapping is part of',
                            ),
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
              ),
            },
          },
          description: 'Successfully took a snapshot recording',
        },
      },
      summary: 'Take a snapshot recording',
      tags: ['Recordings'],
    }),
    validator(
      'json',
      v.intersect([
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/__admin/recordings/start',
    describeRoute({
      description: 'Begin recording stub mappings',
      responses: { '200': { description: 'Successfully started recording' } },
      summary: 'Start recording',
      tags: ['Recordings'],
    }),
    validator(
      'json',
      v.intersect([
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/__admin/recordings/status',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    status: v.pipe(
                      v.picklist(['NeverStarted', 'Recording', 'Stopped']),
                      v.metadata({ examples: ['Stopped'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successfully got the record status',
        },
      },
      summary: 'Get recording status',
      tags: ['Recordings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/__admin/recordings/stop',
    describeRoute({
      description: 'End recording of stub mappings',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                mappings: [
                  {
                    id: '093f1027-e5e0-4921-9e6d-e619dfd5d2c7',
                    name: 'recordables_123',
                    persistent: true,
                    request: { method: 'GET', url: '/recordables/123' },
                    response: {
                      body: '{\n  "message": "Congratulations on your first recording!"\n}',
                      headers: { 'Content-Type': 'application/json' },
                      status: 200,
                    },
                    uuid: '093f1027-e5e0-4921-9e6d-e619dfd5d2c7',
                  },
                ],
              },
              schema: resolver(
                v.partial(
                  v.strictObject({
                    mappings: v.array(
                      v.partial(
                        v.strictObject({
                          id: v.pipe(
                            v.string(),
                            v.description("This stub mapping's unique identifier"),
                          ),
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
                            v.description(
                              "This stub mapping's priority relative to others. 1 is highest.",
                            ),
                          ),
                          request: v.pipe(
                            v.partial(
                              v.object({
                                basicAuthCredentials: v.pipe(
                                  v.object({ password: v.string(), username: v.string() }),
                                  v.description(
                                    'Pre-emptive basic auth credentials to match against',
                                  ),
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
                                method: v.pipe(
                                  v.string(),
                                  v.description('The HTTP request method e.g. GET'),
                                ),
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
                                v.description(
                                  'Extra request headers to send when proxying to another host.',
                                ),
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
                                    v.description(
                                      'Log normal randomly distributed response delay.',
                                    ),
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
                                v.description(
                                  'The fault to apply (instead of a full, valid response).',
                                ),
                              ),
                              fixedDelayMilliseconds: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'Number of milliseconds to delay be before sending the response.',
                                ),
                              ),
                              fromConfiguredStub: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                                ),
                              ),
                              headers: v.pipe(
                                v.object({}),
                                v.description('Map of response headers to send'),
                              ),
                              jsonBody: v.pipe(
                                v.object({}),
                                v.description(
                                  'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                ),
                              ),
                              proxyBaseUrl: v.pipe(
                                v.string(),
                                v.description(
                                  'The base URL of the target to proxy matching requests to.',
                                ),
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
                                v.description(
                                  'List of names of transformers to apply to this response.',
                                ),
                              ),
                            }),
                          ),
                          scenarioName: v.pipe(
                            v.string(),
                            v.description(
                              'The name of the scenario that this stub mapping is part of',
                            ),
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
              ),
            },
          },
          description: 'Successfully stopped recording',
        },
      },
      summary: 'Stop recording',
      tags: ['Recordings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/__admin/requests',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                meta: { total: 9 },
                requestJournalDisabled: false,
                requests: [
                  {
                    id: '45760a03-eebb-4387-ad0d-bb89b5d3d662',
                    request: {
                      absoluteUrl: 'http://localhost:56715/received-request/9',
                      body: '',
                      bodyAsBase64: '',
                      browserProxyRequest: false,
                      clientIp: '127.0.0.1',
                      cookies: {},
                      headers: {
                        Connection: 'keep-alive',
                        Host: 'localhost:56715',
                        'User-Agent': 'Apache-HttpClient/4.5.1 (Java/1.7.0_51)',
                      },
                      loggedDate: 1471442494809,
                      loggedDateString: '2016-08-17T14:01:34Z',
                      method: 'GET',
                      url: '/received-request/9',
                    },
                    responseDefinition: {
                      fromConfiguredStub: false,
                      status: 404,
                      transformerParameters: {},
                      transformers: [],
                    },
                  },
                  {
                    id: '6ae78311-0178-46c9-987a-fbfc528d54d8',
                    request: {
                      absoluteUrl: 'http://localhost:56715/received-request/8',
                      body: '',
                      bodyAsBase64: '',
                      browserProxyRequest: false,
                      clientIp: '127.0.0.1',
                      cookies: {},
                      headers: {
                        Connection: 'keep-alive',
                        Host: 'localhost:56715',
                        'User-Agent': 'Apache-HttpClient/4.5.1 (Java/1.7.0_51)',
                      },
                      loggedDate: 1471442494802,
                      loggedDateString: '2016-08-17T14:01:34Z',
                      method: 'GET',
                      url: '/received-request/8',
                    },
                    responseDefinition: {
                      fromConfiguredStub: false,
                      status: 404,
                      transformerParameters: {},
                      transformers: [],
                    },
                  },
                  {
                    id: 'aba8e4ad-1b5b-4518-8f05-b2170a24de35',
                    request: {
                      absoluteUrl: 'http://localhost:56715/received-request/7',
                      body: '',
                      bodyAsBase64: '',
                      browserProxyRequest: false,
                      clientIp: '127.0.0.1',
                      cookies: {},
                      headers: {
                        Connection: 'keep-alive',
                        Host: 'localhost:56715',
                        'User-Agent': 'Apache-HttpClient/4.5.1 (Java/1.7.0_51)',
                      },
                      loggedDate: 1471442494795,
                      loggedDateString: '2016-08-17T14:01:34Z',
                      method: 'GET',
                      url: '/received-request/7',
                    },
                    responseDefinition: {
                      fromConfiguredStub: false,
                      status: 404,
                      transformerParameters: {},
                      transformers: [],
                    },
                  },
                ],
              },
            },
          },
          description: 'List of received requests',
        },
      },
      summary: 'Get all requests in journal',
      tags: ['Requests'],
    }),
    validator('query', v.partial(v.object({ limit: v.string(), since: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/__admin/requests',
    describeRoute({
      responses: { '200': { description: 'Successfully deleted' } },
      summary: 'Delete all requests in journal',
      tags: ['Requests'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/__admin/requests/count',
    describeRoute({
      description: 'Count requests logged in the journal matching the specified criteria',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [4] })),
                  }),
                ),
              ),
            },
          },
          description: 'Number of matching requests',
        },
      },
      summary: 'Count requests by criteria',
      tags: ['Requests'],
    }),
    validator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/__admin/requests/find',
    describeRoute({
      description:
        'Retrieve details of requests logged in the journal matching the specified criteria',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                requests: [
                  {
                    absoluteUrl: 'http://mydomain.com/my/url',
                    body: '',
                    browserProxyRequest: true,
                    headers: {
                      Accept: 'image/png,image/*;q=0.8,*/*;q=0.5',
                      'Accept-Language': 'en-us,en;q=0.5',
                      'User-Agent':
                        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.6; rv:9.0) Gecko/20100101 Firefox/9.0',
                    },
                    loggedDate: 1339083581823,
                    loggedDateString: '2012-06-07 16:39:41',
                    method: 'GET',
                    url: '/my/url',
                  },
                  {
                    absoluteUrl: 'http://my.other.domain.com/my/other/url',
                    body: 'My text',
                    browserProxyRequest: false,
                    headers: { Accept: 'text/plain', 'Content-Type': 'text/plain' },
                    loggedDate: 1339083581823,
                    loggedDateString: '2012-06-07 16:39:41',
                    method: 'POST',
                    url: '/my/other/url',
                  },
                ],
              },
            },
          },
          description: 'Matching request details',
        },
      },
      summary: 'Find requests by criteria',
      tags: ['Requests'],
    }),
    validator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/__admin/requests/remove',
    describeRoute({
      description: 'Removed requests logged in the journal matching the specified criteria',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                requests: [
                  {
                    absoluteUrl: 'http://mydomain.com/my/url',
                    body: '',
                    browserProxyRequest: true,
                    headers: {
                      Accept: 'image/png,image/*;q=0.8,*/*;q=0.5',
                      'Accept-Language': 'en-us,en;q=0.5',
                      'User-Agent':
                        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.6; rv:9.0) Gecko/20100101 Firefox/9.0',
                    },
                    loggedDate: 1339083581823,
                    loggedDateString: '2012-06-07 16:39:41',
                    method: 'GET',
                    url: '/my/url',
                  },
                  {
                    absoluteUrl: 'http://my.other.domain.com/my/other/url',
                    body: 'My text',
                    browserProxyRequest: false,
                    headers: { Accept: 'text/plain', 'Content-Type': 'text/plain' },
                    loggedDate: 1339083581823,
                    loggedDateString: '2012-06-07 16:39:41',
                    method: 'POST',
                    url: '/my/other/url',
                  },
                ],
              },
            },
          },
          description: 'Removed request details',
        },
      },
      summary: 'Remove requests by criteria',
      tags: ['Requests'],
    }),
    validator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/__admin/requests/remove-by-metadata',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                requests: [
                  {
                    absoluteUrl: 'http://mydomain.com/my/url',
                    body: '',
                    browserProxyRequest: true,
                    headers: {
                      Accept: 'image/png,image/*;q=0.8,*/*;q=0.5',
                      'Accept-Language': 'en-us,en;q=0.5',
                      'User-Agent':
                        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.6; rv:9.0) Gecko/20100101 Firefox/9.0',
                    },
                    loggedDate: 1339083581823,
                    loggedDateString: '2012-06-07 16:39:41',
                    method: 'GET',
                    url: '/my/url',
                  },
                  {
                    absoluteUrl: 'http://my.other.domain.com/my/other/url',
                    body: 'My text',
                    browserProxyRequest: false,
                    headers: { Accept: 'text/plain', 'Content-Type': 'text/plain' },
                    loggedDate: 1339083581823,
                    loggedDateString: '2012-06-07 16:39:41',
                    method: 'POST',
                    url: '/my/other/url',
                  },
                ],
              },
            },
          },
          description: 'Removed request details',
        },
      },
      summary: 'Delete requests mappings matching metadata',
      tags: ['Requests'],
    }),
    validator(
      'json',
      v.union([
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/__admin/requests/reset',
    describeRoute({
      deprecated: true,
      responses: { '200': { description: 'Successfully reset' } },
      summary: 'Empty the request journal',
      tags: ['Requests'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/__admin/requests/unmatched',
    describeRoute({
      description: "Get details of logged requests that weren't matched by any stub mapping",
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                requests: [
                  {
                    absoluteUrl: 'http://mydomain.com/my/url',
                    body: '',
                    browserProxyRequest: true,
                    headers: {
                      Accept: 'image/png,image/*;q=0.8,*/*;q=0.5',
                      'Accept-Language': 'en-us,en;q=0.5',
                      'User-Agent':
                        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.6; rv:9.0) Gecko/20100101 Firefox/9.0',
                    },
                    loggedDate: 1339083581823,
                    loggedDateString: '2012-06-07 16:39:41',
                    method: 'GET',
                    url: '/my/url',
                  },
                  {
                    absoluteUrl: 'http://my.other.domain.com/my/other/url',
                    body: 'My text',
                    browserProxyRequest: false,
                    headers: { Accept: 'text/plain', 'Content-Type': 'text/plain' },
                    loggedDate: 1339083581823,
                    loggedDateString: '2012-06-07 16:39:41',
                    method: 'POST',
                    url: '/my/other/url',
                  },
                ],
              },
            },
          },
          description: 'Unmatched request details',
        },
      },
      summary: 'Find unmatched requests',
      tags: ['Requests'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/__admin/requests/unmatched/near-misses',
    describeRoute({
      description: 'Retrieve near-misses for all unmatched requests',
      responses: {
        '200': {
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
                      headers: {
                        Accept: '*/*',
                        Host: 'localhost:8080',
                        'User-Agent': 'curl/7.30.0',
                      },
                      loggedDate: 1467402464520,
                      loggedDateString: '2016-07-01T19:47:44Z',
                      method: 'GET',
                      url: '/nomatch',
                    },
                    requestPattern: { method: 'GET', url: '/almostmatch' },
                  },
                ],
              },
              schema: resolver(
                v.partial(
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
              ),
            },
          },
          description: 'Near misses matching criteria',
        },
      },
      tags: ['Near Misses'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/__admin/requests/:requestId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                id: '12fb14bb-600e-4bfa-bd8d-be7f12562c99',
                request: {
                  absoluteUrl: 'http://localhost:56738/received-request/2',
                  body: '',
                  bodyAsBase64: '',
                  browserProxyRequest: false,
                  clientIp: '127.0.0.1',
                  cookies: {},
                  headers: {
                    Connection: 'keep-alive',
                    Host: 'localhost:56738',
                    'User-Agent': 'Apache-HttpClient/4.5.1 (Java/1.7.0_51)',
                  },
                  loggedDate: 1471442557047,
                  loggedDateString: '2016-08-17T14:02:37Z',
                  method: 'GET',
                  url: '/received-request/2',
                },
                responseDefinition: {
                  fromConfiguredStub: false,
                  status: 404,
                  transformerParameters: {},
                  transformers: [],
                },
              },
            },
          },
          description: 'OK',
        },
        '404': { description: 'Request not found' },
      },
      summary: 'Get request by ID',
      tags: ['Requests'],
    }),
    validator('param', v.object({ requestId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/__admin/requests/:requestId',
    describeRoute({
      responses: { '200': { description: 'Successfully deleted' } },
      summary: 'Delete request by ID',
      tags: ['Requests'],
    }),
    validator('param', v.object({ requestId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/__admin/reset',
    describeRoute({
      description: 'Reset mappings to the default state and reset the request journal',
      responses: { '200': { description: 'Successfully reset' } },
      summary: 'Reset mappings and request journal',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/__admin/scenarios',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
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
              ),
            },
          },
          description: 'All scenarios',
        },
      },
      summary: 'Get all scenarios',
      tags: ['Scenarios'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/__admin/scenarios/reset',
    describeRoute({
      responses: { '200': { description: 'Successfully reset' } },
      summary: 'Reset the state of all scenarios',
      tags: ['Scenarios'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/__admin/settings',
    describeRoute({
      responses: { '200': { description: 'Settings successfully updated' } },
      summary: 'Update global settings',
      tags: ['System'],
    }),
    validator(
      'json',
      v.intersect([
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/__admin/shutdown',
    describeRoute({
      description: 'Shutdown the WireMock server',
      responses: { '200': { description: 'Server will be shut down' } },
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
