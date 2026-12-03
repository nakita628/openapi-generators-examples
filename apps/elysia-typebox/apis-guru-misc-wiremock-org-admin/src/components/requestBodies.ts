import { t } from 'elysia'

export const RequestPatternRequestBodySchema = t.Object(
  {
    basicAuthCredentials: t.Optional(
      t.Object(
        { password: t.String(), username: t.String() },
        { description: 'Pre-emptive basic auth credentials to match against' },
      ),
    ),
    bodyPatterns: t.Optional(
      t.Array(t.Object({}), {
        description:
          'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
      }),
    ),
    cookies: t.Optional(
      t.Object(
        {},
        {
          description:
            'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        },
      ),
    ),
    headers: t.Optional(
      t.Object(
        {},
        {
          description:
            'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        },
      ),
    ),
    method: t.Optional(t.String({ description: 'The HTTP request method e.g. GET' })),
    queryParameters: t.Optional(
      t.Object(
        {},
        {
          description:
            'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
        },
      ),
    ),
    url: t.Optional(
      t.String({
        description:
          'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
      }),
    ),
    urlPath: t.Optional(
      t.String({
        description:
          'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
      }),
    ),
    urlPathPattern: t.Optional(
      t.String({
        description:
          'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
      }),
    ),
    urlPattern: t.Optional(
      t.String({
        description:
          'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
      }),
    ),
  },
  {
    example: {
      bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
      headers: { 'Content-Type': { equalTo: 'application/json' } },
      method: 'POST',
      url: '/some/thing',
    },
  },
)

export const SnapshotRecordingRequestBodySchema = t.Intersect([
  t.Object({
    captureHeaders: t.Optional(
      t.Record(
        t.String(),
        t.Object({ caseInsensitive: t.Optional(t.Boolean()) }, { additionalProperties: false }),
        {
          example: { Accept: {}, 'Content-Type': { caseInsensitive: true } },
          description:
            'Headers from the request to include in the generated stub mappings, mapped to parameter objects. The only parameter available is "caseInsensitive", which defaults to false',
        },
      ),
    ),
    extractBodyCriteria: t.Optional(
      t.Object(
        {
          binarySizeThreshold: t.Optional(
            t.String({
              example: '18.2 GB',
              description:
                'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
              default: '0',
            }),
          ),
          textSizeThreshold: t.Optional(
            t.String({
              example: '18.2 GB',
              description:
                'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
              default: '0',
            }),
          ),
        },
        {
          example: [{ binarySizeThreshold: '1 Mb', textSizeThreshold: '2 kb' }],
          description:
            'Criteria for extracting response bodies to a separate file instead of including it in the stub mapping',
        },
      ),
    ),
    persist: t.Optional(
      t.Boolean({
        description: 'Whether to save stub mappings to the file system or just return them',
        default: true,
      }),
    ),
    repeatsAsScenarios: t.Optional(
      t.Boolean({
        description:
          'When true, duplicate requests will be added to a Scenario. When false, duplicates are discarded',
        default: true,
      }),
    ),
    requestBodyPattern: t.Optional(
      t.Union(
        [
          t.Object(
            {
              caseInsensitive: t.Optional(
                t.Boolean({
                  description:
                    'If equalTo is used, match body use case-insensitive string comparison',
                  default: false,
                }),
              ),
              ignoreArrayOrder: t.Optional(
                t.Boolean({
                  description: 'If equalToJson is used, ignore order of array elements',
                  default: true,
                }),
              ),
              ignoreExtraElements: t.Optional(
                t.Boolean({
                  description: 'If equalToJson is used, matcher ignores extra elements in objects',
                  default: true,
                }),
              ),
              matcher: t.Optional(t.Literal('auto')),
            },
            { description: 'Automatically determine matcher based on content type (the default)' },
          ),
          t.Object(
            {
              caseInsensitive: t.Optional(
                t.Boolean({
                  description: 'Match body using case-insensitive string comparison',
                  default: false,
                }),
              ),
              matcher: t.Optional(t.Literal('equalTo')),
            },
            { description: 'Always match request bodies using equalTo' },
          ),
          t.Object(
            {
              ignoreArrayOrder: t.Optional(
                t.Boolean({ description: 'Ignore order of array elements', default: true }),
              ),
              ignoreExtraElements: t.Optional(
                t.Boolean({ description: 'Ignore extra elements in objects', default: true }),
              ),
              matcher: t.Optional(t.Literal('equalToJson')),
            },
            { description: 'Always match request bodies using equalToJson' },
          ),
          t.Object(
            { matcher: t.Optional(t.Literal('equalToXml')) },
            { description: 'Always match request bodies using equalToXml' },
          ),
        ],
        { description: 'Control the request body matcher used in generated stub mappings' },
      ),
    ),
    transformerParameters: t.Optional(
      t.Object(
        {},
        { description: 'List of names of stub mappings transformers to apply to generated stubs' },
      ),
    ),
    transformers: t.Optional(
      t.Array(t.String(), { description: 'Parameters to pass to stub mapping transformers' }),
    ),
  }),
  t.Object({
    filters: t.Optional(
      t.Intersect([
        t.Object(
          { ids: t.Optional(t.Array(t.String())) },
          { description: 'Filter requests for which to create stub mapping' },
        ),
        t.Object(
          {
            basicAuthCredentials: t.Optional(
              t.Object(
                { password: t.String(), username: t.String() },
                { description: 'Pre-emptive basic auth credentials to match against' },
              ),
            ),
            bodyPatterns: t.Optional(
              t.Array(t.Object({}), {
                description:
                  'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              }),
            ),
            cookies: t.Optional(
              t.Object(
                {},
                {
                  description:
                    'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                },
              ),
            ),
            headers: t.Optional(
              t.Object(
                {},
                {
                  description:
                    'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                },
              ),
            ),
            method: t.Optional(t.String({ description: 'The HTTP request method e.g. GET' })),
            queryParameters: t.Optional(
              t.Object(
                {},
                {
                  description:
                    'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                },
              ),
            ),
            url: t.Optional(
              t.String({
                description:
                  'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              }),
            ),
            urlPath: t.Optional(
              t.String({
                description:
                  'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              }),
            ),
            urlPathPattern: t.Optional(
              t.String({
                description:
                  'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              }),
            ),
            urlPattern: t.Optional(
              t.String({
                description:
                  'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              }),
            ),
          },
          {
            example: {
              bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
              headers: { 'Content-Type': { equalTo: 'application/json' } },
              method: 'POST',
              url: '/some/thing',
            },
          },
        ),
      ]),
    ),
  }),
])

export const StartRecordingRequestBodySchema = t.Intersect([
  t.Object({
    captureHeaders: t.Optional(
      t.Record(
        t.String(),
        t.Object({ caseInsensitive: t.Optional(t.Boolean()) }, { additionalProperties: false }),
        {
          example: { Accept: {}, 'Content-Type': { caseInsensitive: true } },
          description:
            'Headers from the request to include in the generated stub mappings, mapped to parameter objects. The only parameter available is "caseInsensitive", which defaults to false',
        },
      ),
    ),
    extractBodyCriteria: t.Optional(
      t.Object(
        {
          binarySizeThreshold: t.Optional(
            t.String({
              example: '18.2 GB',
              description:
                'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
              default: '0',
            }),
          ),
          textSizeThreshold: t.Optional(
            t.String({
              example: '18.2 GB',
              description:
                'Size threshold for extracting binary response bodies. Supports humanized size strings, e.g. "56 Mb". Default unit is bytes.',
              default: '0',
            }),
          ),
        },
        {
          example: [{ binarySizeThreshold: '1 Mb', textSizeThreshold: '2 kb' }],
          description:
            'Criteria for extracting response bodies to a separate file instead of including it in the stub mapping',
        },
      ),
    ),
    persist: t.Optional(
      t.Boolean({
        description: 'Whether to save stub mappings to the file system or just return them',
        default: true,
      }),
    ),
    repeatsAsScenarios: t.Optional(
      t.Boolean({
        description:
          'When true, duplicate requests will be added to a Scenario. When false, duplicates are discarded',
        default: true,
      }),
    ),
    requestBodyPattern: t.Optional(
      t.Union(
        [
          t.Object(
            {
              caseInsensitive: t.Optional(
                t.Boolean({
                  description:
                    'If equalTo is used, match body use case-insensitive string comparison',
                  default: false,
                }),
              ),
              ignoreArrayOrder: t.Optional(
                t.Boolean({
                  description: 'If equalToJson is used, ignore order of array elements',
                  default: true,
                }),
              ),
              ignoreExtraElements: t.Optional(
                t.Boolean({
                  description: 'If equalToJson is used, matcher ignores extra elements in objects',
                  default: true,
                }),
              ),
              matcher: t.Optional(t.Literal('auto')),
            },
            { description: 'Automatically determine matcher based on content type (the default)' },
          ),
          t.Object(
            {
              caseInsensitive: t.Optional(
                t.Boolean({
                  description: 'Match body using case-insensitive string comparison',
                  default: false,
                }),
              ),
              matcher: t.Optional(t.Literal('equalTo')),
            },
            { description: 'Always match request bodies using equalTo' },
          ),
          t.Object(
            {
              ignoreArrayOrder: t.Optional(
                t.Boolean({ description: 'Ignore order of array elements', default: true }),
              ),
              ignoreExtraElements: t.Optional(
                t.Boolean({ description: 'Ignore extra elements in objects', default: true }),
              ),
              matcher: t.Optional(t.Literal('equalToJson')),
            },
            { description: 'Always match request bodies using equalToJson' },
          ),
          t.Object(
            { matcher: t.Optional(t.Literal('equalToXml')) },
            { description: 'Always match request bodies using equalToXml' },
          ),
        ],
        { description: 'Control the request body matcher used in generated stub mappings' },
      ),
    ),
    transformerParameters: t.Optional(
      t.Object(
        {},
        { description: 'List of names of stub mappings transformers to apply to generated stubs' },
      ),
    ),
    transformers: t.Optional(
      t.Array(t.String(), { description: 'Parameters to pass to stub mapping transformers' }),
    ),
  }),
  t.Object({
    filters: t.Optional(
      t.Intersect([
        t.Object(
          {
            basicAuthCredentials: t.Optional(
              t.Object(
                { password: t.String(), username: t.String() },
                { description: 'Pre-emptive basic auth credentials to match against' },
              ),
            ),
            bodyPatterns: t.Optional(
              t.Array(t.Object({}), {
                description:
                  'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              }),
            ),
            cookies: t.Optional(
              t.Object(
                {},
                {
                  description:
                    'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                },
              ),
            ),
            headers: t.Optional(
              t.Object(
                {},
                {
                  description:
                    'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                },
              ),
            ),
            method: t.Optional(t.String({ description: 'The HTTP request method e.g. GET' })),
            queryParameters: t.Optional(
              t.Object(
                {},
                {
                  description:
                    'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
                },
              ),
            ),
            url: t.Optional(
              t.String({
                description:
                  'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              }),
            ),
            urlPath: t.Optional(
              t.String({
                description:
                  'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              }),
            ),
            urlPathPattern: t.Optional(
              t.String({
                description:
                  'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              }),
            ),
            urlPattern: t.Optional(
              t.String({
                description:
                  'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
              }),
            ),
          },
          {
            example: {
              bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
              headers: { 'Content-Type': { equalTo: 'application/json' } },
              method: 'POST',
              url: '/some/thing',
            },
          },
        ),
        t.Unknown(),
      ]),
    ),
    targetBaseUrl: t.Optional(
      t.String({
        example: 'http://example.mocklab.io',
        description: 'Target URL when using the record and playback API',
      }),
    ),
  }),
])

export const StubMappingRequestBodySchema = t.Object(
  {
    id: t.Optional(t.String({ description: "This stub mapping's unique identifier" })),
    metadata: t.Optional(
      t.Object(
        {},
        {
          description:
            'Arbitrary metadata to be used for e.g. tagging, documentation. Can also be used to find and remove stubs.',
        },
      ),
    ),
    name: t.Optional(t.String({ description: "The stub mapping's name" })),
    newScenarioState: t.Optional(
      t.String({
        description: 'The new state for the scenario to be updated to after this stub is served.',
      }),
    ),
    persistent: t.Optional(
      t.Boolean({
        description:
          'Indicates that the stub mapping should be persisted immediately on create/update/delete and survive resets to default.',
      }),
    ),
    postServeActions: t.Optional(
      t.Object(
        {},
        {
          description:
            'A map of the names of post serve action extensions to trigger and their parameters.',
        },
      ),
    ),
    priority: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: "This stub mapping's priority relative to others. 1 is highest.",
      }),
    ),
    request: t.Optional(
      t.Object(
        {
          basicAuthCredentials: t.Optional(
            t.Object(
              { password: t.String(), username: t.String() },
              { description: 'Pre-emptive basic auth credentials to match against' },
            ),
          ),
          bodyPatterns: t.Optional(
            t.Array(t.Object({}), {
              description:
                'Request body patterns to match against in the <key>: { "<predicate>": "<value>" } form',
            }),
          ),
          cookies: t.Optional(
            t.Object(
              {},
              {
                description:
                  'Cookie patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              },
            ),
          ),
          headers: t.Optional(
            t.Object(
              {},
              {
                description:
                  'Header patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              },
            ),
          ),
          method: t.Optional(t.String({ description: 'The HTTP request method e.g. GET' })),
          queryParameters: t.Optional(
            t.Object(
              {},
              {
                description:
                  'Query parameter patterns to match against in the <key>: { "<predicate>": "<value>" } form',
              },
            ),
          ),
          url: t.Optional(
            t.String({
              description:
                'The path and query to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
          urlPath: t.Optional(
            t.String({
              description:
                'The path to match exactly against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
          urlPathPattern: t.Optional(
            t.String({
              description:
                'The path regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
          urlPattern: t.Optional(
            t.String({
              description:
                'The path and query regex to match against. Only one of url, urlPattern, urlPath or urlPathPattern may be specified.',
            }),
          ),
        },
        {
          example: {
            bodyPatterns: [{ equalToJson: '{ "numbers": [1, 2, 3] }' }],
            headers: { 'Content-Type': { equalTo: 'application/json' } },
            method: 'POST',
            url: '/some/thing',
          },
        },
      ),
    ),
    requiredScenarioState: t.Optional(
      t.String({
        description: 'The required state of the scenario in order for this stub to be matched.',
      }),
    ),
    response: t.Optional(
      t.Object({
        additionalProxyRequestHeaders: t.Optional(
          t.Object(
            {},
            { description: 'Extra request headers to send when proxying to another host.' },
          ),
        ),
        base64Body: t.Optional(
          t.String({
            description:
              'The response body as a base64 encoded string (useful for binary content). Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          }),
        ),
        body: t.Optional(
          t.String({
            description:
              'The response body as a string. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          }),
        ),
        bodyFileName: t.Optional(
          t.String({
            description:
              'The path to the file containing the response body, relative to the configured file root. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
          }),
        ),
        delayDistribution: t.Optional(
          t.Union(
            [
              t.Object(
                {
                  median: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  sigma: t.Optional(t.Number()),
                  type: t.Optional(t.Literal('lognormal')),
                },
                {
                  title: 'Log normal',
                  description: 'Log normal randomly distributed response delay.',
                },
              ),
              t.Object(
                {
                  lower: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  type: t.Optional(t.Literal('uniform')),
                  upper: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                },
                { title: 'Uniform', description: 'Uniformly distributed random response delay.' },
              ),
            ],
            {
              description:
                'The delay distribution. Valid property configuration is either median/sigma/type or lower/type/upper.',
            },
          ),
        ),
        fault: t.Optional(
          t.UnionEnum(
            [
              'CONNECTION_RESET_BY_PEER',
              'EMPTY_RESPONSE',
              'MALFORMED_RESPONSE_CHUNK',
              'RANDOM_DATA_THEN_CLOSE',
            ],
            {
              description: 'The fault to apply (instead of a full, valid response).',
              default: undefined,
            },
          ),
        ),
        fixedDelayMilliseconds: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Number of milliseconds to delay be before sending the response.',
          }),
        ),
        fromConfiguredStub: t.Optional(
          t.Boolean({
            description:
              'Read-only flag indicating false if this was the default, unmatched response. Not present otherwise.',
          }),
        ),
        headers: t.Optional(t.Object({}, { description: 'Map of response headers to send' })),
        jsonBody: t.Optional(
          t.Object(
            {},
            {
              description:
                'The response body as a JSON object. Only one of body, base64Body, jsonBody or bodyFileName may be specified.',
            },
          ),
        ),
        proxyBaseUrl: t.Optional(
          t.String({ description: 'The base URL of the target to proxy matching requests to.' }),
        ),
        status: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The HTTP status code to be returned',
          }),
        ),
        statusMessage: t.Optional(
          t.String({ description: 'The HTTP status message to be returned' }),
        ),
        transformerParameters: t.Optional(
          t.Object({}, { description: 'Parameters to apply to response transformers.' }),
        ),
        transformers: t.Optional(
          t.Array(t.String(), {
            description: 'List of names of transformers to apply to this response.',
          }),
        ),
      }),
    ),
    scenarioName: t.Optional(
      t.String({ description: 'The name of the scenario that this stub mapping is part of' }),
    ),
    uuid: t.Optional(t.String({ description: 'Alias for the id' })),
  },
  { additionalProperties: false },
)
