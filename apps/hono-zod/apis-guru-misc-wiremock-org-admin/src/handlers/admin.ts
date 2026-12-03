import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminHandler = new Hono()
  .get(
    '/__admin/mappings',
    sValidator(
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
    sValidator(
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
  .delete('/__admin/mappings', (c) => { throw new Error('Not implemented') })
  .post(
    '/__admin/mappings/find-by-metadata',
    sValidator(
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
  .post('/__admin/mappings/import', (c) => { throw new Error('Not implemented') })
  .post(
    '/__admin/mappings/remove-by-metadata',
    sValidator(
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
  .post('/__admin/mappings/reset', (c) => { throw new Error('Not implemented') })
  .post('/__admin/mappings/save', (c) => { throw new Error('Not implemented') })
  .get(
    '/__admin/mappings/:stubMappingId',
    sValidator('param', z.object({ stubMappingId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/__admin/mappings/:stubMappingId',
    sValidator('param', z.object({ stubMappingId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ stubMappingId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/__admin/near-misses/request',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
  .get('/__admin/recordings/status', (c) => { throw new Error('Not implemented') })
  .post('/__admin/recordings/stop', (c) => { throw new Error('Not implemented') })
  .get(
    '/__admin/requests',
    sValidator(
      'query',
      z.object({ limit: z.string().exactOptional(), since: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/__admin/requests', (c) => { throw new Error('Not implemented') })
  .post(
    '/__admin/requests/count',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
  .post('/__admin/requests/reset', (c) => { throw new Error('Not implemented') })
  .get('/__admin/requests/unmatched', (c) => { throw new Error('Not implemented') })
  .get('/__admin/requests/unmatched/near-misses', (c) => { throw new Error('Not implemented') })
  .get(
    '/__admin/requests/:requestId',
    sValidator('param', z.object({ requestId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/__admin/requests/:requestId',
    sValidator('param', z.object({ requestId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/__admin/reset', (c) => { throw new Error('Not implemented') })
  .get('/__admin/scenarios', (c) => { throw new Error('Not implemented') })
  .post('/__admin/scenarios/reset', (c) => { throw new Error('Not implemented') })
  .post(
    '/__admin/settings',
    sValidator(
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
  .post('/__admin/shutdown', (c) => { throw new Error('Not implemented') })
