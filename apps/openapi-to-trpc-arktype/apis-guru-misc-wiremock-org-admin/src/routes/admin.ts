import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const adminRouter = t.router({
  getAdminMappings: t.procedure
    .input(type({ 'limit?': 'number.integer', 'offset?': 'number.integer' }))
    .output(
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
        ).array(),
        'meta?': type({ total: 'number.integer' }),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminMappings: t.procedure
    .input(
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
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminMappings: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminMappingsFindByMetadata: t.procedure
    .input(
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
    )
    .output(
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
        ).array(),
        'meta?': type({ total: 'number.integer' }),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminMappingsImport: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminMappingsRemoveByMetadata: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminMappingsReset: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminMappingsSave: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminMappingsStubMappingId: t.procedure
    .input(type({ stubMappingId: 'string' }))
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminMappingsStubMappingId: t.procedure
    .input(
      type({
        stubMappingId: 'string',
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
      }),
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminMappingsStubMappingId: t.procedure
    .input(type({ stubMappingId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminNearMissesRequest: t.procedure
    .input(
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
    )
    .output(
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
            'url?': type('string').describe('The path and query to match exactly against'),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminNearMissesRequestPattern: t.procedure
    .input(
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
    )
    .output(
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
            'url?': type('string').describe('The path and query to match exactly against'),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRecordingsSnapshot: t.procedure
    .input(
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
    )
    .output(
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
        ).array(),
        'meta?': type({ total: 'number.integer' }),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRecordingsStart: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRecordingsStatus: t.procedure
    .output(type({ 'status?': "'NeverStarted' | 'Recording' | 'Stopped'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRecordingsStop: t.procedure
    .output(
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
        ).array(),
        'meta?': type({ total: 'number.integer' }),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRequests: t.procedure
    .input(type({ 'limit?': 'string', 'since?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRequests: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminRequestsCount: t.procedure
    .input(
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
    )
    .output(type({ 'count?': 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRequestsFind: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRequestsRemove: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRequestsRemoveByMetadata: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRequestsReset: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminRequestsUnmatched: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminRequestsUnmatchedNearMisses: t.procedure
    .output(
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
            'url?': type('string').describe('The path and query to match exactly against'),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRequestsRequestId: t.procedure.input(type({ requestId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAdminRequestsRequestId: t.procedure.input(type({ requestId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminReset: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminScenarios: t.procedure
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminScenariosReset: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminSettings: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminShutdown: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
