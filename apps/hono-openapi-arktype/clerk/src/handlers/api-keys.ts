import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  data: type(
                    type({
                      object: "'api_key'",
                      id: type('string').and(/^ak_[0-9A-Fa-f]{32}$/),
                      type: type('string').narrow(
                        (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                      ),
                      subject: type('string').and(/^(user|org|mch)_\w{27}$/),
                      name: 'string',
                      'description?': type(
                        type('string').narrow(
                          (data, ctx) =>
                            [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                        ),
                      ).or('null'),
                      claims: 'unknown | null',
                      scopes: 'string[]',
                      revoked: 'boolean',
                      revocation_reason: 'string | null',
                      expired: 'boolean',
                      expiration: type('number | null').describe(
                        'The timestamp for when the API key will expire, in milliseconds',
                      ),
                      created_by: type(type('string').and(/^user_\w{27}$/)).or('null'),
                      last_used_at: type('number | null').describe(
                        'The timestamp for when the API key was last used, in milliseconds',
                      ),
                      created_at: type('number').describe(
                        'The timestamp for when the API key was created, in milliseconds',
                      ),
                      updated_at: type('number').describe(
                        'The timestamp for when the API key was last updated, in milliseconds',
                      ),
                      '+': 'reject',
                    }),
                  ).array(),
                  total_count: 'number',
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
                type({
                  errors: type(
                    type({ message: 'string', long_message: 'string', code: 'string' }),
                  ).array(),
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
                type({
                  errors: type(
                    type({ message: 'string', long_message: 'string', code: 'string' }),
                  ).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'type?': type('string').narrow(
          (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
        ),
        subject: type('string').and(/^(user|org|mch|scim)_\w{27}$/),
        'include_invalid?': "'true' | 'false'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 100'),
        'offset?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              })
              .to('number >= 0'),
          ).or('null'),
        ),
        'query?': 'string',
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
                type({
                  object: "'api_key'",
                  id: type('string').and(/^ak_[0-9A-Fa-f]{32}$/),
                  type: type('string').narrow(
                    (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                  ),
                  subject: type('string').and(/^(user|org|mch)_\w{27}$/),
                  name: 'string',
                  'description?': type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    ),
                  ).or('null'),
                  claims: 'unknown | null',
                  scopes: 'string[]',
                  secret: 'string',
                  revoked: 'boolean',
                  revocation_reason: 'string | null',
                  expired: 'boolean',
                  expiration: type('number | null').describe(
                    'The timestamp for when the API key will expire, in milliseconds',
                  ),
                  created_by: type(type('string').and(/^user_\w{27}$/)).or('null'),
                  last_used_at: type('number | null').describe(
                    'The timestamp for when the API key was last used, in milliseconds',
                  ),
                  created_at: type('number').describe(
                    'The timestamp for when the API key was created, in milliseconds',
                  ),
                  updated_at: type('number').describe(
                    'The timestamp for when the API key was last updated, in milliseconds',
                  ),
                  '+': 'reject',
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
                type({
                  errors: type(
                    type({ message: 'string', long_message: 'string', code: 'string' }),
                  ).array(),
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
                type({
                  errors: type(
                    type({ message: 'string', long_message: 'string', code: 'string' }),
                  ).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      type({
        'type?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
        name: type('string')
          .and(/^(\S(.*\S)?)?$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters')),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or('null'),
        subject: type('string').and(/^(user|org|mch|scim)_\w{27}$/),
        'claims?': 'unknown | null',
        'scopes?': 'string[]',
        'created_by?': type(type('string').and(/^user_\w{27}$/)).or('null'),
        'seconds_until_expiration?': 'number > 0 & number <= 2147483647 | null',
        '+': 'reject',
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
                type({
                  object: "'api_key'",
                  id: type('string').and(/^ak_[0-9A-Fa-f]{32}$/),
                  type: type('string').narrow(
                    (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                  ),
                  subject: type('string').and(/^(user|org|mch)_\w{27}$/),
                  name: 'string',
                  'description?': type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    ),
                  ).or('null'),
                  claims: 'unknown | null',
                  scopes: 'string[]',
                  revoked: 'boolean',
                  revocation_reason: 'string | null',
                  expired: 'boolean',
                  expiration: type('number | null').describe(
                    'The timestamp for when the API key will expire, in milliseconds',
                  ),
                  created_by: type(type('string').and(/^user_\w{27}$/)).or('null'),
                  last_used_at: type('number | null').describe(
                    'The timestamp for when the API key was last used, in milliseconds',
                  ),
                  created_at: type('number').describe(
                    'The timestamp for when the API key was created, in milliseconds',
                  ),
                  updated_at: type('number').describe(
                    'The timestamp for when the API key was last updated, in milliseconds',
                  ),
                  '+': 'reject',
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
                type({
                  errors: type(
                    type({ message: 'string', long_message: 'string', code: 'string' }),
                  ).array(),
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
                type({
                  errors: type(
                    type({ message: 'string', long_message: 'string', code: 'string' }),
                  ).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ apiKeyID: type('string').and(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) })),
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
              schema: resolver(type({ id: 'string', object: "'api_key'", deleted: 'true' })),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  errors: type(
                    type({ message: 'string', long_message: 'string', code: 'string' }),
                  ).array(),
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
                type({
                  errors: type(
                    type({ message: 'string', long_message: 'string', code: 'string' }),
                  ).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ apiKeyID: type('string').and(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) })),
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
                type({
                  object: "'api_key'",
                  id: type('string').and(/^ak_[0-9A-Fa-f]{32}$/),
                  type: type('string').narrow(
                    (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                  ),
                  subject: type('string').and(/^(user|org|mch)_\w{27}$/),
                  name: 'string',
                  'description?': type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    ),
                  ).or('null'),
                  claims: 'unknown | null',
                  scopes: 'string[]',
                  revoked: 'boolean',
                  revocation_reason: 'string | null',
                  expired: 'boolean',
                  expiration: type('number | null').describe(
                    'The timestamp for when the API key will expire, in milliseconds',
                  ),
                  created_by: type(type('string').and(/^user_\w{27}$/)).or('null'),
                  last_used_at: type('number | null').describe(
                    'The timestamp for when the API key was last used, in milliseconds',
                  ),
                  created_at: type('number').describe(
                    'The timestamp for when the API key was created, in milliseconds',
                  ),
                  updated_at: type('number').describe(
                    'The timestamp for when the API key was last updated, in milliseconds',
                  ),
                  '+': 'reject',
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
                type({
                  errors: type(
                    type({ message: 'string', long_message: 'string', code: 'string' }),
                  ).array(),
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
                type({
                  errors: type(
                    type({ message: 'string', long_message: 'string', code: 'string' }),
                  ).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ apiKeyID: type('string').and(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) })),
    validator(
      'json',
      type({
        'claims?': 'unknown | null',
        'scopes?': 'string[]',
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or('null'),
        'subject?': type('string').and(/^(user|org|mch|scim)_\w{27}$/),
        'seconds_until_expiration?': 'number > 0 & number <= 2147483647 | null',
        '+': 'reject',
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
          content: { 'application/json': { schema: resolver(type({ secret: 'string' })) } },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  errors: type(
                    type({ message: 'string', long_message: 'string', code: 'string' }),
                  ).array(),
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
                type({
                  errors: type(
                    type({ message: 'string', long_message: 'string', code: 'string' }),
                  ).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ apiKeyID: type('string').and(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) })),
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
                type({
                  object: "'api_key'",
                  id: type('string').and(/^ak_[0-9A-Fa-f]{32}$/),
                  type: type('string').narrow(
                    (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                  ),
                  subject: type('string').and(/^(user|org|mch)_\w{27}$/),
                  name: 'string',
                  'description?': type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    ),
                  ).or('null'),
                  claims: 'unknown | null',
                  scopes: 'string[]',
                  revoked: 'boolean',
                  revocation_reason: 'string | null',
                  expired: 'boolean',
                  expiration: type('number | null').describe(
                    'The timestamp for when the API key will expire, in milliseconds',
                  ),
                  created_by: type(type('string').and(/^user_\w{27}$/)).or('null'),
                  last_used_at: type('number | null').describe(
                    'The timestamp for when the API key was last used, in milliseconds',
                  ),
                  created_at: type('number').describe(
                    'The timestamp for when the API key was created, in milliseconds',
                  ),
                  updated_at: type('number').describe(
                    'The timestamp for when the API key was last updated, in milliseconds',
                  ),
                  '+': 'reject',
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
                type({
                  errors: type(
                    type({ message: 'string', long_message: 'string', code: 'string' }),
                  ).array(),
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
                type({
                  errors: type(
                    type({ message: 'string', long_message: 'string', code: 'string' }),
                  ).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ apiKeyID: type('string').and(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) })),
    validator('json', type({ 'revocation_reason?': 'string | null', '+': 'reject' })),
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
                type({
                  object: "'api_key'",
                  id: type('string').and(/^ak_[0-9A-Fa-f]{32}$/),
                  type: type('string').narrow(
                    (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
                  ),
                  subject: type('string').and(/^(user|org|mch)_\w{27}$/),
                  name: 'string',
                  'description?': type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    ),
                  ).or('null'),
                  claims: 'unknown | null',
                  scopes: 'string[]',
                  revoked: 'boolean',
                  revocation_reason: 'string | null',
                  expired: 'boolean',
                  expiration: type('number | null').describe(
                    'The timestamp for when the API key will expire, in milliseconds',
                  ),
                  created_by: type(type('string').and(/^user_\w{27}$/)).or('null'),
                  last_used_at: type('number | null').describe(
                    'The timestamp for when the API key was last used, in milliseconds',
                  ),
                  created_at: type('number').describe(
                    'The timestamp for when the API key was created, in milliseconds',
                  ),
                  updated_at: type('number').describe(
                    'The timestamp for when the API key was last updated, in milliseconds',
                  ),
                  '+': 'reject',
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
                type({
                  errors: type(
                    type({ message: 'string', long_message: 'string', code: 'string' }),
                  ).array(),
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
                type({
                  errors: type(
                    type({ message: 'string', long_message: 'string', code: 'string' }),
                  ).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', type({ secret: 'string', '+': 'reject' })),
    (c) => { throw new Error('Not implemented') },
  )
