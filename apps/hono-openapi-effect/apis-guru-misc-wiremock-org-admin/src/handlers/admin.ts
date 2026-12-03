import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      mappings: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              id: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "This stub mapping's unique identifier",
                                }),
                              ),
                              metadata: Schema.optionalKey(
                                Schema.Struct({}).annotate({
                                  description:
                                    'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                                }),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.annotate({ description: "The stub mapping's name" }),
                              ),
                              newScenarioState: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The new state for the scenario to be updated to after this stub is served.',
                                }),
                              ),
                              persistent: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                                }),
                              ),
                              postServeActions: Schema.optionalKey(
                                Schema.Struct({}).annotate({
                                  description:
                                    'A map of the names of post serve action extensions to trigger and their parameters.',
                                }),
                              ),
                              priority: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(1),
                                ).annotate({
                                  description:
                                    "This stub mapping's priority relative to others. 1 is highest.",
                                }),
                              ),
                              request: Schema.optionalKey(
                                Schema.Struct({
                                  basicAuthCredentials: Schema.optionalKey(
                                    Schema.Struct({
                                      password: Schema.String,
                                      username: Schema.String,
                                    }).annotate({
                                      description:
                                        'Pre-emptive basic auth credentials to match against',
                                    }),
                                  ),
                                  bodyPatterns: Schema.optionalKey(
                                    Schema.Array(Schema.Struct({})).annotate({
                                      description:
                                        'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                    }),
                                  ),
                                  cookies: Schema.optionalKey(
                                    Schema.Struct({}).annotate({
                                      description:
                                        'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                    }),
                                  ),
                                  headers: Schema.optionalKey(
                                    Schema.Struct({}).annotate({
                                      description:
                                        'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                    }),
                                  ),
                                  method: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'The HTTP request method e.g. GET',
                                    }),
                                  ),
                                  queryParameters: Schema.optionalKey(
                                    Schema.Struct({}).annotate({
                                      description:
                                        'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                    }),
                                  ),
                                  url: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                    }),
                                  ),
                                  urlPath: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                    }),
                                  ),
                                  urlPathPattern: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                    }),
                                  ),
                                  urlPattern: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                    }),
                                  ),
                                }).annotate({
                                  jsonSchemaExamples: [
                                    {
                                      bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                                      headers: { 'Content-Type': { equalTo: 'application/json' } },
                                      method: 'POST',
                                      url: '/some/thing',
                                    },
                                  ],
                                }),
                              ),
                              requiredScenarioState: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The required state of the scenario in order for this stub to be matched.',
                                }),
                              ),
                              response: Schema.optionalKey(
                                Schema.Struct({
                                  additionalProxyRequestHeaders: Schema.optionalKey(
                                    Schema.Struct({}).annotate({
                                      description:
                                        'Extra request headers to send when proxying to another host.',
                                    }),
                                  ),
                                  base64Body: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                    }),
                                  ),
                                  body: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                    }),
                                  ),
                                  bodyFileName: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                    }),
                                  ),
                                  delayDistribution: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Struct({
                                        median: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()),
                                        ),
                                        sigma: Schema.optionalKey(Schema.Number),
                                        type: Schema.optionalKey(Schema.Literal('lognormal')),
                                      }).annotate({
                                        description:
                                          'Log normal randomly distributed response delay.',
                                      }),
                                      Schema.Struct({
                                        lower: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()),
                                        ),
                                        type: Schema.optionalKey(Schema.Literal('uniform')),
                                        upper: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()),
                                        ),
                                      }).annotate({
                                        description: 'Uniformly distributed random response delay.',
                                      }),
                                    ]).annotate({
                                      description:
                                        'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                                    }),
                                  ),
                                  fault: Schema.optionalKey(
                                    Schema.Literals([
                                      'CONNECTION_RESET_BY_PEER',
                                      'EMPTY_RESPONSE',
                                      'MALFORMED_RESPONSE_CHUNK',
                                      'RANDOM_DATA_THEN_CLOSE',
                                    ]).annotate({
                                      description:
                                        'The fault to apply (instead of a full, valid response).',
                                    }),
                                  ),
                                  fixedDelayMilliseconds: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'Number of milliseconds to delay be before sending the response.',
                                    }),
                                  ),
                                  fromConfiguredStub: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                                    }),
                                  ),
                                  headers: Schema.optionalKey(
                                    Schema.Struct({}).annotate({
                                      description: 'Map of response headers to send',
                                    }),
                                  ),
                                  jsonBody: Schema.optionalKey(
                                    Schema.Struct({}).annotate({
                                      description:
                                        'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                    }),
                                  ),
                                  proxyBaseUrl: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The base URL of the target to proxy matching requests to.',
                                    }),
                                  ),
                                  status: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'The HTTP status code to be returned',
                                    }),
                                  ),
                                  statusMessage: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'The HTTP status message to be returned',
                                    }),
                                  ),
                                  transformerParameters: Schema.optionalKey(
                                    Schema.Struct({}).annotate({
                                      description: 'Parameters to apply to response transformers.',
                                    }),
                                  ),
                                  transformers: Schema.optionalKey(
                                    Schema.Array(Schema.String).annotate({
                                      description:
                                        'List of names of transformers to apply to this response.',
                                    }),
                                  ),
                                }),
                              ),
                              scenarioName: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The name of the scenario that this stub mapping is part of',
                                }),
                              ),
                              uuid: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Alias for the id' }),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'id',
                                  'metadata',
                                  'name',
                                  'newScenarioState',
                                  'persistent',
                                  'postServeActions',
                                  'priority',
                                  'request',
                                  'requiredScenarioState',
                                  'response',
                                  'scenarioName',
                                  'uuid',
                                ].includes(key),
                              ),
                            ),
                          ),
                        ),
                      ),
                      meta: Schema.optionalKey(
                        Schema.Struct({
                          total: Schema.Number.check(Schema.isInt()).annotate({
                            jsonSchemaExamples: [4],
                          }),
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['mappings', 'meta'].includes(key)),
                    ),
                  ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: "This stub mapping's unique identifier",
                        }),
                      ),
                      metadata: Schema.optionalKey(
                        Schema.Struct({}).annotate({
                          description:
                            'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: "The stub mapping's name" }),
                      ),
                      newScenarioState: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The new state for the scenario to be updated to after this stub is served.',
                        }),
                      ),
                      persistent: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                        }),
                      ),
                      postServeActions: Schema.optionalKey(
                        Schema.Struct({}).annotate({
                          description:
                            'A map of the names of post serve action extensions to trigger and their parameters.',
                        }),
                      ),
                      priority: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1),
                        ).annotate({
                          description:
                            "This stub mapping's priority relative to others. 1 is highest.",
                        }),
                      ),
                      request: Schema.optionalKey(
                        Schema.Struct({
                          basicAuthCredentials: Schema.optionalKey(
                            Schema.Struct({
                              password: Schema.String,
                              username: Schema.String,
                            }).annotate({
                              description: 'Pre-emptive basic auth credentials to match against',
                            }),
                          ),
                          bodyPatterns: Schema.optionalKey(
                            Schema.Array(Schema.Struct({})).annotate({
                              description:
                                'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                            }),
                          ),
                          cookies: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description:
                                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                            }),
                          ),
                          headers: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description:
                                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                            }),
                          ),
                          method: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The HTTP request method e.g. GET',
                            }),
                          ),
                          queryParameters: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description:
                                'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                            }),
                          ),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                            }),
                          ),
                          urlPath: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                            }),
                          ),
                          urlPathPattern: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                            }),
                          ),
                          urlPattern: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                            }),
                          ),
                        }).annotate({
                          jsonSchemaExamples: [
                            {
                              bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                              headers: { 'Content-Type': { equalTo: 'application/json' } },
                              method: 'POST',
                              url: '/some/thing',
                            },
                          ],
                        }),
                      ),
                      requiredScenarioState: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The required state of the scenario in order for this stub to be matched.',
                        }),
                      ),
                      response: Schema.optionalKey(
                        Schema.Struct({
                          additionalProxyRequestHeaders: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description:
                                'Extra request headers to send when proxying to another host.',
                            }),
                          ),
                          base64Body: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                            }),
                          ),
                          body: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                            }),
                          ),
                          bodyFileName: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                            }),
                          ),
                          delayDistribution: Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                median: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                sigma: Schema.optionalKey(Schema.Number),
                                type: Schema.optionalKey(Schema.Literal('lognormal')),
                              }).annotate({
                                description: 'Log normal randomly distributed response delay.',
                              }),
                              Schema.Struct({
                                lower: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                type: Schema.optionalKey(Schema.Literal('uniform')),
                                upper: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              }).annotate({
                                description: 'Uniformly distributed random response delay.',
                              }),
                            ]).annotate({
                              description:
                                'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                            }),
                          ),
                          fault: Schema.optionalKey(
                            Schema.Literals([
                              'CONNECTION_RESET_BY_PEER',
                              'EMPTY_RESPONSE',
                              'MALFORMED_RESPONSE_CHUNK',
                              'RANDOM_DATA_THEN_CLOSE',
                            ]).annotate({
                              description:
                                'The fault to apply (instead of a full, valid response).',
                            }),
                          ),
                          fixedDelayMilliseconds: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'Number of milliseconds to delay be before sending the response.',
                            }),
                          ),
                          fromConfiguredStub: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                            }),
                          ),
                          headers: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description: 'Map of response headers to send',
                            }),
                          ),
                          jsonBody: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description:
                                'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                            }),
                          ),
                          proxyBaseUrl: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The base URL of the target to proxy matching requests to.',
                            }),
                          ),
                          status: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'The HTTP status code to be returned',
                            }),
                          ),
                          statusMessage: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The HTTP status message to be returned',
                            }),
                          ),
                          transformerParameters: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description: 'Parameters to apply to response transformers.',
                            }),
                          ),
                          transformers: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                'List of names of transformers to apply to this response.',
                            }),
                          ),
                        }),
                      ),
                      scenarioName: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The name of the scenario that this stub mapping is part of',
                        }),
                      ),
                      uuid: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Alias for the id' }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'id',
                          'metadata',
                          'name',
                          'newScenarioState',
                          'persistent',
                          'postServeActions',
                          'priority',
                          'request',
                          'requiredScenarioState',
                          'response',
                          'scenarioName',
                          'uuid',
                        ].includes(key),
                      ),
                    ),
                  ),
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
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({ description: "This stub mapping's unique identifier" }),
            ),
            metadata: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: "The stub mapping's name" }),
            ),
            newScenarioState: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The new state for the scenario to be updated to after this stub is served.',
              }),
            ),
            persistent: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
              }),
            ),
            postServeActions: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'A map of the names of post serve action extensions to trigger and their parameters.',
              }),
            ),
            priority: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                description: "This stub mapping's priority relative to others. 1 is highest.",
              }),
            ),
            request: Schema.optionalKey(
              Schema.Struct({
                basicAuthCredentials: Schema.optionalKey(
                  Schema.Struct({ password: Schema.String, username: Schema.String }).annotate({
                    description: 'Pre-emptive basic auth credentials to match against',
                  }),
                ),
                bodyPatterns: Schema.optionalKey(
                  Schema.Array(Schema.Struct({})).annotate({
                    description:
                      'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                cookies: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                headers: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                method: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The HTTP request method e.g. GET' }),
                ),
                queryParameters: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
                urlPath: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
                urlPathPattern: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
                urlPattern: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
              }).annotate({
                jsonSchemaExamples: [
                  {
                    bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                    headers: { 'Content-Type': { equalTo: 'application/json' } },
                    method: 'POST',
                    url: '/some/thing',
                  },
                ],
              }),
            ),
            requiredScenarioState: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The required state of the scenario in order for this stub to be matched.',
              }),
            ),
            response: Schema.optionalKey(
              Schema.Struct({
                additionalProxyRequestHeaders: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description: 'Extra request headers to send when proxying to another host.',
                  }),
                ),
                base64Body: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  }),
                ),
                body: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  }),
                ),
                bodyFileName: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  }),
                ),
                delayDistribution: Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      median: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      sigma: Schema.optionalKey(Schema.Number),
                      type: Schema.optionalKey(Schema.Literal('lognormal')),
                    }).annotate({ description: 'Log normal randomly distributed response delay.' }),
                    Schema.Struct({
                      lower: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.optionalKey(Schema.Literal('uniform')),
                      upper: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    }).annotate({ description: 'Uniformly distributed random response delay.' }),
                  ]).annotate({
                    description:
                      'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                  }),
                ),
                fault: Schema.optionalKey(
                  Schema.Literals([
                    'CONNECTION_RESET_BY_PEER',
                    'EMPTY_RESPONSE',
                    'MALFORMED_RESPONSE_CHUNK',
                    'RANDOM_DATA_THEN_CLOSE',
                  ]).annotate({
                    description: 'The fault to apply (instead of a full, valid response).',
                  }),
                ),
                fixedDelayMilliseconds: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of milliseconds to delay be before sending the response.',
                  }),
                ),
                fromConfiguredStub: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                  }),
                ),
                headers: Schema.optionalKey(
                  Schema.Struct({}).annotate({ description: 'Map of response headers to send' }),
                ),
                jsonBody: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  }),
                ),
                proxyBaseUrl: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The base URL of the target to proxy matching requests to.',
                  }),
                ),
                status: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The HTTP status code to be returned',
                  }),
                ),
                statusMessage: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The HTTP status message to be returned' }),
                ),
                transformerParameters: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description: 'Parameters to apply to response transformers.',
                  }),
                ),
                transformers: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'List of names of transformers to apply to this response.',
                  }),
                ),
              }),
            ),
            scenarioName: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The name of the scenario that this stub mapping is part of',
              }),
            ),
            uuid: Schema.optionalKey(Schema.String.annotate({ description: 'Alias for the id' })),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'id',
                'metadata',
                'name',
                'newScenarioState',
                'persistent',
                'postServeActions',
                'priority',
                'request',
                'requiredScenarioState',
                'response',
                'scenarioName',
                'uuid',
              ].includes(key),
            ),
          ),
        ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      mappings: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              id: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "This stub mapping's unique identifier",
                                }),
                              ),
                              metadata: Schema.optionalKey(
                                Schema.Struct({}).annotate({
                                  description:
                                    'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                                }),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.annotate({ description: "The stub mapping's name" }),
                              ),
                              newScenarioState: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The new state for the scenario to be updated to after this stub is served.',
                                }),
                              ),
                              persistent: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                                }),
                              ),
                              postServeActions: Schema.optionalKey(
                                Schema.Struct({}).annotate({
                                  description:
                                    'A map of the names of post serve action extensions to trigger and their parameters.',
                                }),
                              ),
                              priority: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(1),
                                ).annotate({
                                  description:
                                    "This stub mapping's priority relative to others. 1 is highest.",
                                }),
                              ),
                              request: Schema.optionalKey(
                                Schema.Struct({
                                  basicAuthCredentials: Schema.optionalKey(
                                    Schema.Struct({
                                      password: Schema.String,
                                      username: Schema.String,
                                    }).annotate({
                                      description:
                                        'Pre-emptive basic auth credentials to match against',
                                    }),
                                  ),
                                  bodyPatterns: Schema.optionalKey(
                                    Schema.Array(Schema.Struct({})).annotate({
                                      description:
                                        'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                    }),
                                  ),
                                  cookies: Schema.optionalKey(
                                    Schema.Struct({}).annotate({
                                      description:
                                        'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                    }),
                                  ),
                                  headers: Schema.optionalKey(
                                    Schema.Struct({}).annotate({
                                      description:
                                        'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                    }),
                                  ),
                                  method: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'The HTTP request method e.g. GET',
                                    }),
                                  ),
                                  queryParameters: Schema.optionalKey(
                                    Schema.Struct({}).annotate({
                                      description:
                                        'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                    }),
                                  ),
                                  url: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                    }),
                                  ),
                                  urlPath: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                    }),
                                  ),
                                  urlPathPattern: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                    }),
                                  ),
                                  urlPattern: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                    }),
                                  ),
                                }).annotate({
                                  jsonSchemaExamples: [
                                    {
                                      bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                                      headers: { 'Content-Type': { equalTo: 'application/json' } },
                                      method: 'POST',
                                      url: '/some/thing',
                                    },
                                  ],
                                }),
                              ),
                              requiredScenarioState: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The required state of the scenario in order for this stub to be matched.',
                                }),
                              ),
                              response: Schema.optionalKey(
                                Schema.Struct({
                                  additionalProxyRequestHeaders: Schema.optionalKey(
                                    Schema.Struct({}).annotate({
                                      description:
                                        'Extra request headers to send when proxying to another host.',
                                    }),
                                  ),
                                  base64Body: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                    }),
                                  ),
                                  body: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                    }),
                                  ),
                                  bodyFileName: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                    }),
                                  ),
                                  delayDistribution: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Struct({
                                        median: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()),
                                        ),
                                        sigma: Schema.optionalKey(Schema.Number),
                                        type: Schema.optionalKey(Schema.Literal('lognormal')),
                                      }).annotate({
                                        description:
                                          'Log normal randomly distributed response delay.',
                                      }),
                                      Schema.Struct({
                                        lower: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()),
                                        ),
                                        type: Schema.optionalKey(Schema.Literal('uniform')),
                                        upper: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()),
                                        ),
                                      }).annotate({
                                        description: 'Uniformly distributed random response delay.',
                                      }),
                                    ]).annotate({
                                      description:
                                        'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                                    }),
                                  ),
                                  fault: Schema.optionalKey(
                                    Schema.Literals([
                                      'CONNECTION_RESET_BY_PEER',
                                      'EMPTY_RESPONSE',
                                      'MALFORMED_RESPONSE_CHUNK',
                                      'RANDOM_DATA_THEN_CLOSE',
                                    ]).annotate({
                                      description:
                                        'The fault to apply (instead of a full, valid response).',
                                    }),
                                  ),
                                  fixedDelayMilliseconds: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'Number of milliseconds to delay be before sending the response.',
                                    }),
                                  ),
                                  fromConfiguredStub: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                                    }),
                                  ),
                                  headers: Schema.optionalKey(
                                    Schema.Struct({}).annotate({
                                      description: 'Map of response headers to send',
                                    }),
                                  ),
                                  jsonBody: Schema.optionalKey(
                                    Schema.Struct({}).annotate({
                                      description:
                                        'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                    }),
                                  ),
                                  proxyBaseUrl: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The base URL of the target to proxy matching requests to.',
                                    }),
                                  ),
                                  status: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'The HTTP status code to be returned',
                                    }),
                                  ),
                                  statusMessage: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'The HTTP status message to be returned',
                                    }),
                                  ),
                                  transformerParameters: Schema.optionalKey(
                                    Schema.Struct({}).annotate({
                                      description: 'Parameters to apply to response transformers.',
                                    }),
                                  ),
                                  transformers: Schema.optionalKey(
                                    Schema.Array(Schema.String).annotate({
                                      description:
                                        'List of names of transformers to apply to this response.',
                                    }),
                                  ),
                                }),
                              ),
                              scenarioName: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The name of the scenario that this stub mapping is part of',
                                }),
                              ),
                              uuid: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Alias for the id' }),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'id',
                                  'metadata',
                                  'name',
                                  'newScenarioState',
                                  'persistent',
                                  'postServeActions',
                                  'priority',
                                  'request',
                                  'requiredScenarioState',
                                  'response',
                                  'scenarioName',
                                  'uuid',
                                ].includes(key),
                              ),
                            ),
                          ),
                        ),
                      ),
                      meta: Schema.optionalKey(
                        Schema.Struct({
                          total: Schema.Number.check(Schema.isInt()).annotate({
                            jsonSchemaExamples: [4],
                          }),
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['mappings', 'meta'].includes(key)),
                    ),
                  ),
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
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            caseInsensitive: Schema.optionalKey(Schema.Boolean),
            equalTo: Schema.Boolean,
          }),
          Schema.Struct({ contains: Schema.String }),
          Schema.Struct({ matches: Schema.String }),
          Schema.Struct({ doesNotMatch: Schema.String }),
          Schema.Struct({ equalToJson: Schema.String }),
          Schema.Struct({
            ignoreArrayOrder: Schema.optionalKey(Schema.Boolean),
            ignoreExtraElements: Schema.optionalKey(Schema.Boolean),
            matchesJsonPath: Schema.String,
          }),
          Schema.Struct({ equalToXml: Schema.String }),
          Schema.Struct({
            matchesXpath: Schema.String,
            namespaces: Schema.optionalKey(Schema.Struct({})),
            valuePattern: Schema.optionalKey(Schema.Struct({})),
          }),
        ]),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            caseInsensitive: Schema.optionalKey(Schema.Boolean),
            equalTo: Schema.Boolean,
          }),
          Schema.Struct({ contains: Schema.String }),
          Schema.Struct({ matches: Schema.String }),
          Schema.Struct({ doesNotMatch: Schema.String }),
          Schema.Struct({ equalToJson: Schema.String }),
          Schema.Struct({
            ignoreArrayOrder: Schema.optionalKey(Schema.Boolean),
            ignoreExtraElements: Schema.optionalKey(Schema.Boolean),
            matchesJsonPath: Schema.String,
          }),
          Schema.Struct({ equalToXml: Schema.String }),
          Schema.Struct({
            matchesXpath: Schema.String,
            namespaces: Schema.optionalKey(Schema.Struct({})),
            valuePattern: Schema.optionalKey(Schema.Struct({})),
          }),
        ]),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: "This stub mapping's unique identifier",
                        }),
                      ),
                      metadata: Schema.optionalKey(
                        Schema.Struct({}).annotate({
                          description:
                            'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: "The stub mapping's name" }),
                      ),
                      newScenarioState: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The new state for the scenario to be updated to after this stub is served.',
                        }),
                      ),
                      persistent: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                        }),
                      ),
                      postServeActions: Schema.optionalKey(
                        Schema.Struct({}).annotate({
                          description:
                            'A map of the names of post serve action extensions to trigger and their parameters.',
                        }),
                      ),
                      priority: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1),
                        ).annotate({
                          description:
                            "This stub mapping's priority relative to others. 1 is highest.",
                        }),
                      ),
                      request: Schema.optionalKey(
                        Schema.Struct({
                          basicAuthCredentials: Schema.optionalKey(
                            Schema.Struct({
                              password: Schema.String,
                              username: Schema.String,
                            }).annotate({
                              description: 'Pre-emptive basic auth credentials to match against',
                            }),
                          ),
                          bodyPatterns: Schema.optionalKey(
                            Schema.Array(Schema.Struct({})).annotate({
                              description:
                                'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                            }),
                          ),
                          cookies: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description:
                                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                            }),
                          ),
                          headers: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description:
                                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                            }),
                          ),
                          method: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The HTTP request method e.g. GET',
                            }),
                          ),
                          queryParameters: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description:
                                'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                            }),
                          ),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                            }),
                          ),
                          urlPath: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                            }),
                          ),
                          urlPathPattern: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                            }),
                          ),
                          urlPattern: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                            }),
                          ),
                        }).annotate({
                          jsonSchemaExamples: [
                            {
                              bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                              headers: { 'Content-Type': { equalTo: 'application/json' } },
                              method: 'POST',
                              url: '/some/thing',
                            },
                          ],
                        }),
                      ),
                      requiredScenarioState: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The required state of the scenario in order for this stub to be matched.',
                        }),
                      ),
                      response: Schema.optionalKey(
                        Schema.Struct({
                          additionalProxyRequestHeaders: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description:
                                'Extra request headers to send when proxying to another host.',
                            }),
                          ),
                          base64Body: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                            }),
                          ),
                          body: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                            }),
                          ),
                          bodyFileName: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                            }),
                          ),
                          delayDistribution: Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                median: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                sigma: Schema.optionalKey(Schema.Number),
                                type: Schema.optionalKey(Schema.Literal('lognormal')),
                              }).annotate({
                                description: 'Log normal randomly distributed response delay.',
                              }),
                              Schema.Struct({
                                lower: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                type: Schema.optionalKey(Schema.Literal('uniform')),
                                upper: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              }).annotate({
                                description: 'Uniformly distributed random response delay.',
                              }),
                            ]).annotate({
                              description:
                                'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                            }),
                          ),
                          fault: Schema.optionalKey(
                            Schema.Literals([
                              'CONNECTION_RESET_BY_PEER',
                              'EMPTY_RESPONSE',
                              'MALFORMED_RESPONSE_CHUNK',
                              'RANDOM_DATA_THEN_CLOSE',
                            ]).annotate({
                              description:
                                'The fault to apply (instead of a full, valid response).',
                            }),
                          ),
                          fixedDelayMilliseconds: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'Number of milliseconds to delay be before sending the response.',
                            }),
                          ),
                          fromConfiguredStub: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                            }),
                          ),
                          headers: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description: 'Map of response headers to send',
                            }),
                          ),
                          jsonBody: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description:
                                'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                            }),
                          ),
                          proxyBaseUrl: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The base URL of the target to proxy matching requests to.',
                            }),
                          ),
                          status: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'The HTTP status code to be returned',
                            }),
                          ),
                          statusMessage: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The HTTP status message to be returned',
                            }),
                          ),
                          transformerParameters: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description: 'Parameters to apply to response transformers.',
                            }),
                          ),
                          transformers: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                'List of names of transformers to apply to this response.',
                            }),
                          ),
                        }),
                      ),
                      scenarioName: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The name of the scenario that this stub mapping is part of',
                        }),
                      ),
                      uuid: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Alias for the id' }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'id',
                          'metadata',
                          'name',
                          'newScenarioState',
                          'persistent',
                          'postServeActions',
                          'priority',
                          'request',
                          'requiredScenarioState',
                          'response',
                          'scenarioName',
                          'uuid',
                        ].includes(key),
                      ),
                    ),
                  ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ stubMappingId: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: "This stub mapping's unique identifier",
                        }),
                      ),
                      metadata: Schema.optionalKey(
                        Schema.Struct({}).annotate({
                          description:
                            'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: "The stub mapping's name" }),
                      ),
                      newScenarioState: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The new state for the scenario to be updated to after this stub is served.',
                        }),
                      ),
                      persistent: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                        }),
                      ),
                      postServeActions: Schema.optionalKey(
                        Schema.Struct({}).annotate({
                          description:
                            'A map of the names of post serve action extensions to trigger and their parameters.',
                        }),
                      ),
                      priority: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1),
                        ).annotate({
                          description:
                            "This stub mapping's priority relative to others. 1 is highest.",
                        }),
                      ),
                      request: Schema.optionalKey(
                        Schema.Struct({
                          basicAuthCredentials: Schema.optionalKey(
                            Schema.Struct({
                              password: Schema.String,
                              username: Schema.String,
                            }).annotate({
                              description: 'Pre-emptive basic auth credentials to match against',
                            }),
                          ),
                          bodyPatterns: Schema.optionalKey(
                            Schema.Array(Schema.Struct({})).annotate({
                              description:
                                'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                            }),
                          ),
                          cookies: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description:
                                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                            }),
                          ),
                          headers: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description:
                                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                            }),
                          ),
                          method: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The HTTP request method e.g. GET',
                            }),
                          ),
                          queryParameters: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description:
                                'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                            }),
                          ),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                            }),
                          ),
                          urlPath: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                            }),
                          ),
                          urlPathPattern: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                            }),
                          ),
                          urlPattern: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                            }),
                          ),
                        }).annotate({
                          jsonSchemaExamples: [
                            {
                              bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                              headers: { 'Content-Type': { equalTo: 'application/json' } },
                              method: 'POST',
                              url: '/some/thing',
                            },
                          ],
                        }),
                      ),
                      requiredScenarioState: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The required state of the scenario in order for this stub to be matched.',
                        }),
                      ),
                      response: Schema.optionalKey(
                        Schema.Struct({
                          additionalProxyRequestHeaders: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description:
                                'Extra request headers to send when proxying to another host.',
                            }),
                          ),
                          base64Body: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                            }),
                          ),
                          body: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                            }),
                          ),
                          bodyFileName: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                            }),
                          ),
                          delayDistribution: Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                median: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                sigma: Schema.optionalKey(Schema.Number),
                                type: Schema.optionalKey(Schema.Literal('lognormal')),
                              }).annotate({
                                description: 'Log normal randomly distributed response delay.',
                              }),
                              Schema.Struct({
                                lower: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                type: Schema.optionalKey(Schema.Literal('uniform')),
                                upper: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              }).annotate({
                                description: 'Uniformly distributed random response delay.',
                              }),
                            ]).annotate({
                              description:
                                'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                            }),
                          ),
                          fault: Schema.optionalKey(
                            Schema.Literals([
                              'CONNECTION_RESET_BY_PEER',
                              'EMPTY_RESPONSE',
                              'MALFORMED_RESPONSE_CHUNK',
                              'RANDOM_DATA_THEN_CLOSE',
                            ]).annotate({
                              description:
                                'The fault to apply (instead of a full, valid response).',
                            }),
                          ),
                          fixedDelayMilliseconds: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'Number of milliseconds to delay be before sending the response.',
                            }),
                          ),
                          fromConfiguredStub: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                            }),
                          ),
                          headers: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description: 'Map of response headers to send',
                            }),
                          ),
                          jsonBody: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description:
                                'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                            }),
                          ),
                          proxyBaseUrl: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The base URL of the target to proxy matching requests to.',
                            }),
                          ),
                          status: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'The HTTP status code to be returned',
                            }),
                          ),
                          statusMessage: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The HTTP status message to be returned',
                            }),
                          ),
                          transformerParameters: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description: 'Parameters to apply to response transformers.',
                            }),
                          ),
                          transformers: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                'List of names of transformers to apply to this response.',
                            }),
                          ),
                        }),
                      ),
                      scenarioName: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The name of the scenario that this stub mapping is part of',
                        }),
                      ),
                      uuid: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Alias for the id' }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'id',
                          'metadata',
                          'name',
                          'newScenarioState',
                          'persistent',
                          'postServeActions',
                          'priority',
                          'request',
                          'requiredScenarioState',
                          'response',
                          'scenarioName',
                          'uuid',
                        ].includes(key),
                      ),
                    ),
                  ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ stubMappingId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({ description: "This stub mapping's unique identifier" }),
            ),
            metadata: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: "The stub mapping's name" }),
            ),
            newScenarioState: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The new state for the scenario to be updated to after this stub is served.',
              }),
            ),
            persistent: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
              }),
            ),
            postServeActions: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'A map of the names of post serve action extensions to trigger and their parameters.',
              }),
            ),
            priority: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
                description: "This stub mapping's priority relative to others. 1 is highest.",
              }),
            ),
            request: Schema.optionalKey(
              Schema.Struct({
                basicAuthCredentials: Schema.optionalKey(
                  Schema.Struct({ password: Schema.String, username: Schema.String }).annotate({
                    description: 'Pre-emptive basic auth credentials to match against',
                  }),
                ),
                bodyPatterns: Schema.optionalKey(
                  Schema.Array(Schema.Struct({})).annotate({
                    description:
                      'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                cookies: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                headers: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                method: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The HTTP request method e.g. GET' }),
                ),
                queryParameters: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
                urlPath: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
                urlPathPattern: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
                urlPattern: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
              }).annotate({
                jsonSchemaExamples: [
                  {
                    bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                    headers: { 'Content-Type': { equalTo: 'application/json' } },
                    method: 'POST',
                    url: '/some/thing',
                  },
                ],
              }),
            ),
            requiredScenarioState: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The required state of the scenario in order for this stub to be matched.',
              }),
            ),
            response: Schema.optionalKey(
              Schema.Struct({
                additionalProxyRequestHeaders: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description: 'Extra request headers to send when proxying to another host.',
                  }),
                ),
                base64Body: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  }),
                ),
                body: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  }),
                ),
                bodyFileName: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  }),
                ),
                delayDistribution: Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      median: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      sigma: Schema.optionalKey(Schema.Number),
                      type: Schema.optionalKey(Schema.Literal('lognormal')),
                    }).annotate({ description: 'Log normal randomly distributed response delay.' }),
                    Schema.Struct({
                      lower: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      type: Schema.optionalKey(Schema.Literal('uniform')),
                      upper: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    }).annotate({ description: 'Uniformly distributed random response delay.' }),
                  ]).annotate({
                    description:
                      'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                  }),
                ),
                fault: Schema.optionalKey(
                  Schema.Literals([
                    'CONNECTION_RESET_BY_PEER',
                    'EMPTY_RESPONSE',
                    'MALFORMED_RESPONSE_CHUNK',
                    'RANDOM_DATA_THEN_CLOSE',
                  ]).annotate({
                    description: 'The fault to apply (instead of a full, valid response).',
                  }),
                ),
                fixedDelayMilliseconds: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of milliseconds to delay be before sending the response.',
                  }),
                ),
                fromConfiguredStub: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                  }),
                ),
                headers: Schema.optionalKey(
                  Schema.Struct({}).annotate({ description: 'Map of response headers to send' }),
                ),
                jsonBody: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  }),
                ),
                proxyBaseUrl: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The base URL of the target to proxy matching requests to.',
                  }),
                ),
                status: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The HTTP status code to be returned',
                  }),
                ),
                statusMessage: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The HTTP status message to be returned' }),
                ),
                transformerParameters: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description: 'Parameters to apply to response transformers.',
                  }),
                ),
                transformers: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'List of names of transformers to apply to this response.',
                  }),
                ),
              }),
            ),
            scenarioName: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The name of the scenario that this stub mapping is part of',
              }),
            ),
            uuid: Schema.optionalKey(Schema.String.annotate({ description: 'Alias for the id' })),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'id',
                'metadata',
                'name',
                'newScenarioState',
                'persistent',
                'postServeActions',
                'priority',
                'request',
                'requiredScenarioState',
                'response',
                'scenarioName',
                'uuid',
              ].includes(key),
            ),
          ),
        ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ stubMappingId: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    nearMisses: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          absoluteUrl: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The full URL to match against',
                              jsonSchemaExamples: ['http://localhost:56738/received-request/2'],
                            }),
                          ),
                          body: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Body string to match against',
                              jsonSchemaExamples: ['Hello world'],
                            }),
                          ),
                          cookies: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description:
                                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                              jsonSchemaExamples: [{}],
                            }),
                          ),
                          headers: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description:
                                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                              jsonSchemaExamples: [
                                {
                                  Connection: 'keep-alive',
                                  Host: 'localhost:56738',
                                  'User-Agent': 'Apache-HttpClient/4.5.1 (Java/1.7.0_51)',
                                },
                              ],
                            }),
                          ),
                          method: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The HTTP request method',
                              jsonSchemaExamples: ['GET'],
                            }),
                          ),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The path and query to match exactly against',
                              jsonSchemaExamples: ['/received-request/2'],
                            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          absoluteUrl: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The full URL to match against',
              jsonSchemaExamples: ['http://localhost:56738/received-request/2'],
            }),
          ),
          body: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Body string to match against',
              jsonSchemaExamples: ['Hello world'],
            }),
          ),
          cookies: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              jsonSchemaExamples: [{}],
            }),
          ),
          headers: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              jsonSchemaExamples: [
                {
                  Connection: 'keep-alive',
                  Host: 'localhost:56738',
                  'User-Agent': 'Apache-HttpClient/4.5.1 (Java/1.7.0_51)',
                },
              ],
            }),
          ),
          method: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The HTTP request method',
              jsonSchemaExamples: ['GET'],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The path and query to match exactly against',
              jsonSchemaExamples: ['/received-request/2'],
            }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    nearMisses: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          absoluteUrl: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The full URL to match against',
                              jsonSchemaExamples: ['http://localhost:56738/received-request/2'],
                            }),
                          ),
                          body: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Body string to match against',
                              jsonSchemaExamples: ['Hello world'],
                            }),
                          ),
                          cookies: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description:
                                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                              jsonSchemaExamples: [{}],
                            }),
                          ),
                          headers: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description:
                                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                              jsonSchemaExamples: [
                                {
                                  Connection: 'keep-alive',
                                  Host: 'localhost:56738',
                                  'User-Agent': 'Apache-HttpClient/4.5.1 (Java/1.7.0_51)',
                                },
                              ],
                            }),
                          ),
                          method: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The HTTP request method',
                              jsonSchemaExamples: ['GET'],
                            }),
                          ),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The path and query to match exactly against',
                              jsonSchemaExamples: ['/received-request/2'],
                            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          basicAuthCredentials: Schema.optionalKey(
            Schema.Struct({ password: Schema.String, username: Schema.String }).annotate({
              description: 'Pre-emptive basic auth credentials to match against',
            }),
          ),
          bodyPatterns: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          cookies: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          headers: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          method: Schema.optionalKey(
            Schema.String.annotate({ description: 'The HTTP request method e.g. GET' }),
          ),
          queryParameters: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
          urlPath: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
          urlPathPattern: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
          urlPattern: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      mappings: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              id: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "This stub mapping's unique identifier",
                                }),
                              ),
                              metadata: Schema.optionalKey(
                                Schema.Struct({}).annotate({
                                  description:
                                    'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                                }),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.annotate({ description: "The stub mapping's name" }),
                              ),
                              newScenarioState: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The new state for the scenario to be updated to after this stub is served.',
                                }),
                              ),
                              persistent: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                                }),
                              ),
                              postServeActions: Schema.optionalKey(
                                Schema.Struct({}).annotate({
                                  description:
                                    'A map of the names of post serve action extensions to trigger and their parameters.',
                                }),
                              ),
                              priority: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(1),
                                ).annotate({
                                  description:
                                    "This stub mapping's priority relative to others. 1 is highest.",
                                }),
                              ),
                              request: Schema.optionalKey(
                                Schema.Struct({
                                  basicAuthCredentials: Schema.optionalKey(
                                    Schema.Struct({
                                      password: Schema.String,
                                      username: Schema.String,
                                    }).annotate({
                                      description:
                                        'Pre-emptive basic auth credentials to match against',
                                    }),
                                  ),
                                  bodyPatterns: Schema.optionalKey(
                                    Schema.Array(Schema.Struct({})).annotate({
                                      description:
                                        'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                    }),
                                  ),
                                  cookies: Schema.optionalKey(
                                    Schema.Struct({}).annotate({
                                      description:
                                        'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                    }),
                                  ),
                                  headers: Schema.optionalKey(
                                    Schema.Struct({}).annotate({
                                      description:
                                        'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                    }),
                                  ),
                                  method: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'The HTTP request method e.g. GET',
                                    }),
                                  ),
                                  queryParameters: Schema.optionalKey(
                                    Schema.Struct({}).annotate({
                                      description:
                                        'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                    }),
                                  ),
                                  url: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                    }),
                                  ),
                                  urlPath: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                    }),
                                  ),
                                  urlPathPattern: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                    }),
                                  ),
                                  urlPattern: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                    }),
                                  ),
                                }).annotate({
                                  jsonSchemaExamples: [
                                    {
                                      bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                                      headers: { 'Content-Type': { equalTo: 'application/json' } },
                                      method: 'POST',
                                      url: '/some/thing',
                                    },
                                  ],
                                }),
                              ),
                              requiredScenarioState: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The required state of the scenario in order for this stub to be matched.',
                                }),
                              ),
                              response: Schema.optionalKey(
                                Schema.Struct({
                                  additionalProxyRequestHeaders: Schema.optionalKey(
                                    Schema.Struct({}).annotate({
                                      description:
                                        'Extra request headers to send when proxying to another host.',
                                    }),
                                  ),
                                  base64Body: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                    }),
                                  ),
                                  body: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                    }),
                                  ),
                                  bodyFileName: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                    }),
                                  ),
                                  delayDistribution: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Struct({
                                        median: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()),
                                        ),
                                        sigma: Schema.optionalKey(Schema.Number),
                                        type: Schema.optionalKey(Schema.Literal('lognormal')),
                                      }).annotate({
                                        description:
                                          'Log normal randomly distributed response delay.',
                                      }),
                                      Schema.Struct({
                                        lower: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()),
                                        ),
                                        type: Schema.optionalKey(Schema.Literal('uniform')),
                                        upper: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()),
                                        ),
                                      }).annotate({
                                        description: 'Uniformly distributed random response delay.',
                                      }),
                                    ]).annotate({
                                      description:
                                        'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                                    }),
                                  ),
                                  fault: Schema.optionalKey(
                                    Schema.Literals([
                                      'CONNECTION_RESET_BY_PEER',
                                      'EMPTY_RESPONSE',
                                      'MALFORMED_RESPONSE_CHUNK',
                                      'RANDOM_DATA_THEN_CLOSE',
                                    ]).annotate({
                                      description:
                                        'The fault to apply (instead of a full, valid response).',
                                    }),
                                  ),
                                  fixedDelayMilliseconds: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'Number of milliseconds to delay be before sending the response.',
                                    }),
                                  ),
                                  fromConfiguredStub: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                                    }),
                                  ),
                                  headers: Schema.optionalKey(
                                    Schema.Struct({}).annotate({
                                      description: 'Map of response headers to send',
                                    }),
                                  ),
                                  jsonBody: Schema.optionalKey(
                                    Schema.Struct({}).annotate({
                                      description:
                                        'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                    }),
                                  ),
                                  proxyBaseUrl: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The base URL of the target to proxy matching requests to.',
                                    }),
                                  ),
                                  status: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'The HTTP status code to be returned',
                                    }),
                                  ),
                                  statusMessage: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'The HTTP status message to be returned',
                                    }),
                                  ),
                                  transformerParameters: Schema.optionalKey(
                                    Schema.Struct({}).annotate({
                                      description: 'Parameters to apply to response transformers.',
                                    }),
                                  ),
                                  transformers: Schema.optionalKey(
                                    Schema.Array(Schema.String).annotate({
                                      description:
                                        'List of names of transformers to apply to this response.',
                                    }),
                                  ),
                                }),
                              ),
                              scenarioName: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The name of the scenario that this stub mapping is part of',
                                }),
                              ),
                              uuid: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Alias for the id' }),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'id',
                                  'metadata',
                                  'name',
                                  'newScenarioState',
                                  'persistent',
                                  'postServeActions',
                                  'priority',
                                  'request',
                                  'requiredScenarioState',
                                  'response',
                                  'scenarioName',
                                  'uuid',
                                ].includes(key),
                              ),
                            ),
                          ),
                        ),
                      ),
                      meta: Schema.optionalKey(
                        Schema.Struct({
                          total: Schema.Number.check(Schema.isInt()).annotate({
                            jsonSchemaExamples: [4],
                          }),
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['mappings', 'meta'].includes(key)),
                    ),
                  ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            captureHeaders: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.StructWithRest(
                  Schema.Struct({ caseInsensitive: Schema.optionalKey(Schema.Boolean) }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['caseInsensitive'].includes(key)),
                  ),
                ),
              ).annotate({
                description:
                  'Headers from the request to include in the generated stub mappings, mapped to parameter objects. The only parameter available is "caseInsensitive", which defaults to false',
                jsonSchemaExamples: [{ Accept: {}, 'Content-Type': { caseInsensitive: true } }],
              }),
            ),
            extractBodyCriteria: Schema.Struct({
              binarySizeThreshold: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('0')),
              ).annotate({
                description:
                  'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
                jsonSchemaExamples: ['18.2 GB'],
              }),
              textSizeThreshold: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('0')),
              ).annotate({
                description:
                  'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
                jsonSchemaExamples: ['18.2 GB'],
              }),
            }).annotate({
              description:
                'Criteria for extracting response bodies to a separate file instead of including it in the stub mapping',
              jsonSchemaExamples: [[{ binarySizeThreshold: '1 Mb', textSizeThreshold: '2 kb' }]],
            }),
            persist: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
              {
                description: 'Whether to save stub mappings to the file system or just return them',
              },
            ),
            repeatsAsScenarios: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(true)),
            ).annotate({
              description:
                'When true, duplicate requests will be added to a Scenario. When false, duplicates are discarded',
            }),
            requestBodyPattern: Schema.Union([
              Schema.Struct({
                caseInsensitive: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({
                  description:
                    'If equalTo is used, match body use case-insensitive string comparison',
                }),
                ignoreArrayOrder: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(true)),
                ).annotate({
                  description: 'If equalToJson is used, ignore order of array elements',
                }),
                ignoreExtraElements: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(true)),
                ).annotate({
                  description: 'If equalToJson is used, matcher ignores extra elements in objects',
                }),
                matcher: Schema.optionalKey(Schema.Literal('auto')),
              }).annotate({
                description: 'Automatically determine matcher based on content type (the default)',
              }),
              Schema.Struct({
                caseInsensitive: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({ description: 'Match body using case-insensitive string comparison' }),
                matcher: Schema.optionalKey(Schema.Literal('equalTo')),
              }).annotate({ description: 'Always match request bodies using equalTo' }),
              Schema.Struct({
                ignoreArrayOrder: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(true)),
                ).annotate({ description: 'Ignore order of array elements' }),
                ignoreExtraElements: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(true)),
                ).annotate({ description: 'Ignore extra elements in objects' }),
                matcher: Schema.optionalKey(Schema.Literal('equalToJson')),
              }).annotate({ description: 'Always match request bodies using equalToJson' }),
              Schema.Struct({ matcher: Schema.optionalKey(Schema.Literal('equalToXml')) }).annotate(
                { description: 'Always match request bodies using equalToXml' },
              ),
            ]).annotate({
              description: 'Control the request body matcher used in generated stub mappings',
            }),
            transformerParameters: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'List of names of stub mappings transformers to apply to generated stubs',
              }),
            ),
            transformers: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Parameters to pass to stub mapping transformers',
              }),
            ),
          }).fields,
          ...Schema.Struct({
            filters: Schema.optionalKey(
              Schema.Struct({
                ...Schema.Struct({ ids: Schema.optionalKey(Schema.Array(Schema.String)) }).annotate(
                  { description: 'Filter requests for which to create stub mapping' },
                ).fields,
                ...Schema.Struct({
                  basicAuthCredentials: Schema.optionalKey(
                    Schema.Struct({ password: Schema.String, username: Schema.String }).annotate({
                      description: 'Pre-emptive basic auth credentials to match against',
                    }),
                  ),
                  bodyPatterns: Schema.optionalKey(
                    Schema.Array(Schema.Struct({})).annotate({
                      description:
                        'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    }),
                  ),
                  cookies: Schema.optionalKey(
                    Schema.Struct({}).annotate({
                      description:
                        'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    }),
                  ),
                  headers: Schema.optionalKey(
                    Schema.Struct({}).annotate({
                      description:
                        'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    }),
                  ),
                  method: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The HTTP request method e.g. GET' }),
                  ),
                  queryParameters: Schema.optionalKey(
                    Schema.Struct({}).annotate({
                      description:
                        'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    }),
                  ),
                  url: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    }),
                  ),
                  urlPath: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    }),
                  ),
                  urlPathPattern: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    }),
                  ),
                  urlPattern: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    }),
                  ),
                }).annotate({
                  jsonSchemaExamples: [
                    {
                      bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                      headers: { 'Content-Type': { equalTo: 'application/json' } },
                      method: 'POST',
                      url: '/some/thing',
                    },
                  ],
                }).fields,
              }),
            ),
          }).fields,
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            captureHeaders: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.StructWithRest(
                  Schema.Struct({ caseInsensitive: Schema.optionalKey(Schema.Boolean) }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['caseInsensitive'].includes(key)),
                  ),
                ),
              ).annotate({
                description:
                  'Headers from the request to include in the generated stub mappings, mapped to parameter objects. The only parameter available is "caseInsensitive", which defaults to false',
                jsonSchemaExamples: [{ Accept: {}, 'Content-Type': { caseInsensitive: true } }],
              }),
            ),
            extractBodyCriteria: Schema.Struct({
              binarySizeThreshold: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('0')),
              ).annotate({
                description:
                  'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
                jsonSchemaExamples: ['18.2 GB'],
              }),
              textSizeThreshold: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('0')),
              ).annotate({
                description:
                  'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
                jsonSchemaExamples: ['18.2 GB'],
              }),
            }).annotate({
              description:
                'Criteria for extracting response bodies to a separate file instead of including it in the stub mapping',
              jsonSchemaExamples: [[{ binarySizeThreshold: '1 Mb', textSizeThreshold: '2 kb' }]],
            }),
            persist: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
              {
                description: 'Whether to save stub mappings to the file system or just return them',
              },
            ),
            repeatsAsScenarios: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(true)),
            ).annotate({
              description:
                'When true, duplicate requests will be added to a Scenario. When false, duplicates are discarded',
            }),
            requestBodyPattern: Schema.Union([
              Schema.Struct({
                caseInsensitive: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({
                  description:
                    'If equalTo is used, match body use case-insensitive string comparison',
                }),
                ignoreArrayOrder: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(true)),
                ).annotate({
                  description: 'If equalToJson is used, ignore order of array elements',
                }),
                ignoreExtraElements: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(true)),
                ).annotate({
                  description: 'If equalToJson is used, matcher ignores extra elements in objects',
                }),
                matcher: Schema.optionalKey(Schema.Literal('auto')),
              }).annotate({
                description: 'Automatically determine matcher based on content type (the default)',
              }),
              Schema.Struct({
                caseInsensitive: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({ description: 'Match body using case-insensitive string comparison' }),
                matcher: Schema.optionalKey(Schema.Literal('equalTo')),
              }).annotate({ description: 'Always match request bodies using equalTo' }),
              Schema.Struct({
                ignoreArrayOrder: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(true)),
                ).annotate({ description: 'Ignore order of array elements' }),
                ignoreExtraElements: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(true)),
                ).annotate({ description: 'Ignore extra elements in objects' }),
                matcher: Schema.optionalKey(Schema.Literal('equalToJson')),
              }).annotate({ description: 'Always match request bodies using equalToJson' }),
              Schema.Struct({ matcher: Schema.optionalKey(Schema.Literal('equalToXml')) }).annotate(
                { description: 'Always match request bodies using equalToXml' },
              ),
            ]).annotate({
              description: 'Control the request body matcher used in generated stub mappings',
            }),
            transformerParameters: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'List of names of stub mappings transformers to apply to generated stubs',
              }),
            ),
            transformers: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Parameters to pass to stub mapping transformers',
              }),
            ),
          }).fields,
          ...Schema.Struct({
            filters: Schema.optionalKey(
              Schema.Struct({
                basicAuthCredentials: Schema.optionalKey(
                  Schema.Struct({ password: Schema.String, username: Schema.String }).annotate({
                    description: 'Pre-emptive basic auth credentials to match against',
                  }),
                ),
                bodyPatterns: Schema.optionalKey(
                  Schema.Array(Schema.Struct({})).annotate({
                    description:
                      'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                cookies: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                headers: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                method: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The HTTP request method e.g. GET' }),
                ),
                queryParameters: Schema.optionalKey(
                  Schema.Struct({}).annotate({
                    description:
                      'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
                urlPath: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
                urlPathPattern: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
                urlPattern: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                  }),
                ),
              })
                .annotate({
                  jsonSchemaExamples: [
                    {
                      bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                      headers: { 'Content-Type': { equalTo: 'application/json' } },
                      method: 'POST',
                      url: '/some/thing',
                    },
                  ],
                })
                .check(
                  Schema.makeFilter((input) =>
                    Schema.is(
                      Schema.Unknown.annotate({
                        description: 'Filter requests for which to create stub mapping',
                      }),
                    )(input),
                  ),
                ),
            ),
            targetBaseUrl: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Target URL when using the record and playback API',
                jsonSchemaExamples: ['http://example.mocklab.io'],
              }),
            ),
          }).fields,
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Literals(['NeverStarted', 'Recording', 'Stopped']).annotate({
                        jsonSchemaExamples: ['Stopped'],
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      mappings: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              id: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: "This stub mapping's unique identifier",
                                }),
                              ),
                              metadata: Schema.optionalKey(
                                Schema.Struct({}).annotate({
                                  description:
                                    'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                                }),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.annotate({ description: "The stub mapping's name" }),
                              ),
                              newScenarioState: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The new state for the scenario to be updated to after this stub is served.',
                                }),
                              ),
                              persistent: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                                }),
                              ),
                              postServeActions: Schema.optionalKey(
                                Schema.Struct({}).annotate({
                                  description:
                                    'A map of the names of post serve action extensions to trigger and their parameters.',
                                }),
                              ),
                              priority: Schema.optionalKey(
                                Schema.Number.check(
                                  Schema.isInt(),
                                  Schema.isGreaterThanOrEqualTo(1),
                                ).annotate({
                                  description:
                                    "This stub mapping's priority relative to others. 1 is highest.",
                                }),
                              ),
                              request: Schema.optionalKey(
                                Schema.Struct({
                                  basicAuthCredentials: Schema.optionalKey(
                                    Schema.Struct({
                                      password: Schema.String,
                                      username: Schema.String,
                                    }).annotate({
                                      description:
                                        'Pre-emptive basic auth credentials to match against',
                                    }),
                                  ),
                                  bodyPatterns: Schema.optionalKey(
                                    Schema.Array(Schema.Struct({})).annotate({
                                      description:
                                        'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                    }),
                                  ),
                                  cookies: Schema.optionalKey(
                                    Schema.Struct({}).annotate({
                                      description:
                                        'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                    }),
                                  ),
                                  headers: Schema.optionalKey(
                                    Schema.Struct({}).annotate({
                                      description:
                                        'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                    }),
                                  ),
                                  method: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'The HTTP request method e.g. GET',
                                    }),
                                  ),
                                  queryParameters: Schema.optionalKey(
                                    Schema.Struct({}).annotate({
                                      description:
                                        'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                    }),
                                  ),
                                  url: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                    }),
                                  ),
                                  urlPath: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                    }),
                                  ),
                                  urlPathPattern: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                    }),
                                  ),
                                  urlPattern: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                    }),
                                  ),
                                }).annotate({
                                  jsonSchemaExamples: [
                                    {
                                      bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                                      headers: { 'Content-Type': { equalTo: 'application/json' } },
                                      method: 'POST',
                                      url: '/some/thing',
                                    },
                                  ],
                                }),
                              ),
                              requiredScenarioState: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The required state of the scenario in order for this stub to be matched.',
                                }),
                              ),
                              response: Schema.optionalKey(
                                Schema.Struct({
                                  additionalProxyRequestHeaders: Schema.optionalKey(
                                    Schema.Struct({}).annotate({
                                      description:
                                        'Extra request headers to send when proxying to another host.',
                                    }),
                                  ),
                                  base64Body: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                    }),
                                  ),
                                  body: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                    }),
                                  ),
                                  bodyFileName: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                    }),
                                  ),
                                  delayDistribution: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Struct({
                                        median: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()),
                                        ),
                                        sigma: Schema.optionalKey(Schema.Number),
                                        type: Schema.optionalKey(Schema.Literal('lognormal')),
                                      }).annotate({
                                        description:
                                          'Log normal randomly distributed response delay.',
                                      }),
                                      Schema.Struct({
                                        lower: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()),
                                        ),
                                        type: Schema.optionalKey(Schema.Literal('uniform')),
                                        upper: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()),
                                        ),
                                      }).annotate({
                                        description: 'Uniformly distributed random response delay.',
                                      }),
                                    ]).annotate({
                                      description:
                                        'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                                    }),
                                  ),
                                  fault: Schema.optionalKey(
                                    Schema.Literals([
                                      'CONNECTION_RESET_BY_PEER',
                                      'EMPTY_RESPONSE',
                                      'MALFORMED_RESPONSE_CHUNK',
                                      'RANDOM_DATA_THEN_CLOSE',
                                    ]).annotate({
                                      description:
                                        'The fault to apply (instead of a full, valid response).',
                                    }),
                                  ),
                                  fixedDelayMilliseconds: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'Number of milliseconds to delay be before sending the response.',
                                    }),
                                  ),
                                  fromConfiguredStub: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                                    }),
                                  ),
                                  headers: Schema.optionalKey(
                                    Schema.Struct({}).annotate({
                                      description: 'Map of response headers to send',
                                    }),
                                  ),
                                  jsonBody: Schema.optionalKey(
                                    Schema.Struct({}).annotate({
                                      description:
                                        'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                    }),
                                  ),
                                  proxyBaseUrl: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The base URL of the target to proxy matching requests to.',
                                    }),
                                  ),
                                  status: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'The HTTP status code to be returned',
                                    }),
                                  ),
                                  statusMessage: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'The HTTP status message to be returned',
                                    }),
                                  ),
                                  transformerParameters: Schema.optionalKey(
                                    Schema.Struct({}).annotate({
                                      description: 'Parameters to apply to response transformers.',
                                    }),
                                  ),
                                  transformers: Schema.optionalKey(
                                    Schema.Array(Schema.String).annotate({
                                      description:
                                        'List of names of transformers to apply to this response.',
                                    }),
                                  ),
                                }),
                              ),
                              scenarioName: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The name of the scenario that this stub mapping is part of',
                                }),
                              ),
                              uuid: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Alias for the id' }),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'id',
                                  'metadata',
                                  'name',
                                  'newScenarioState',
                                  'persistent',
                                  'postServeActions',
                                  'priority',
                                  'request',
                                  'requiredScenarioState',
                                  'response',
                                  'scenarioName',
                                  'uuid',
                                ].includes(key),
                              ),
                            ),
                          ),
                        ),
                      ),
                      meta: Schema.optionalKey(
                        Schema.Struct({
                          total: Schema.Number.check(Schema.isInt()).annotate({
                            jsonSchemaExamples: [4],
                          }),
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['mappings', 'meta'].includes(key)),
                    ),
                  ),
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
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [4] }),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          basicAuthCredentials: Schema.optionalKey(
            Schema.Struct({ password: Schema.String, username: Schema.String }).annotate({
              description: 'Pre-emptive basic auth credentials to match against',
            }),
          ),
          bodyPatterns: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          cookies: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          headers: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          method: Schema.optionalKey(
            Schema.String.annotate({ description: 'The HTTP request method e.g. GET' }),
          ),
          queryParameters: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
          urlPath: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
          urlPathPattern: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
          urlPattern: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          basicAuthCredentials: Schema.optionalKey(
            Schema.Struct({ password: Schema.String, username: Schema.String }).annotate({
              description: 'Pre-emptive basic auth credentials to match against',
            }),
          ),
          bodyPatterns: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          cookies: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          headers: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          method: Schema.optionalKey(
            Schema.String.annotate({ description: 'The HTTP request method e.g. GET' }),
          ),
          queryParameters: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
          urlPath: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
          urlPathPattern: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
          urlPattern: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          basicAuthCredentials: Schema.optionalKey(
            Schema.Struct({ password: Schema.String, username: Schema.String }).annotate({
              description: 'Pre-emptive basic auth credentials to match against',
            }),
          ),
          bodyPatterns: Schema.optionalKey(
            Schema.Array(Schema.Struct({})).annotate({
              description:
                'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          cookies: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          headers: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          method: Schema.optionalKey(
            Schema.String.annotate({ description: 'The HTTP request method e.g. GET' }),
          ),
          queryParameters: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
          urlPath: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
          urlPathPattern: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
          urlPattern: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            caseInsensitive: Schema.optionalKey(Schema.Boolean),
            equalTo: Schema.Boolean,
          }),
          Schema.Struct({ contains: Schema.String }),
          Schema.Struct({ matches: Schema.String }),
          Schema.Struct({ doesNotMatch: Schema.String }),
          Schema.Struct({ equalToJson: Schema.String }),
          Schema.Struct({
            ignoreArrayOrder: Schema.optionalKey(Schema.Boolean),
            ignoreExtraElements: Schema.optionalKey(Schema.Boolean),
            matchesJsonPath: Schema.String,
          }),
          Schema.Struct({ equalToXml: Schema.String }),
          Schema.Struct({
            matchesXpath: Schema.String,
            namespaces: Schema.optionalKey(Schema.Struct({})),
            valuePattern: Schema.optionalKey(Schema.Struct({})),
          }),
        ]),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    nearMisses: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          absoluteUrl: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The full URL to match against',
                              jsonSchemaExamples: ['http://localhost:56738/received-request/2'],
                            }),
                          ),
                          body: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Body string to match against',
                              jsonSchemaExamples: ['Hello world'],
                            }),
                          ),
                          cookies: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description:
                                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                              jsonSchemaExamples: [{}],
                            }),
                          ),
                          headers: Schema.optionalKey(
                            Schema.Struct({}).annotate({
                              description:
                                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                              jsonSchemaExamples: [
                                {
                                  Connection: 'keep-alive',
                                  Host: 'localhost:56738',
                                  'User-Agent': 'Apache-HttpClient/4.5.1 (Java/1.7.0_51)',
                                },
                              ],
                            }),
                          ),
                          method: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The HTTP request method',
                              jsonSchemaExamples: ['GET'],
                            }),
                          ),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The path and query to match exactly against',
                              jsonSchemaExamples: ['/received-request/2'],
                            }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ requestId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/__admin/requests/:requestId',
    describeRoute({
      responses: { '200': { description: 'Successfully deleted' } },
      summary: 'Delete request by ID',
      tags: ['Requests'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ requestId: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    scenarios: Schema.Array(
                      Schema.Struct({
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The scenario ID',
                            jsonSchemaExamples: ['c8d249ec-d86d-48b1-88a8-a660e6848042'],
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The scenario name',
                            jsonSchemaExamples: ['my_scenario'],
                          }),
                        ),
                        possibleStates: Schema.Array(
                          Schema.String.pipe(
                            Schema.withDecodingDefault(Effect.succeed('Started')),
                          ).annotate({ description: 'All the states this scenario can be in' }),
                        ).annotate({ jsonSchemaExamples: [['Started', 'state_1', 'state_2']] }),
                        state: Schema.String.pipe(
                          Schema.withDecodingDefault(Effect.succeed('Started')),
                        ).annotate({
                          description: 'The current state of this scenario',
                          jsonSchemaExamples: ['state_2'],
                        }),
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
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            median: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            sigma: Schema.optionalKey(Schema.Number),
            type: Schema.optionalKey(Schema.Literal('lognormal')),
          }).annotate({ description: 'Log normal randomly distributed response delay.' }),
          Schema.Struct({
            lower: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            type: Schema.optionalKey(Schema.Literal('uniform')),
            upper: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }).annotate({ description: 'Uniformly distributed random response delay.' }),
        ]).check(
          Schema.makeFilter((input) =>
            Schema.is(
              Schema.Struct({ fixedDelay: Schema.optionalKey(Schema.Number) }).annotate({
                jsonSchemaExamples: [{ fixedDelay: 500 }],
              }),
            )(input),
          ),
        ),
      ),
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
