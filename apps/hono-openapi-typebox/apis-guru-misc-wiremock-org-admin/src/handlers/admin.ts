import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      mappings: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              id: Type.Optional(
                                Type.String({
                                  description: "This stub mapping's unique identifier",
                                }),
                              ),
                              metadata: Type.Optional(
                                Type.Object(
                                  {},
                                  {
                                    description:
                                      'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                                  },
                                ),
                              ),
                              name: Type.Optional(
                                Type.String({ description: "The stub mapping's name" }),
                              ),
                              newScenarioState: Type.Optional(
                                Type.String({
                                  description:
                                    'The new state for the scenario to be updated to after this stub is served.',
                                }),
                              ),
                              persistent: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                                }),
                              ),
                              postServeActions: Type.Optional(
                                Type.Object(
                                  {},
                                  {
                                    description:
                                      'A map of the names of post serve action extensions to trigger and their parameters.',
                                  },
                                ),
                              ),
                              priority: Type.Optional(
                                Type.Integer({
                                  minimum: 1,
                                  description:
                                    "This stub mapping's priority relative to others. 1 is highest.",
                                }),
                              ),
                              request: Type.Optional(
                                Type.Object(
                                  {
                                    basicAuthCredentials: Type.Optional(
                                      Type.Object(
                                        { password: Type.String(), username: Type.String() },
                                        {
                                          description:
                                            'Pre-emptive basic auth credentials to match against',
                                        },
                                      ),
                                    ),
                                    bodyPatterns: Type.Optional(
                                      Type.Array(Type.Object({}), {
                                        description:
                                          'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                      }),
                                    ),
                                    cookies: Type.Optional(
                                      Type.Object(
                                        {},
                                        {
                                          description:
                                            'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                        },
                                      ),
                                    ),
                                    headers: Type.Optional(
                                      Type.Object(
                                        {},
                                        {
                                          description:
                                            'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                        },
                                      ),
                                    ),
                                    method: Type.Optional(
                                      Type.String({
                                        description: 'The HTTP request method e.g. GET',
                                      }),
                                    ),
                                    queryParameters: Type.Optional(
                                      Type.Object(
                                        {},
                                        {
                                          description:
                                            'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                        },
                                      ),
                                    ),
                                    url: Type.Optional(
                                      Type.String({
                                        description:
                                          'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                      }),
                                    ),
                                    urlPath: Type.Optional(
                                      Type.String({
                                        description:
                                          'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                      }),
                                    ),
                                    urlPathPattern: Type.Optional(
                                      Type.String({
                                        description:
                                          'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                      }),
                                    ),
                                    urlPattern: Type.Optional(
                                      Type.String({
                                        description:
                                          'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                      }),
                                    ),
                                  },
                                  {
                                    examples: [
                                      {
                                        bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                                        headers: {
                                          'Content-Type': { equalTo: 'application/json' },
                                        },
                                        method: 'POST',
                                        url: '/some/thing',
                                      },
                                    ],
                                  },
                                ),
                              ),
                              requiredScenarioState: Type.Optional(
                                Type.String({
                                  description:
                                    'The required state of the scenario in order for this stub to be matched.',
                                }),
                              ),
                              response: Type.Optional(
                                Type.Object({
                                  additionalProxyRequestHeaders: Type.Optional(
                                    Type.Object(
                                      {},
                                      {
                                        description:
                                          'Extra request headers to send when proxying to another host.',
                                      },
                                    ),
                                  ),
                                  base64Body: Type.Optional(
                                    Type.String({
                                      description:
                                        'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                    }),
                                  ),
                                  body: Type.Optional(
                                    Type.String({
                                      description:
                                        'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                    }),
                                  ),
                                  bodyFileName: Type.Optional(
                                    Type.String({
                                      description:
                                        'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                    }),
                                  ),
                                  delayDistribution: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.Object(
                                          {
                                            median: Type.Optional(Type.Integer()),
                                            sigma: Type.Optional(Type.Number()),
                                            type: Type.Optional(Type.Literal('lognormal')),
                                          },
                                          {
                                            description:
                                              'Log normal randomly distributed response delay.',
                                          },
                                        ),
                                        Type.Object(
                                          {
                                            lower: Type.Optional(Type.Integer()),
                                            type: Type.Optional(Type.Literal('uniform')),
                                            upper: Type.Optional(Type.Integer()),
                                          },
                                          {
                                            description:
                                              'Uniformly distributed random response delay.',
                                          },
                                        ),
                                      ],
                                      {
                                        description:
                                          'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                                      },
                                    ),
                                  ),
                                  fault: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.Literal('CONNECTION_RESET_BY_PEER'),
                                        Type.Literal('EMPTY_RESPONSE'),
                                        Type.Literal('MALFORMED_RESPONSE_CHUNK'),
                                        Type.Literal('RANDOM_DATA_THEN_CLOSE'),
                                      ],
                                      {
                                        description:
                                          'The fault to apply (instead of a full, valid response).',
                                      },
                                    ),
                                  ),
                                  fixedDelayMilliseconds: Type.Optional(
                                    Type.Integer({
                                      description:
                                        'Number of milliseconds to delay be before sending the response.',
                                    }),
                                  ),
                                  fromConfiguredStub: Type.Optional(
                                    Type.Boolean({
                                      description:
                                        'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                                    }),
                                  ),
                                  headers: Type.Optional(
                                    Type.Object(
                                      {},
                                      { description: 'Map of response headers to send' },
                                    ),
                                  ),
                                  jsonBody: Type.Optional(
                                    Type.Object(
                                      {},
                                      {
                                        description:
                                          'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                      },
                                    ),
                                  ),
                                  proxyBaseUrl: Type.Optional(
                                    Type.String({
                                      description:
                                        'The base URL of the target to proxy matching requests to.',
                                    }),
                                  ),
                                  status: Type.Optional(
                                    Type.Integer({
                                      description: 'The HTTP status code to be returned',
                                    }),
                                  ),
                                  statusMessage: Type.Optional(
                                    Type.String({
                                      description: 'The HTTP status message to be returned',
                                    }),
                                  ),
                                  transformerParameters: Type.Optional(
                                    Type.Object(
                                      {},
                                      {
                                        description:
                                          'Parameters to apply to response transformers.',
                                      },
                                    ),
                                  ),
                                  transformers: Type.Optional(
                                    Type.Array(Type.String(), {
                                      description:
                                        'List of names of transformers to apply to this response.',
                                    }),
                                  ),
                                }),
                              ),
                              scenarioName: Type.Optional(
                                Type.String({
                                  description:
                                    'The name of the scenario that this stub mapping is part of',
                                }),
                              ),
                              uuid: Type.Optional(Type.String({ description: 'Alias for the id' })),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      ),
                      meta: Type.Optional(Type.Object({ total: Type.Integer({ examples: [4] }) })),
                    },
                    { additionalProperties: false },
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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({ description: "This stub mapping's unique identifier" }),
                      ),
                      metadata: Type.Optional(
                        Type.Object(
                          {},
                          {
                            description:
                              'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                          },
                        ),
                      ),
                      name: Type.Optional(Type.String({ description: "The stub mapping's name" })),
                      newScenarioState: Type.Optional(
                        Type.String({
                          description:
                            'The new state for the scenario to be updated to after this stub is served.',
                        }),
                      ),
                      persistent: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                        }),
                      ),
                      postServeActions: Type.Optional(
                        Type.Object(
                          {},
                          {
                            description:
                              'A map of the names of post serve action extensions to trigger and their parameters.',
                          },
                        ),
                      ),
                      priority: Type.Optional(
                        Type.Integer({
                          minimum: 1,
                          description:
                            "This stub mapping's priority relative to others. 1 is highest.",
                        }),
                      ),
                      request: Type.Optional(
                        Type.Object(
                          {
                            basicAuthCredentials: Type.Optional(
                              Type.Object(
                                { password: Type.String(), username: Type.String() },
                                {
                                  description:
                                    'Pre-emptive basic auth credentials to match against',
                                },
                              ),
                            ),
                            bodyPatterns: Type.Optional(
                              Type.Array(Type.Object({}), {
                                description:
                                  'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                              }),
                            ),
                            cookies: Type.Optional(
                              Type.Object(
                                {},
                                {
                                  description:
                                    'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                },
                              ),
                            ),
                            headers: Type.Optional(
                              Type.Object(
                                {},
                                {
                                  description:
                                    'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                },
                              ),
                            ),
                            method: Type.Optional(
                              Type.String({ description: 'The HTTP request method e.g. GET' }),
                            ),
                            queryParameters: Type.Optional(
                              Type.Object(
                                {},
                                {
                                  description:
                                    'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                },
                              ),
                            ),
                            url: Type.Optional(
                              Type.String({
                                description:
                                  'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                              }),
                            ),
                            urlPath: Type.Optional(
                              Type.String({
                                description:
                                  'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                              }),
                            ),
                            urlPathPattern: Type.Optional(
                              Type.String({
                                description:
                                  'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                              }),
                            ),
                            urlPattern: Type.Optional(
                              Type.String({
                                description:
                                  'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                              }),
                            ),
                          },
                          {
                            examples: [
                              {
                                bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                                headers: { 'Content-Type': { equalTo: 'application/json' } },
                                method: 'POST',
                                url: '/some/thing',
                              },
                            ],
                          },
                        ),
                      ),
                      requiredScenarioState: Type.Optional(
                        Type.String({
                          description:
                            'The required state of the scenario in order for this stub to be matched.',
                        }),
                      ),
                      response: Type.Optional(
                        Type.Object({
                          additionalProxyRequestHeaders: Type.Optional(
                            Type.Object(
                              {},
                              {
                                description:
                                  'Extra request headers to send when proxying to another host.',
                              },
                            ),
                          ),
                          base64Body: Type.Optional(
                            Type.String({
                              description:
                                'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                            }),
                          ),
                          body: Type.Optional(
                            Type.String({
                              description:
                                'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                            }),
                          ),
                          bodyFileName: Type.Optional(
                            Type.String({
                              description:
                                'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                            }),
                          ),
                          delayDistribution: Type.Optional(
                            Type.Union(
                              [
                                Type.Object(
                                  {
                                    median: Type.Optional(Type.Integer()),
                                    sigma: Type.Optional(Type.Number()),
                                    type: Type.Optional(Type.Literal('lognormal')),
                                  },
                                  {
                                    description: 'Log normal randomly distributed response delay.',
                                  },
                                ),
                                Type.Object(
                                  {
                                    lower: Type.Optional(Type.Integer()),
                                    type: Type.Optional(Type.Literal('uniform')),
                                    upper: Type.Optional(Type.Integer()),
                                  },
                                  { description: 'Uniformly distributed random response delay.' },
                                ),
                              ],
                              {
                                description:
                                  'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                              },
                            ),
                          ),
                          fault: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('CONNECTION_RESET_BY_PEER'),
                                Type.Literal('EMPTY_RESPONSE'),
                                Type.Literal('MALFORMED_RESPONSE_CHUNK'),
                                Type.Literal('RANDOM_DATA_THEN_CLOSE'),
                              ],
                              {
                                description:
                                  'The fault to apply (instead of a full, valid response).',
                              },
                            ),
                          ),
                          fixedDelayMilliseconds: Type.Optional(
                            Type.Integer({
                              description:
                                'Number of milliseconds to delay be before sending the response.',
                            }),
                          ),
                          fromConfiguredStub: Type.Optional(
                            Type.Boolean({
                              description:
                                'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                            }),
                          ),
                          headers: Type.Optional(
                            Type.Object({}, { description: 'Map of response headers to send' }),
                          ),
                          jsonBody: Type.Optional(
                            Type.Object(
                              {},
                              {
                                description:
                                  'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                              },
                            ),
                          ),
                          proxyBaseUrl: Type.Optional(
                            Type.String({
                              description:
                                'The base URL of the target to proxy matching requests to.',
                            }),
                          ),
                          status: Type.Optional(
                            Type.Integer({ description: 'The HTTP status code to be returned' }),
                          ),
                          statusMessage: Type.Optional(
                            Type.String({ description: 'The HTTP status message to be returned' }),
                          ),
                          transformerParameters: Type.Optional(
                            Type.Object(
                              {},
                              { description: 'Parameters to apply to response transformers.' },
                            ),
                          ),
                          transformers: Type.Optional(
                            Type.Array(Type.String(), {
                              description:
                                'List of names of transformers to apply to this response.',
                            }),
                          ),
                        }),
                      ),
                      scenarioName: Type.Optional(
                        Type.String({
                          description: 'The name of the scenario that this stub mapping is part of',
                        }),
                      ),
                      uuid: Type.Optional(Type.String({ description: 'Alias for the id' })),
                    },
                    { additionalProperties: false },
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
      toStandardSchemaV1(
        Type.Object(
          {
            id: Type.Optional(
              Type.String({ description: "This stub mapping's unique identifier" }),
            ),
            metadata: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                },
              ),
            ),
            name: Type.Optional(Type.String({ description: "The stub mapping's name" })),
            newScenarioState: Type.Optional(
              Type.String({
                description:
                  'The new state for the scenario to be updated to after this stub is served.',
              }),
            ),
            persistent: Type.Optional(
              Type.Boolean({
                description:
                  'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
              }),
            ),
            postServeActions: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'A map of the names of post serve action extensions to trigger and their parameters.',
                },
              ),
            ),
            priority: Type.Optional(
              Type.Integer({
                minimum: 1,
                description: "This stub mapping's priority relative to others. 1 is highest.",
              }),
            ),
            request: Type.Optional(
              Type.Object(
                {
                  basicAuthCredentials: Type.Optional(
                    Type.Object(
                      { password: Type.String(), username: Type.String() },
                      { description: 'Pre-emptive basic auth credentials to match against' },
                    ),
                  ),
                  bodyPatterns: Type.Optional(
                    Type.Array(Type.Object({}), {
                      description:
                        'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    }),
                  ),
                  cookies: Type.Optional(
                    Type.Object(
                      {},
                      {
                        description:
                          'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                      },
                    ),
                  ),
                  headers: Type.Optional(
                    Type.Object(
                      {},
                      {
                        description:
                          'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                      },
                    ),
                  ),
                  method: Type.Optional(
                    Type.String({ description: 'The HTTP request method e.g. GET' }),
                  ),
                  queryParameters: Type.Optional(
                    Type.Object(
                      {},
                      {
                        description:
                          'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                      },
                    ),
                  ),
                  url: Type.Optional(
                    Type.String({
                      description:
                        'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    }),
                  ),
                  urlPath: Type.Optional(
                    Type.String({
                      description:
                        'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    }),
                  ),
                  urlPathPattern: Type.Optional(
                    Type.String({
                      description:
                        'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    }),
                  ),
                  urlPattern: Type.Optional(
                    Type.String({
                      description:
                        'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    }),
                  ),
                },
                {
                  examples: [
                    {
                      bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                      headers: { 'Content-Type': { equalTo: 'application/json' } },
                      method: 'POST',
                      url: '/some/thing',
                    },
                  ],
                },
              ),
            ),
            requiredScenarioState: Type.Optional(
              Type.String({
                description:
                  'The required state of the scenario in order for this stub to be matched.',
              }),
            ),
            response: Type.Optional(
              Type.Object({
                additionalProxyRequestHeaders: Type.Optional(
                  Type.Object(
                    {},
                    { description: 'Extra request headers to send when proxying to another host.' },
                  ),
                ),
                base64Body: Type.Optional(
                  Type.String({
                    description:
                      'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  }),
                ),
                body: Type.Optional(
                  Type.String({
                    description:
                      'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  }),
                ),
                bodyFileName: Type.Optional(
                  Type.String({
                    description:
                      'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  }),
                ),
                delayDistribution: Type.Optional(
                  Type.Union(
                    [
                      Type.Object(
                        {
                          median: Type.Optional(Type.Integer()),
                          sigma: Type.Optional(Type.Number()),
                          type: Type.Optional(Type.Literal('lognormal')),
                        },
                        { description: 'Log normal randomly distributed response delay.' },
                      ),
                      Type.Object(
                        {
                          lower: Type.Optional(Type.Integer()),
                          type: Type.Optional(Type.Literal('uniform')),
                          upper: Type.Optional(Type.Integer()),
                        },
                        { description: 'Uniformly distributed random response delay.' },
                      ),
                    ],
                    {
                      description:
                        'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                    },
                  ),
                ),
                fault: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('CONNECTION_RESET_BY_PEER'),
                      Type.Literal('EMPTY_RESPONSE'),
                      Type.Literal('MALFORMED_RESPONSE_CHUNK'),
                      Type.Literal('RANDOM_DATA_THEN_CLOSE'),
                    ],
                    { description: 'The fault to apply (instead of a full, valid response).' },
                  ),
                ),
                fixedDelayMilliseconds: Type.Optional(
                  Type.Integer({
                    description: 'Number of milliseconds to delay be before sending the response.',
                  }),
                ),
                fromConfiguredStub: Type.Optional(
                  Type.Boolean({
                    description:
                      'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                  }),
                ),
                headers: Type.Optional(
                  Type.Object({}, { description: 'Map of response headers to send' }),
                ),
                jsonBody: Type.Optional(
                  Type.Object(
                    {},
                    {
                      description:
                        'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                    },
                  ),
                ),
                proxyBaseUrl: Type.Optional(
                  Type.String({
                    description: 'The base URL of the target to proxy matching requests to.',
                  }),
                ),
                status: Type.Optional(
                  Type.Integer({ description: 'The HTTP status code to be returned' }),
                ),
                statusMessage: Type.Optional(
                  Type.String({ description: 'The HTTP status message to be returned' }),
                ),
                transformerParameters: Type.Optional(
                  Type.Object({}, { description: 'Parameters to apply to response transformers.' }),
                ),
                transformers: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'List of names of transformers to apply to this response.',
                  }),
                ),
              }),
            ),
            scenarioName: Type.Optional(
              Type.String({
                description: 'The name of the scenario that this stub mapping is part of',
              }),
            ),
            uuid: Type.Optional(Type.String({ description: 'Alias for the id' })),
          },
          { additionalProperties: false },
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      mappings: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              id: Type.Optional(
                                Type.String({
                                  description: "This stub mapping's unique identifier",
                                }),
                              ),
                              metadata: Type.Optional(
                                Type.Object(
                                  {},
                                  {
                                    description:
                                      'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                                  },
                                ),
                              ),
                              name: Type.Optional(
                                Type.String({ description: "The stub mapping's name" }),
                              ),
                              newScenarioState: Type.Optional(
                                Type.String({
                                  description:
                                    'The new state for the scenario to be updated to after this stub is served.',
                                }),
                              ),
                              persistent: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                                }),
                              ),
                              postServeActions: Type.Optional(
                                Type.Object(
                                  {},
                                  {
                                    description:
                                      'A map of the names of post serve action extensions to trigger and their parameters.',
                                  },
                                ),
                              ),
                              priority: Type.Optional(
                                Type.Integer({
                                  minimum: 1,
                                  description:
                                    "This stub mapping's priority relative to others. 1 is highest.",
                                }),
                              ),
                              request: Type.Optional(
                                Type.Object(
                                  {
                                    basicAuthCredentials: Type.Optional(
                                      Type.Object(
                                        { password: Type.String(), username: Type.String() },
                                        {
                                          description:
                                            'Pre-emptive basic auth credentials to match against',
                                        },
                                      ),
                                    ),
                                    bodyPatterns: Type.Optional(
                                      Type.Array(Type.Object({}), {
                                        description:
                                          'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                      }),
                                    ),
                                    cookies: Type.Optional(
                                      Type.Object(
                                        {},
                                        {
                                          description:
                                            'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                        },
                                      ),
                                    ),
                                    headers: Type.Optional(
                                      Type.Object(
                                        {},
                                        {
                                          description:
                                            'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                        },
                                      ),
                                    ),
                                    method: Type.Optional(
                                      Type.String({
                                        description: 'The HTTP request method e.g. GET',
                                      }),
                                    ),
                                    queryParameters: Type.Optional(
                                      Type.Object(
                                        {},
                                        {
                                          description:
                                            'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                        },
                                      ),
                                    ),
                                    url: Type.Optional(
                                      Type.String({
                                        description:
                                          'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                      }),
                                    ),
                                    urlPath: Type.Optional(
                                      Type.String({
                                        description:
                                          'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                      }),
                                    ),
                                    urlPathPattern: Type.Optional(
                                      Type.String({
                                        description:
                                          'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                      }),
                                    ),
                                    urlPattern: Type.Optional(
                                      Type.String({
                                        description:
                                          'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                      }),
                                    ),
                                  },
                                  {
                                    examples: [
                                      {
                                        bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                                        headers: {
                                          'Content-Type': { equalTo: 'application/json' },
                                        },
                                        method: 'POST',
                                        url: '/some/thing',
                                      },
                                    ],
                                  },
                                ),
                              ),
                              requiredScenarioState: Type.Optional(
                                Type.String({
                                  description:
                                    'The required state of the scenario in order for this stub to be matched.',
                                }),
                              ),
                              response: Type.Optional(
                                Type.Object({
                                  additionalProxyRequestHeaders: Type.Optional(
                                    Type.Object(
                                      {},
                                      {
                                        description:
                                          'Extra request headers to send when proxying to another host.',
                                      },
                                    ),
                                  ),
                                  base64Body: Type.Optional(
                                    Type.String({
                                      description:
                                        'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                    }),
                                  ),
                                  body: Type.Optional(
                                    Type.String({
                                      description:
                                        'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                    }),
                                  ),
                                  bodyFileName: Type.Optional(
                                    Type.String({
                                      description:
                                        'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                    }),
                                  ),
                                  delayDistribution: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.Object(
                                          {
                                            median: Type.Optional(Type.Integer()),
                                            sigma: Type.Optional(Type.Number()),
                                            type: Type.Optional(Type.Literal('lognormal')),
                                          },
                                          {
                                            description:
                                              'Log normal randomly distributed response delay.',
                                          },
                                        ),
                                        Type.Object(
                                          {
                                            lower: Type.Optional(Type.Integer()),
                                            type: Type.Optional(Type.Literal('uniform')),
                                            upper: Type.Optional(Type.Integer()),
                                          },
                                          {
                                            description:
                                              'Uniformly distributed random response delay.',
                                          },
                                        ),
                                      ],
                                      {
                                        description:
                                          'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                                      },
                                    ),
                                  ),
                                  fault: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.Literal('CONNECTION_RESET_BY_PEER'),
                                        Type.Literal('EMPTY_RESPONSE'),
                                        Type.Literal('MALFORMED_RESPONSE_CHUNK'),
                                        Type.Literal('RANDOM_DATA_THEN_CLOSE'),
                                      ],
                                      {
                                        description:
                                          'The fault to apply (instead of a full, valid response).',
                                      },
                                    ),
                                  ),
                                  fixedDelayMilliseconds: Type.Optional(
                                    Type.Integer({
                                      description:
                                        'Number of milliseconds to delay be before sending the response.',
                                    }),
                                  ),
                                  fromConfiguredStub: Type.Optional(
                                    Type.Boolean({
                                      description:
                                        'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                                    }),
                                  ),
                                  headers: Type.Optional(
                                    Type.Object(
                                      {},
                                      { description: 'Map of response headers to send' },
                                    ),
                                  ),
                                  jsonBody: Type.Optional(
                                    Type.Object(
                                      {},
                                      {
                                        description:
                                          'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                      },
                                    ),
                                  ),
                                  proxyBaseUrl: Type.Optional(
                                    Type.String({
                                      description:
                                        'The base URL of the target to proxy matching requests to.',
                                    }),
                                  ),
                                  status: Type.Optional(
                                    Type.Integer({
                                      description: 'The HTTP status code to be returned',
                                    }),
                                  ),
                                  statusMessage: Type.Optional(
                                    Type.String({
                                      description: 'The HTTP status message to be returned',
                                    }),
                                  ),
                                  transformerParameters: Type.Optional(
                                    Type.Object(
                                      {},
                                      {
                                        description:
                                          'Parameters to apply to response transformers.',
                                      },
                                    ),
                                  ),
                                  transformers: Type.Optional(
                                    Type.Array(Type.String(), {
                                      description:
                                        'List of names of transformers to apply to this response.',
                                    }),
                                  ),
                                }),
                              ),
                              scenarioName: Type.Optional(
                                Type.String({
                                  description:
                                    'The name of the scenario that this stub mapping is part of',
                                }),
                              ),
                              uuid: Type.Optional(Type.String({ description: 'Alias for the id' })),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      ),
                      meta: Type.Optional(Type.Object({ total: Type.Integer({ examples: [4] }) })),
                    },
                    { additionalProperties: false },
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
      toStandardSchemaV1(
        Type.Union([
          Type.Object({ caseInsensitive: Type.Optional(Type.Boolean()), equalTo: Type.Boolean() }),
          Type.Object({ contains: Type.String() }),
          Type.Object({ matches: Type.String() }),
          Type.Object({ doesNotMatch: Type.String() }),
          Type.Object({ equalToJson: Type.String() }),
          Type.Object({
            ignoreArrayOrder: Type.Optional(Type.Boolean()),
            ignoreExtraElements: Type.Optional(Type.Boolean()),
            matchesJsonPath: Type.String(),
          }),
          Type.Object({ equalToXml: Type.String() }),
          Type.Object({
            matchesXpath: Type.String(),
            namespaces: Type.Optional(Type.Object({})),
            valuePattern: Type.Optional(Type.Object({})),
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
      toStandardSchemaV1(
        Type.Union([
          Type.Object({ caseInsensitive: Type.Optional(Type.Boolean()), equalTo: Type.Boolean() }),
          Type.Object({ contains: Type.String() }),
          Type.Object({ matches: Type.String() }),
          Type.Object({ doesNotMatch: Type.String() }),
          Type.Object({ equalToJson: Type.String() }),
          Type.Object({
            ignoreArrayOrder: Type.Optional(Type.Boolean()),
            ignoreExtraElements: Type.Optional(Type.Boolean()),
            matchesJsonPath: Type.String(),
          }),
          Type.Object({ equalToXml: Type.String() }),
          Type.Object({
            matchesXpath: Type.String(),
            namespaces: Type.Optional(Type.Object({})),
            valuePattern: Type.Optional(Type.Object({})),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({ description: "This stub mapping's unique identifier" }),
                      ),
                      metadata: Type.Optional(
                        Type.Object(
                          {},
                          {
                            description:
                              'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                          },
                        ),
                      ),
                      name: Type.Optional(Type.String({ description: "The stub mapping's name" })),
                      newScenarioState: Type.Optional(
                        Type.String({
                          description:
                            'The new state for the scenario to be updated to after this stub is served.',
                        }),
                      ),
                      persistent: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                        }),
                      ),
                      postServeActions: Type.Optional(
                        Type.Object(
                          {},
                          {
                            description:
                              'A map of the names of post serve action extensions to trigger and their parameters.',
                          },
                        ),
                      ),
                      priority: Type.Optional(
                        Type.Integer({
                          minimum: 1,
                          description:
                            "This stub mapping's priority relative to others. 1 is highest.",
                        }),
                      ),
                      request: Type.Optional(
                        Type.Object(
                          {
                            basicAuthCredentials: Type.Optional(
                              Type.Object(
                                { password: Type.String(), username: Type.String() },
                                {
                                  description:
                                    'Pre-emptive basic auth credentials to match against',
                                },
                              ),
                            ),
                            bodyPatterns: Type.Optional(
                              Type.Array(Type.Object({}), {
                                description:
                                  'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                              }),
                            ),
                            cookies: Type.Optional(
                              Type.Object(
                                {},
                                {
                                  description:
                                    'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                },
                              ),
                            ),
                            headers: Type.Optional(
                              Type.Object(
                                {},
                                {
                                  description:
                                    'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                },
                              ),
                            ),
                            method: Type.Optional(
                              Type.String({ description: 'The HTTP request method e.g. GET' }),
                            ),
                            queryParameters: Type.Optional(
                              Type.Object(
                                {},
                                {
                                  description:
                                    'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                },
                              ),
                            ),
                            url: Type.Optional(
                              Type.String({
                                description:
                                  'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                              }),
                            ),
                            urlPath: Type.Optional(
                              Type.String({
                                description:
                                  'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                              }),
                            ),
                            urlPathPattern: Type.Optional(
                              Type.String({
                                description:
                                  'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                              }),
                            ),
                            urlPattern: Type.Optional(
                              Type.String({
                                description:
                                  'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                              }),
                            ),
                          },
                          {
                            examples: [
                              {
                                bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                                headers: { 'Content-Type': { equalTo: 'application/json' } },
                                method: 'POST',
                                url: '/some/thing',
                              },
                            ],
                          },
                        ),
                      ),
                      requiredScenarioState: Type.Optional(
                        Type.String({
                          description:
                            'The required state of the scenario in order for this stub to be matched.',
                        }),
                      ),
                      response: Type.Optional(
                        Type.Object({
                          additionalProxyRequestHeaders: Type.Optional(
                            Type.Object(
                              {},
                              {
                                description:
                                  'Extra request headers to send when proxying to another host.',
                              },
                            ),
                          ),
                          base64Body: Type.Optional(
                            Type.String({
                              description:
                                'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                            }),
                          ),
                          body: Type.Optional(
                            Type.String({
                              description:
                                'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                            }),
                          ),
                          bodyFileName: Type.Optional(
                            Type.String({
                              description:
                                'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                            }),
                          ),
                          delayDistribution: Type.Optional(
                            Type.Union(
                              [
                                Type.Object(
                                  {
                                    median: Type.Optional(Type.Integer()),
                                    sigma: Type.Optional(Type.Number()),
                                    type: Type.Optional(Type.Literal('lognormal')),
                                  },
                                  {
                                    description: 'Log normal randomly distributed response delay.',
                                  },
                                ),
                                Type.Object(
                                  {
                                    lower: Type.Optional(Type.Integer()),
                                    type: Type.Optional(Type.Literal('uniform')),
                                    upper: Type.Optional(Type.Integer()),
                                  },
                                  { description: 'Uniformly distributed random response delay.' },
                                ),
                              ],
                              {
                                description:
                                  'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                              },
                            ),
                          ),
                          fault: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('CONNECTION_RESET_BY_PEER'),
                                Type.Literal('EMPTY_RESPONSE'),
                                Type.Literal('MALFORMED_RESPONSE_CHUNK'),
                                Type.Literal('RANDOM_DATA_THEN_CLOSE'),
                              ],
                              {
                                description:
                                  'The fault to apply (instead of a full, valid response).',
                              },
                            ),
                          ),
                          fixedDelayMilliseconds: Type.Optional(
                            Type.Integer({
                              description:
                                'Number of milliseconds to delay be before sending the response.',
                            }),
                          ),
                          fromConfiguredStub: Type.Optional(
                            Type.Boolean({
                              description:
                                'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                            }),
                          ),
                          headers: Type.Optional(
                            Type.Object({}, { description: 'Map of response headers to send' }),
                          ),
                          jsonBody: Type.Optional(
                            Type.Object(
                              {},
                              {
                                description:
                                  'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                              },
                            ),
                          ),
                          proxyBaseUrl: Type.Optional(
                            Type.String({
                              description:
                                'The base URL of the target to proxy matching requests to.',
                            }),
                          ),
                          status: Type.Optional(
                            Type.Integer({ description: 'The HTTP status code to be returned' }),
                          ),
                          statusMessage: Type.Optional(
                            Type.String({ description: 'The HTTP status message to be returned' }),
                          ),
                          transformerParameters: Type.Optional(
                            Type.Object(
                              {},
                              { description: 'Parameters to apply to response transformers.' },
                            ),
                          ),
                          transformers: Type.Optional(
                            Type.Array(Type.String(), {
                              description:
                                'List of names of transformers to apply to this response.',
                            }),
                          ),
                        }),
                      ),
                      scenarioName: Type.Optional(
                        Type.String({
                          description: 'The name of the scenario that this stub mapping is part of',
                        }),
                      ),
                      uuid: Type.Optional(Type.String({ description: 'Alias for the id' })),
                    },
                    { additionalProperties: false },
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
    validator('param', toStandardSchemaV1(Type.Object({ stubMappingId: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({ description: "This stub mapping's unique identifier" }),
                      ),
                      metadata: Type.Optional(
                        Type.Object(
                          {},
                          {
                            description:
                              'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                          },
                        ),
                      ),
                      name: Type.Optional(Type.String({ description: "The stub mapping's name" })),
                      newScenarioState: Type.Optional(
                        Type.String({
                          description:
                            'The new state for the scenario to be updated to after this stub is served.',
                        }),
                      ),
                      persistent: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                        }),
                      ),
                      postServeActions: Type.Optional(
                        Type.Object(
                          {},
                          {
                            description:
                              'A map of the names of post serve action extensions to trigger and their parameters.',
                          },
                        ),
                      ),
                      priority: Type.Optional(
                        Type.Integer({
                          minimum: 1,
                          description:
                            "This stub mapping's priority relative to others. 1 is highest.",
                        }),
                      ),
                      request: Type.Optional(
                        Type.Object(
                          {
                            basicAuthCredentials: Type.Optional(
                              Type.Object(
                                { password: Type.String(), username: Type.String() },
                                {
                                  description:
                                    'Pre-emptive basic auth credentials to match against',
                                },
                              ),
                            ),
                            bodyPatterns: Type.Optional(
                              Type.Array(Type.Object({}), {
                                description:
                                  'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                              }),
                            ),
                            cookies: Type.Optional(
                              Type.Object(
                                {},
                                {
                                  description:
                                    'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                },
                              ),
                            ),
                            headers: Type.Optional(
                              Type.Object(
                                {},
                                {
                                  description:
                                    'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                },
                              ),
                            ),
                            method: Type.Optional(
                              Type.String({ description: 'The HTTP request method e.g. GET' }),
                            ),
                            queryParameters: Type.Optional(
                              Type.Object(
                                {},
                                {
                                  description:
                                    'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                },
                              ),
                            ),
                            url: Type.Optional(
                              Type.String({
                                description:
                                  'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                              }),
                            ),
                            urlPath: Type.Optional(
                              Type.String({
                                description:
                                  'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                              }),
                            ),
                            urlPathPattern: Type.Optional(
                              Type.String({
                                description:
                                  'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                              }),
                            ),
                            urlPattern: Type.Optional(
                              Type.String({
                                description:
                                  'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                              }),
                            ),
                          },
                          {
                            examples: [
                              {
                                bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                                headers: { 'Content-Type': { equalTo: 'application/json' } },
                                method: 'POST',
                                url: '/some/thing',
                              },
                            ],
                          },
                        ),
                      ),
                      requiredScenarioState: Type.Optional(
                        Type.String({
                          description:
                            'The required state of the scenario in order for this stub to be matched.',
                        }),
                      ),
                      response: Type.Optional(
                        Type.Object({
                          additionalProxyRequestHeaders: Type.Optional(
                            Type.Object(
                              {},
                              {
                                description:
                                  'Extra request headers to send when proxying to another host.',
                              },
                            ),
                          ),
                          base64Body: Type.Optional(
                            Type.String({
                              description:
                                'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                            }),
                          ),
                          body: Type.Optional(
                            Type.String({
                              description:
                                'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                            }),
                          ),
                          bodyFileName: Type.Optional(
                            Type.String({
                              description:
                                'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                            }),
                          ),
                          delayDistribution: Type.Optional(
                            Type.Union(
                              [
                                Type.Object(
                                  {
                                    median: Type.Optional(Type.Integer()),
                                    sigma: Type.Optional(Type.Number()),
                                    type: Type.Optional(Type.Literal('lognormal')),
                                  },
                                  {
                                    description: 'Log normal randomly distributed response delay.',
                                  },
                                ),
                                Type.Object(
                                  {
                                    lower: Type.Optional(Type.Integer()),
                                    type: Type.Optional(Type.Literal('uniform')),
                                    upper: Type.Optional(Type.Integer()),
                                  },
                                  { description: 'Uniformly distributed random response delay.' },
                                ),
                              ],
                              {
                                description:
                                  'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                              },
                            ),
                          ),
                          fault: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('CONNECTION_RESET_BY_PEER'),
                                Type.Literal('EMPTY_RESPONSE'),
                                Type.Literal('MALFORMED_RESPONSE_CHUNK'),
                                Type.Literal('RANDOM_DATA_THEN_CLOSE'),
                              ],
                              {
                                description:
                                  'The fault to apply (instead of a full, valid response).',
                              },
                            ),
                          ),
                          fixedDelayMilliseconds: Type.Optional(
                            Type.Integer({
                              description:
                                'Number of milliseconds to delay be before sending the response.',
                            }),
                          ),
                          fromConfiguredStub: Type.Optional(
                            Type.Boolean({
                              description:
                                'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                            }),
                          ),
                          headers: Type.Optional(
                            Type.Object({}, { description: 'Map of response headers to send' }),
                          ),
                          jsonBody: Type.Optional(
                            Type.Object(
                              {},
                              {
                                description:
                                  'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                              },
                            ),
                          ),
                          proxyBaseUrl: Type.Optional(
                            Type.String({
                              description:
                                'The base URL of the target to proxy matching requests to.',
                            }),
                          ),
                          status: Type.Optional(
                            Type.Integer({ description: 'The HTTP status code to be returned' }),
                          ),
                          statusMessage: Type.Optional(
                            Type.String({ description: 'The HTTP status message to be returned' }),
                          ),
                          transformerParameters: Type.Optional(
                            Type.Object(
                              {},
                              { description: 'Parameters to apply to response transformers.' },
                            ),
                          ),
                          transformers: Type.Optional(
                            Type.Array(Type.String(), {
                              description:
                                'List of names of transformers to apply to this response.',
                            }),
                          ),
                        }),
                      ),
                      scenarioName: Type.Optional(
                        Type.String({
                          description: 'The name of the scenario that this stub mapping is part of',
                        }),
                      ),
                      uuid: Type.Optional(Type.String({ description: 'Alias for the id' })),
                    },
                    { additionalProperties: false },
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
    validator('param', toStandardSchemaV1(Type.Object({ stubMappingId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            id: Type.Optional(
              Type.String({ description: "This stub mapping's unique identifier" }),
            ),
            metadata: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                },
              ),
            ),
            name: Type.Optional(Type.String({ description: "The stub mapping's name" })),
            newScenarioState: Type.Optional(
              Type.String({
                description:
                  'The new state for the scenario to be updated to after this stub is served.',
              }),
            ),
            persistent: Type.Optional(
              Type.Boolean({
                description:
                  'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
              }),
            ),
            postServeActions: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'A map of the names of post serve action extensions to trigger and their parameters.',
                },
              ),
            ),
            priority: Type.Optional(
              Type.Integer({
                minimum: 1,
                description: "This stub mapping's priority relative to others. 1 is highest.",
              }),
            ),
            request: Type.Optional(
              Type.Object(
                {
                  basicAuthCredentials: Type.Optional(
                    Type.Object(
                      { password: Type.String(), username: Type.String() },
                      { description: 'Pre-emptive basic auth credentials to match against' },
                    ),
                  ),
                  bodyPatterns: Type.Optional(
                    Type.Array(Type.Object({}), {
                      description:
                        'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    }),
                  ),
                  cookies: Type.Optional(
                    Type.Object(
                      {},
                      {
                        description:
                          'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                      },
                    ),
                  ),
                  headers: Type.Optional(
                    Type.Object(
                      {},
                      {
                        description:
                          'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                      },
                    ),
                  ),
                  method: Type.Optional(
                    Type.String({ description: 'The HTTP request method e.g. GET' }),
                  ),
                  queryParameters: Type.Optional(
                    Type.Object(
                      {},
                      {
                        description:
                          'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                      },
                    ),
                  ),
                  url: Type.Optional(
                    Type.String({
                      description:
                        'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    }),
                  ),
                  urlPath: Type.Optional(
                    Type.String({
                      description:
                        'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    }),
                  ),
                  urlPathPattern: Type.Optional(
                    Type.String({
                      description:
                        'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    }),
                  ),
                  urlPattern: Type.Optional(
                    Type.String({
                      description:
                        'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    }),
                  ),
                },
                {
                  examples: [
                    {
                      bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                      headers: { 'Content-Type': { equalTo: 'application/json' } },
                      method: 'POST',
                      url: '/some/thing',
                    },
                  ],
                },
              ),
            ),
            requiredScenarioState: Type.Optional(
              Type.String({
                description:
                  'The required state of the scenario in order for this stub to be matched.',
              }),
            ),
            response: Type.Optional(
              Type.Object({
                additionalProxyRequestHeaders: Type.Optional(
                  Type.Object(
                    {},
                    { description: 'Extra request headers to send when proxying to another host.' },
                  ),
                ),
                base64Body: Type.Optional(
                  Type.String({
                    description:
                      'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  }),
                ),
                body: Type.Optional(
                  Type.String({
                    description:
                      'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  }),
                ),
                bodyFileName: Type.Optional(
                  Type.String({
                    description:
                      'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                  }),
                ),
                delayDistribution: Type.Optional(
                  Type.Union(
                    [
                      Type.Object(
                        {
                          median: Type.Optional(Type.Integer()),
                          sigma: Type.Optional(Type.Number()),
                          type: Type.Optional(Type.Literal('lognormal')),
                        },
                        { description: 'Log normal randomly distributed response delay.' },
                      ),
                      Type.Object(
                        {
                          lower: Type.Optional(Type.Integer()),
                          type: Type.Optional(Type.Literal('uniform')),
                          upper: Type.Optional(Type.Integer()),
                        },
                        { description: 'Uniformly distributed random response delay.' },
                      ),
                    ],
                    {
                      description:
                        'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                    },
                  ),
                ),
                fault: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('CONNECTION_RESET_BY_PEER'),
                      Type.Literal('EMPTY_RESPONSE'),
                      Type.Literal('MALFORMED_RESPONSE_CHUNK'),
                      Type.Literal('RANDOM_DATA_THEN_CLOSE'),
                    ],
                    { description: 'The fault to apply (instead of a full, valid response).' },
                  ),
                ),
                fixedDelayMilliseconds: Type.Optional(
                  Type.Integer({
                    description: 'Number of milliseconds to delay be before sending the response.',
                  }),
                ),
                fromConfiguredStub: Type.Optional(
                  Type.Boolean({
                    description:
                      'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                  }),
                ),
                headers: Type.Optional(
                  Type.Object({}, { description: 'Map of response headers to send' }),
                ),
                jsonBody: Type.Optional(
                  Type.Object(
                    {},
                    {
                      description:
                        'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                    },
                  ),
                ),
                proxyBaseUrl: Type.Optional(
                  Type.String({
                    description: 'The base URL of the target to proxy matching requests to.',
                  }),
                ),
                status: Type.Optional(
                  Type.Integer({ description: 'The HTTP status code to be returned' }),
                ),
                statusMessage: Type.Optional(
                  Type.String({ description: 'The HTTP status message to be returned' }),
                ),
                transformerParameters: Type.Optional(
                  Type.Object({}, { description: 'Parameters to apply to response transformers.' }),
                ),
                transformers: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'List of names of transformers to apply to this response.',
                  }),
                ),
              }),
            ),
            scenarioName: Type.Optional(
              Type.String({
                description: 'The name of the scenario that this stub mapping is part of',
              }),
            ),
            uuid: Type.Optional(Type.String({ description: 'Alias for the id' })),
          },
          { additionalProperties: false },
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
    validator('param', toStandardSchemaV1(Type.Object({ stubMappingId: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    nearMisses: Type.Optional(
                      Type.Array(
                        Type.Object({
                          absoluteUrl: Type.Optional(
                            Type.String({
                              description: 'The full URL to match against',
                              examples: ['http://localhost:56738/received-request/2'],
                            }),
                          ),
                          body: Type.Optional(
                            Type.String({
                              description: 'Body string to match against',
                              examples: ['Hello world'],
                            }),
                          ),
                          cookies: Type.Optional(
                            Type.Object(
                              {},
                              {
                                description:
                                  'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                examples: [{}],
                              },
                            ),
                          ),
                          headers: Type.Optional(
                            Type.Object(
                              {},
                              {
                                description:
                                  'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                examples: [
                                  {
                                    Connection: 'keep-alive',
                                    Host: 'localhost:56738',
                                    'User-Agent': 'Apache-HttpClient/4.5.1 (Java/1.7.0_51)',
                                  },
                                ],
                              },
                            ),
                          ),
                          method: Type.Optional(
                            Type.String({
                              description: 'The HTTP request method',
                              examples: ['GET'],
                            }),
                          ),
                          url: Type.Optional(
                            Type.String({
                              description: 'The path and query to match exactly against',
                              examples: ['/received-request/2'],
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
      toStandardSchemaV1(
        Type.Object({
          absoluteUrl: Type.Optional(
            Type.String({
              description: 'The full URL to match against',
              examples: ['http://localhost:56738/received-request/2'],
            }),
          ),
          body: Type.Optional(
            Type.String({ description: 'Body string to match against', examples: ['Hello world'] }),
          ),
          cookies: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                examples: [{}],
              },
            ),
          ),
          headers: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                examples: [
                  {
                    Connection: 'keep-alive',
                    Host: 'localhost:56738',
                    'User-Agent': 'Apache-HttpClient/4.5.1 (Java/1.7.0_51)',
                  },
                ],
              },
            ),
          ),
          method: Type.Optional(
            Type.String({ description: 'The HTTP request method', examples: ['GET'] }),
          ),
          url: Type.Optional(
            Type.String({
              description: 'The path and query to match exactly against',
              examples: ['/received-request/2'],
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
                toStandardSchemaV1(
                  Type.Object({
                    nearMisses: Type.Optional(
                      Type.Array(
                        Type.Object({
                          absoluteUrl: Type.Optional(
                            Type.String({
                              description: 'The full URL to match against',
                              examples: ['http://localhost:56738/received-request/2'],
                            }),
                          ),
                          body: Type.Optional(
                            Type.String({
                              description: 'Body string to match against',
                              examples: ['Hello world'],
                            }),
                          ),
                          cookies: Type.Optional(
                            Type.Object(
                              {},
                              {
                                description:
                                  'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                examples: [{}],
                              },
                            ),
                          ),
                          headers: Type.Optional(
                            Type.Object(
                              {},
                              {
                                description:
                                  'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                examples: [
                                  {
                                    Connection: 'keep-alive',
                                    Host: 'localhost:56738',
                                    'User-Agent': 'Apache-HttpClient/4.5.1 (Java/1.7.0_51)',
                                  },
                                ],
                              },
                            ),
                          ),
                          method: Type.Optional(
                            Type.String({
                              description: 'The HTTP request method',
                              examples: ['GET'],
                            }),
                          ),
                          url: Type.Optional(
                            Type.String({
                              description: 'The path and query to match exactly against',
                              examples: ['/received-request/2'],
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
      toStandardSchemaV1(
        Type.Object(
          {
            basicAuthCredentials: Type.Optional(
              Type.Object(
                { password: Type.String(), username: Type.String() },
                { description: 'Pre-emptive basic auth credentials to match against' },
              ),
            ),
            bodyPatterns: Type.Optional(
              Type.Array(Type.Object({}), {
                description:
                  'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              }),
            ),
            cookies: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                },
              ),
            ),
            headers: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                },
              ),
            ),
            method: Type.Optional(Type.String({ description: 'The HTTP request method e.g. GET' })),
            queryParameters: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                },
              ),
            ),
            url: Type.Optional(
              Type.String({
                description:
                  'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              }),
            ),
            urlPath: Type.Optional(
              Type.String({
                description:
                  'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              }),
            ),
            urlPathPattern: Type.Optional(
              Type.String({
                description:
                  'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              }),
            ),
            urlPattern: Type.Optional(
              Type.String({
                description:
                  'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              }),
            ),
          },
          {
            examples: [
              {
                bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                headers: { 'Content-Type': { equalTo: 'application/json' } },
                method: 'POST',
                url: '/some/thing',
              },
            ],
          },
        ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      mappings: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              id: Type.Optional(
                                Type.String({
                                  description: "This stub mapping's unique identifier",
                                }),
                              ),
                              metadata: Type.Optional(
                                Type.Object(
                                  {},
                                  {
                                    description:
                                      'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                                  },
                                ),
                              ),
                              name: Type.Optional(
                                Type.String({ description: "The stub mapping's name" }),
                              ),
                              newScenarioState: Type.Optional(
                                Type.String({
                                  description:
                                    'The new state for the scenario to be updated to after this stub is served.',
                                }),
                              ),
                              persistent: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                                }),
                              ),
                              postServeActions: Type.Optional(
                                Type.Object(
                                  {},
                                  {
                                    description:
                                      'A map of the names of post serve action extensions to trigger and their parameters.',
                                  },
                                ),
                              ),
                              priority: Type.Optional(
                                Type.Integer({
                                  minimum: 1,
                                  description:
                                    "This stub mapping's priority relative to others. 1 is highest.",
                                }),
                              ),
                              request: Type.Optional(
                                Type.Object(
                                  {
                                    basicAuthCredentials: Type.Optional(
                                      Type.Object(
                                        { password: Type.String(), username: Type.String() },
                                        {
                                          description:
                                            'Pre-emptive basic auth credentials to match against',
                                        },
                                      ),
                                    ),
                                    bodyPatterns: Type.Optional(
                                      Type.Array(Type.Object({}), {
                                        description:
                                          'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                      }),
                                    ),
                                    cookies: Type.Optional(
                                      Type.Object(
                                        {},
                                        {
                                          description:
                                            'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                        },
                                      ),
                                    ),
                                    headers: Type.Optional(
                                      Type.Object(
                                        {},
                                        {
                                          description:
                                            'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                        },
                                      ),
                                    ),
                                    method: Type.Optional(
                                      Type.String({
                                        description: 'The HTTP request method e.g. GET',
                                      }),
                                    ),
                                    queryParameters: Type.Optional(
                                      Type.Object(
                                        {},
                                        {
                                          description:
                                            'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                        },
                                      ),
                                    ),
                                    url: Type.Optional(
                                      Type.String({
                                        description:
                                          'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                      }),
                                    ),
                                    urlPath: Type.Optional(
                                      Type.String({
                                        description:
                                          'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                      }),
                                    ),
                                    urlPathPattern: Type.Optional(
                                      Type.String({
                                        description:
                                          'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                      }),
                                    ),
                                    urlPattern: Type.Optional(
                                      Type.String({
                                        description:
                                          'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                      }),
                                    ),
                                  },
                                  {
                                    examples: [
                                      {
                                        bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                                        headers: {
                                          'Content-Type': { equalTo: 'application/json' },
                                        },
                                        method: 'POST',
                                        url: '/some/thing',
                                      },
                                    ],
                                  },
                                ),
                              ),
                              requiredScenarioState: Type.Optional(
                                Type.String({
                                  description:
                                    'The required state of the scenario in order for this stub to be matched.',
                                }),
                              ),
                              response: Type.Optional(
                                Type.Object({
                                  additionalProxyRequestHeaders: Type.Optional(
                                    Type.Object(
                                      {},
                                      {
                                        description:
                                          'Extra request headers to send when proxying to another host.',
                                      },
                                    ),
                                  ),
                                  base64Body: Type.Optional(
                                    Type.String({
                                      description:
                                        'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                    }),
                                  ),
                                  body: Type.Optional(
                                    Type.String({
                                      description:
                                        'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                    }),
                                  ),
                                  bodyFileName: Type.Optional(
                                    Type.String({
                                      description:
                                        'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                    }),
                                  ),
                                  delayDistribution: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.Object(
                                          {
                                            median: Type.Optional(Type.Integer()),
                                            sigma: Type.Optional(Type.Number()),
                                            type: Type.Optional(Type.Literal('lognormal')),
                                          },
                                          {
                                            description:
                                              'Log normal randomly distributed response delay.',
                                          },
                                        ),
                                        Type.Object(
                                          {
                                            lower: Type.Optional(Type.Integer()),
                                            type: Type.Optional(Type.Literal('uniform')),
                                            upper: Type.Optional(Type.Integer()),
                                          },
                                          {
                                            description:
                                              'Uniformly distributed random response delay.',
                                          },
                                        ),
                                      ],
                                      {
                                        description:
                                          'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                                      },
                                    ),
                                  ),
                                  fault: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.Literal('CONNECTION_RESET_BY_PEER'),
                                        Type.Literal('EMPTY_RESPONSE'),
                                        Type.Literal('MALFORMED_RESPONSE_CHUNK'),
                                        Type.Literal('RANDOM_DATA_THEN_CLOSE'),
                                      ],
                                      {
                                        description:
                                          'The fault to apply (instead of a full, valid response).',
                                      },
                                    ),
                                  ),
                                  fixedDelayMilliseconds: Type.Optional(
                                    Type.Integer({
                                      description:
                                        'Number of milliseconds to delay be before sending the response.',
                                    }),
                                  ),
                                  fromConfiguredStub: Type.Optional(
                                    Type.Boolean({
                                      description:
                                        'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                                    }),
                                  ),
                                  headers: Type.Optional(
                                    Type.Object(
                                      {},
                                      { description: 'Map of response headers to send' },
                                    ),
                                  ),
                                  jsonBody: Type.Optional(
                                    Type.Object(
                                      {},
                                      {
                                        description:
                                          'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                      },
                                    ),
                                  ),
                                  proxyBaseUrl: Type.Optional(
                                    Type.String({
                                      description:
                                        'The base URL of the target to proxy matching requests to.',
                                    }),
                                  ),
                                  status: Type.Optional(
                                    Type.Integer({
                                      description: 'The HTTP status code to be returned',
                                    }),
                                  ),
                                  statusMessage: Type.Optional(
                                    Type.String({
                                      description: 'The HTTP status message to be returned',
                                    }),
                                  ),
                                  transformerParameters: Type.Optional(
                                    Type.Object(
                                      {},
                                      {
                                        description:
                                          'Parameters to apply to response transformers.',
                                      },
                                    ),
                                  ),
                                  transformers: Type.Optional(
                                    Type.Array(Type.String(), {
                                      description:
                                        'List of names of transformers to apply to this response.',
                                    }),
                                  ),
                                }),
                              ),
                              scenarioName: Type.Optional(
                                Type.String({
                                  description:
                                    'The name of the scenario that this stub mapping is part of',
                                }),
                              ),
                              uuid: Type.Optional(Type.String({ description: 'Alias for the id' })),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      ),
                      meta: Type.Optional(Type.Object({ total: Type.Integer({ examples: [4] }) })),
                    },
                    { additionalProperties: false },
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
      toStandardSchemaV1(
        Type.Intersect([
          Type.Object({
            captureHeaders: Type.Optional(
              Type.Record(
                Type.String(),
                Type.Object(
                  { caseInsensitive: Type.Optional(Type.Boolean()) },
                  { additionalProperties: false },
                ),
                {
                  description:
                    'Headers from the request to include in the generated stub mappings, mapped to parameter objects. The only parameter available is "caseInsensitive", which defaults to false',
                  examples: [{ Accept: {}, 'Content-Type': { caseInsensitive: true } }],
                },
              ),
            ),
            extractBodyCriteria: Type.Optional(
              Type.Object(
                {
                  binarySizeThreshold: Type.Optional(
                    Type.String({
                      description:
                        'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
                      examples: ['18.2 GB'],
                      default: '0',
                    }),
                  ),
                  textSizeThreshold: Type.Optional(
                    Type.String({
                      description:
                        'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
                      examples: ['18.2 GB'],
                      default: '0',
                    }),
                  ),
                },
                {
                  description:
                    'Criteria for extracting response bodies to a separate file instead of including it in the stub mapping',
                  examples: [[{ binarySizeThreshold: '1 Mb', textSizeThreshold: '2 kb' }]],
                },
              ),
            ),
            persist: Type.Optional(
              Type.Boolean({
                description: 'Whether to save stub mappings to the file system or just return them',
                default: true,
              }),
            ),
            repeatsAsScenarios: Type.Optional(
              Type.Boolean({
                description:
                  'When true, duplicate requests will be added to a Scenario. When false, duplicates are discarded',
                default: true,
              }),
            ),
            requestBodyPattern: Type.Optional(
              Type.Union(
                [
                  Type.Object(
                    {
                      caseInsensitive: Type.Optional(
                        Type.Boolean({
                          description:
                            'If equalTo is used, match body use case-insensitive string comparison',
                          default: false,
                        }),
                      ),
                      ignoreArrayOrder: Type.Optional(
                        Type.Boolean({
                          description: 'If equalToJson is used, ignore order of array elements',
                          default: true,
                        }),
                      ),
                      ignoreExtraElements: Type.Optional(
                        Type.Boolean({
                          description:
                            'If equalToJson is used, matcher ignores extra elements in objects',
                          default: true,
                        }),
                      ),
                      matcher: Type.Optional(Type.Literal('auto')),
                    },
                    {
                      description:
                        'Automatically determine matcher based on content type (the default)',
                    },
                  ),
                  Type.Object(
                    {
                      caseInsensitive: Type.Optional(
                        Type.Boolean({
                          description: 'Match body using case-insensitive string comparison',
                          default: false,
                        }),
                      ),
                      matcher: Type.Optional(Type.Literal('equalTo')),
                    },
                    { description: 'Always match request bodies using equalTo' },
                  ),
                  Type.Object(
                    {
                      ignoreArrayOrder: Type.Optional(
                        Type.Boolean({
                          description: 'Ignore order of array elements',
                          default: true,
                        }),
                      ),
                      ignoreExtraElements: Type.Optional(
                        Type.Boolean({
                          description: 'Ignore extra elements in objects',
                          default: true,
                        }),
                      ),
                      matcher: Type.Optional(Type.Literal('equalToJson')),
                    },
                    { description: 'Always match request bodies using equalToJson' },
                  ),
                  Type.Object(
                    { matcher: Type.Optional(Type.Literal('equalToXml')) },
                    { description: 'Always match request bodies using equalToXml' },
                  ),
                ],
                { description: 'Control the request body matcher used in generated stub mappings' },
              ),
            ),
            transformerParameters: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'List of names of stub mappings transformers to apply to generated stubs',
                },
              ),
            ),
            transformers: Type.Optional(
              Type.Array(Type.String(), {
                description: 'Parameters to pass to stub mapping transformers',
              }),
            ),
          }),
          Type.Object({
            filters: Type.Optional(
              Type.Intersect([
                Type.Object(
                  { ids: Type.Optional(Type.Array(Type.String())) },
                  { description: 'Filter requests for which to create stub mapping' },
                ),
                Type.Object(
                  {
                    basicAuthCredentials: Type.Optional(
                      Type.Object(
                        { password: Type.String(), username: Type.String() },
                        { description: 'Pre-emptive basic auth credentials to match against' },
                      ),
                    ),
                    bodyPatterns: Type.Optional(
                      Type.Array(Type.Object({}), {
                        description:
                          'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                      }),
                    ),
                    cookies: Type.Optional(
                      Type.Object(
                        {},
                        {
                          description:
                            'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                        },
                      ),
                    ),
                    headers: Type.Optional(
                      Type.Object(
                        {},
                        {
                          description:
                            'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                        },
                      ),
                    ),
                    method: Type.Optional(
                      Type.String({ description: 'The HTTP request method e.g. GET' }),
                    ),
                    queryParameters: Type.Optional(
                      Type.Object(
                        {},
                        {
                          description:
                            'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                        },
                      ),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description:
                          'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                      }),
                    ),
                    urlPath: Type.Optional(
                      Type.String({
                        description:
                          'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                      }),
                    ),
                    urlPathPattern: Type.Optional(
                      Type.String({
                        description:
                          'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                      }),
                    ),
                    urlPattern: Type.Optional(
                      Type.String({
                        description:
                          'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                      }),
                    ),
                  },
                  {
                    examples: [
                      {
                        bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                        headers: { 'Content-Type': { equalTo: 'application/json' } },
                        method: 'POST',
                        url: '/some/thing',
                      },
                    ],
                  },
                ),
              ]),
            ),
          }),
        ]),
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
      toStandardSchemaV1(
        Type.Intersect([
          Type.Object({
            captureHeaders: Type.Optional(
              Type.Record(
                Type.String(),
                Type.Object(
                  { caseInsensitive: Type.Optional(Type.Boolean()) },
                  { additionalProperties: false },
                ),
                {
                  description:
                    'Headers from the request to include in the generated stub mappings, mapped to parameter objects. The only parameter available is "caseInsensitive", which defaults to false',
                  examples: [{ Accept: {}, 'Content-Type': { caseInsensitive: true } }],
                },
              ),
            ),
            extractBodyCriteria: Type.Optional(
              Type.Object(
                {
                  binarySizeThreshold: Type.Optional(
                    Type.String({
                      description:
                        'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
                      examples: ['18.2 GB'],
                      default: '0',
                    }),
                  ),
                  textSizeThreshold: Type.Optional(
                    Type.String({
                      description:
                        'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
                      examples: ['18.2 GB'],
                      default: '0',
                    }),
                  ),
                },
                {
                  description:
                    'Criteria for extracting response bodies to a separate file instead of including it in the stub mapping',
                  examples: [[{ binarySizeThreshold: '1 Mb', textSizeThreshold: '2 kb' }]],
                },
              ),
            ),
            persist: Type.Optional(
              Type.Boolean({
                description: 'Whether to save stub mappings to the file system or just return them',
                default: true,
              }),
            ),
            repeatsAsScenarios: Type.Optional(
              Type.Boolean({
                description:
                  'When true, duplicate requests will be added to a Scenario. When false, duplicates are discarded',
                default: true,
              }),
            ),
            requestBodyPattern: Type.Optional(
              Type.Union(
                [
                  Type.Object(
                    {
                      caseInsensitive: Type.Optional(
                        Type.Boolean({
                          description:
                            'If equalTo is used, match body use case-insensitive string comparison',
                          default: false,
                        }),
                      ),
                      ignoreArrayOrder: Type.Optional(
                        Type.Boolean({
                          description: 'If equalToJson is used, ignore order of array elements',
                          default: true,
                        }),
                      ),
                      ignoreExtraElements: Type.Optional(
                        Type.Boolean({
                          description:
                            'If equalToJson is used, matcher ignores extra elements in objects',
                          default: true,
                        }),
                      ),
                      matcher: Type.Optional(Type.Literal('auto')),
                    },
                    {
                      description:
                        'Automatically determine matcher based on content type (the default)',
                    },
                  ),
                  Type.Object(
                    {
                      caseInsensitive: Type.Optional(
                        Type.Boolean({
                          description: 'Match body using case-insensitive string comparison',
                          default: false,
                        }),
                      ),
                      matcher: Type.Optional(Type.Literal('equalTo')),
                    },
                    { description: 'Always match request bodies using equalTo' },
                  ),
                  Type.Object(
                    {
                      ignoreArrayOrder: Type.Optional(
                        Type.Boolean({
                          description: 'Ignore order of array elements',
                          default: true,
                        }),
                      ),
                      ignoreExtraElements: Type.Optional(
                        Type.Boolean({
                          description: 'Ignore extra elements in objects',
                          default: true,
                        }),
                      ),
                      matcher: Type.Optional(Type.Literal('equalToJson')),
                    },
                    { description: 'Always match request bodies using equalToJson' },
                  ),
                  Type.Object(
                    { matcher: Type.Optional(Type.Literal('equalToXml')) },
                    { description: 'Always match request bodies using equalToXml' },
                  ),
                ],
                { description: 'Control the request body matcher used in generated stub mappings' },
              ),
            ),
            transformerParameters: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'List of names of stub mappings transformers to apply to generated stubs',
                },
              ),
            ),
            transformers: Type.Optional(
              Type.Array(Type.String(), {
                description: 'Parameters to pass to stub mapping transformers',
              }),
            ),
          }),
          Type.Object({
            filters: Type.Optional(
              Type.Intersect([
                Type.Object(
                  {
                    basicAuthCredentials: Type.Optional(
                      Type.Object(
                        { password: Type.String(), username: Type.String() },
                        { description: 'Pre-emptive basic auth credentials to match against' },
                      ),
                    ),
                    bodyPatterns: Type.Optional(
                      Type.Array(Type.Object({}), {
                        description:
                          'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                      }),
                    ),
                    cookies: Type.Optional(
                      Type.Object(
                        {},
                        {
                          description:
                            'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                        },
                      ),
                    ),
                    headers: Type.Optional(
                      Type.Object(
                        {},
                        {
                          description:
                            'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                        },
                      ),
                    ),
                    method: Type.Optional(
                      Type.String({ description: 'The HTTP request method e.g. GET' }),
                    ),
                    queryParameters: Type.Optional(
                      Type.Object(
                        {},
                        {
                          description:
                            'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                        },
                      ),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description:
                          'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                      }),
                    ),
                    urlPath: Type.Optional(
                      Type.String({
                        description:
                          'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                      }),
                    ),
                    urlPathPattern: Type.Optional(
                      Type.String({
                        description:
                          'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                      }),
                    ),
                    urlPattern: Type.Optional(
                      Type.String({
                        description:
                          'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                      }),
                    ),
                  },
                  {
                    examples: [
                      {
                        bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                        headers: { 'Content-Type': { equalTo: 'application/json' } },
                        method: 'POST',
                        url: '/some/thing',
                      },
                    ],
                  },
                ),
                Type.Any({ description: 'Filter requests for which to create stub mapping' }),
              ]),
            ),
            targetBaseUrl: Type.Optional(
              Type.String({
                description: 'Target URL when using the record and playback API',
                examples: ['http://example.mocklab.io'],
              }),
            ),
          }),
        ]),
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
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('NeverStarted'),
                          Type.Literal('Recording'),
                          Type.Literal('Stopped'),
                        ],
                        { examples: ['Stopped'] },
                      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      mappings: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              id: Type.Optional(
                                Type.String({
                                  description: "This stub mapping's unique identifier",
                                }),
                              ),
                              metadata: Type.Optional(
                                Type.Object(
                                  {},
                                  {
                                    description:
                                      'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                                  },
                                ),
                              ),
                              name: Type.Optional(
                                Type.String({ description: "The stub mapping's name" }),
                              ),
                              newScenarioState: Type.Optional(
                                Type.String({
                                  description:
                                    'The new state for the scenario to be updated to after this stub is served.',
                                }),
                              ),
                              persistent: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                                }),
                              ),
                              postServeActions: Type.Optional(
                                Type.Object(
                                  {},
                                  {
                                    description:
                                      'A map of the names of post serve action extensions to trigger and their parameters.',
                                  },
                                ),
                              ),
                              priority: Type.Optional(
                                Type.Integer({
                                  minimum: 1,
                                  description:
                                    "This stub mapping's priority relative to others. 1 is highest.",
                                }),
                              ),
                              request: Type.Optional(
                                Type.Object(
                                  {
                                    basicAuthCredentials: Type.Optional(
                                      Type.Object(
                                        { password: Type.String(), username: Type.String() },
                                        {
                                          description:
                                            'Pre-emptive basic auth credentials to match against',
                                        },
                                      ),
                                    ),
                                    bodyPatterns: Type.Optional(
                                      Type.Array(Type.Object({}), {
                                        description:
                                          'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                      }),
                                    ),
                                    cookies: Type.Optional(
                                      Type.Object(
                                        {},
                                        {
                                          description:
                                            'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                        },
                                      ),
                                    ),
                                    headers: Type.Optional(
                                      Type.Object(
                                        {},
                                        {
                                          description:
                                            'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                        },
                                      ),
                                    ),
                                    method: Type.Optional(
                                      Type.String({
                                        description: 'The HTTP request method e.g. GET',
                                      }),
                                    ),
                                    queryParameters: Type.Optional(
                                      Type.Object(
                                        {},
                                        {
                                          description:
                                            'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                        },
                                      ),
                                    ),
                                    url: Type.Optional(
                                      Type.String({
                                        description:
                                          'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                      }),
                                    ),
                                    urlPath: Type.Optional(
                                      Type.String({
                                        description:
                                          'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                      }),
                                    ),
                                    urlPathPattern: Type.Optional(
                                      Type.String({
                                        description:
                                          'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                      }),
                                    ),
                                    urlPattern: Type.Optional(
                                      Type.String({
                                        description:
                                          'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                                      }),
                                    ),
                                  },
                                  {
                                    examples: [
                                      {
                                        bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                                        headers: {
                                          'Content-Type': { equalTo: 'application/json' },
                                        },
                                        method: 'POST',
                                        url: '/some/thing',
                                      },
                                    ],
                                  },
                                ),
                              ),
                              requiredScenarioState: Type.Optional(
                                Type.String({
                                  description:
                                    'The required state of the scenario in order for this stub to be matched.',
                                }),
                              ),
                              response: Type.Optional(
                                Type.Object({
                                  additionalProxyRequestHeaders: Type.Optional(
                                    Type.Object(
                                      {},
                                      {
                                        description:
                                          'Extra request headers to send when proxying to another host.',
                                      },
                                    ),
                                  ),
                                  base64Body: Type.Optional(
                                    Type.String({
                                      description:
                                        'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                    }),
                                  ),
                                  body: Type.Optional(
                                    Type.String({
                                      description:
                                        'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                    }),
                                  ),
                                  bodyFileName: Type.Optional(
                                    Type.String({
                                      description:
                                        'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                    }),
                                  ),
                                  delayDistribution: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.Object(
                                          {
                                            median: Type.Optional(Type.Integer()),
                                            sigma: Type.Optional(Type.Number()),
                                            type: Type.Optional(Type.Literal('lognormal')),
                                          },
                                          {
                                            description:
                                              'Log normal randomly distributed response delay.',
                                          },
                                        ),
                                        Type.Object(
                                          {
                                            lower: Type.Optional(Type.Integer()),
                                            type: Type.Optional(Type.Literal('uniform')),
                                            upper: Type.Optional(Type.Integer()),
                                          },
                                          {
                                            description:
                                              'Uniformly distributed random response delay.',
                                          },
                                        ),
                                      ],
                                      {
                                        description:
                                          'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                                      },
                                    ),
                                  ),
                                  fault: Type.Optional(
                                    Type.Union(
                                      [
                                        Type.Literal('CONNECTION_RESET_BY_PEER'),
                                        Type.Literal('EMPTY_RESPONSE'),
                                        Type.Literal('MALFORMED_RESPONSE_CHUNK'),
                                        Type.Literal('RANDOM_DATA_THEN_CLOSE'),
                                      ],
                                      {
                                        description:
                                          'The fault to apply (instead of a full, valid response).',
                                      },
                                    ),
                                  ),
                                  fixedDelayMilliseconds: Type.Optional(
                                    Type.Integer({
                                      description:
                                        'Number of milliseconds to delay be before sending the response.',
                                    }),
                                  ),
                                  fromConfiguredStub: Type.Optional(
                                    Type.Boolean({
                                      description:
                                        'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                                    }),
                                  ),
                                  headers: Type.Optional(
                                    Type.Object(
                                      {},
                                      { description: 'Map of response headers to send' },
                                    ),
                                  ),
                                  jsonBody: Type.Optional(
                                    Type.Object(
                                      {},
                                      {
                                        description:
                                          'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                                      },
                                    ),
                                  ),
                                  proxyBaseUrl: Type.Optional(
                                    Type.String({
                                      description:
                                        'The base URL of the target to proxy matching requests to.',
                                    }),
                                  ),
                                  status: Type.Optional(
                                    Type.Integer({
                                      description: 'The HTTP status code to be returned',
                                    }),
                                  ),
                                  statusMessage: Type.Optional(
                                    Type.String({
                                      description: 'The HTTP status message to be returned',
                                    }),
                                  ),
                                  transformerParameters: Type.Optional(
                                    Type.Object(
                                      {},
                                      {
                                        description:
                                          'Parameters to apply to response transformers.',
                                      },
                                    ),
                                  ),
                                  transformers: Type.Optional(
                                    Type.Array(Type.String(), {
                                      description:
                                        'List of names of transformers to apply to this response.',
                                    }),
                                  ),
                                }),
                              ),
                              scenarioName: Type.Optional(
                                Type.String({
                                  description:
                                    'The name of the scenario that this stub mapping is part of',
                                }),
                              ),
                              uuid: Type.Optional(Type.String({ description: 'Alias for the id' })),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      ),
                      meta: Type.Optional(Type.Object({ total: Type.Integer({ examples: [4] }) })),
                    },
                    { additionalProperties: false },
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
      toStandardSchemaV1(
        Type.Object({ limit: Type.Optional(Type.String()), since: Type.Optional(Type.String()) }),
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
                toStandardSchemaV1(
                  Type.Object({ count: Type.Optional(Type.Integer({ examples: [4] })) }),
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
      toStandardSchemaV1(
        Type.Object(
          {
            basicAuthCredentials: Type.Optional(
              Type.Object(
                { password: Type.String(), username: Type.String() },
                { description: 'Pre-emptive basic auth credentials to match against' },
              ),
            ),
            bodyPatterns: Type.Optional(
              Type.Array(Type.Object({}), {
                description:
                  'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              }),
            ),
            cookies: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                },
              ),
            ),
            headers: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                },
              ),
            ),
            method: Type.Optional(Type.String({ description: 'The HTTP request method e.g. GET' })),
            queryParameters: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                },
              ),
            ),
            url: Type.Optional(
              Type.String({
                description:
                  'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              }),
            ),
            urlPath: Type.Optional(
              Type.String({
                description:
                  'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              }),
            ),
            urlPathPattern: Type.Optional(
              Type.String({
                description:
                  'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              }),
            ),
            urlPattern: Type.Optional(
              Type.String({
                description:
                  'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              }),
            ),
          },
          {
            examples: [
              {
                bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                headers: { 'Content-Type': { equalTo: 'application/json' } },
                method: 'POST',
                url: '/some/thing',
              },
            ],
          },
        ),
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
      toStandardSchemaV1(
        Type.Object(
          {
            basicAuthCredentials: Type.Optional(
              Type.Object(
                { password: Type.String(), username: Type.String() },
                { description: 'Pre-emptive basic auth credentials to match against' },
              ),
            ),
            bodyPatterns: Type.Optional(
              Type.Array(Type.Object({}), {
                description:
                  'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              }),
            ),
            cookies: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                },
              ),
            ),
            headers: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                },
              ),
            ),
            method: Type.Optional(Type.String({ description: 'The HTTP request method e.g. GET' })),
            queryParameters: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                },
              ),
            ),
            url: Type.Optional(
              Type.String({
                description:
                  'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              }),
            ),
            urlPath: Type.Optional(
              Type.String({
                description:
                  'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              }),
            ),
            urlPathPattern: Type.Optional(
              Type.String({
                description:
                  'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              }),
            ),
            urlPattern: Type.Optional(
              Type.String({
                description:
                  'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              }),
            ),
          },
          {
            examples: [
              {
                bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                headers: { 'Content-Type': { equalTo: 'application/json' } },
                method: 'POST',
                url: '/some/thing',
              },
            ],
          },
        ),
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
      toStandardSchemaV1(
        Type.Object(
          {
            basicAuthCredentials: Type.Optional(
              Type.Object(
                { password: Type.String(), username: Type.String() },
                { description: 'Pre-emptive basic auth credentials to match against' },
              ),
            ),
            bodyPatterns: Type.Optional(
              Type.Array(Type.Object({}), {
                description:
                  'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              }),
            ),
            cookies: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                },
              ),
            ),
            headers: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                },
              ),
            ),
            method: Type.Optional(Type.String({ description: 'The HTTP request method e.g. GET' })),
            queryParameters: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                },
              ),
            ),
            url: Type.Optional(
              Type.String({
                description:
                  'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              }),
            ),
            urlPath: Type.Optional(
              Type.String({
                description:
                  'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              }),
            ),
            urlPathPattern: Type.Optional(
              Type.String({
                description:
                  'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              }),
            ),
            urlPattern: Type.Optional(
              Type.String({
                description:
                  'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              }),
            ),
          },
          {
            examples: [
              {
                bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                headers: { 'Content-Type': { equalTo: 'application/json' } },
                method: 'POST',
                url: '/some/thing',
              },
            ],
          },
        ),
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
      toStandardSchemaV1(
        Type.Union([
          Type.Object({ caseInsensitive: Type.Optional(Type.Boolean()), equalTo: Type.Boolean() }),
          Type.Object({ contains: Type.String() }),
          Type.Object({ matches: Type.String() }),
          Type.Object({ doesNotMatch: Type.String() }),
          Type.Object({ equalToJson: Type.String() }),
          Type.Object({
            ignoreArrayOrder: Type.Optional(Type.Boolean()),
            ignoreExtraElements: Type.Optional(Type.Boolean()),
            matchesJsonPath: Type.String(),
          }),
          Type.Object({ equalToXml: Type.String() }),
          Type.Object({
            matchesXpath: Type.String(),
            namespaces: Type.Optional(Type.Object({})),
            valuePattern: Type.Optional(Type.Object({})),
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
                toStandardSchemaV1(
                  Type.Object({
                    nearMisses: Type.Optional(
                      Type.Array(
                        Type.Object({
                          absoluteUrl: Type.Optional(
                            Type.String({
                              description: 'The full URL to match against',
                              examples: ['http://localhost:56738/received-request/2'],
                            }),
                          ),
                          body: Type.Optional(
                            Type.String({
                              description: 'Body string to match against',
                              examples: ['Hello world'],
                            }),
                          ),
                          cookies: Type.Optional(
                            Type.Object(
                              {},
                              {
                                description:
                                  'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                examples: [{}],
                              },
                            ),
                          ),
                          headers: Type.Optional(
                            Type.Object(
                              {},
                              {
                                description:
                                  'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                                examples: [
                                  {
                                    Connection: 'keep-alive',
                                    Host: 'localhost:56738',
                                    'User-Agent': 'Apache-HttpClient/4.5.1 (Java/1.7.0_51)',
                                  },
                                ],
                              },
                            ),
                          ),
                          method: Type.Optional(
                            Type.String({
                              description: 'The HTTP request method',
                              examples: ['GET'],
                            }),
                          ),
                          url: Type.Optional(
                            Type.String({
                              description: 'The path and query to match exactly against',
                              examples: ['/received-request/2'],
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
    validator('param', toStandardSchemaV1(Type.Object({ requestId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/__admin/requests/:requestId',
    describeRoute({
      responses: { '200': { description: 'Successfully deleted' } },
      summary: 'Delete request by ID',
      tags: ['Requests'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ requestId: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    scenarios: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(
                            Type.String({
                              description: 'The scenario ID',
                              examples: ['c8d249ec-d86d-48b1-88a8-a660e6848042'],
                            }),
                          ),
                          name: Type.Optional(
                            Type.String({
                              description: 'The scenario name',
                              examples: ['my_scenario'],
                            }),
                          ),
                          possibleStates: Type.Optional(
                            Type.Array(
                              Type.Optional(
                                Type.String({
                                  description: 'All the states this scenario can be in',
                                  default: 'Started',
                                }),
                              ),
                              { examples: [['Started', 'state_1', 'state_2']] },
                            ),
                          ),
                          state: Type.Optional(
                            Type.String({
                              description: 'The current state of this scenario',
                              examples: ['state_2'],
                              default: 'Started',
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
      toStandardSchemaV1(
        Type.Intersect([
          Type.Union([
            Type.Object(
              {
                median: Type.Optional(Type.Integer()),
                sigma: Type.Optional(Type.Number()),
                type: Type.Optional(Type.Literal('lognormal')),
              },
              { description: 'Log normal randomly distributed response delay.' },
            ),
            Type.Object(
              {
                lower: Type.Optional(Type.Integer()),
                type: Type.Optional(Type.Literal('uniform')),
                upper: Type.Optional(Type.Integer()),
              },
              { description: 'Uniformly distributed random response delay.' },
            ),
          ]),
          Type.Object(
            { fixedDelay: Type.Optional(Type.Number()) },
            { examples: [{ fixedDelay: 500 }] },
          ),
        ]),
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
