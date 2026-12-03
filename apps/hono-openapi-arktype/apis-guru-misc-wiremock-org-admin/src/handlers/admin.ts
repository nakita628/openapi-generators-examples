import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  'mappings?': type(
                    type({
                      'id?': type('string').describe("This stub mapping's unique identifier"),
                      'metadata?': type({}).describe(
                        'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                      ),
                      'name?': type('string').describe("The stub mapping's name"),
                      'newScenarioState?': type('string').describe(
                        'The new state for the scenario to be updated to after this stub is served.',
                      ),
                      'persistent?': type('boolean').describe(
                        'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                      ),
                      'postServeActions?': type({}).describe(
                        'A map of the names of post serve action extensions to trigger and their parameters.',
                      ),
                      'priority?': type('number.integer >= 1').describe(
                        "This stub mapping's priority relative to others. 1 is highest.",
                      ),
                      'request?': type({
                        'basicAuthCredentials?': type({
                          password: 'string',
                          username: 'string',
                        }).describe('Pre-emptive basic auth credentials to match against'),
                        'bodyPatterns?': type(type({}))
                          .array()
                          .describe(
                            'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                          ),
                        'cookies?': type({}).describe(
                          'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                        ),
                        'headers?': type({}).describe(
                          'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                        ),
                        'method?': type('string').describe('The HTTP request method e.g. GET'),
                        'queryParameters?': type({}).describe(
                          'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                        ),
                        'url?': type('string').describe(
                          'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                        ),
                        'urlPath?': type('string').describe(
                          'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                        ),
                        'urlPathPattern?': type('string').describe(
                          'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                        ),
                        'urlPattern?': type('string').describe(
                          'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                        ),
                      }),
                      'requiredScenarioState?': type('string').describe(
                        'The required state of the scenario in order for this stub to be matched.',
                      ),
                      'response?': type({
                        'additionalProxyRequestHeaders?': type({}).describe(
                          'Extra request headers to send when proxying to another host.',
                        ),
                        'base64Body?': type('string').describe(
                          'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                        ),
                        'body?': type('string').describe(
                          'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                        ),
                        'bodyFileName?': type('string').describe(
                          'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                        ),
                        'delayDistribution?': type(
                          type({
                            'median?': 'number.integer',
                            'sigma?': 'number',
                            'type?': "'lognormal'",
                          }).describe('Log normal randomly distributed response delay.'),
                        )
                          .or(
                            type({
                              'lower?': 'number.integer',
                              'type?': "'uniform'",
                              'upper?': 'number.integer',
                            }).describe('Uniformly distributed random response delay.'),
                          )
                          .describe(
                            'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                          ),
                        'fault?': type(
                          "'CONNECTION_RESET_BY_PEER' | 'EMPTY_RESPONSE' | 'MALFORMED_RESPONSE_CHUNK' | 'RANDOM_DATA_THEN_CLOSE'",
                        ).describe('The fault to apply (instead of a full, valid response).'),
                        'fixedDelayMilliseconds?': type('number.integer').describe(
                          'Number of milliseconds to delay be before sending the response.',
                        ),
                        'fromConfiguredStub?': type('boolean').describe(
                          'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                        ),
                        'headers?': type({}).describe('Map of response headers to send'),
                        'jsonBody?': type({}).describe(
                          'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                        ),
                        'proxyBaseUrl?': type('string').describe(
                          'The base URL of the target to proxy matching requests to.',
                        ),
                        'status?': type('number.integer').describe(
                          'The HTTP status code to be returned',
                        ),
                        'statusMessage?': type('string').describe(
                          'The HTTP status message to be returned',
                        ),
                        'transformerParameters?': type({}).describe(
                          'Parameters to apply to response transformers.',
                        ),
                        'transformers?': type('string[]').describe(
                          'List of names of transformers to apply to this response.',
                        ),
                      }),
                      'scenarioName?': type('string').describe(
                        'The name of the scenario that this stub mapping is part of',
                      ),
                      'uuid?': type('string').describe('Alias for the id'),
                      '+': 'reject',
                    }),
                  ).array(),
                  'meta?': type({ total: 'number.integer' }),
                  '+': 'reject',
                }),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
                type({
                  'id?': type('string').describe("This stub mapping's unique identifier"),
                  'metadata?': type({}).describe(
                    'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                  ),
                  'name?': type('string').describe("The stub mapping's name"),
                  'newScenarioState?': type('string').describe(
                    'The new state for the scenario to be updated to after this stub is served.',
                  ),
                  'persistent?': type('boolean').describe(
                    'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                  ),
                  'postServeActions?': type({}).describe(
                    'A map of the names of post serve action extensions to trigger and their parameters.',
                  ),
                  'priority?': type('number.integer >= 1').describe(
                    "This stub mapping's priority relative to others. 1 is highest.",
                  ),
                  'request?': type({
                    'basicAuthCredentials?': type({
                      password: 'string',
                      username: 'string',
                    }).describe('Pre-emptive basic auth credentials to match against'),
                    'bodyPatterns?': type(type({}))
                      .array()
                      .describe(
                        'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                      ),
                    'cookies?': type({}).describe(
                      'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    ),
                    'headers?': type({}).describe(
                      'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    ),
                    'method?': type('string').describe('The HTTP request method e.g. GET'),
                    'queryParameters?': type({}).describe(
                      'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    ),
                    'url?': type('string').describe(
                      'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    ),
                    'urlPath?': type('string').describe(
                      'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    ),
                    'urlPathPattern?': type('string').describe(
                      'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    ),
                    'urlPattern?': type('string').describe(
                      'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    ),
                  }),
                  'requiredScenarioState?': type('string').describe(
                    'The required state of the scenario in order for this stub to be matched.',
                  ),
                  'response?': type({
                    'additionalProxyRequestHeaders?': type({}).describe(
                      'Extra request headers to send when proxying to another host.',
                    ),
                    'base64Body?': type('string').describe(
                      'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                    ),
                    'body?': type('string').describe(
                      'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                    ),
                    'bodyFileName?': type('string').describe(
                      'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                    ),
                    'delayDistribution?': type(
                      type({
                        'median?': 'number.integer',
                        'sigma?': 'number',
                        'type?': "'lognormal'",
                      }).describe('Log normal randomly distributed response delay.'),
                    )
                      .or(
                        type({
                          'lower?': 'number.integer',
                          'type?': "'uniform'",
                          'upper?': 'number.integer',
                        }).describe('Uniformly distributed random response delay.'),
                      )
                      .describe(
                        'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                      ),
                    'fault?': type(
                      "'CONNECTION_RESET_BY_PEER' | 'EMPTY_RESPONSE' | 'MALFORMED_RESPONSE_CHUNK' | 'RANDOM_DATA_THEN_CLOSE'",
                    ).describe('The fault to apply (instead of a full, valid response).'),
                    'fixedDelayMilliseconds?': type('number.integer').describe(
                      'Number of milliseconds to delay be before sending the response.',
                    ),
                    'fromConfiguredStub?': type('boolean').describe(
                      'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                    ),
                    'headers?': type({}).describe('Map of response headers to send'),
                    'jsonBody?': type({}).describe(
                      'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                    ),
                    'proxyBaseUrl?': type('string').describe(
                      'The base URL of the target to proxy matching requests to.',
                    ),
                    'status?': type('number.integer').describe(
                      'The HTTP status code to be returned',
                    ),
                    'statusMessage?': type('string').describe(
                      'The HTTP status message to be returned',
                    ),
                    'transformerParameters?': type({}).describe(
                      'Parameters to apply to response transformers.',
                    ),
                    'transformers?': type('string[]').describe(
                      'List of names of transformers to apply to this response.',
                    ),
                  }),
                  'scenarioName?': type('string').describe(
                    'The name of the scenario that this stub mapping is part of',
                  ),
                  'uuid?': type('string').describe('Alias for the id'),
                  '+': 'reject',
                }),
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
      type({
        'id?': type('string').describe("This stub mapping's unique identifier"),
        'metadata?': type({}).describe(
          'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
        ),
        'name?': type('string').describe("The stub mapping's name"),
        'newScenarioState?': type('string').describe(
          'The new state for the scenario to be updated to after this stub is served.',
        ),
        'persistent?': type('boolean').describe(
          'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
        ),
        'postServeActions?': type({}).describe(
          'A map of the names of post serve action extensions to trigger and their parameters.',
        ),
        'priority?': type('number.integer >= 1').describe(
          "This stub mapping's priority relative to others. 1 is highest.",
        ),
        'request?': type({
          'basicAuthCredentials?': type({ password: 'string', username: 'string' }).describe(
            'Pre-emptive basic auth credentials to match against',
          ),
          'bodyPatterns?': type(type({}))
            .array()
            .describe(
              'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            ),
          'cookies?': type({}).describe(
            'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
          'headers?': type({}).describe(
            'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
          'method?': type('string').describe('The HTTP request method e.g. GET'),
          'queryParameters?': type({}).describe(
            'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
          'url?': type('string').describe(
            'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
          'urlPath?': type('string').describe(
            'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
          'urlPathPattern?': type('string').describe(
            'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
          'urlPattern?': type('string').describe(
            'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
        }),
        'requiredScenarioState?': type('string').describe(
          'The required state of the scenario in order for this stub to be matched.',
        ),
        'response?': type({
          'additionalProxyRequestHeaders?': type({}).describe(
            'Extra request headers to send when proxying to another host.',
          ),
          'base64Body?': type('string').describe(
            'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          ),
          'body?': type('string').describe(
            'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          ),
          'bodyFileName?': type('string').describe(
            'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          ),
          'delayDistribution?': type(
            type({
              'median?': 'number.integer',
              'sigma?': 'number',
              'type?': "'lognormal'",
            }).describe('Log normal randomly distributed response delay.'),
          )
            .or(
              type({
                'lower?': 'number.integer',
                'type?': "'uniform'",
                'upper?': 'number.integer',
              }).describe('Uniformly distributed random response delay.'),
            )
            .describe(
              'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
            ),
          'fault?': type(
            "'CONNECTION_RESET_BY_PEER' | 'EMPTY_RESPONSE' | 'MALFORMED_RESPONSE_CHUNK' | 'RANDOM_DATA_THEN_CLOSE'",
          ).describe('The fault to apply (instead of a full, valid response).'),
          'fixedDelayMilliseconds?': type('number.integer').describe(
            'Number of milliseconds to delay be before sending the response.',
          ),
          'fromConfiguredStub?': type('boolean').describe(
            'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
          ),
          'headers?': type({}).describe('Map of response headers to send'),
          'jsonBody?': type({}).describe(
            'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          ),
          'proxyBaseUrl?': type('string').describe(
            'The base URL of the target to proxy matching requests to.',
          ),
          'status?': type('number.integer').describe('The HTTP status code to be returned'),
          'statusMessage?': type('string').describe('The HTTP status message to be returned'),
          'transformerParameters?': type({}).describe(
            'Parameters to apply to response transformers.',
          ),
          'transformers?': type('string[]').describe(
            'List of names of transformers to apply to this response.',
          ),
        }),
        'scenarioName?': type('string').describe(
          'The name of the scenario that this stub mapping is part of',
        ),
        'uuid?': type('string').describe('Alias for the id'),
        '+': 'reject',
      }),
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
                type({
                  'mappings?': type(
                    type({
                      'id?': type('string').describe("This stub mapping's unique identifier"),
                      'metadata?': type({}).describe(
                        'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                      ),
                      'name?': type('string').describe("The stub mapping's name"),
                      'newScenarioState?': type('string').describe(
                        'The new state for the scenario to be updated to after this stub is served.',
                      ),
                      'persistent?': type('boolean').describe(
                        'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                      ),
                      'postServeActions?': type({}).describe(
                        'A map of the names of post serve action extensions to trigger and their parameters.',
                      ),
                      'priority?': type('number.integer >= 1').describe(
                        "This stub mapping's priority relative to others. 1 is highest.",
                      ),
                      'request?': type({
                        'basicAuthCredentials?': type({
                          password: 'string',
                          username: 'string',
                        }).describe('Pre-emptive basic auth credentials to match against'),
                        'bodyPatterns?': type(type({}))
                          .array()
                          .describe(
                            'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                          ),
                        'cookies?': type({}).describe(
                          'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                        ),
                        'headers?': type({}).describe(
                          'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                        ),
                        'method?': type('string').describe('The HTTP request method e.g. GET'),
                        'queryParameters?': type({}).describe(
                          'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                        ),
                        'url?': type('string').describe(
                          'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                        ),
                        'urlPath?': type('string').describe(
                          'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                        ),
                        'urlPathPattern?': type('string').describe(
                          'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                        ),
                        'urlPattern?': type('string').describe(
                          'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                        ),
                      }),
                      'requiredScenarioState?': type('string').describe(
                        'The required state of the scenario in order for this stub to be matched.',
                      ),
                      'response?': type({
                        'additionalProxyRequestHeaders?': type({}).describe(
                          'Extra request headers to send when proxying to another host.',
                        ),
                        'base64Body?': type('string').describe(
                          'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                        ),
                        'body?': type('string').describe(
                          'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                        ),
                        'bodyFileName?': type('string').describe(
                          'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                        ),
                        'delayDistribution?': type(
                          type({
                            'median?': 'number.integer',
                            'sigma?': 'number',
                            'type?': "'lognormal'",
                          }).describe('Log normal randomly distributed response delay.'),
                        )
                          .or(
                            type({
                              'lower?': 'number.integer',
                              'type?': "'uniform'",
                              'upper?': 'number.integer',
                            }).describe('Uniformly distributed random response delay.'),
                          )
                          .describe(
                            'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                          ),
                        'fault?': type(
                          "'CONNECTION_RESET_BY_PEER' | 'EMPTY_RESPONSE' | 'MALFORMED_RESPONSE_CHUNK' | 'RANDOM_DATA_THEN_CLOSE'",
                        ).describe('The fault to apply (instead of a full, valid response).'),
                        'fixedDelayMilliseconds?': type('number.integer').describe(
                          'Number of milliseconds to delay be before sending the response.',
                        ),
                        'fromConfiguredStub?': type('boolean').describe(
                          'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                        ),
                        'headers?': type({}).describe('Map of response headers to send'),
                        'jsonBody?': type({}).describe(
                          'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                        ),
                        'proxyBaseUrl?': type('string').describe(
                          'The base URL of the target to proxy matching requests to.',
                        ),
                        'status?': type('number.integer').describe(
                          'The HTTP status code to be returned',
                        ),
                        'statusMessage?': type('string').describe(
                          'The HTTP status message to be returned',
                        ),
                        'transformerParameters?': type({}).describe(
                          'Parameters to apply to response transformers.',
                        ),
                        'transformers?': type('string[]').describe(
                          'List of names of transformers to apply to this response.',
                        ),
                      }),
                      'scenarioName?': type('string').describe(
                        'The name of the scenario that this stub mapping is part of',
                      ),
                      'uuid?': type('string').describe('Alias for the id'),
                      '+': 'reject',
                    }),
                  ).array(),
                  'meta?': type({ total: 'number.integer' }),
                  '+': 'reject',
                }),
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
      type(
        type(
          type(
            type(
              type(
                type(
                  type(type({ 'caseInsensitive?': 'boolean', equalTo: 'boolean' })).or(
                    type({ contains: 'string' }),
                  ),
                ).or(type({ matches: 'string' })),
              ).or(type({ doesNotMatch: 'string' })),
            ).or(type({ equalToJson: 'string' })),
          ).or(
            type({
              'ignoreArrayOrder?': 'boolean',
              'ignoreExtraElements?': 'boolean',
              matchesJsonPath: 'string',
            }),
          ),
        ).or(type({ equalToXml: 'string' })),
      ).or(type({ matchesXpath: 'string', 'namespaces?': type({}), 'valuePattern?': type({}) })),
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
      type(
        type(
          type(
            type(
              type(
                type(
                  type(type({ 'caseInsensitive?': 'boolean', equalTo: 'boolean' })).or(
                    type({ contains: 'string' }),
                  ),
                ).or(type({ matches: 'string' })),
              ).or(type({ doesNotMatch: 'string' })),
            ).or(type({ equalToJson: 'string' })),
          ).or(
            type({
              'ignoreArrayOrder?': 'boolean',
              'ignoreExtraElements?': 'boolean',
              matchesJsonPath: 'string',
            }),
          ),
        ).or(type({ equalToXml: 'string' })),
      ).or(type({ matchesXpath: 'string', 'namespaces?': type({}), 'valuePattern?': type({}) })),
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
                type({
                  'id?': type('string').describe("This stub mapping's unique identifier"),
                  'metadata?': type({}).describe(
                    'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                  ),
                  'name?': type('string').describe("The stub mapping's name"),
                  'newScenarioState?': type('string').describe(
                    'The new state for the scenario to be updated to after this stub is served.',
                  ),
                  'persistent?': type('boolean').describe(
                    'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                  ),
                  'postServeActions?': type({}).describe(
                    'A map of the names of post serve action extensions to trigger and their parameters.',
                  ),
                  'priority?': type('number.integer >= 1').describe(
                    "This stub mapping's priority relative to others. 1 is highest.",
                  ),
                  'request?': type({
                    'basicAuthCredentials?': type({
                      password: 'string',
                      username: 'string',
                    }).describe('Pre-emptive basic auth credentials to match against'),
                    'bodyPatterns?': type(type({}))
                      .array()
                      .describe(
                        'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                      ),
                    'cookies?': type({}).describe(
                      'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    ),
                    'headers?': type({}).describe(
                      'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    ),
                    'method?': type('string').describe('The HTTP request method e.g. GET'),
                    'queryParameters?': type({}).describe(
                      'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    ),
                    'url?': type('string').describe(
                      'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    ),
                    'urlPath?': type('string').describe(
                      'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    ),
                    'urlPathPattern?': type('string').describe(
                      'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    ),
                    'urlPattern?': type('string').describe(
                      'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    ),
                  }),
                  'requiredScenarioState?': type('string').describe(
                    'The required state of the scenario in order for this stub to be matched.',
                  ),
                  'response?': type({
                    'additionalProxyRequestHeaders?': type({}).describe(
                      'Extra request headers to send when proxying to another host.',
                    ),
                    'base64Body?': type('string').describe(
                      'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                    ),
                    'body?': type('string').describe(
                      'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                    ),
                    'bodyFileName?': type('string').describe(
                      'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                    ),
                    'delayDistribution?': type(
                      type({
                        'median?': 'number.integer',
                        'sigma?': 'number',
                        'type?': "'lognormal'",
                      }).describe('Log normal randomly distributed response delay.'),
                    )
                      .or(
                        type({
                          'lower?': 'number.integer',
                          'type?': "'uniform'",
                          'upper?': 'number.integer',
                        }).describe('Uniformly distributed random response delay.'),
                      )
                      .describe(
                        'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                      ),
                    'fault?': type(
                      "'CONNECTION_RESET_BY_PEER' | 'EMPTY_RESPONSE' | 'MALFORMED_RESPONSE_CHUNK' | 'RANDOM_DATA_THEN_CLOSE'",
                    ).describe('The fault to apply (instead of a full, valid response).'),
                    'fixedDelayMilliseconds?': type('number.integer').describe(
                      'Number of milliseconds to delay be before sending the response.',
                    ),
                    'fromConfiguredStub?': type('boolean').describe(
                      'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                    ),
                    'headers?': type({}).describe('Map of response headers to send'),
                    'jsonBody?': type({}).describe(
                      'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                    ),
                    'proxyBaseUrl?': type('string').describe(
                      'The base URL of the target to proxy matching requests to.',
                    ),
                    'status?': type('number.integer').describe(
                      'The HTTP status code to be returned',
                    ),
                    'statusMessage?': type('string').describe(
                      'The HTTP status message to be returned',
                    ),
                    'transformerParameters?': type({}).describe(
                      'Parameters to apply to response transformers.',
                    ),
                    'transformers?': type('string[]').describe(
                      'List of names of transformers to apply to this response.',
                    ),
                  }),
                  'scenarioName?': type('string').describe(
                    'The name of the scenario that this stub mapping is part of',
                  ),
                  'uuid?': type('string').describe('Alias for the id'),
                  '+': 'reject',
                }),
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
    validator('param', type({ stubMappingId: 'string' })),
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
                type({
                  'id?': type('string').describe("This stub mapping's unique identifier"),
                  'metadata?': type({}).describe(
                    'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                  ),
                  'name?': type('string').describe("The stub mapping's name"),
                  'newScenarioState?': type('string').describe(
                    'The new state for the scenario to be updated to after this stub is served.',
                  ),
                  'persistent?': type('boolean').describe(
                    'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                  ),
                  'postServeActions?': type({}).describe(
                    'A map of the names of post serve action extensions to trigger and their parameters.',
                  ),
                  'priority?': type('number.integer >= 1').describe(
                    "This stub mapping's priority relative to others. 1 is highest.",
                  ),
                  'request?': type({
                    'basicAuthCredentials?': type({
                      password: 'string',
                      username: 'string',
                    }).describe('Pre-emptive basic auth credentials to match against'),
                    'bodyPatterns?': type(type({}))
                      .array()
                      .describe(
                        'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                      ),
                    'cookies?': type({}).describe(
                      'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    ),
                    'headers?': type({}).describe(
                      'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    ),
                    'method?': type('string').describe('The HTTP request method e.g. GET'),
                    'queryParameters?': type({}).describe(
                      'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    ),
                    'url?': type('string').describe(
                      'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    ),
                    'urlPath?': type('string').describe(
                      'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    ),
                    'urlPathPattern?': type('string').describe(
                      'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    ),
                    'urlPattern?': type('string').describe(
                      'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    ),
                  }),
                  'requiredScenarioState?': type('string').describe(
                    'The required state of the scenario in order for this stub to be matched.',
                  ),
                  'response?': type({
                    'additionalProxyRequestHeaders?': type({}).describe(
                      'Extra request headers to send when proxying to another host.',
                    ),
                    'base64Body?': type('string').describe(
                      'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                    ),
                    'body?': type('string').describe(
                      'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                    ),
                    'bodyFileName?': type('string').describe(
                      'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                    ),
                    'delayDistribution?': type(
                      type({
                        'median?': 'number.integer',
                        'sigma?': 'number',
                        'type?': "'lognormal'",
                      }).describe('Log normal randomly distributed response delay.'),
                    )
                      .or(
                        type({
                          'lower?': 'number.integer',
                          'type?': "'uniform'",
                          'upper?': 'number.integer',
                        }).describe('Uniformly distributed random response delay.'),
                      )
                      .describe(
                        'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                      ),
                    'fault?': type(
                      "'CONNECTION_RESET_BY_PEER' | 'EMPTY_RESPONSE' | 'MALFORMED_RESPONSE_CHUNK' | 'RANDOM_DATA_THEN_CLOSE'",
                    ).describe('The fault to apply (instead of a full, valid response).'),
                    'fixedDelayMilliseconds?': type('number.integer').describe(
                      'Number of milliseconds to delay be before sending the response.',
                    ),
                    'fromConfiguredStub?': type('boolean').describe(
                      'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                    ),
                    'headers?': type({}).describe('Map of response headers to send'),
                    'jsonBody?': type({}).describe(
                      'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                    ),
                    'proxyBaseUrl?': type('string').describe(
                      'The base URL of the target to proxy matching requests to.',
                    ),
                    'status?': type('number.integer').describe(
                      'The HTTP status code to be returned',
                    ),
                    'statusMessage?': type('string').describe(
                      'The HTTP status message to be returned',
                    ),
                    'transformerParameters?': type({}).describe(
                      'Parameters to apply to response transformers.',
                    ),
                    'transformers?': type('string[]').describe(
                      'List of names of transformers to apply to this response.',
                    ),
                  }),
                  'scenarioName?': type('string').describe(
                    'The name of the scenario that this stub mapping is part of',
                  ),
                  'uuid?': type('string').describe('Alias for the id'),
                  '+': 'reject',
                }),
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
    validator('param', type({ stubMappingId: 'string' })),
    validator(
      'json',
      type({
        'id?': type('string').describe("This stub mapping's unique identifier"),
        'metadata?': type({}).describe(
          'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
        ),
        'name?': type('string').describe("The stub mapping's name"),
        'newScenarioState?': type('string').describe(
          'The new state for the scenario to be updated to after this stub is served.',
        ),
        'persistent?': type('boolean').describe(
          'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
        ),
        'postServeActions?': type({}).describe(
          'A map of the names of post serve action extensions to trigger and their parameters.',
        ),
        'priority?': type('number.integer >= 1').describe(
          "This stub mapping's priority relative to others. 1 is highest.",
        ),
        'request?': type({
          'basicAuthCredentials?': type({ password: 'string', username: 'string' }).describe(
            'Pre-emptive basic auth credentials to match against',
          ),
          'bodyPatterns?': type(type({}))
            .array()
            .describe(
              'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            ),
          'cookies?': type({}).describe(
            'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
          'headers?': type({}).describe(
            'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
          'method?': type('string').describe('The HTTP request method e.g. GET'),
          'queryParameters?': type({}).describe(
            'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
          'url?': type('string').describe(
            'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
          'urlPath?': type('string').describe(
            'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
          'urlPathPattern?': type('string').describe(
            'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
          'urlPattern?': type('string').describe(
            'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
          ),
        }),
        'requiredScenarioState?': type('string').describe(
          'The required state of the scenario in order for this stub to be matched.',
        ),
        'response?': type({
          'additionalProxyRequestHeaders?': type({}).describe(
            'Extra request headers to send when proxying to another host.',
          ),
          'base64Body?': type('string').describe(
            'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          ),
          'body?': type('string').describe(
            'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          ),
          'bodyFileName?': type('string').describe(
            'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          ),
          'delayDistribution?': type(
            type({
              'median?': 'number.integer',
              'sigma?': 'number',
              'type?': "'lognormal'",
            }).describe('Log normal randomly distributed response delay.'),
          )
            .or(
              type({
                'lower?': 'number.integer',
                'type?': "'uniform'",
                'upper?': 'number.integer',
              }).describe('Uniformly distributed random response delay.'),
            )
            .describe(
              'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
            ),
          'fault?': type(
            "'CONNECTION_RESET_BY_PEER' | 'EMPTY_RESPONSE' | 'MALFORMED_RESPONSE_CHUNK' | 'RANDOM_DATA_THEN_CLOSE'",
          ).describe('The fault to apply (instead of a full, valid response).'),
          'fixedDelayMilliseconds?': type('number.integer').describe(
            'Number of milliseconds to delay be before sending the response.',
          ),
          'fromConfiguredStub?': type('boolean').describe(
            'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
          ),
          'headers?': type({}).describe('Map of response headers to send'),
          'jsonBody?': type({}).describe(
            'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          ),
          'proxyBaseUrl?': type('string').describe(
            'The base URL of the target to proxy matching requests to.',
          ),
          'status?': type('number.integer').describe('The HTTP status code to be returned'),
          'statusMessage?': type('string').describe('The HTTP status message to be returned'),
          'transformerParameters?': type({}).describe(
            'Parameters to apply to response transformers.',
          ),
          'transformers?': type('string[]').describe(
            'List of names of transformers to apply to this response.',
          ),
        }),
        'scenarioName?': type('string').describe(
          'The name of the scenario that this stub mapping is part of',
        ),
        'uuid?': type('string').describe('Alias for the id'),
        '+': 'reject',
      }),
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
    validator('param', type({ stubMappingId: 'string' })),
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
                type({
                  'nearMisses?': type(
                    type({
                      'absoluteUrl?': type('string').describe('The full URL to match against'),
                      'body?': type('string').describe('Body string to match against'),
                      'cookies?': type({}).describe(
                        'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                      ),
                      'headers?': type({}).describe(
                        'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                      ),
                      'method?': type('string').describe('The HTTP request method'),
                      'url?': type('string').describe(
                        'The path and query to match exactly against',
                      ),
                    }),
                  ).array(),
                }),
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
      type({
        'absoluteUrl?': type('string').describe('The full URL to match against'),
        'body?': type('string').describe('Body string to match against'),
        'cookies?': type({}).describe(
          'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        ),
        'headers?': type({}).describe(
          'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        ),
        'method?': type('string').describe('The HTTP request method'),
        'url?': type('string').describe('The path and query to match exactly against'),
      }),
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
                type({
                  'nearMisses?': type(
                    type({
                      'absoluteUrl?': type('string').describe('The full URL to match against'),
                      'body?': type('string').describe('Body string to match against'),
                      'cookies?': type({}).describe(
                        'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                      ),
                      'headers?': type({}).describe(
                        'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                      ),
                      'method?': type('string').describe('The HTTP request method'),
                      'url?': type('string').describe(
                        'The path and query to match exactly against',
                      ),
                    }),
                  ).array(),
                }),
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
      type({
        'basicAuthCredentials?': type({ password: 'string', username: 'string' }).describe(
          'Pre-emptive basic auth credentials to match against',
        ),
        'bodyPatterns?': type(type({}))
          .array()
          .describe(
            'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
        'cookies?': type({}).describe(
          'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        ),
        'headers?': type({}).describe(
          'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        ),
        'method?': type('string').describe('The HTTP request method e.g. GET'),
        'queryParameters?': type({}).describe(
          'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        ),
        'url?': type('string').describe(
          'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
        'urlPath?': type('string').describe(
          'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
        'urlPathPattern?': type('string').describe(
          'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
        'urlPattern?': type('string').describe(
          'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
      }),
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
                type({
                  'mappings?': type(
                    type({
                      'id?': type('string').describe("This stub mapping's unique identifier"),
                      'metadata?': type({}).describe(
                        'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                      ),
                      'name?': type('string').describe("The stub mapping's name"),
                      'newScenarioState?': type('string').describe(
                        'The new state for the scenario to be updated to after this stub is served.',
                      ),
                      'persistent?': type('boolean').describe(
                        'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                      ),
                      'postServeActions?': type({}).describe(
                        'A map of the names of post serve action extensions to trigger and their parameters.',
                      ),
                      'priority?': type('number.integer >= 1').describe(
                        "This stub mapping's priority relative to others. 1 is highest.",
                      ),
                      'request?': type({
                        'basicAuthCredentials?': type({
                          password: 'string',
                          username: 'string',
                        }).describe('Pre-emptive basic auth credentials to match against'),
                        'bodyPatterns?': type(type({}))
                          .array()
                          .describe(
                            'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                          ),
                        'cookies?': type({}).describe(
                          'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                        ),
                        'headers?': type({}).describe(
                          'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                        ),
                        'method?': type('string').describe('The HTTP request method e.g. GET'),
                        'queryParameters?': type({}).describe(
                          'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                        ),
                        'url?': type('string').describe(
                          'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                        ),
                        'urlPath?': type('string').describe(
                          'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                        ),
                        'urlPathPattern?': type('string').describe(
                          'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                        ),
                        'urlPattern?': type('string').describe(
                          'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                        ),
                      }),
                      'requiredScenarioState?': type('string').describe(
                        'The required state of the scenario in order for this stub to be matched.',
                      ),
                      'response?': type({
                        'additionalProxyRequestHeaders?': type({}).describe(
                          'Extra request headers to send when proxying to another host.',
                        ),
                        'base64Body?': type('string').describe(
                          'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                        ),
                        'body?': type('string').describe(
                          'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                        ),
                        'bodyFileName?': type('string').describe(
                          'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                        ),
                        'delayDistribution?': type(
                          type({
                            'median?': 'number.integer',
                            'sigma?': 'number',
                            'type?': "'lognormal'",
                          }).describe('Log normal randomly distributed response delay.'),
                        )
                          .or(
                            type({
                              'lower?': 'number.integer',
                              'type?': "'uniform'",
                              'upper?': 'number.integer',
                            }).describe('Uniformly distributed random response delay.'),
                          )
                          .describe(
                            'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                          ),
                        'fault?': type(
                          "'CONNECTION_RESET_BY_PEER' | 'EMPTY_RESPONSE' | 'MALFORMED_RESPONSE_CHUNK' | 'RANDOM_DATA_THEN_CLOSE'",
                        ).describe('The fault to apply (instead of a full, valid response).'),
                        'fixedDelayMilliseconds?': type('number.integer').describe(
                          'Number of milliseconds to delay be before sending the response.',
                        ),
                        'fromConfiguredStub?': type('boolean').describe(
                          'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                        ),
                        'headers?': type({}).describe('Map of response headers to send'),
                        'jsonBody?': type({}).describe(
                          'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                        ),
                        'proxyBaseUrl?': type('string').describe(
                          'The base URL of the target to proxy matching requests to.',
                        ),
                        'status?': type('number.integer').describe(
                          'The HTTP status code to be returned',
                        ),
                        'statusMessage?': type('string').describe(
                          'The HTTP status message to be returned',
                        ),
                        'transformerParameters?': type({}).describe(
                          'Parameters to apply to response transformers.',
                        ),
                        'transformers?': type('string[]').describe(
                          'List of names of transformers to apply to this response.',
                        ),
                      }),
                      'scenarioName?': type('string').describe(
                        'The name of the scenario that this stub mapping is part of',
                      ),
                      'uuid?': type('string').describe('Alias for the id'),
                      '+': 'reject',
                    }),
                  ).array(),
                  'meta?': type({ total: 'number.integer' }),
                  '+': 'reject',
                }),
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
      type(
        type({
          'captureHeaders?': type({
            '[string]': type({ 'caseInsensitive?': 'boolean', '+': 'reject' }),
          }).describe(
            'Headers from the request to include in the generated stub mappings, mapped to parameter objects. The only parameter available is "caseInsensitive", which defaults to false',
          ),
          'extractBodyCriteria?': type({
            'binarySizeThreshold?': type('string').describe(
              'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
            ),
            'textSizeThreshold?': type('string').describe(
              'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
            ),
          }).describe(
            'Criteria for extracting response bodies to a separate file instead of including it in the stub mapping',
          ),
          'persist?': type('boolean').describe(
            'Whether to save stub mappings to the file system or just return them',
          ),
          'repeatsAsScenarios?': type('boolean').describe(
            'When true, duplicate requests will be added to a Scenario. When false, duplicates are discarded',
          ),
          'requestBodyPattern?': type(
            type(
              type(
                type({
                  'caseInsensitive?': type('boolean').describe(
                    'If equalTo is used, match body use case-insensitive string comparison',
                  ),
                  'ignoreArrayOrder?': type('boolean').describe(
                    'If equalToJson is used, ignore order of array elements',
                  ),
                  'ignoreExtraElements?': type('boolean').describe(
                    'If equalToJson is used, matcher ignores extra elements in objects',
                  ),
                  'matcher?': "'auto'",
                }).describe('Automatically determine matcher based on content type (the default)'),
              ).or(
                type({
                  'caseInsensitive?': type('boolean').describe(
                    'Match body using case-insensitive string comparison',
                  ),
                  'matcher?': "'equalTo'",
                }).describe('Always match request bodies using equalTo'),
              ),
            ).or(
              type({
                'ignoreArrayOrder?': type('boolean').describe('Ignore order of array elements'),
                'ignoreExtraElements?': type('boolean').describe(
                  'Ignore extra elements in objects',
                ),
                'matcher?': "'equalToJson'",
              }).describe('Always match request bodies using equalToJson'),
            ),
          )
            .or(
              type({ 'matcher?': "'equalToXml'" }).describe(
                'Always match request bodies using equalToXml',
              ),
            )
            .describe('Control the request body matcher used in generated stub mappings'),
          'transformerParameters?': type({}).describe(
            'List of names of stub mappings transformers to apply to generated stubs',
          ),
          'transformers?': type('string[]').describe(
            'Parameters to pass to stub mapping transformers',
          ),
        }),
      ).and(
        type({
          'filters?': type(
            type({ 'ids?': 'string[]' }).describe(
              'Filter requests for which to create stub mapping',
            ),
          ).and(
            type({
              'basicAuthCredentials?': type({ password: 'string', username: 'string' }).describe(
                'Pre-emptive basic auth credentials to match against',
              ),
              'bodyPatterns?': type(type({}))
                .array()
                .describe(
                  'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                ),
              'cookies?': type({}).describe(
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
              'headers?': type({}).describe(
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
              'method?': type('string').describe('The HTTP request method e.g. GET'),
              'queryParameters?': type({}).describe(
                'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
              'url?': type('string').describe(
                'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
              'urlPath?': type('string').describe(
                'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
              'urlPathPattern?': type('string').describe(
                'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
              'urlPattern?': type('string').describe(
                'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            }),
          ),
        }),
      ),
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
      type(
        type({
          'captureHeaders?': type({
            '[string]': type({ 'caseInsensitive?': 'boolean', '+': 'reject' }),
          }).describe(
            'Headers from the request to include in the generated stub mappings, mapped to parameter objects. The only parameter available is "caseInsensitive", which defaults to false',
          ),
          'extractBodyCriteria?': type({
            'binarySizeThreshold?': type('string').describe(
              'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
            ),
            'textSizeThreshold?': type('string').describe(
              'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
            ),
          }).describe(
            'Criteria for extracting response bodies to a separate file instead of including it in the stub mapping',
          ),
          'persist?': type('boolean').describe(
            'Whether to save stub mappings to the file system or just return them',
          ),
          'repeatsAsScenarios?': type('boolean').describe(
            'When true, duplicate requests will be added to a Scenario. When false, duplicates are discarded',
          ),
          'requestBodyPattern?': type(
            type(
              type(
                type({
                  'caseInsensitive?': type('boolean').describe(
                    'If equalTo is used, match body use case-insensitive string comparison',
                  ),
                  'ignoreArrayOrder?': type('boolean').describe(
                    'If equalToJson is used, ignore order of array elements',
                  ),
                  'ignoreExtraElements?': type('boolean').describe(
                    'If equalToJson is used, matcher ignores extra elements in objects',
                  ),
                  'matcher?': "'auto'",
                }).describe('Automatically determine matcher based on content type (the default)'),
              ).or(
                type({
                  'caseInsensitive?': type('boolean').describe(
                    'Match body using case-insensitive string comparison',
                  ),
                  'matcher?': "'equalTo'",
                }).describe('Always match request bodies using equalTo'),
              ),
            ).or(
              type({
                'ignoreArrayOrder?': type('boolean').describe('Ignore order of array elements'),
                'ignoreExtraElements?': type('boolean').describe(
                  'Ignore extra elements in objects',
                ),
                'matcher?': "'equalToJson'",
              }).describe('Always match request bodies using equalToJson'),
            ),
          )
            .or(
              type({ 'matcher?': "'equalToXml'" }).describe(
                'Always match request bodies using equalToXml',
              ),
            )
            .describe('Control the request body matcher used in generated stub mappings'),
          'transformerParameters?': type({}).describe(
            'List of names of stub mappings transformers to apply to generated stubs',
          ),
          'transformers?': type('string[]').describe(
            'Parameters to pass to stub mapping transformers',
          ),
        }),
      ).and(
        type({
          'filters?': type(
            type({
              'basicAuthCredentials?': type({ password: 'string', username: 'string' }).describe(
                'Pre-emptive basic auth credentials to match against',
              ),
              'bodyPatterns?': type(type({}))
                .array()
                .describe(
                  'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                ),
              'cookies?': type({}).describe(
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
              'headers?': type({}).describe(
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
              'method?': type('string').describe('The HTTP request method e.g. GET'),
              'queryParameters?': type({}).describe(
                'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              ),
              'url?': type('string').describe(
                'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
              'urlPath?': type('string').describe(
                'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
              'urlPathPattern?': type('string').describe(
                'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
              'urlPattern?': type('string').describe(
                'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              ),
            }),
          ).and(type('unknown').describe('Filter requests for which to create stub mapping')),
          'targetBaseUrl?': type('string').describe(
            'Target URL when using the record and playback API',
          ),
        }),
      ),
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
              schema: resolver(type({ 'status?': "'NeverStarted' | 'Recording' | 'Stopped'" })),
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
                type({
                  'mappings?': type(
                    type({
                      'id?': type('string').describe("This stub mapping's unique identifier"),
                      'metadata?': type({}).describe(
                        'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                      ),
                      'name?': type('string').describe("The stub mapping's name"),
                      'newScenarioState?': type('string').describe(
                        'The new state for the scenario to be updated to after this stub is served.',
                      ),
                      'persistent?': type('boolean').describe(
                        'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                      ),
                      'postServeActions?': type({}).describe(
                        'A map of the names of post serve action extensions to trigger and their parameters.',
                      ),
                      'priority?': type('number.integer >= 1').describe(
                        "This stub mapping's priority relative to others. 1 is highest.",
                      ),
                      'request?': type({
                        'basicAuthCredentials?': type({
                          password: 'string',
                          username: 'string',
                        }).describe('Pre-emptive basic auth credentials to match against'),
                        'bodyPatterns?': type(type({}))
                          .array()
                          .describe(
                            'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                          ),
                        'cookies?': type({}).describe(
                          'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                        ),
                        'headers?': type({}).describe(
                          'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                        ),
                        'method?': type('string').describe('The HTTP request method e.g. GET'),
                        'queryParameters?': type({}).describe(
                          'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                        ),
                        'url?': type('string').describe(
                          'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                        ),
                        'urlPath?': type('string').describe(
                          'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                        ),
                        'urlPathPattern?': type('string').describe(
                          'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                        ),
                        'urlPattern?': type('string').describe(
                          'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                        ),
                      }),
                      'requiredScenarioState?': type('string').describe(
                        'The required state of the scenario in order for this stub to be matched.',
                      ),
                      'response?': type({
                        'additionalProxyRequestHeaders?': type({}).describe(
                          'Extra request headers to send when proxying to another host.',
                        ),
                        'base64Body?': type('string').describe(
                          'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                        ),
                        'body?': type('string').describe(
                          'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                        ),
                        'bodyFileName?': type('string').describe(
                          'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                        ),
                        'delayDistribution?': type(
                          type({
                            'median?': 'number.integer',
                            'sigma?': 'number',
                            'type?': "'lognormal'",
                          }).describe('Log normal randomly distributed response delay.'),
                        )
                          .or(
                            type({
                              'lower?': 'number.integer',
                              'type?': "'uniform'",
                              'upper?': 'number.integer',
                            }).describe('Uniformly distributed random response delay.'),
                          )
                          .describe(
                            'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                          ),
                        'fault?': type(
                          "'CONNECTION_RESET_BY_PEER' | 'EMPTY_RESPONSE' | 'MALFORMED_RESPONSE_CHUNK' | 'RANDOM_DATA_THEN_CLOSE'",
                        ).describe('The fault to apply (instead of a full, valid response).'),
                        'fixedDelayMilliseconds?': type('number.integer').describe(
                          'Number of milliseconds to delay be before sending the response.',
                        ),
                        'fromConfiguredStub?': type('boolean').describe(
                          'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                        ),
                        'headers?': type({}).describe('Map of response headers to send'),
                        'jsonBody?': type({}).describe(
                          'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                        ),
                        'proxyBaseUrl?': type('string').describe(
                          'The base URL of the target to proxy matching requests to.',
                        ),
                        'status?': type('number.integer').describe(
                          'The HTTP status code to be returned',
                        ),
                        'statusMessage?': type('string').describe(
                          'The HTTP status message to be returned',
                        ),
                        'transformerParameters?': type({}).describe(
                          'Parameters to apply to response transformers.',
                        ),
                        'transformers?': type('string[]').describe(
                          'List of names of transformers to apply to this response.',
                        ),
                      }),
                      'scenarioName?': type('string').describe(
                        'The name of the scenario that this stub mapping is part of',
                      ),
                      'uuid?': type('string').describe('Alias for the id'),
                      '+': 'reject',
                    }),
                  ).array(),
                  'meta?': type({ total: 'number.integer' }),
                  '+': 'reject',
                }),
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
    validator('query', type({ 'limit?': 'string', 'since?': 'string' })),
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
            'application/json': { schema: resolver(type({ 'count?': 'number.integer' })) },
          },
          description: 'Number of matching requests',
        },
      },
      summary: 'Count requests by criteria',
      tags: ['Requests'],
    }),
    validator(
      'json',
      type({
        'basicAuthCredentials?': type({ password: 'string', username: 'string' }).describe(
          'Pre-emptive basic auth credentials to match against',
        ),
        'bodyPatterns?': type(type({}))
          .array()
          .describe(
            'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
        'cookies?': type({}).describe(
          'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        ),
        'headers?': type({}).describe(
          'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        ),
        'method?': type('string').describe('The HTTP request method e.g. GET'),
        'queryParameters?': type({}).describe(
          'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        ),
        'url?': type('string').describe(
          'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
        'urlPath?': type('string').describe(
          'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
        'urlPathPattern?': type('string').describe(
          'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
        'urlPattern?': type('string').describe(
          'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
      }),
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
      type({
        'basicAuthCredentials?': type({ password: 'string', username: 'string' }).describe(
          'Pre-emptive basic auth credentials to match against',
        ),
        'bodyPatterns?': type(type({}))
          .array()
          .describe(
            'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
        'cookies?': type({}).describe(
          'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        ),
        'headers?': type({}).describe(
          'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        ),
        'method?': type('string').describe('The HTTP request method e.g. GET'),
        'queryParameters?': type({}).describe(
          'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        ),
        'url?': type('string').describe(
          'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
        'urlPath?': type('string').describe(
          'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
        'urlPathPattern?': type('string').describe(
          'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
        'urlPattern?': type('string').describe(
          'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
      }),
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
      type({
        'basicAuthCredentials?': type({ password: 'string', username: 'string' }).describe(
          'Pre-emptive basic auth credentials to match against',
        ),
        'bodyPatterns?': type(type({}))
          .array()
          .describe(
            'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
          ),
        'cookies?': type({}).describe(
          'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        ),
        'headers?': type({}).describe(
          'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        ),
        'method?': type('string').describe('The HTTP request method e.g. GET'),
        'queryParameters?': type({}).describe(
          'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        ),
        'url?': type('string').describe(
          'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
        'urlPath?': type('string').describe(
          'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
        'urlPathPattern?': type('string').describe(
          'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
        'urlPattern?': type('string').describe(
          'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
        ),
      }),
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
      type(
        type(
          type(
            type(
              type(
                type(
                  type(type({ 'caseInsensitive?': 'boolean', equalTo: 'boolean' })).or(
                    type({ contains: 'string' }),
                  ),
                ).or(type({ matches: 'string' })),
              ).or(type({ doesNotMatch: 'string' })),
            ).or(type({ equalToJson: 'string' })),
          ).or(
            type({
              'ignoreArrayOrder?': 'boolean',
              'ignoreExtraElements?': 'boolean',
              matchesJsonPath: 'string',
            }),
          ),
        ).or(type({ equalToXml: 'string' })),
      ).or(type({ matchesXpath: 'string', 'namespaces?': type({}), 'valuePattern?': type({}) })),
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
                type({
                  'nearMisses?': type(
                    type({
                      'absoluteUrl?': type('string').describe('The full URL to match against'),
                      'body?': type('string').describe('Body string to match against'),
                      'cookies?': type({}).describe(
                        'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                      ),
                      'headers?': type({}).describe(
                        'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                      ),
                      'method?': type('string').describe('The HTTP request method'),
                      'url?': type('string').describe(
                        'The path and query to match exactly against',
                      ),
                    }),
                  ).array(),
                }),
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
    validator('param', type({ requestId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/__admin/requests/:requestId',
    describeRoute({
      responses: { '200': { description: 'Successfully deleted' } },
      summary: 'Delete request by ID',
      tags: ['Requests'],
    }),
    validator('param', type({ requestId: 'string' })),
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
                type({
                  'scenarios?': type(
                    type({
                      'id?': type('string').describe('The scenario ID'),
                      'name?': type('string').describe('The scenario name'),
                      'possibleStates?': type(
                        type('string').describe('All the states this scenario can be in'),
                      ).array(),
                      'state?': type('string').describe('The current state of this scenario'),
                    }),
                  ).array(),
                }),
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
      type(
        type(
          type({
            'median?': 'number.integer',
            'sigma?': 'number',
            'type?': "'lognormal'",
          }).describe('Log normal randomly distributed response delay.'),
        ).or(
          type({
            'lower?': 'number.integer',
            'type?': "'uniform'",
            'upper?': 'number.integer',
          }).describe('Uniformly distributed random response delay.'),
        ),
      ).and(type({ 'fixedDelay?': 'number' })),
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
