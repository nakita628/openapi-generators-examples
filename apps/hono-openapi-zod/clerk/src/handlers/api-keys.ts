import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  data: z.array(
                    z.strictObject({
                      object: z.literal('api_key'),
                      id: z
                        .string()
                        .regex(/^ak_[0-9A-Fa-f]{32}$/)
                        .meta({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
                      type: z
                        .string()
                        .min(3)
                        .meta({ examples: ['api_key'] }),
                      subject: z
                        .string()
                        .regex(/^(user|org|mch)_\w{27}$/)
                        .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                      name: z.string().meta({ examples: ['MY_SERVICE_API_KEY'] }),
                      description: z
                        .string()
                        .max(255)
                        .nullable()
                        .meta({ examples: ['This is my API Key'] })
                        .exactOptional(),
                      claims: z
                        .any()
                        .nullable()
                        .meta({ examples: [{ foo: 'bar' }] }),
                      scopes: z.array(z.string()).meta({ examples: [['read', 'write']] }),
                      revoked: z.boolean().meta({ examples: [false] }),
                      revocation_reason: z
                        .string()
                        .nullable()
                        .meta({ examples: ['Revoked by user'] }),
                      expired: z.boolean().meta({ examples: [false] }),
                      expiration: z
                        .number()
                        .nullable()
                        .meta({
                          description:
                            'The timestamp for when the API key will expire, in milliseconds',
                          examples: [1716883200],
                        }),
                      created_by: z
                        .string()
                        .regex(/^user_\w{27}$/)
                        .nullable()
                        .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                      last_used_at: z
                        .number()
                        .nullable()
                        .meta({
                          description:
                            'The timestamp for when the API key was last used, in milliseconds',
                          examples: [1716883200],
                        }),
                      created_at: z
                        .number()
                        .meta({
                          description:
                            'The timestamp for when the API key was created, in milliseconds',
                          examples: [1716883200],
                        }),
                      updated_at: z
                        .number()
                        .meta({
                          description:
                            'The timestamp for when the API key was last updated, in milliseconds',
                          examples: [1716883200],
                        }),
                    }),
                  ),
                  total_count: z.number(),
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
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['Bad Request'] }),
                      long_message: z
                        .string()
                        .meta({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                      code: z.string().meta({ examples: ['bad_request'] }),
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
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['some details about the error'] }),
                      long_message: z.string().meta({ examples: ['some details about the error'] }),
                      code: z.string().meta({ examples: ['some_error_code'] }),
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
      z.object({
        type: z.string().min(3).default('api_key').exactOptional(),
        subject: z.string().regex(/^(user|org|mch|scim)_\w{27}$/),
        include_invalid: z.enum(['true', 'false']).default('false').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number().min(0),
              )
              .nullable()
              .default(0),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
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
                z.strictObject({
                  object: z.literal('api_key'),
                  id: z
                    .string()
                    .regex(/^ak_[0-9A-Fa-f]{32}$/)
                    .meta({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
                  type: z
                    .string()
                    .min(3)
                    .meta({ examples: ['api_key'] }),
                  subject: z
                    .string()
                    .regex(/^(user|org|mch)_\w{27}$/)
                    .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  name: z.string().meta({ examples: ['MY_SERVICE_API_KEY'] }),
                  description: z
                    .string()
                    .max(255)
                    .nullable()
                    .meta({ examples: ['This is my API Key'] })
                    .exactOptional(),
                  claims: z
                    .any()
                    .nullable()
                    .meta({ examples: [{ foo: 'bar' }] }),
                  scopes: z.array(z.string()).meta({ examples: [['read', 'write']] }),
                  secret: z.string().meta({ examples: ['ak_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'] }),
                  revoked: z.boolean().meta({ examples: [false] }),
                  revocation_reason: z
                    .string()
                    .nullable()
                    .meta({ examples: ['Revoked by user'] }),
                  expired: z.boolean().meta({ examples: [false] }),
                  expiration: z
                    .number()
                    .nullable()
                    .meta({
                      description:
                        'The timestamp for when the API key will expire, in milliseconds',
                      examples: [1716883200],
                    }),
                  created_by: z
                    .string()
                    .regex(/^user_\w{27}$/)
                    .nullable()
                    .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  last_used_at: z
                    .number()
                    .nullable()
                    .meta({
                      description:
                        'The timestamp for when the API key was last used, in milliseconds',
                      examples: [1716883200],
                    }),
                  created_at: z
                    .number()
                    .meta({
                      description:
                        'The timestamp for when the API key was created, in milliseconds',
                      examples: [1716883200],
                    }),
                  updated_at: z
                    .number()
                    .meta({
                      description:
                        'The timestamp for when the API key was last updated, in milliseconds',
                      examples: [1716883200],
                    }),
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
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['Bad Request'] }),
                      long_message: z
                        .string()
                        .meta({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                      code: z.string().meta({ examples: ['bad_request'] }),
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
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['some details about the error'] }),
                      long_message: z.string().meta({ examples: ['some details about the error'] }),
                      code: z.string().meta({ examples: ['some_error_code'] }),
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
      z.strictObject({
        type: z.string().min(3).max(25).default('api_key').exactOptional(),
        name: z
          .string()
          .regex(/^(\S(.*\S)?)?$/)
          .min(3),
        description: z.string().max(255).nullable().exactOptional(),
        subject: z.string().regex(/^(user|org|mch|scim)_\w{27}$/),
        claims: z.any().nullable().exactOptional(),
        scopes: z.array(z.string()).default([]).exactOptional(),
        created_by: z
          .string()
          .regex(/^user_\w{27}$/)
          .nullable()
          .exactOptional(),
        seconds_until_expiration: z.number().positive().max(2147483647).nullable().exactOptional(),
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
                z.strictObject({
                  object: z.literal('api_key'),
                  id: z
                    .string()
                    .regex(/^ak_[0-9A-Fa-f]{32}$/)
                    .meta({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
                  type: z
                    .string()
                    .min(3)
                    .meta({ examples: ['api_key'] }),
                  subject: z
                    .string()
                    .regex(/^(user|org|mch)_\w{27}$/)
                    .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  name: z.string().meta({ examples: ['MY_SERVICE_API_KEY'] }),
                  description: z
                    .string()
                    .max(255)
                    .nullable()
                    .meta({ examples: ['This is my API Key'] })
                    .exactOptional(),
                  claims: z
                    .any()
                    .nullable()
                    .meta({ examples: [{ foo: 'bar' }] }),
                  scopes: z.array(z.string()).meta({ examples: [['read', 'write']] }),
                  revoked: z.boolean().meta({ examples: [false] }),
                  revocation_reason: z
                    .string()
                    .nullable()
                    .meta({ examples: ['Revoked by user'] }),
                  expired: z.boolean().meta({ examples: [false] }),
                  expiration: z
                    .number()
                    .nullable()
                    .meta({
                      description:
                        'The timestamp for when the API key will expire, in milliseconds',
                      examples: [1716883200],
                    }),
                  created_by: z
                    .string()
                    .regex(/^user_\w{27}$/)
                    .nullable()
                    .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  last_used_at: z
                    .number()
                    .nullable()
                    .meta({
                      description:
                        'The timestamp for when the API key was last used, in milliseconds',
                      examples: [1716883200],
                    }),
                  created_at: z
                    .number()
                    .meta({
                      description:
                        'The timestamp for when the API key was created, in milliseconds',
                      examples: [1716883200],
                    }),
                  updated_at: z
                    .number()
                    .meta({
                      description:
                        'The timestamp for when the API key was last updated, in milliseconds',
                      examples: [1716883200],
                    }),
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
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['Bad Request'] }),
                      long_message: z
                        .string()
                        .meta({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                      code: z.string().meta({ examples: ['bad_request'] }),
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
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['some details about the error'] }),
                      long_message: z.string().meta({ examples: ['some details about the error'] }),
                      code: z.string().meta({ examples: ['some_error_code'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ apiKeyID: z.string().regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) })),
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
                z.object({
                  id: z.string().meta({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
                  object: z.literal('api_key'),
                  deleted: z.literal(true),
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
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['Bad Request'] }),
                      long_message: z
                        .string()
                        .meta({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                      code: z.string().meta({ examples: ['bad_request'] }),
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
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['some details about the error'] }),
                      long_message: z.string().meta({ examples: ['some details about the error'] }),
                      code: z.string().meta({ examples: ['some_error_code'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ apiKeyID: z.string().regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) })),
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
                z.strictObject({
                  object: z.literal('api_key'),
                  id: z
                    .string()
                    .regex(/^ak_[0-9A-Fa-f]{32}$/)
                    .meta({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
                  type: z
                    .string()
                    .min(3)
                    .meta({ examples: ['api_key'] }),
                  subject: z
                    .string()
                    .regex(/^(user|org|mch)_\w{27}$/)
                    .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  name: z.string().meta({ examples: ['MY_SERVICE_API_KEY'] }),
                  description: z
                    .string()
                    .max(255)
                    .nullable()
                    .meta({ examples: ['This is my API Key'] })
                    .exactOptional(),
                  claims: z
                    .any()
                    .nullable()
                    .meta({ examples: [{ foo: 'bar' }] }),
                  scopes: z.array(z.string()).meta({ examples: [['read', 'write']] }),
                  revoked: z.boolean().meta({ examples: [false] }),
                  revocation_reason: z
                    .string()
                    .nullable()
                    .meta({ examples: ['Revoked by user'] }),
                  expired: z.boolean().meta({ examples: [false] }),
                  expiration: z
                    .number()
                    .nullable()
                    .meta({
                      description:
                        'The timestamp for when the API key will expire, in milliseconds',
                      examples: [1716883200],
                    }),
                  created_by: z
                    .string()
                    .regex(/^user_\w{27}$/)
                    .nullable()
                    .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  last_used_at: z
                    .number()
                    .nullable()
                    .meta({
                      description:
                        'The timestamp for when the API key was last used, in milliseconds',
                      examples: [1716883200],
                    }),
                  created_at: z
                    .number()
                    .meta({
                      description:
                        'The timestamp for when the API key was created, in milliseconds',
                      examples: [1716883200],
                    }),
                  updated_at: z
                    .number()
                    .meta({
                      description:
                        'The timestamp for when the API key was last updated, in milliseconds',
                      examples: [1716883200],
                    }),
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
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['Bad Request'] }),
                      long_message: z
                        .string()
                        .meta({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                      code: z.string().meta({ examples: ['bad_request'] }),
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
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['some details about the error'] }),
                      long_message: z.string().meta({ examples: ['some details about the error'] }),
                      code: z.string().meta({ examples: ['some_error_code'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ apiKeyID: z.string().regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) })),
    validator(
      'json',
      z.strictObject({
        claims: z.any().nullable().exactOptional(),
        scopes: z.array(z.string()).exactOptional(),
        description: z.string().max(255).nullable().exactOptional(),
        subject: z
          .string()
          .regex(/^(user|org|mch|scim)_\w{27}$/)
          .exactOptional(),
        seconds_until_expiration: z.number().positive().max(2147483647).nullable().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(z.object({ secret: z.string() })) } },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['Bad Request'] }),
                      long_message: z
                        .string()
                        .meta({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                      code: z.string().meta({ examples: ['bad_request'] }),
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
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['some details about the error'] }),
                      long_message: z.string().meta({ examples: ['some details about the error'] }),
                      code: z.string().meta({ examples: ['some_error_code'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ apiKeyID: z.string().regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) })),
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
                z.strictObject({
                  object: z.literal('api_key'),
                  id: z
                    .string()
                    .regex(/^ak_[0-9A-Fa-f]{32}$/)
                    .meta({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
                  type: z
                    .string()
                    .min(3)
                    .meta({ examples: ['api_key'] }),
                  subject: z
                    .string()
                    .regex(/^(user|org|mch)_\w{27}$/)
                    .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  name: z.string().meta({ examples: ['MY_SERVICE_API_KEY'] }),
                  description: z
                    .string()
                    .max(255)
                    .nullable()
                    .meta({ examples: ['This is my API Key'] })
                    .exactOptional(),
                  claims: z
                    .any()
                    .nullable()
                    .meta({ examples: [{ foo: 'bar' }] }),
                  scopes: z.array(z.string()).meta({ examples: [['read', 'write']] }),
                  revoked: z.boolean().meta({ examples: [false] }),
                  revocation_reason: z
                    .string()
                    .nullable()
                    .meta({ examples: ['Revoked by user'] }),
                  expired: z.boolean().meta({ examples: [false] }),
                  expiration: z
                    .number()
                    .nullable()
                    .meta({
                      description:
                        'The timestamp for when the API key will expire, in milliseconds',
                      examples: [1716883200],
                    }),
                  created_by: z
                    .string()
                    .regex(/^user_\w{27}$/)
                    .nullable()
                    .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  last_used_at: z
                    .number()
                    .nullable()
                    .meta({
                      description:
                        'The timestamp for when the API key was last used, in milliseconds',
                      examples: [1716883200],
                    }),
                  created_at: z
                    .number()
                    .meta({
                      description:
                        'The timestamp for when the API key was created, in milliseconds',
                      examples: [1716883200],
                    }),
                  updated_at: z
                    .number()
                    .meta({
                      description:
                        'The timestamp for when the API key was last updated, in milliseconds',
                      examples: [1716883200],
                    }),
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
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['Bad Request'] }),
                      long_message: z
                        .string()
                        .meta({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                      code: z.string().meta({ examples: ['bad_request'] }),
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
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['some details about the error'] }),
                      long_message: z.string().meta({ examples: ['some details about the error'] }),
                      code: z.string().meta({ examples: ['some_error_code'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ apiKeyID: z.string().regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) })),
    validator('json', z.strictObject({ revocation_reason: z.string().nullable().exactOptional() })),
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
                z.strictObject({
                  object: z.literal('api_key'),
                  id: z
                    .string()
                    .regex(/^ak_[0-9A-Fa-f]{32}$/)
                    .meta({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
                  type: z
                    .string()
                    .min(3)
                    .meta({ examples: ['api_key'] }),
                  subject: z
                    .string()
                    .regex(/^(user|org|mch)_\w{27}$/)
                    .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  name: z.string().meta({ examples: ['MY_SERVICE_API_KEY'] }),
                  description: z
                    .string()
                    .max(255)
                    .nullable()
                    .meta({ examples: ['This is my API Key'] })
                    .exactOptional(),
                  claims: z
                    .any()
                    .nullable()
                    .meta({ examples: [{ foo: 'bar' }] }),
                  scopes: z.array(z.string()).meta({ examples: [['read', 'write']] }),
                  revoked: z.boolean().meta({ examples: [false] }),
                  revocation_reason: z
                    .string()
                    .nullable()
                    .meta({ examples: ['Revoked by user'] }),
                  expired: z.boolean().meta({ examples: [false] }),
                  expiration: z
                    .number()
                    .nullable()
                    .meta({
                      description:
                        'The timestamp for when the API key will expire, in milliseconds',
                      examples: [1716883200],
                    }),
                  created_by: z
                    .string()
                    .regex(/^user_\w{27}$/)
                    .nullable()
                    .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                  last_used_at: z
                    .number()
                    .nullable()
                    .meta({
                      description:
                        'The timestamp for when the API key was last used, in milliseconds',
                      examples: [1716883200],
                    }),
                  created_at: z
                    .number()
                    .meta({
                      description:
                        'The timestamp for when the API key was created, in milliseconds',
                      examples: [1716883200],
                    }),
                  updated_at: z
                    .number()
                    .meta({
                      description:
                        'The timestamp for when the API key was last updated, in milliseconds',
                      examples: [1716883200],
                    }),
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
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['Bad Request'] }),
                      long_message: z
                        .string()
                        .meta({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                      code: z.string().meta({ examples: ['bad_request'] }),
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
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['some details about the error'] }),
                      long_message: z.string().meta({ examples: ['some details about the error'] }),
                      code: z.string().meta({ examples: ['some_error_code'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', z.strictObject({ secret: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
