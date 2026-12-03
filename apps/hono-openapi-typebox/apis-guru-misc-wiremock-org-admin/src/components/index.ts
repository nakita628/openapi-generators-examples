import { resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const RequestPatternRequestBody = {
  content: {
    'application/json': {
      example: {
        headers: { 'Content-Type': { matches: '.*/xml' } },
        method: 'POST',
        url: '/resource',
      },
      schema: resolver(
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
      schema: resolver(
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
                  description:
                    'Whether to save stub mappings to the file system or just return them',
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
                  {
                    description: 'Control the request body matcher used in generated stub mappings',
                  },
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
      schema: resolver(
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
                  description:
                    'Whether to save stub mappings to the file system or just return them',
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
                  {
                    description: 'Control the request body matcher used in generated stub mappings',
                  },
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
                      {
                        description: 'Extra request headers to send when proxying to another host.',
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
                    Type.Object(
                      {},
                      { description: 'Parameters to apply to response transformers.' },
                    ),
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
          }),
        ),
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
                      {
                        description: 'Extra request headers to send when proxying to another host.',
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
                    Type.Object(
                      {},
                      { description: 'Parameters to apply to response transformers.' },
                    ),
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
    },
  },
  description: 'The stub mapping',
}
