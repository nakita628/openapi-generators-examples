import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.strictObject({
                  mappings: z
                    .array(
                      z.strictObject({
                        id: z
                          .string()
                          .meta({ description: "This stub mapping's unique identifier" })
                          .exactOptional(),
                        metadata: z
                          .object({})
                          .meta({
                            description:
                              'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                          })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: "The stub mapping's name" })
                          .exactOptional(),
                        newScenarioState: z
                          .string()
                          .meta({
                            description:
                              'The new state for the scenario to be updated to after this stub is served.',
                          })
                          .exactOptional(),
                        persistent: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                          })
                          .exactOptional(),
                        postServeActions: z
                          .object({})
                          .meta({
                            description:
                              'A map of the names of post serve action extensions to trigger and their parameters.',
                          })
                          .exactOptional(),
                        priority: z
                          .int()
                          .min(1)
                          .meta({
                            description:
                              "This stub mapping's priority relative to others. 1 is highest.",
                          })
                          .exactOptional(),
                        request: z
                          .object({
                            basicAuthCredentials: z
                              .object({ password: z.string(), username: z.string() })
                              .meta({
                                description: 'Pre-emptive basic auth credentials to match against',
                              })
                              .exactOptional(),
                            bodyPatterns: z
                              .array(z.object({}))
                              .meta({
                                description:
                                  'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                              })
                              .exactOptional(),
                            cookies: z
                              .object({})
                              .meta({
                                description:
                                  'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                              })
                              .exactOptional(),
                            headers: z
                              .object({})
                              .meta({
                                description:
                                  'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                              })
                              .exactOptional(),
                            method: z
                              .string()
                              .meta({ description: 'The HTTP request method e.g. GET' })
                              .exactOptional(),
                            queryParameters: z
                              .object({})
                              .meta({
                                description:
                                  'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                              })
                              .exactOptional(),
                            url: z
                              .string()
                              .meta({
                                description:
                                  'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                              })
                              .exactOptional(),
                            urlPath: z
                              .string()
                              .meta({
                                description:
                                  'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                              })
                              .exactOptional(),
                            urlPathPattern: z
                              .string()
                              .meta({
                                description:
                                  'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                              })
                              .exactOptional(),
                            urlPattern: z
                              .string()
                              .meta({
                                description:
                                  'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            examples: [
                              {
                                bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                                headers: { 'Content-Type': { equalTo: 'application/json' } },
                                method: 'POST',
                                url: '/some/thing',
                              },
                            ],
                          })
                          .exactOptional(),
                        requiredScenarioState: z
                          .string()
                          .meta({
                            description:
                              'The required state of the scenario in order for this stub to be matched.',
                          })
                          .exactOptional(),
                        response: z
                          .object({
                            additionalProxyRequestHeaders: z
                              .object({})
                              .meta({
                                description:
                                  'Extra request headers to send when proxying to another host.',
                              })
                              .exactOptional(),
                            base64Body: z
                              .string()
                              .meta({
                                description:
                                  'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                              })
                              .exactOptional(),
                            body: z
                              .string()
                              .meta({
                                description:
                                  'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                              })
                              .exactOptional(),
                            bodyFileName: z
                              .string()
                              .meta({
                                description:
                                  'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                              })
                              .exactOptional(),
                            delayDistribution: z
                              .xor([
                                z
                                  .object({
                                    median: z.int().exactOptional(),
                                    sigma: z.number().exactOptional(),
                                    type: z.literal('lognormal').exactOptional(),
                                  })
                                  .meta({
                                    description: 'Log normal randomly distributed response delay.',
                                  }),
                                z
                                  .object({
                                    lower: z.int().exactOptional(),
                                    type: z.literal('uniform').exactOptional(),
                                    upper: z.int().exactOptional(),
                                  })
                                  .meta({
                                    description: 'Uniformly distributed random response delay.',
                                  }),
                              ])
                              .meta({
                                description:
                                  'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                              })
                              .exactOptional(),
                            fault: z
                              .enum([
                                'CONNECTION_RESET_BY_PEER',
                                'EMPTY_RESPONSE',
                                'MALFORMED_RESPONSE_CHUNK',
                                'RANDOM_DATA_THEN_CLOSE',
                              ])
                              .meta({
                                description:
                                  'The fault to apply (instead of a full, valid response).',
                              })
                              .exactOptional(),
                            fixedDelayMilliseconds: z
                              .int()
                              .meta({
                                description:
                                  'Number of milliseconds to delay be before sending the response.',
                              })
                              .exactOptional(),
                            fromConfiguredStub: z
                              .boolean()
                              .meta({
                                description:
                                  'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                              })
                              .exactOptional(),
                            headers: z
                              .object({})
                              .meta({ description: 'Map of response headers to send' })
                              .exactOptional(),
                            jsonBody: z
                              .object({})
                              .meta({
                                description:
                                  'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                              })
                              .exactOptional(),
                            proxyBaseUrl: z
                              .string()
                              .meta({
                                description:
                                  'The base URL of the target to proxy matching requests to.',
                              })
                              .exactOptional(),
                            status: z
                              .int()
                              .meta({ description: 'The HTTP status code to be returned' })
                              .exactOptional(),
                            statusMessage: z
                              .string()
                              .meta({ description: 'The HTTP status message to be returned' })
                              .exactOptional(),
                            transformerParameters: z
                              .object({})
                              .meta({
                                description: 'Parameters to apply to response transformers.',
                              })
                              .exactOptional(),
                            transformers: z
                              .array(z.string())
                              .meta({
                                description:
                                  'List of names of transformers to apply to this response.',
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        scenarioName: z
                          .string()
                          .meta({
                            description:
                              'The name of the scenario that this stub mapping is part of',
                          })
                          .exactOptional(),
                        uuid: z.string().meta({ description: 'Alias for the id' }).exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  meta: z.object({ total: z.int().meta({ examples: [4] }) }).exactOptional(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
                z.strictObject({
                  id: z
                    .string()
                    .meta({ description: "This stub mapping's unique identifier" })
                    .exactOptional(),
                  metadata: z
                    .object({})
                    .meta({
                      description:
                        'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                    })
                    .exactOptional(),
                  name: z.string().meta({ description: "The stub mapping's name" }).exactOptional(),
                  newScenarioState: z
                    .string()
                    .meta({
                      description:
                        'The new state for the scenario to be updated to after this stub is served.',
                    })
                    .exactOptional(),
                  persistent: z
                    .boolean()
                    .meta({
                      description:
                        'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                    })
                    .exactOptional(),
                  postServeActions: z
                    .object({})
                    .meta({
                      description:
                        'A map of the names of post serve action extensions to trigger and their parameters.',
                    })
                    .exactOptional(),
                  priority: z
                    .int()
                    .min(1)
                    .meta({
                      description: "This stub mapping's priority relative to others. 1 is highest.",
                    })
                    .exactOptional(),
                  request: z
                    .object({
                      basicAuthCredentials: z
                        .object({ password: z.string(), username: z.string() })
                        .meta({
                          description: 'Pre-emptive basic auth credentials to match against',
                        })
                        .exactOptional(),
                      bodyPatterns: z
                        .array(z.object({}))
                        .meta({
                          description:
                            'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                        })
                        .exactOptional(),
                      cookies: z
                        .object({})
                        .meta({
                          description:
                            'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                        })
                        .exactOptional(),
                      headers: z
                        .object({})
                        .meta({
                          description:
                            'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                        })
                        .exactOptional(),
                      method: z
                        .string()
                        .meta({ description: 'The HTTP request method e.g. GET' })
                        .exactOptional(),
                      queryParameters: z
                        .object({})
                        .meta({
                          description:
                            'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                        })
                        .exactOptional(),
                      url: z
                        .string()
                        .meta({
                          description:
                            'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                        })
                        .exactOptional(),
                      urlPath: z
                        .string()
                        .meta({
                          description:
                            'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                        })
                        .exactOptional(),
                      urlPathPattern: z
                        .string()
                        .meta({
                          description:
                            'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                        })
                        .exactOptional(),
                      urlPattern: z
                        .string()
                        .meta({
                          description:
                            'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      examples: [
                        {
                          bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                          headers: { 'Content-Type': { equalTo: 'application/json' } },
                          method: 'POST',
                          url: '/some/thing',
                        },
                      ],
                    })
                    .exactOptional(),
                  requiredScenarioState: z
                    .string()
                    .meta({
                      description:
                        'The required state of the scenario in order for this stub to be matched.',
                    })
                    .exactOptional(),
                  response: z
                    .object({
                      additionalProxyRequestHeaders: z
                        .object({})
                        .meta({
                          description:
                            'Extra request headers to send when proxying to another host.',
                        })
                        .exactOptional(),
                      base64Body: z
                        .string()
                        .meta({
                          description:
                            'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                        })
                        .exactOptional(),
                      body: z
                        .string()
                        .meta({
                          description:
                            'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                        })
                        .exactOptional(),
                      bodyFileName: z
                        .string()
                        .meta({
                          description:
                            'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                        })
                        .exactOptional(),
                      delayDistribution: z
                        .xor([
                          z
                            .object({
                              median: z.int().exactOptional(),
                              sigma: z.number().exactOptional(),
                              type: z.literal('lognormal').exactOptional(),
                            })
                            .meta({
                              description: 'Log normal randomly distributed response delay.',
                            }),
                          z
                            .object({
                              lower: z.int().exactOptional(),
                              type: z.literal('uniform').exactOptional(),
                              upper: z.int().exactOptional(),
                            })
                            .meta({ description: 'Uniformly distributed random response delay.' }),
                        ])
                        .meta({
                          description:
                            'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                        })
                        .exactOptional(),
                      fault: z
                        .enum([
                          'CONNECTION_RESET_BY_PEER',
                          'EMPTY_RESPONSE',
                          'MALFORMED_RESPONSE_CHUNK',
                          'RANDOM_DATA_THEN_CLOSE',
                        ])
                        .meta({
                          description: 'The fault to apply (instead of a full, valid response).',
                        })
                        .exactOptional(),
                      fixedDelayMilliseconds: z
                        .int()
                        .meta({
                          description:
                            'Number of milliseconds to delay be before sending the response.',
                        })
                        .exactOptional(),
                      fromConfiguredStub: z
                        .boolean()
                        .meta({
                          description:
                            'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                        })
                        .exactOptional(),
                      headers: z
                        .object({})
                        .meta({ description: 'Map of response headers to send' })
                        .exactOptional(),
                      jsonBody: z
                        .object({})
                        .meta({
                          description:
                            'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                        })
                        .exactOptional(),
                      proxyBaseUrl: z
                        .string()
                        .meta({
                          description: 'The base URL of the target to proxy matching requests to.',
                        })
                        .exactOptional(),
                      status: z
                        .int()
                        .meta({ description: 'The HTTP status code to be returned' })
                        .exactOptional(),
                      statusMessage: z
                        .string()
                        .meta({ description: 'The HTTP status message to be returned' })
                        .exactOptional(),
                      transformerParameters: z
                        .object({})
                        .meta({ description: 'Parameters to apply to response transformers.' })
                        .exactOptional(),
                      transformers: z
                        .array(z.string())
                        .meta({
                          description: 'List of names of transformers to apply to this response.',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  scenarioName: z
                    .string()
                    .meta({
                      description: 'The name of the scenario that this stub mapping is part of',
                    })
                    .exactOptional(),
                  uuid: z.string().meta({ description: 'Alias for the id' }).exactOptional(),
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
      z.strictObject({
        id: z
          .string()
          .meta({ description: "This stub mapping's unique identifier" })
          .exactOptional(),
        metadata: z
          .object({})
          .meta({
            description:
              'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
          })
          .exactOptional(),
        name: z.string().meta({ description: "The stub mapping's name" }).exactOptional(),
        newScenarioState: z
          .string()
          .meta({
            description:
              'The new state for the scenario to be updated to after this stub is served.',
          })
          .exactOptional(),
        persistent: z
          .boolean()
          .meta({
            description:
              'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
          })
          .exactOptional(),
        postServeActions: z
          .object({})
          .meta({
            description:
              'A map of the names of post serve action extensions to trigger and their parameters.',
          })
          .exactOptional(),
        priority: z
          .int()
          .min(1)
          .meta({ description: "This stub mapping's priority relative to others. 1 is highest." })
          .exactOptional(),
        request: z
          .object({
            basicAuthCredentials: z
              .object({ password: z.string(), username: z.string() })
              .meta({ description: 'Pre-emptive basic auth credentials to match against' })
              .exactOptional(),
            bodyPatterns: z
              .array(z.object({}))
              .meta({
                description:
                  'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              })
              .exactOptional(),
            cookies: z
              .object({})
              .meta({
                description:
                  'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              })
              .exactOptional(),
            headers: z
              .object({})
              .meta({
                description:
                  'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              })
              .exactOptional(),
            method: z
              .string()
              .meta({ description: 'The HTTP request method e.g. GET' })
              .exactOptional(),
            queryParameters: z
              .object({})
              .meta({
                description:
                  'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description:
                  'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              })
              .exactOptional(),
            urlPath: z
              .string()
              .meta({
                description:
                  'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              })
              .exactOptional(),
            urlPathPattern: z
              .string()
              .meta({
                description:
                  'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              })
              .exactOptional(),
            urlPattern: z
              .string()
              .meta({
                description:
                  'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                headers: { 'Content-Type': { equalTo: 'application/json' } },
                method: 'POST',
                url: '/some/thing',
              },
            ],
          })
          .exactOptional(),
        requiredScenarioState: z
          .string()
          .meta({
            description: 'The required state of the scenario in order for this stub to be matched.',
          })
          .exactOptional(),
        response: z
          .object({
            additionalProxyRequestHeaders: z
              .object({})
              .meta({ description: 'Extra request headers to send when proxying to another host.' })
              .exactOptional(),
            base64Body: z
              .string()
              .meta({
                description:
                  'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
              })
              .exactOptional(),
            body: z
              .string()
              .meta({
                description:
                  'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
              })
              .exactOptional(),
            bodyFileName: z
              .string()
              .meta({
                description:
                  'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
              })
              .exactOptional(),
            delayDistribution: z
              .xor([
                z
                  .object({
                    median: z.int().exactOptional(),
                    sigma: z.number().exactOptional(),
                    type: z.literal('lognormal').exactOptional(),
                  })
                  .meta({ description: 'Log normal randomly distributed response delay.' }),
                z
                  .object({
                    lower: z.int().exactOptional(),
                    type: z.literal('uniform').exactOptional(),
                    upper: z.int().exactOptional(),
                  })
                  .meta({ description: 'Uniformly distributed random response delay.' }),
              ])
              .meta({
                description:
                  'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
              })
              .exactOptional(),
            fault: z
              .enum([
                'CONNECTION_RESET_BY_PEER',
                'EMPTY_RESPONSE',
                'MALFORMED_RESPONSE_CHUNK',
                'RANDOM_DATA_THEN_CLOSE',
              ])
              .meta({ description: 'The fault to apply (instead of a full, valid response).' })
              .exactOptional(),
            fixedDelayMilliseconds: z
              .int()
              .meta({
                description: 'Number of milliseconds to delay be before sending the response.',
              })
              .exactOptional(),
            fromConfiguredStub: z
              .boolean()
              .meta({
                description:
                  'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
              })
              .exactOptional(),
            headers: z
              .object({})
              .meta({ description: 'Map of response headers to send' })
              .exactOptional(),
            jsonBody: z
              .object({})
              .meta({
                description:
                  'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
              })
              .exactOptional(),
            proxyBaseUrl: z
              .string()
              .meta({ description: 'The base URL of the target to proxy matching requests to.' })
              .exactOptional(),
            status: z
              .int()
              .meta({ description: 'The HTTP status code to be returned' })
              .exactOptional(),
            statusMessage: z
              .string()
              .meta({ description: 'The HTTP status message to be returned' })
              .exactOptional(),
            transformerParameters: z
              .object({})
              .meta({ description: 'Parameters to apply to response transformers.' })
              .exactOptional(),
            transformers: z
              .array(z.string())
              .meta({ description: 'List of names of transformers to apply to this response.' })
              .exactOptional(),
          })
          .exactOptional(),
        scenarioName: z
          .string()
          .meta({ description: 'The name of the scenario that this stub mapping is part of' })
          .exactOptional(),
        uuid: z.string().meta({ description: 'Alias for the id' }).exactOptional(),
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
                z.strictObject({
                  mappings: z
                    .array(
                      z.strictObject({
                        id: z
                          .string()
                          .meta({ description: "This stub mapping's unique identifier" })
                          .exactOptional(),
                        metadata: z
                          .object({})
                          .meta({
                            description:
                              'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                          })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: "The stub mapping's name" })
                          .exactOptional(),
                        newScenarioState: z
                          .string()
                          .meta({
                            description:
                              'The new state for the scenario to be updated to after this stub is served.',
                          })
                          .exactOptional(),
                        persistent: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                          })
                          .exactOptional(),
                        postServeActions: z
                          .object({})
                          .meta({
                            description:
                              'A map of the names of post serve action extensions to trigger and their parameters.',
                          })
                          .exactOptional(),
                        priority: z
                          .int()
                          .min(1)
                          .meta({
                            description:
                              "This stub mapping's priority relative to others. 1 is highest.",
                          })
                          .exactOptional(),
                        request: z
                          .object({
                            basicAuthCredentials: z
                              .object({ password: z.string(), username: z.string() })
                              .meta({
                                description: 'Pre-emptive basic auth credentials to match against',
                              })
                              .exactOptional(),
                            bodyPatterns: z
                              .array(z.object({}))
                              .meta({
                                description:
                                  'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                              })
                              .exactOptional(),
                            cookies: z
                              .object({})
                              .meta({
                                description:
                                  'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                              })
                              .exactOptional(),
                            headers: z
                              .object({})
                              .meta({
                                description:
                                  'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                              })
                              .exactOptional(),
                            method: z
                              .string()
                              .meta({ description: 'The HTTP request method e.g. GET' })
                              .exactOptional(),
                            queryParameters: z
                              .object({})
                              .meta({
                                description:
                                  'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                              })
                              .exactOptional(),
                            url: z
                              .string()
                              .meta({
                                description:
                                  'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                              })
                              .exactOptional(),
                            urlPath: z
                              .string()
                              .meta({
                                description:
                                  'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                              })
                              .exactOptional(),
                            urlPathPattern: z
                              .string()
                              .meta({
                                description:
                                  'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                              })
                              .exactOptional(),
                            urlPattern: z
                              .string()
                              .meta({
                                description:
                                  'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            examples: [
                              {
                                bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                                headers: { 'Content-Type': { equalTo: 'application/json' } },
                                method: 'POST',
                                url: '/some/thing',
                              },
                            ],
                          })
                          .exactOptional(),
                        requiredScenarioState: z
                          .string()
                          .meta({
                            description:
                              'The required state of the scenario in order for this stub to be matched.',
                          })
                          .exactOptional(),
                        response: z
                          .object({
                            additionalProxyRequestHeaders: z
                              .object({})
                              .meta({
                                description:
                                  'Extra request headers to send when proxying to another host.',
                              })
                              .exactOptional(),
                            base64Body: z
                              .string()
                              .meta({
                                description:
                                  'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                              })
                              .exactOptional(),
                            body: z
                              .string()
                              .meta({
                                description:
                                  'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                              })
                              .exactOptional(),
                            bodyFileName: z
                              .string()
                              .meta({
                                description:
                                  'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                              })
                              .exactOptional(),
                            delayDistribution: z
                              .xor([
                                z
                                  .object({
                                    median: z.int().exactOptional(),
                                    sigma: z.number().exactOptional(),
                                    type: z.literal('lognormal').exactOptional(),
                                  })
                                  .meta({
                                    description: 'Log normal randomly distributed response delay.',
                                  }),
                                z
                                  .object({
                                    lower: z.int().exactOptional(),
                                    type: z.literal('uniform').exactOptional(),
                                    upper: z.int().exactOptional(),
                                  })
                                  .meta({
                                    description: 'Uniformly distributed random response delay.',
                                  }),
                              ])
                              .meta({
                                description:
                                  'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                              })
                              .exactOptional(),
                            fault: z
                              .enum([
                                'CONNECTION_RESET_BY_PEER',
                                'EMPTY_RESPONSE',
                                'MALFORMED_RESPONSE_CHUNK',
                                'RANDOM_DATA_THEN_CLOSE',
                              ])
                              .meta({
                                description:
                                  'The fault to apply (instead of a full, valid response).',
                              })
                              .exactOptional(),
                            fixedDelayMilliseconds: z
                              .int()
                              .meta({
                                description:
                                  'Number of milliseconds to delay be before sending the response.',
                              })
                              .exactOptional(),
                            fromConfiguredStub: z
                              .boolean()
                              .meta({
                                description:
                                  'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                              })
                              .exactOptional(),
                            headers: z
                              .object({})
                              .meta({ description: 'Map of response headers to send' })
                              .exactOptional(),
                            jsonBody: z
                              .object({})
                              .meta({
                                description:
                                  'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                              })
                              .exactOptional(),
                            proxyBaseUrl: z
                              .string()
                              .meta({
                                description:
                                  'The base URL of the target to proxy matching requests to.',
                              })
                              .exactOptional(),
                            status: z
                              .int()
                              .meta({ description: 'The HTTP status code to be returned' })
                              .exactOptional(),
                            statusMessage: z
                              .string()
                              .meta({ description: 'The HTTP status message to be returned' })
                              .exactOptional(),
                            transformerParameters: z
                              .object({})
                              .meta({
                                description: 'Parameters to apply to response transformers.',
                              })
                              .exactOptional(),
                            transformers: z
                              .array(z.string())
                              .meta({
                                description:
                                  'List of names of transformers to apply to this response.',
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        scenarioName: z
                          .string()
                          .meta({
                            description:
                              'The name of the scenario that this stub mapping is part of',
                          })
                          .exactOptional(),
                        uuid: z.string().meta({ description: 'Alias for the id' }).exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  meta: z.object({ total: z.int().meta({ examples: [4] }) }).exactOptional(),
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
      z.xor([
        z.object({ caseInsensitive: z.boolean().exactOptional(), equalTo: z.boolean() }),
        z.object({ contains: z.string() }),
        z.object({ matches: z.string() }),
        z.object({ doesNotMatch: z.string() }),
        z.object({ equalToJson: z.string() }),
        z.object({
          ignoreArrayOrder: z.boolean().exactOptional(),
          ignoreExtraElements: z.boolean().exactOptional(),
          matchesJsonPath: z.string(),
        }),
        z.object({ equalToXml: z.string() }),
        z.object({
          matchesXpath: z.string(),
          namespaces: z.object({}).exactOptional(),
          valuePattern: z.object({}).exactOptional(),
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
      z.xor([
        z.object({ caseInsensitive: z.boolean().exactOptional(), equalTo: z.boolean() }),
        z.object({ contains: z.string() }),
        z.object({ matches: z.string() }),
        z.object({ doesNotMatch: z.string() }),
        z.object({ equalToJson: z.string() }),
        z.object({
          ignoreArrayOrder: z.boolean().exactOptional(),
          ignoreExtraElements: z.boolean().exactOptional(),
          matchesJsonPath: z.string(),
        }),
        z.object({ equalToXml: z.string() }),
        z.object({
          matchesXpath: z.string(),
          namespaces: z.object({}).exactOptional(),
          valuePattern: z.object({}).exactOptional(),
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
                z.strictObject({
                  id: z
                    .string()
                    .meta({ description: "This stub mapping's unique identifier" })
                    .exactOptional(),
                  metadata: z
                    .object({})
                    .meta({
                      description:
                        'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                    })
                    .exactOptional(),
                  name: z.string().meta({ description: "The stub mapping's name" }).exactOptional(),
                  newScenarioState: z
                    .string()
                    .meta({
                      description:
                        'The new state for the scenario to be updated to after this stub is served.',
                    })
                    .exactOptional(),
                  persistent: z
                    .boolean()
                    .meta({
                      description:
                        'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                    })
                    .exactOptional(),
                  postServeActions: z
                    .object({})
                    .meta({
                      description:
                        'A map of the names of post serve action extensions to trigger and their parameters.',
                    })
                    .exactOptional(),
                  priority: z
                    .int()
                    .min(1)
                    .meta({
                      description: "This stub mapping's priority relative to others. 1 is highest.",
                    })
                    .exactOptional(),
                  request: z
                    .object({
                      basicAuthCredentials: z
                        .object({ password: z.string(), username: z.string() })
                        .meta({
                          description: 'Pre-emptive basic auth credentials to match against',
                        })
                        .exactOptional(),
                      bodyPatterns: z
                        .array(z.object({}))
                        .meta({
                          description:
                            'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                        })
                        .exactOptional(),
                      cookies: z
                        .object({})
                        .meta({
                          description:
                            'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                        })
                        .exactOptional(),
                      headers: z
                        .object({})
                        .meta({
                          description:
                            'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                        })
                        .exactOptional(),
                      method: z
                        .string()
                        .meta({ description: 'The HTTP request method e.g. GET' })
                        .exactOptional(),
                      queryParameters: z
                        .object({})
                        .meta({
                          description:
                            'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                        })
                        .exactOptional(),
                      url: z
                        .string()
                        .meta({
                          description:
                            'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                        })
                        .exactOptional(),
                      urlPath: z
                        .string()
                        .meta({
                          description:
                            'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                        })
                        .exactOptional(),
                      urlPathPattern: z
                        .string()
                        .meta({
                          description:
                            'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                        })
                        .exactOptional(),
                      urlPattern: z
                        .string()
                        .meta({
                          description:
                            'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      examples: [
                        {
                          bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                          headers: { 'Content-Type': { equalTo: 'application/json' } },
                          method: 'POST',
                          url: '/some/thing',
                        },
                      ],
                    })
                    .exactOptional(),
                  requiredScenarioState: z
                    .string()
                    .meta({
                      description:
                        'The required state of the scenario in order for this stub to be matched.',
                    })
                    .exactOptional(),
                  response: z
                    .object({
                      additionalProxyRequestHeaders: z
                        .object({})
                        .meta({
                          description:
                            'Extra request headers to send when proxying to another host.',
                        })
                        .exactOptional(),
                      base64Body: z
                        .string()
                        .meta({
                          description:
                            'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                        })
                        .exactOptional(),
                      body: z
                        .string()
                        .meta({
                          description:
                            'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                        })
                        .exactOptional(),
                      bodyFileName: z
                        .string()
                        .meta({
                          description:
                            'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                        })
                        .exactOptional(),
                      delayDistribution: z
                        .xor([
                          z
                            .object({
                              median: z.int().exactOptional(),
                              sigma: z.number().exactOptional(),
                              type: z.literal('lognormal').exactOptional(),
                            })
                            .meta({
                              description: 'Log normal randomly distributed response delay.',
                            }),
                          z
                            .object({
                              lower: z.int().exactOptional(),
                              type: z.literal('uniform').exactOptional(),
                              upper: z.int().exactOptional(),
                            })
                            .meta({ description: 'Uniformly distributed random response delay.' }),
                        ])
                        .meta({
                          description:
                            'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                        })
                        .exactOptional(),
                      fault: z
                        .enum([
                          'CONNECTION_RESET_BY_PEER',
                          'EMPTY_RESPONSE',
                          'MALFORMED_RESPONSE_CHUNK',
                          'RANDOM_DATA_THEN_CLOSE',
                        ])
                        .meta({
                          description: 'The fault to apply (instead of a full, valid response).',
                        })
                        .exactOptional(),
                      fixedDelayMilliseconds: z
                        .int()
                        .meta({
                          description:
                            'Number of milliseconds to delay be before sending the response.',
                        })
                        .exactOptional(),
                      fromConfiguredStub: z
                        .boolean()
                        .meta({
                          description:
                            'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                        })
                        .exactOptional(),
                      headers: z
                        .object({})
                        .meta({ description: 'Map of response headers to send' })
                        .exactOptional(),
                      jsonBody: z
                        .object({})
                        .meta({
                          description:
                            'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                        })
                        .exactOptional(),
                      proxyBaseUrl: z
                        .string()
                        .meta({
                          description: 'The base URL of the target to proxy matching requests to.',
                        })
                        .exactOptional(),
                      status: z
                        .int()
                        .meta({ description: 'The HTTP status code to be returned' })
                        .exactOptional(),
                      statusMessage: z
                        .string()
                        .meta({ description: 'The HTTP status message to be returned' })
                        .exactOptional(),
                      transformerParameters: z
                        .object({})
                        .meta({ description: 'Parameters to apply to response transformers.' })
                        .exactOptional(),
                      transformers: z
                        .array(z.string())
                        .meta({
                          description: 'List of names of transformers to apply to this response.',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  scenarioName: z
                    .string()
                    .meta({
                      description: 'The name of the scenario that this stub mapping is part of',
                    })
                    .exactOptional(),
                  uuid: z.string().meta({ description: 'Alias for the id' }).exactOptional(),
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
    validator('param', z.object({ stubMappingId: z.string() })),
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
                z.strictObject({
                  id: z
                    .string()
                    .meta({ description: "This stub mapping's unique identifier" })
                    .exactOptional(),
                  metadata: z
                    .object({})
                    .meta({
                      description:
                        'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                    })
                    .exactOptional(),
                  name: z.string().meta({ description: "The stub mapping's name" }).exactOptional(),
                  newScenarioState: z
                    .string()
                    .meta({
                      description:
                        'The new state for the scenario to be updated to after this stub is served.',
                    })
                    .exactOptional(),
                  persistent: z
                    .boolean()
                    .meta({
                      description:
                        'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                    })
                    .exactOptional(),
                  postServeActions: z
                    .object({})
                    .meta({
                      description:
                        'A map of the names of post serve action extensions to trigger and their parameters.',
                    })
                    .exactOptional(),
                  priority: z
                    .int()
                    .min(1)
                    .meta({
                      description: "This stub mapping's priority relative to others. 1 is highest.",
                    })
                    .exactOptional(),
                  request: z
                    .object({
                      basicAuthCredentials: z
                        .object({ password: z.string(), username: z.string() })
                        .meta({
                          description: 'Pre-emptive basic auth credentials to match against',
                        })
                        .exactOptional(),
                      bodyPatterns: z
                        .array(z.object({}))
                        .meta({
                          description:
                            'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                        })
                        .exactOptional(),
                      cookies: z
                        .object({})
                        .meta({
                          description:
                            'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                        })
                        .exactOptional(),
                      headers: z
                        .object({})
                        .meta({
                          description:
                            'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                        })
                        .exactOptional(),
                      method: z
                        .string()
                        .meta({ description: 'The HTTP request method e.g. GET' })
                        .exactOptional(),
                      queryParameters: z
                        .object({})
                        .meta({
                          description:
                            'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                        })
                        .exactOptional(),
                      url: z
                        .string()
                        .meta({
                          description:
                            'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                        })
                        .exactOptional(),
                      urlPath: z
                        .string()
                        .meta({
                          description:
                            'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                        })
                        .exactOptional(),
                      urlPathPattern: z
                        .string()
                        .meta({
                          description:
                            'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                        })
                        .exactOptional(),
                      urlPattern: z
                        .string()
                        .meta({
                          description:
                            'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      examples: [
                        {
                          bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                          headers: { 'Content-Type': { equalTo: 'application/json' } },
                          method: 'POST',
                          url: '/some/thing',
                        },
                      ],
                    })
                    .exactOptional(),
                  requiredScenarioState: z
                    .string()
                    .meta({
                      description:
                        'The required state of the scenario in order for this stub to be matched.',
                    })
                    .exactOptional(),
                  response: z
                    .object({
                      additionalProxyRequestHeaders: z
                        .object({})
                        .meta({
                          description:
                            'Extra request headers to send when proxying to another host.',
                        })
                        .exactOptional(),
                      base64Body: z
                        .string()
                        .meta({
                          description:
                            'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                        })
                        .exactOptional(),
                      body: z
                        .string()
                        .meta({
                          description:
                            'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                        })
                        .exactOptional(),
                      bodyFileName: z
                        .string()
                        .meta({
                          description:
                            'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                        })
                        .exactOptional(),
                      delayDistribution: z
                        .xor([
                          z
                            .object({
                              median: z.int().exactOptional(),
                              sigma: z.number().exactOptional(),
                              type: z.literal('lognormal').exactOptional(),
                            })
                            .meta({
                              description: 'Log normal randomly distributed response delay.',
                            }),
                          z
                            .object({
                              lower: z.int().exactOptional(),
                              type: z.literal('uniform').exactOptional(),
                              upper: z.int().exactOptional(),
                            })
                            .meta({ description: 'Uniformly distributed random response delay.' }),
                        ])
                        .meta({
                          description:
                            'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                        })
                        .exactOptional(),
                      fault: z
                        .enum([
                          'CONNECTION_RESET_BY_PEER',
                          'EMPTY_RESPONSE',
                          'MALFORMED_RESPONSE_CHUNK',
                          'RANDOM_DATA_THEN_CLOSE',
                        ])
                        .meta({
                          description: 'The fault to apply (instead of a full, valid response).',
                        })
                        .exactOptional(),
                      fixedDelayMilliseconds: z
                        .int()
                        .meta({
                          description:
                            'Number of milliseconds to delay be before sending the response.',
                        })
                        .exactOptional(),
                      fromConfiguredStub: z
                        .boolean()
                        .meta({
                          description:
                            'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                        })
                        .exactOptional(),
                      headers: z
                        .object({})
                        .meta({ description: 'Map of response headers to send' })
                        .exactOptional(),
                      jsonBody: z
                        .object({})
                        .meta({
                          description:
                            'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                        })
                        .exactOptional(),
                      proxyBaseUrl: z
                        .string()
                        .meta({
                          description: 'The base URL of the target to proxy matching requests to.',
                        })
                        .exactOptional(),
                      status: z
                        .int()
                        .meta({ description: 'The HTTP status code to be returned' })
                        .exactOptional(),
                      statusMessage: z
                        .string()
                        .meta({ description: 'The HTTP status message to be returned' })
                        .exactOptional(),
                      transformerParameters: z
                        .object({})
                        .meta({ description: 'Parameters to apply to response transformers.' })
                        .exactOptional(),
                      transformers: z
                        .array(z.string())
                        .meta({
                          description: 'List of names of transformers to apply to this response.',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  scenarioName: z
                    .string()
                    .meta({
                      description: 'The name of the scenario that this stub mapping is part of',
                    })
                    .exactOptional(),
                  uuid: z.string().meta({ description: 'Alias for the id' }).exactOptional(),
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
    validator('param', z.object({ stubMappingId: z.string() })),
    validator(
      'json',
      z.strictObject({
        id: z
          .string()
          .meta({ description: "This stub mapping's unique identifier" })
          .exactOptional(),
        metadata: z
          .object({})
          .meta({
            description:
              'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
          })
          .exactOptional(),
        name: z.string().meta({ description: "The stub mapping's name" }).exactOptional(),
        newScenarioState: z
          .string()
          .meta({
            description:
              'The new state for the scenario to be updated to after this stub is served.',
          })
          .exactOptional(),
        persistent: z
          .boolean()
          .meta({
            description:
              'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
          })
          .exactOptional(),
        postServeActions: z
          .object({})
          .meta({
            description:
              'A map of the names of post serve action extensions to trigger and their parameters.',
          })
          .exactOptional(),
        priority: z
          .int()
          .min(1)
          .meta({ description: "This stub mapping's priority relative to others. 1 is highest." })
          .exactOptional(),
        request: z
          .object({
            basicAuthCredentials: z
              .object({ password: z.string(), username: z.string() })
              .meta({ description: 'Pre-emptive basic auth credentials to match against' })
              .exactOptional(),
            bodyPatterns: z
              .array(z.object({}))
              .meta({
                description:
                  'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              })
              .exactOptional(),
            cookies: z
              .object({})
              .meta({
                description:
                  'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              })
              .exactOptional(),
            headers: z
              .object({})
              .meta({
                description:
                  'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              })
              .exactOptional(),
            method: z
              .string()
              .meta({ description: 'The HTTP request method e.g. GET' })
              .exactOptional(),
            queryParameters: z
              .object({})
              .meta({
                description:
                  'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description:
                  'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              })
              .exactOptional(),
            urlPath: z
              .string()
              .meta({
                description:
                  'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              })
              .exactOptional(),
            urlPathPattern: z
              .string()
              .meta({
                description:
                  'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              })
              .exactOptional(),
            urlPattern: z
              .string()
              .meta({
                description:
                  'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                headers: { 'Content-Type': { equalTo: 'application/json' } },
                method: 'POST',
                url: '/some/thing',
              },
            ],
          })
          .exactOptional(),
        requiredScenarioState: z
          .string()
          .meta({
            description: 'The required state of the scenario in order for this stub to be matched.',
          })
          .exactOptional(),
        response: z
          .object({
            additionalProxyRequestHeaders: z
              .object({})
              .meta({ description: 'Extra request headers to send when proxying to another host.' })
              .exactOptional(),
            base64Body: z
              .string()
              .meta({
                description:
                  'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
              })
              .exactOptional(),
            body: z
              .string()
              .meta({
                description:
                  'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
              })
              .exactOptional(),
            bodyFileName: z
              .string()
              .meta({
                description:
                  'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
              })
              .exactOptional(),
            delayDistribution: z
              .xor([
                z
                  .object({
                    median: z.int().exactOptional(),
                    sigma: z.number().exactOptional(),
                    type: z.literal('lognormal').exactOptional(),
                  })
                  .meta({ description: 'Log normal randomly distributed response delay.' }),
                z
                  .object({
                    lower: z.int().exactOptional(),
                    type: z.literal('uniform').exactOptional(),
                    upper: z.int().exactOptional(),
                  })
                  .meta({ description: 'Uniformly distributed random response delay.' }),
              ])
              .meta({
                description:
                  'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
              })
              .exactOptional(),
            fault: z
              .enum([
                'CONNECTION_RESET_BY_PEER',
                'EMPTY_RESPONSE',
                'MALFORMED_RESPONSE_CHUNK',
                'RANDOM_DATA_THEN_CLOSE',
              ])
              .meta({ description: 'The fault to apply (instead of a full, valid response).' })
              .exactOptional(),
            fixedDelayMilliseconds: z
              .int()
              .meta({
                description: 'Number of milliseconds to delay be before sending the response.',
              })
              .exactOptional(),
            fromConfiguredStub: z
              .boolean()
              .meta({
                description:
                  'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
              })
              .exactOptional(),
            headers: z
              .object({})
              .meta({ description: 'Map of response headers to send' })
              .exactOptional(),
            jsonBody: z
              .object({})
              .meta({
                description:
                  'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
              })
              .exactOptional(),
            proxyBaseUrl: z
              .string()
              .meta({ description: 'The base URL of the target to proxy matching requests to.' })
              .exactOptional(),
            status: z
              .int()
              .meta({ description: 'The HTTP status code to be returned' })
              .exactOptional(),
            statusMessage: z
              .string()
              .meta({ description: 'The HTTP status message to be returned' })
              .exactOptional(),
            transformerParameters: z
              .object({})
              .meta({ description: 'Parameters to apply to response transformers.' })
              .exactOptional(),
            transformers: z
              .array(z.string())
              .meta({ description: 'List of names of transformers to apply to this response.' })
              .exactOptional(),
          })
          .exactOptional(),
        scenarioName: z
          .string()
          .meta({ description: 'The name of the scenario that this stub mapping is part of' })
          .exactOptional(),
        uuid: z.string().meta({ description: 'Alias for the id' }).exactOptional(),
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
    validator('param', z.object({ stubMappingId: z.string() })),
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
                z.object({
                  nearMisses: z
                    .array(
                      z.object({
                        absoluteUrl: z
                          .string()
                          .meta({
                            description: 'The full URL to match against',
                            examples: ['http://localhost:56738/received-request/2'],
                          })
                          .exactOptional(),
                        body: z
                          .string()
                          .meta({
                            description: 'Body string to match against',
                            examples: ['Hello world'],
                          })
                          .exactOptional(),
                        cookies: z
                          .object({})
                          .meta({
                            description:
                              'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                            examples: [{}],
                          })
                          .exactOptional(),
                        headers: z
                          .object({})
                          .meta({
                            description:
                              'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                            examples: [
                              {
                                Connection: 'keep-alive',
                                Host: 'localhost:56738',
                                'User-Agent': 'Apache-HttpClient/4.5.1 (Java/1.7.0_51)',
                              },
                            ],
                          })
                          .exactOptional(),
                        method: z
                          .string()
                          .meta({ description: 'The HTTP request method', examples: ['GET'] })
                          .exactOptional(),
                        url: z
                          .string()
                          .meta({
                            description: 'The path and query to match exactly against',
                            examples: ['/received-request/2'],
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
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
      z.object({
        absoluteUrl: z
          .string()
          .meta({
            description: 'The full URL to match against',
            examples: ['http://localhost:56738/received-request/2'],
          })
          .exactOptional(),
        body: z
          .string()
          .meta({ description: 'Body string to match against', examples: ['Hello world'] })
          .exactOptional(),
        cookies: z
          .object({})
          .meta({
            description:
              'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            examples: [{}],
          })
          .exactOptional(),
        headers: z
          .object({})
          .meta({
            description:
              'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            examples: [
              {
                Connection: 'keep-alive',
                Host: 'localhost:56738',
                'User-Agent': 'Apache-HttpClient/4.5.1 (Java/1.7.0_51)',
              },
            ],
          })
          .exactOptional(),
        method: z
          .string()
          .meta({ description: 'The HTTP request method', examples: ['GET'] })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: 'The path and query to match exactly against',
            examples: ['/received-request/2'],
          })
          .exactOptional(),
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
                z.object({
                  nearMisses: z
                    .array(
                      z.object({
                        absoluteUrl: z
                          .string()
                          .meta({
                            description: 'The full URL to match against',
                            examples: ['http://localhost:56738/received-request/2'],
                          })
                          .exactOptional(),
                        body: z
                          .string()
                          .meta({
                            description: 'Body string to match against',
                            examples: ['Hello world'],
                          })
                          .exactOptional(),
                        cookies: z
                          .object({})
                          .meta({
                            description:
                              'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                            examples: [{}],
                          })
                          .exactOptional(),
                        headers: z
                          .object({})
                          .meta({
                            description:
                              'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                            examples: [
                              {
                                Connection: 'keep-alive',
                                Host: 'localhost:56738',
                                'User-Agent': 'Apache-HttpClient/4.5.1 (Java/1.7.0_51)',
                              },
                            ],
                          })
                          .exactOptional(),
                        method: z
                          .string()
                          .meta({ description: 'The HTTP request method', examples: ['GET'] })
                          .exactOptional(),
                        url: z
                          .string()
                          .meta({
                            description: 'The path and query to match exactly against',
                            examples: ['/received-request/2'],
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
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
      z
        .object({
          basicAuthCredentials: z
            .object({ password: z.string(), username: z.string() })
            .meta({ description: 'Pre-emptive basic auth credentials to match against' })
            .exactOptional(),
          bodyPatterns: z
            .array(z.object({}))
            .meta({
              description:
                'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            })
            .exactOptional(),
          cookies: z
            .object({})
            .meta({
              description:
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            })
            .exactOptional(),
          headers: z
            .object({})
            .meta({
              description:
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            })
            .exactOptional(),
          method: z
            .string()
            .meta({ description: 'The HTTP request method e.g. GET' })
            .exactOptional(),
          queryParameters: z
            .object({})
            .meta({
              description:
                'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description:
                'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            })
            .exactOptional(),
          urlPath: z
            .string()
            .meta({
              description:
                'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            })
            .exactOptional(),
          urlPathPattern: z
            .string()
            .meta({
              description:
                'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            })
            .exactOptional(),
          urlPattern: z
            .string()
            .meta({
              description:
                'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            })
            .exactOptional(),
        })
        .meta({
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
                z.strictObject({
                  mappings: z
                    .array(
                      z.strictObject({
                        id: z
                          .string()
                          .meta({ description: "This stub mapping's unique identifier" })
                          .exactOptional(),
                        metadata: z
                          .object({})
                          .meta({
                            description:
                              'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                          })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: "The stub mapping's name" })
                          .exactOptional(),
                        newScenarioState: z
                          .string()
                          .meta({
                            description:
                              'The new state for the scenario to be updated to after this stub is served.',
                          })
                          .exactOptional(),
                        persistent: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                          })
                          .exactOptional(),
                        postServeActions: z
                          .object({})
                          .meta({
                            description:
                              'A map of the names of post serve action extensions to trigger and their parameters.',
                          })
                          .exactOptional(),
                        priority: z
                          .int()
                          .min(1)
                          .meta({
                            description:
                              "This stub mapping's priority relative to others. 1 is highest.",
                          })
                          .exactOptional(),
                        request: z
                          .object({
                            basicAuthCredentials: z
                              .object({ password: z.string(), username: z.string() })
                              .meta({
                                description: 'Pre-emptive basic auth credentials to match against',
                              })
                              .exactOptional(),
                            bodyPatterns: z
                              .array(z.object({}))
                              .meta({
                                description:
                                  'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                              })
                              .exactOptional(),
                            cookies: z
                              .object({})
                              .meta({
                                description:
                                  'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                              })
                              .exactOptional(),
                            headers: z
                              .object({})
                              .meta({
                                description:
                                  'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                              })
                              .exactOptional(),
                            method: z
                              .string()
                              .meta({ description: 'The HTTP request method e.g. GET' })
                              .exactOptional(),
                            queryParameters: z
                              .object({})
                              .meta({
                                description:
                                  'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                              })
                              .exactOptional(),
                            url: z
                              .string()
                              .meta({
                                description:
                                  'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                              })
                              .exactOptional(),
                            urlPath: z
                              .string()
                              .meta({
                                description:
                                  'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                              })
                              .exactOptional(),
                            urlPathPattern: z
                              .string()
                              .meta({
                                description:
                                  'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                              })
                              .exactOptional(),
                            urlPattern: z
                              .string()
                              .meta({
                                description:
                                  'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            examples: [
                              {
                                bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                                headers: { 'Content-Type': { equalTo: 'application/json' } },
                                method: 'POST',
                                url: '/some/thing',
                              },
                            ],
                          })
                          .exactOptional(),
                        requiredScenarioState: z
                          .string()
                          .meta({
                            description:
                              'The required state of the scenario in order for this stub to be matched.',
                          })
                          .exactOptional(),
                        response: z
                          .object({
                            additionalProxyRequestHeaders: z
                              .object({})
                              .meta({
                                description:
                                  'Extra request headers to send when proxying to another host.',
                              })
                              .exactOptional(),
                            base64Body: z
                              .string()
                              .meta({
                                description:
                                  'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                              })
                              .exactOptional(),
                            body: z
                              .string()
                              .meta({
                                description:
                                  'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                              })
                              .exactOptional(),
                            bodyFileName: z
                              .string()
                              .meta({
                                description:
                                  'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                              })
                              .exactOptional(),
                            delayDistribution: z
                              .xor([
                                z
                                  .object({
                                    median: z.int().exactOptional(),
                                    sigma: z.number().exactOptional(),
                                    type: z.literal('lognormal').exactOptional(),
                                  })
                                  .meta({
                                    description: 'Log normal randomly distributed response delay.',
                                  }),
                                z
                                  .object({
                                    lower: z.int().exactOptional(),
                                    type: z.literal('uniform').exactOptional(),
                                    upper: z.int().exactOptional(),
                                  })
                                  .meta({
                                    description: 'Uniformly distributed random response delay.',
                                  }),
                              ])
                              .meta({
                                description:
                                  'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                              })
                              .exactOptional(),
                            fault: z
                              .enum([
                                'CONNECTION_RESET_BY_PEER',
                                'EMPTY_RESPONSE',
                                'MALFORMED_RESPONSE_CHUNK',
                                'RANDOM_DATA_THEN_CLOSE',
                              ])
                              .meta({
                                description:
                                  'The fault to apply (instead of a full, valid response).',
                              })
                              .exactOptional(),
                            fixedDelayMilliseconds: z
                              .int()
                              .meta({
                                description:
                                  'Number of milliseconds to delay be before sending the response.',
                              })
                              .exactOptional(),
                            fromConfiguredStub: z
                              .boolean()
                              .meta({
                                description:
                                  'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                              })
                              .exactOptional(),
                            headers: z
                              .object({})
                              .meta({ description: 'Map of response headers to send' })
                              .exactOptional(),
                            jsonBody: z
                              .object({})
                              .meta({
                                description:
                                  'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                              })
                              .exactOptional(),
                            proxyBaseUrl: z
                              .string()
                              .meta({
                                description:
                                  'The base URL of the target to proxy matching requests to.',
                              })
                              .exactOptional(),
                            status: z
                              .int()
                              .meta({ description: 'The HTTP status code to be returned' })
                              .exactOptional(),
                            statusMessage: z
                              .string()
                              .meta({ description: 'The HTTP status message to be returned' })
                              .exactOptional(),
                            transformerParameters: z
                              .object({})
                              .meta({
                                description: 'Parameters to apply to response transformers.',
                              })
                              .exactOptional(),
                            transformers: z
                              .array(z.string())
                              .meta({
                                description:
                                  'List of names of transformers to apply to this response.',
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        scenarioName: z
                          .string()
                          .meta({
                            description:
                              'The name of the scenario that this stub mapping is part of',
                          })
                          .exactOptional(),
                        uuid: z.string().meta({ description: 'Alias for the id' }).exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  meta: z.object({ total: z.int().meta({ examples: [4] }) }).exactOptional(),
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
      z.intersection(
        z.object({
          captureHeaders: z
            .record(z.string(), z.strictObject({ caseInsensitive: z.boolean().exactOptional() }))
            .meta({
              description:
                'Headers from the request to include in the generated stub mappings, mapped to parameter objects. The only parameter available is "caseInsensitive", which defaults to false',
              examples: [{ Accept: {}, 'Content-Type': { caseInsensitive: true } }],
            })
            .exactOptional(),
          extractBodyCriteria: z
            .object({
              binarySizeThreshold: z
                .string()
                .default('0')
                .meta({
                  description:
                    'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
                  examples: ['18.2 GB'],
                })
                .exactOptional(),
              textSizeThreshold: z
                .string()
                .default('0')
                .meta({
                  description:
                    'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
                  examples: ['18.2 GB'],
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Criteria for extracting response bodies to a separate file instead of including it in the stub mapping',
              examples: [[{ binarySizeThreshold: '1 Mb', textSizeThreshold: '2 kb' }]],
            })
            .exactOptional(),
          persist: z
            .boolean()
            .default(true)
            .meta({
              description: 'Whether to save stub mappings to the file system or just return them',
            })
            .exactOptional(),
          repeatsAsScenarios: z
            .boolean()
            .default(true)
            .meta({
              description:
                'When true, duplicate requests will be added to a Scenario. When false, duplicates are discarded',
            })
            .exactOptional(),
          requestBodyPattern: z
            .xor([
              z
                .object({
                  caseInsensitive: z
                    .boolean()
                    .default(false)
                    .meta({
                      description:
                        'If equalTo is used, match body use case-insensitive string comparison',
                    })
                    .exactOptional(),
                  ignoreArrayOrder: z
                    .boolean()
                    .default(true)
                    .meta({ description: 'If equalToJson is used, ignore order of array elements' })
                    .exactOptional(),
                  ignoreExtraElements: z
                    .boolean()
                    .default(true)
                    .meta({
                      description:
                        'If equalToJson is used, matcher ignores extra elements in objects',
                    })
                    .exactOptional(),
                  matcher: z.literal('auto').exactOptional(),
                })
                .meta({
                  description:
                    'Automatically determine matcher based on content type (the default)',
                }),
              z
                .object({
                  caseInsensitive: z
                    .boolean()
                    .default(false)
                    .meta({ description: 'Match body using case-insensitive string comparison' })
                    .exactOptional(),
                  matcher: z.literal('equalTo').exactOptional(),
                })
                .meta({ description: 'Always match request bodies using equalTo' }),
              z
                .object({
                  ignoreArrayOrder: z
                    .boolean()
                    .default(true)
                    .meta({ description: 'Ignore order of array elements' })
                    .exactOptional(),
                  ignoreExtraElements: z
                    .boolean()
                    .default(true)
                    .meta({ description: 'Ignore extra elements in objects' })
                    .exactOptional(),
                  matcher: z.literal('equalToJson').exactOptional(),
                })
                .meta({ description: 'Always match request bodies using equalToJson' }),
              z
                .object({ matcher: z.literal('equalToXml').exactOptional() })
                .meta({ description: 'Always match request bodies using equalToXml' }),
            ])
            .meta({
              description: 'Control the request body matcher used in generated stub mappings',
            })
            .exactOptional(),
          transformerParameters: z
            .object({})
            .meta({
              description:
                'List of names of stub mappings transformers to apply to generated stubs',
            })
            .exactOptional(),
          transformers: z
            .array(z.string())
            .meta({ description: 'Parameters to pass to stub mapping transformers' })
            .exactOptional(),
        }),
        z.object({
          filters: z
            .intersection(
              z
                .object({ ids: z.array(z.string()).exactOptional() })
                .meta({ description: 'Filter requests for which to create stub mapping' }),
              z
                .object({
                  basicAuthCredentials: z
                    .object({ password: z.string(), username: z.string() })
                    .meta({ description: 'Pre-emptive basic auth credentials to match against' })
                    .exactOptional(),
                  bodyPatterns: z
                    .array(z.object({}))
                    .meta({
                      description:
                        'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    })
                    .exactOptional(),
                  cookies: z
                    .object({})
                    .meta({
                      description:
                        'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    })
                    .exactOptional(),
                  headers: z
                    .object({})
                    .meta({
                      description:
                        'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    })
                    .exactOptional(),
                  method: z
                    .string()
                    .meta({ description: 'The HTTP request method e.g. GET' })
                    .exactOptional(),
                  queryParameters: z
                    .object({})
                    .meta({
                      description:
                        'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description:
                        'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    })
                    .exactOptional(),
                  urlPath: z
                    .string()
                    .meta({
                      description:
                        'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    })
                    .exactOptional(),
                  urlPathPattern: z
                    .string()
                    .meta({
                      description:
                        'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    })
                    .exactOptional(),
                  urlPattern: z
                    .string()
                    .meta({
                      description:
                        'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    })
                    .exactOptional(),
                })
                .meta({
                  examples: [
                    {
                      bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                      headers: { 'Content-Type': { equalTo: 'application/json' } },
                      method: 'POST',
                      url: '/some/thing',
                    },
                  ],
                }),
            )
            .exactOptional(),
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
      z.intersection(
        z.object({
          captureHeaders: z
            .record(z.string(), z.strictObject({ caseInsensitive: z.boolean().exactOptional() }))
            .meta({
              description:
                'Headers from the request to include in the generated stub mappings, mapped to parameter objects. The only parameter available is "caseInsensitive", which defaults to false',
              examples: [{ Accept: {}, 'Content-Type': { caseInsensitive: true } }],
            })
            .exactOptional(),
          extractBodyCriteria: z
            .object({
              binarySizeThreshold: z
                .string()
                .default('0')
                .meta({
                  description:
                    'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
                  examples: ['18.2 GB'],
                })
                .exactOptional(),
              textSizeThreshold: z
                .string()
                .default('0')
                .meta({
                  description:
                    'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
                  examples: ['18.2 GB'],
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Criteria for extracting response bodies to a separate file instead of including it in the stub mapping',
              examples: [[{ binarySizeThreshold: '1 Mb', textSizeThreshold: '2 kb' }]],
            })
            .exactOptional(),
          persist: z
            .boolean()
            .default(true)
            .meta({
              description: 'Whether to save stub mappings to the file system or just return them',
            })
            .exactOptional(),
          repeatsAsScenarios: z
            .boolean()
            .default(true)
            .meta({
              description:
                'When true, duplicate requests will be added to a Scenario. When false, duplicates are discarded',
            })
            .exactOptional(),
          requestBodyPattern: z
            .xor([
              z
                .object({
                  caseInsensitive: z
                    .boolean()
                    .default(false)
                    .meta({
                      description:
                        'If equalTo is used, match body use case-insensitive string comparison',
                    })
                    .exactOptional(),
                  ignoreArrayOrder: z
                    .boolean()
                    .default(true)
                    .meta({ description: 'If equalToJson is used, ignore order of array elements' })
                    .exactOptional(),
                  ignoreExtraElements: z
                    .boolean()
                    .default(true)
                    .meta({
                      description:
                        'If equalToJson is used, matcher ignores extra elements in objects',
                    })
                    .exactOptional(),
                  matcher: z.literal('auto').exactOptional(),
                })
                .meta({
                  description:
                    'Automatically determine matcher based on content type (the default)',
                }),
              z
                .object({
                  caseInsensitive: z
                    .boolean()
                    .default(false)
                    .meta({ description: 'Match body using case-insensitive string comparison' })
                    .exactOptional(),
                  matcher: z.literal('equalTo').exactOptional(),
                })
                .meta({ description: 'Always match request bodies using equalTo' }),
              z
                .object({
                  ignoreArrayOrder: z
                    .boolean()
                    .default(true)
                    .meta({ description: 'Ignore order of array elements' })
                    .exactOptional(),
                  ignoreExtraElements: z
                    .boolean()
                    .default(true)
                    .meta({ description: 'Ignore extra elements in objects' })
                    .exactOptional(),
                  matcher: z.literal('equalToJson').exactOptional(),
                })
                .meta({ description: 'Always match request bodies using equalToJson' }),
              z
                .object({ matcher: z.literal('equalToXml').exactOptional() })
                .meta({ description: 'Always match request bodies using equalToXml' }),
            ])
            .meta({
              description: 'Control the request body matcher used in generated stub mappings',
            })
            .exactOptional(),
          transformerParameters: z
            .object({})
            .meta({
              description:
                'List of names of stub mappings transformers to apply to generated stubs',
            })
            .exactOptional(),
          transformers: z
            .array(z.string())
            .meta({ description: 'Parameters to pass to stub mapping transformers' })
            .exactOptional(),
        }),
        z.object({
          filters: z
            .intersection(
              z
                .object({
                  basicAuthCredentials: z
                    .object({ password: z.string(), username: z.string() })
                    .meta({ description: 'Pre-emptive basic auth credentials to match against' })
                    .exactOptional(),
                  bodyPatterns: z
                    .array(z.object({}))
                    .meta({
                      description:
                        'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    })
                    .exactOptional(),
                  cookies: z
                    .object({})
                    .meta({
                      description:
                        'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    })
                    .exactOptional(),
                  headers: z
                    .object({})
                    .meta({
                      description:
                        'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    })
                    .exactOptional(),
                  method: z
                    .string()
                    .meta({ description: 'The HTTP request method e.g. GET' })
                    .exactOptional(),
                  queryParameters: z
                    .object({})
                    .meta({
                      description:
                        'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description:
                        'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    })
                    .exactOptional(),
                  urlPath: z
                    .string()
                    .meta({
                      description:
                        'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    })
                    .exactOptional(),
                  urlPathPattern: z
                    .string()
                    .meta({
                      description:
                        'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    })
                    .exactOptional(),
                  urlPattern: z
                    .string()
                    .meta({
                      description:
                        'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                    })
                    .exactOptional(),
                })
                .meta({
                  examples: [
                    {
                      bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                      headers: { 'Content-Type': { equalTo: 'application/json' } },
                      method: 'POST',
                      url: '/some/thing',
                    },
                  ],
                }),
              z.any().meta({ description: 'Filter requests for which to create stub mapping' }),
            )
            .exactOptional(),
          targetBaseUrl: z
            .string()
            .meta({
              description: 'Target URL when using the record and playback API',
              examples: ['http://example.mocklab.io'],
            })
            .exactOptional(),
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
                z.object({
                  status: z
                    .enum(['NeverStarted', 'Recording', 'Stopped'])
                    .meta({ examples: ['Stopped'] })
                    .exactOptional(),
                }),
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
                z.strictObject({
                  mappings: z
                    .array(
                      z.strictObject({
                        id: z
                          .string()
                          .meta({ description: "This stub mapping's unique identifier" })
                          .exactOptional(),
                        metadata: z
                          .object({})
                          .meta({
                            description:
                              'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
                          })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: "The stub mapping's name" })
                          .exactOptional(),
                        newScenarioState: z
                          .string()
                          .meta({
                            description:
                              'The new state for the scenario to be updated to after this stub is served.',
                          })
                          .exactOptional(),
                        persistent: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
                          })
                          .exactOptional(),
                        postServeActions: z
                          .object({})
                          .meta({
                            description:
                              'A map of the names of post serve action extensions to trigger and their parameters.',
                          })
                          .exactOptional(),
                        priority: z
                          .int()
                          .min(1)
                          .meta({
                            description:
                              "This stub mapping's priority relative to others. 1 is highest.",
                          })
                          .exactOptional(),
                        request: z
                          .object({
                            basicAuthCredentials: z
                              .object({ password: z.string(), username: z.string() })
                              .meta({
                                description: 'Pre-emptive basic auth credentials to match against',
                              })
                              .exactOptional(),
                            bodyPatterns: z
                              .array(z.object({}))
                              .meta({
                                description:
                                  'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                              })
                              .exactOptional(),
                            cookies: z
                              .object({})
                              .meta({
                                description:
                                  'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                              })
                              .exactOptional(),
                            headers: z
                              .object({})
                              .meta({
                                description:
                                  'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                              })
                              .exactOptional(),
                            method: z
                              .string()
                              .meta({ description: 'The HTTP request method e.g. GET' })
                              .exactOptional(),
                            queryParameters: z
                              .object({})
                              .meta({
                                description:
                                  'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                              })
                              .exactOptional(),
                            url: z
                              .string()
                              .meta({
                                description:
                                  'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                              })
                              .exactOptional(),
                            urlPath: z
                              .string()
                              .meta({
                                description:
                                  'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                              })
                              .exactOptional(),
                            urlPathPattern: z
                              .string()
                              .meta({
                                description:
                                  'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                              })
                              .exactOptional(),
                            urlPattern: z
                              .string()
                              .meta({
                                description:
                                  'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            examples: [
                              {
                                bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
                                headers: { 'Content-Type': { equalTo: 'application/json' } },
                                method: 'POST',
                                url: '/some/thing',
                              },
                            ],
                          })
                          .exactOptional(),
                        requiredScenarioState: z
                          .string()
                          .meta({
                            description:
                              'The required state of the scenario in order for this stub to be matched.',
                          })
                          .exactOptional(),
                        response: z
                          .object({
                            additionalProxyRequestHeaders: z
                              .object({})
                              .meta({
                                description:
                                  'Extra request headers to send when proxying to another host.',
                              })
                              .exactOptional(),
                            base64Body: z
                              .string()
                              .meta({
                                description:
                                  'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                              })
                              .exactOptional(),
                            body: z
                              .string()
                              .meta({
                                description:
                                  'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                              })
                              .exactOptional(),
                            bodyFileName: z
                              .string()
                              .meta({
                                description:
                                  'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                              })
                              .exactOptional(),
                            delayDistribution: z
                              .xor([
                                z
                                  .object({
                                    median: z.int().exactOptional(),
                                    sigma: z.number().exactOptional(),
                                    type: z.literal('lognormal').exactOptional(),
                                  })
                                  .meta({
                                    description: 'Log normal randomly distributed response delay.',
                                  }),
                                z
                                  .object({
                                    lower: z.int().exactOptional(),
                                    type: z.literal('uniform').exactOptional(),
                                    upper: z.int().exactOptional(),
                                  })
                                  .meta({
                                    description: 'Uniformly distributed random response delay.',
                                  }),
                              ])
                              .meta({
                                description:
                                  'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
                              })
                              .exactOptional(),
                            fault: z
                              .enum([
                                'CONNECTION_RESET_BY_PEER',
                                'EMPTY_RESPONSE',
                                'MALFORMED_RESPONSE_CHUNK',
                                'RANDOM_DATA_THEN_CLOSE',
                              ])
                              .meta({
                                description:
                                  'The fault to apply (instead of a full, valid response).',
                              })
                              .exactOptional(),
                            fixedDelayMilliseconds: z
                              .int()
                              .meta({
                                description:
                                  'Number of milliseconds to delay be before sending the response.',
                              })
                              .exactOptional(),
                            fromConfiguredStub: z
                              .boolean()
                              .meta({
                                description:
                                  'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
                              })
                              .exactOptional(),
                            headers: z
                              .object({})
                              .meta({ description: 'Map of response headers to send' })
                              .exactOptional(),
                            jsonBody: z
                              .object({})
                              .meta({
                                description:
                                  'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
                              })
                              .exactOptional(),
                            proxyBaseUrl: z
                              .string()
                              .meta({
                                description:
                                  'The base URL of the target to proxy matching requests to.',
                              })
                              .exactOptional(),
                            status: z
                              .int()
                              .meta({ description: 'The HTTP status code to be returned' })
                              .exactOptional(),
                            statusMessage: z
                              .string()
                              .meta({ description: 'The HTTP status message to be returned' })
                              .exactOptional(),
                            transformerParameters: z
                              .object({})
                              .meta({
                                description: 'Parameters to apply to response transformers.',
                              })
                              .exactOptional(),
                            transformers: z
                              .array(z.string())
                              .meta({
                                description:
                                  'List of names of transformers to apply to this response.',
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        scenarioName: z
                          .string()
                          .meta({
                            description:
                              'The name of the scenario that this stub mapping is part of',
                          })
                          .exactOptional(),
                        uuid: z.string().meta({ description: 'Alias for the id' }).exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  meta: z.object({ total: z.int().meta({ examples: [4] }) }).exactOptional(),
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
    validator(
      'query',
      z.object({ limit: z.string().exactOptional(), since: z.string().exactOptional() }),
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
                z.object({
                  count: z
                    .int()
                    .meta({ examples: [4] })
                    .exactOptional(),
                }),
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
      z
        .object({
          basicAuthCredentials: z
            .object({ password: z.string(), username: z.string() })
            .meta({ description: 'Pre-emptive basic auth credentials to match against' })
            .exactOptional(),
          bodyPatterns: z
            .array(z.object({}))
            .meta({
              description:
                'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            })
            .exactOptional(),
          cookies: z
            .object({})
            .meta({
              description:
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            })
            .exactOptional(),
          headers: z
            .object({})
            .meta({
              description:
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            })
            .exactOptional(),
          method: z
            .string()
            .meta({ description: 'The HTTP request method e.g. GET' })
            .exactOptional(),
          queryParameters: z
            .object({})
            .meta({
              description:
                'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description:
                'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            })
            .exactOptional(),
          urlPath: z
            .string()
            .meta({
              description:
                'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            })
            .exactOptional(),
          urlPathPattern: z
            .string()
            .meta({
              description:
                'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            })
            .exactOptional(),
          urlPattern: z
            .string()
            .meta({
              description:
                'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            })
            .exactOptional(),
        })
        .meta({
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
      z
        .object({
          basicAuthCredentials: z
            .object({ password: z.string(), username: z.string() })
            .meta({ description: 'Pre-emptive basic auth credentials to match against' })
            .exactOptional(),
          bodyPatterns: z
            .array(z.object({}))
            .meta({
              description:
                'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            })
            .exactOptional(),
          cookies: z
            .object({})
            .meta({
              description:
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            })
            .exactOptional(),
          headers: z
            .object({})
            .meta({
              description:
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            })
            .exactOptional(),
          method: z
            .string()
            .meta({ description: 'The HTTP request method e.g. GET' })
            .exactOptional(),
          queryParameters: z
            .object({})
            .meta({
              description:
                'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description:
                'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            })
            .exactOptional(),
          urlPath: z
            .string()
            .meta({
              description:
                'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            })
            .exactOptional(),
          urlPathPattern: z
            .string()
            .meta({
              description:
                'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            })
            .exactOptional(),
          urlPattern: z
            .string()
            .meta({
              description:
                'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            })
            .exactOptional(),
        })
        .meta({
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
      z
        .object({
          basicAuthCredentials: z
            .object({ password: z.string(), username: z.string() })
            .meta({ description: 'Pre-emptive basic auth credentials to match against' })
            .exactOptional(),
          bodyPatterns: z
            .array(z.object({}))
            .meta({
              description:
                'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            })
            .exactOptional(),
          cookies: z
            .object({})
            .meta({
              description:
                'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            })
            .exactOptional(),
          headers: z
            .object({})
            .meta({
              description:
                'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            })
            .exactOptional(),
          method: z
            .string()
            .meta({ description: 'The HTTP request method e.g. GET' })
            .exactOptional(),
          queryParameters: z
            .object({})
            .meta({
              description:
                'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description:
                'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            })
            .exactOptional(),
          urlPath: z
            .string()
            .meta({
              description:
                'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            })
            .exactOptional(),
          urlPathPattern: z
            .string()
            .meta({
              description:
                'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            })
            .exactOptional(),
          urlPattern: z
            .string()
            .meta({
              description:
                'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            })
            .exactOptional(),
        })
        .meta({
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
      z.xor([
        z.object({ caseInsensitive: z.boolean().exactOptional(), equalTo: z.boolean() }),
        z.object({ contains: z.string() }),
        z.object({ matches: z.string() }),
        z.object({ doesNotMatch: z.string() }),
        z.object({ equalToJson: z.string() }),
        z.object({
          ignoreArrayOrder: z.boolean().exactOptional(),
          ignoreExtraElements: z.boolean().exactOptional(),
          matchesJsonPath: z.string(),
        }),
        z.object({ equalToXml: z.string() }),
        z.object({
          matchesXpath: z.string(),
          namespaces: z.object({}).exactOptional(),
          valuePattern: z.object({}).exactOptional(),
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
                z.object({
                  nearMisses: z
                    .array(
                      z.object({
                        absoluteUrl: z
                          .string()
                          .meta({
                            description: 'The full URL to match against',
                            examples: ['http://localhost:56738/received-request/2'],
                          })
                          .exactOptional(),
                        body: z
                          .string()
                          .meta({
                            description: 'Body string to match against',
                            examples: ['Hello world'],
                          })
                          .exactOptional(),
                        cookies: z
                          .object({})
                          .meta({
                            description:
                              'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                            examples: [{}],
                          })
                          .exactOptional(),
                        headers: z
                          .object({})
                          .meta({
                            description:
                              'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                            examples: [
                              {
                                Connection: 'keep-alive',
                                Host: 'localhost:56738',
                                'User-Agent': 'Apache-HttpClient/4.5.1 (Java/1.7.0_51)',
                              },
                            ],
                          })
                          .exactOptional(),
                        method: z
                          .string()
                          .meta({ description: 'The HTTP request method', examples: ['GET'] })
                          .exactOptional(),
                        url: z
                          .string()
                          .meta({
                            description: 'The path and query to match exactly against',
                            examples: ['/received-request/2'],
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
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
    validator('param', z.object({ requestId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/__admin/requests/:requestId',
    describeRoute({
      responses: { '200': { description: 'Successfully deleted' } },
      summary: 'Delete request by ID',
      tags: ['Requests'],
    }),
    validator('param', z.object({ requestId: z.string() })),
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
                z.object({
                  scenarios: z
                    .array(
                      z.object({
                        id: z
                          .string()
                          .meta({
                            description: 'The scenario ID',
                            examples: ['c8d249ec-d86d-48b1-88a8-a660e6848042'],
                          })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'The scenario name', examples: ['my_scenario'] })
                          .exactOptional(),
                        possibleStates: z
                          .array(
                            z
                              .string()
                              .default('Started')
                              .meta({ description: 'All the states this scenario can be in' }),
                          )
                          .meta({ examples: [['Started', 'state_1', 'state_2']] })
                          .exactOptional(),
                        state: z
                          .string()
                          .default('Started')
                          .meta({
                            description: 'The current state of this scenario',
                            examples: ['state_2'],
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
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
      z.intersection(
        z.xor([
          z
            .object({
              median: z.int().exactOptional(),
              sigma: z.number().exactOptional(),
              type: z.literal('lognormal').exactOptional(),
            })
            .meta({ description: 'Log normal randomly distributed response delay.' }),
          z
            .object({
              lower: z.int().exactOptional(),
              type: z.literal('uniform').exactOptional(),
              upper: z.int().exactOptional(),
            })
            .meta({ description: 'Uniformly distributed random response delay.' }),
        ]),
        z
          .object({ fixedDelay: z.number().exactOptional() })
          .meta({ examples: [{ fixedDelay: 500 }] }),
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
