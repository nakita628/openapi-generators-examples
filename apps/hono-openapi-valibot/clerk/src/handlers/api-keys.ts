import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const apiKeysHandler = new Hono()
  .get(
    '/api_keys',
    describeRoute({
      operationId: 'getApiKeys',
      summary: 'Get API Keys',
      tags: ['API Keys'],
      responses: {
        '200': {
          description: '200 OK',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  data: v.array(
                    v.strictObject({
                      object: v.literal('api_key'),
                      id: v.pipe(
                        v.pipe(v.string(), v.regex(/^ak_[0-9A-Fa-f]{32}$/)),
                        v.metadata({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
                      ),
                      type: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(3)),
                        v.metadata({ examples: ['api_key'] }),
                      ),
                      subject: v.pipe(
                        v.pipe(v.string(), v.regex(/^(user|org|mch)_\w{27}$/)),
                        v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                      ),
                      name: v.pipe(v.string(), v.metadata({ examples: ['MY_SERVICE_API_KEY'] })),
                      description: v.optional(
                        v.pipe(
                          v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
                          v.metadata({ examples: ['This is my API Key'] }),
                        ),
                      ),
                      claims: v.pipe(
                        v.nullable(v.any()),
                        v.metadata({ examples: [{ foo: 'bar' }] }),
                      ),
                      scopes: v.pipe(
                        v.array(v.string()),
                        v.metadata({ examples: [['read', 'write']] }),
                      ),
                      revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                      revocation_reason: v.pipe(
                        v.nullable(v.string()),
                        v.metadata({ examples: ['Revoked by user'] }),
                      ),
                      expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                      expiration: v.pipe(
                        v.nullable(v.number()),
                        v.description(
                          'The timestamp for when the API key will expire, in milliseconds',
                        ),
                        v.metadata({ examples: [1716883200] }),
                      ),
                      created_by: v.pipe(
                        v.nullable(v.pipe(v.string(), v.regex(/^user_\w{27}$/))),
                        v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                      ),
                      last_used_at: v.pipe(
                        v.nullable(v.number()),
                        v.description(
                          'The timestamp for when the API key was last used, in milliseconds',
                        ),
                        v.metadata({ examples: [1716883200] }),
                      ),
                      created_at: v.pipe(
                        v.number(),
                        v.description(
                          'The timestamp for when the API key was created, in milliseconds',
                        ),
                        v.metadata({ examples: [1716883200] }),
                      ),
                      updated_at: v.pipe(
                        v.number(),
                        v.description(
                          'The timestamp for when the API key was last updated, in milliseconds',
                        ),
                        v.metadata({ examples: [1716883200] }),
                      ),
                    }),
                  ),
                  total_count: v.number(),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(v.string(), v.metadata({ examples: ['Bad Request'] })),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['bad_request'] })),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '404': {
          description: '404 Not Found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['some_error_code'] })),
                    }),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        type: v.optional(v.pipe(v.string(), v.minCodePoints(3)), 'api_key'),
        subject: v.pipe(v.string(), v.regex(/^(user|org|mch|scim)_\w{27}$/)),
        include_invalid: v.optional(v.picklist(['true', 'false']), 'false'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                  v.minValue(0),
                ),
              ),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        query: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api_keys',
    describeRoute({
      operationId: 'createApiKey',
      summary: 'Create an API Key',
      tags: ['API Keys'],
      responses: {
        '200': {
          description: '200 OK',
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  object: v.literal('api_key'),
                  id: v.pipe(
                    v.pipe(v.string(), v.regex(/^ak_[0-9A-Fa-f]{32}$/)),
                    v.metadata({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
                  ),
                  type: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(3)),
                    v.metadata({ examples: ['api_key'] }),
                  ),
                  subject: v.pipe(
                    v.pipe(v.string(), v.regex(/^(user|org|mch)_\w{27}$/)),
                    v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  ),
                  name: v.pipe(v.string(), v.metadata({ examples: ['MY_SERVICE_API_KEY'] })),
                  description: v.optional(
                    v.pipe(
                      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
                      v.metadata({ examples: ['This is my API Key'] }),
                    ),
                  ),
                  claims: v.pipe(v.nullable(v.any()), v.metadata({ examples: [{ foo: 'bar' }] })),
                  scopes: v.pipe(
                    v.array(v.string()),
                    v.metadata({ examples: [['read', 'write']] }),
                  ),
                  secret: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['ak_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'] }),
                  ),
                  revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  revocation_reason: v.pipe(
                    v.nullable(v.string()),
                    v.metadata({ examples: ['Revoked by user'] }),
                  ),
                  expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  expiration: v.pipe(
                    v.nullable(v.number()),
                    v.description(
                      'The timestamp for when the API key will expire, in milliseconds',
                    ),
                    v.metadata({ examples: [1716883200] }),
                  ),
                  created_by: v.pipe(
                    v.nullable(v.pipe(v.string(), v.regex(/^user_\w{27}$/))),
                    v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  ),
                  last_used_at: v.pipe(
                    v.nullable(v.number()),
                    v.description(
                      'The timestamp for when the API key was last used, in milliseconds',
                    ),
                    v.metadata({ examples: [1716883200] }),
                  ),
                  created_at: v.pipe(
                    v.number(),
                    v.description(
                      'The timestamp for when the API key was created, in milliseconds',
                    ),
                    v.metadata({ examples: [1716883200] }),
                  ),
                  updated_at: v.pipe(
                    v.number(),
                    v.description(
                      'The timestamp for when the API key was last updated, in milliseconds',
                    ),
                    v.metadata({ examples: [1716883200] }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(v.string(), v.metadata({ examples: ['Bad Request'] })),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['bad_request'] })),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '409': {
          description: '409 Conflict',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['some_error_code'] })),
                    }),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      v.strictObject({
        type: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(25)), 'api_key'),
        name: v.pipe(v.string(), v.regex(/^(\S(.*\S)?)?$/), v.minCodePoints(3)),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        subject: v.pipe(v.string(), v.regex(/^(user|org|mch|scim)_\w{27}$/)),
        claims: v.optional(v.nullable(v.any())),
        scopes: v.optional(v.array(v.string()), []),
        created_by: v.optional(v.nullable(v.pipe(v.string(), v.regex(/^user_\w{27}$/)))),
        seconds_until_expiration: v.optional(
          v.nullable(v.pipe(v.number(), v.gtValue(0), v.maxValue(2147483647))),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_keys/:apiKeyID',
    describeRoute({
      operationId: 'getApiKey',
      summary: 'Get an API Key by ID',
      tags: ['API Keys'],
      responses: {
        '200': {
          description: '200 OK',
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  object: v.literal('api_key'),
                  id: v.pipe(
                    v.pipe(v.string(), v.regex(/^ak_[0-9A-Fa-f]{32}$/)),
                    v.metadata({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
                  ),
                  type: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(3)),
                    v.metadata({ examples: ['api_key'] }),
                  ),
                  subject: v.pipe(
                    v.pipe(v.string(), v.regex(/^(user|org|mch)_\w{27}$/)),
                    v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  ),
                  name: v.pipe(v.string(), v.metadata({ examples: ['MY_SERVICE_API_KEY'] })),
                  description: v.optional(
                    v.pipe(
                      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
                      v.metadata({ examples: ['This is my API Key'] }),
                    ),
                  ),
                  claims: v.pipe(v.nullable(v.any()), v.metadata({ examples: [{ foo: 'bar' }] })),
                  scopes: v.pipe(
                    v.array(v.string()),
                    v.metadata({ examples: [['read', 'write']] }),
                  ),
                  revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  revocation_reason: v.pipe(
                    v.nullable(v.string()),
                    v.metadata({ examples: ['Revoked by user'] }),
                  ),
                  expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  expiration: v.pipe(
                    v.nullable(v.number()),
                    v.description(
                      'The timestamp for when the API key will expire, in milliseconds',
                    ),
                    v.metadata({ examples: [1716883200] }),
                  ),
                  created_by: v.pipe(
                    v.nullable(v.pipe(v.string(), v.regex(/^user_\w{27}$/))),
                    v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  ),
                  last_used_at: v.pipe(
                    v.nullable(v.number()),
                    v.description(
                      'The timestamp for when the API key was last used, in milliseconds',
                    ),
                    v.metadata({ examples: [1716883200] }),
                  ),
                  created_at: v.pipe(
                    v.number(),
                    v.description(
                      'The timestamp for when the API key was created, in milliseconds',
                    ),
                    v.metadata({ examples: [1716883200] }),
                  ),
                  updated_at: v.pipe(
                    v.number(),
                    v.description(
                      'The timestamp for when the API key was last updated, in milliseconds',
                    ),
                    v.metadata({ examples: [1716883200] }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(v.string(), v.metadata({ examples: ['Bad Request'] })),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['bad_request'] })),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '404': {
          description: '404 Not Found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['some_error_code'] })),
                    }),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({ apiKeyID: v.pipe(v.string(), v.regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api_keys/:apiKeyID',
    describeRoute({
      operationId: 'deleteApiKey',
      summary: 'Delete an API Key',
      tags: ['API Keys'],
      responses: {
        '200': {
          description: '200 OK',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
                  ),
                  object: v.literal('api_key'),
                  deleted: v.literal(true),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(v.string(), v.metadata({ examples: ['Bad Request'] })),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['bad_request'] })),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '404': {
          description: '404 Not Found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['some_error_code'] })),
                    }),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({ apiKeyID: v.pipe(v.string(), v.regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api_keys/:apiKeyID',
    describeRoute({
      operationId: 'updateApiKey',
      summary: 'Update an API Key',
      tags: ['API Keys'],
      responses: {
        '200': {
          description: '200 OK',
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  object: v.literal('api_key'),
                  id: v.pipe(
                    v.pipe(v.string(), v.regex(/^ak_[0-9A-Fa-f]{32}$/)),
                    v.metadata({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
                  ),
                  type: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(3)),
                    v.metadata({ examples: ['api_key'] }),
                  ),
                  subject: v.pipe(
                    v.pipe(v.string(), v.regex(/^(user|org|mch)_\w{27}$/)),
                    v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  ),
                  name: v.pipe(v.string(), v.metadata({ examples: ['MY_SERVICE_API_KEY'] })),
                  description: v.optional(
                    v.pipe(
                      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
                      v.metadata({ examples: ['This is my API Key'] }),
                    ),
                  ),
                  claims: v.pipe(v.nullable(v.any()), v.metadata({ examples: [{ foo: 'bar' }] })),
                  scopes: v.pipe(
                    v.array(v.string()),
                    v.metadata({ examples: [['read', 'write']] }),
                  ),
                  revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  revocation_reason: v.pipe(
                    v.nullable(v.string()),
                    v.metadata({ examples: ['Revoked by user'] }),
                  ),
                  expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  expiration: v.pipe(
                    v.nullable(v.number()),
                    v.description(
                      'The timestamp for when the API key will expire, in milliseconds',
                    ),
                    v.metadata({ examples: [1716883200] }),
                  ),
                  created_by: v.pipe(
                    v.nullable(v.pipe(v.string(), v.regex(/^user_\w{27}$/))),
                    v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  ),
                  last_used_at: v.pipe(
                    v.nullable(v.number()),
                    v.description(
                      'The timestamp for when the API key was last used, in milliseconds',
                    ),
                    v.metadata({ examples: [1716883200] }),
                  ),
                  created_at: v.pipe(
                    v.number(),
                    v.description(
                      'The timestamp for when the API key was created, in milliseconds',
                    ),
                    v.metadata({ examples: [1716883200] }),
                  ),
                  updated_at: v.pipe(
                    v.number(),
                    v.description(
                      'The timestamp for when the API key was last updated, in milliseconds',
                    ),
                    v.metadata({ examples: [1716883200] }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(v.string(), v.metadata({ examples: ['Bad Request'] })),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['bad_request'] })),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '404': {
          description: '404 Not Found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['some_error_code'] })),
                    }),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({ apiKeyID: v.pipe(v.string(), v.regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)) }),
    ),
    validator(
      'json',
      v.partial(
        v.strictObject({
          claims: v.nullable(v.any()),
          scopes: v.array(v.string()),
          description: v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
          subject: v.pipe(v.string(), v.regex(/^(user|org|mch|scim)_\w{27}$/)),
          seconds_until_expiration: v.nullable(
            v.pipe(v.number(), v.gtValue(0), v.maxValue(2147483647)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_keys/:apiKeyID/secret',
    describeRoute({
      operationId: 'getApiKeySecret',
      summary: 'Get an API Key Secret',
      tags: ['API Keys'],
      responses: {
        '200': {
          description: '200 OK',
          content: { 'application/json': { schema: resolver(v.object({ secret: v.string() })) } },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(v.string(), v.metadata({ examples: ['Bad Request'] })),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['bad_request'] })),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '404': {
          description: '404 Not Found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['some_error_code'] })),
                    }),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({ apiKeyID: v.pipe(v.string(), v.regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api_keys/:apiKeyID/revoke',
    describeRoute({
      operationId: 'revokeApiKey',
      summary: 'Revoke an API Key',
      tags: ['API Keys'],
      responses: {
        '200': {
          description: '200 OK',
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  object: v.literal('api_key'),
                  id: v.pipe(
                    v.pipe(v.string(), v.regex(/^ak_[0-9A-Fa-f]{32}$/)),
                    v.metadata({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
                  ),
                  type: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(3)),
                    v.metadata({ examples: ['api_key'] }),
                  ),
                  subject: v.pipe(
                    v.pipe(v.string(), v.regex(/^(user|org|mch)_\w{27}$/)),
                    v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  ),
                  name: v.pipe(v.string(), v.metadata({ examples: ['MY_SERVICE_API_KEY'] })),
                  description: v.optional(
                    v.pipe(
                      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
                      v.metadata({ examples: ['This is my API Key'] }),
                    ),
                  ),
                  claims: v.pipe(v.nullable(v.any()), v.metadata({ examples: [{ foo: 'bar' }] })),
                  scopes: v.pipe(
                    v.array(v.string()),
                    v.metadata({ examples: [['read', 'write']] }),
                  ),
                  revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  revocation_reason: v.pipe(
                    v.nullable(v.string()),
                    v.metadata({ examples: ['Revoked by user'] }),
                  ),
                  expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  expiration: v.pipe(
                    v.nullable(v.number()),
                    v.description(
                      'The timestamp for when the API key will expire, in milliseconds',
                    ),
                    v.metadata({ examples: [1716883200] }),
                  ),
                  created_by: v.pipe(
                    v.nullable(v.pipe(v.string(), v.regex(/^user_\w{27}$/))),
                    v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  ),
                  last_used_at: v.pipe(
                    v.nullable(v.number()),
                    v.description(
                      'The timestamp for when the API key was last used, in milliseconds',
                    ),
                    v.metadata({ examples: [1716883200] }),
                  ),
                  created_at: v.pipe(
                    v.number(),
                    v.description(
                      'The timestamp for when the API key was created, in milliseconds',
                    ),
                    v.metadata({ examples: [1716883200] }),
                  ),
                  updated_at: v.pipe(
                    v.number(),
                    v.description(
                      'The timestamp for when the API key was last updated, in milliseconds',
                    ),
                    v.metadata({ examples: [1716883200] }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(v.string(), v.metadata({ examples: ['Bad Request'] })),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['bad_request'] })),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '404': {
          description: '404 Not Found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['some_error_code'] })),
                    }),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({ apiKeyID: v.pipe(v.string(), v.regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)) }),
    ),
    validator('json', v.partial(v.strictObject({ revocation_reason: v.nullable(v.string()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api_keys/verify',
    describeRoute({
      operationId: 'verifyApiKey',
      summary: 'Verify an API Key',
      tags: ['API Keys'],
      responses: {
        '200': {
          description: '200 OK',
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  object: v.literal('api_key'),
                  id: v.pipe(
                    v.pipe(v.string(), v.regex(/^ak_[0-9A-Fa-f]{32}$/)),
                    v.metadata({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
                  ),
                  type: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(3)),
                    v.metadata({ examples: ['api_key'] }),
                  ),
                  subject: v.pipe(
                    v.pipe(v.string(), v.regex(/^(user|org|mch)_\w{27}$/)),
                    v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  ),
                  name: v.pipe(v.string(), v.metadata({ examples: ['MY_SERVICE_API_KEY'] })),
                  description: v.optional(
                    v.pipe(
                      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
                      v.metadata({ examples: ['This is my API Key'] }),
                    ),
                  ),
                  claims: v.pipe(v.nullable(v.any()), v.metadata({ examples: [{ foo: 'bar' }] })),
                  scopes: v.pipe(
                    v.array(v.string()),
                    v.metadata({ examples: [['read', 'write']] }),
                  ),
                  revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  revocation_reason: v.pipe(
                    v.nullable(v.string()),
                    v.metadata({ examples: ['Revoked by user'] }),
                  ),
                  expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  expiration: v.pipe(
                    v.nullable(v.number()),
                    v.description(
                      'The timestamp for when the API key will expire, in milliseconds',
                    ),
                    v.metadata({ examples: [1716883200] }),
                  ),
                  created_by: v.pipe(
                    v.nullable(v.pipe(v.string(), v.regex(/^user_\w{27}$/))),
                    v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  ),
                  last_used_at: v.pipe(
                    v.nullable(v.number()),
                    v.description(
                      'The timestamp for when the API key was last used, in milliseconds',
                    ),
                    v.metadata({ examples: [1716883200] }),
                  ),
                  created_at: v.pipe(
                    v.number(),
                    v.description(
                      'The timestamp for when the API key was created, in milliseconds',
                    ),
                    v.metadata({ examples: [1716883200] }),
                  ),
                  updated_at: v.pipe(
                    v.number(),
                    v.description(
                      'The timestamp for when the API key was last updated, in milliseconds',
                    ),
                    v.metadata({ examples: [1716883200] }),
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(v.string(), v.metadata({ examples: ['Bad Request'] })),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['bad_request'] })),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '404': {
          description: '404 Not Found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(
                    v.object({
                      message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      long_message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['some details about the error'] }),
                      ),
                      code: v.pipe(v.string(), v.metadata({ examples: ['some_error_code'] })),
                    }),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', v.strictObject({ secret: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
