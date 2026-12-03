import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { SecretSchema, SecretRoleSchema, WritableSecretSchema } from '../components'

export const secretsHandler = new Hono()
  .get(
    '/secrets/generate-rsa-key-pair/',
    describeRoute({
      description:
        '{\n        "public_key": "<public key>",\n        "private_key": "<private key>"\n    }',
      operationId: 'secrets_generate-rsa-key-pair_list',
      responses: { '200': { description: '' } },
      summary:
        'This endpoint can be used to generate a new RSA key pair. The keys are returned in PEM format.',
      tags: ['secrets'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/secrets/get-session-key/',
    describeRoute({
      description:
        'Retrieve a temporary session key to use for encrypting and decrypting secrets via the API. The user\'s private RSA\nkey is POSTed with the name `private_key`. An example:\n\n    curl -v -X POST -H "Authorization: Token <token>" -H "Accept: application/json; indent=4" \\\n    --data-urlencode "private_key@<filename>" https://netbox/api/secrets/get-session-key/\n\nThis request will yield a base64-encoded session key to be included in an `X-Session-Key` header in future requests:\n\n    {\n        "session_key": "+8t4SI6XikgVmB5+/urhozx9O5qCQANyOk1MNe6taRf="\n    }\n\nThis endpoint accepts one optional parameter: `preserve_key`. If True and a session key exists, the existing session\nkey will be returned instead of a new one.',
      operationId: 'secrets_get-session-key_create',
      responses: { '201': { description: '' } },
      tags: ['secrets'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/secrets/secret-roles/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'secrets_secret-roles_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(SecretRoleSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['secrets'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'q?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/secrets/secret-roles/',
    describeRoute({
      description: '',
      operationId: 'secrets_secret-roles_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SecretRoleSchema) } },
          description: '',
        },
      },
      tags: ['secrets'],
    }),
    validator('json', SecretRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/secrets/secret-roles/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'secrets_secret-roles_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SecretRoleSchema) } },
          description: '',
        },
      },
      tags: ['secrets'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/secrets/secret-roles/:id/',
    describeRoute({
      description: '',
      operationId: 'secrets_secret-roles_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SecretRoleSchema) } },
          description: '',
        },
      },
      tags: ['secrets'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', SecretRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/secrets/secret-roles/:id/',
    describeRoute({
      description: '',
      operationId: 'secrets_secret-roles_delete',
      responses: { '204': { description: '' } },
      tags: ['secrets'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/secrets/secret-roles/:id/',
    describeRoute({
      description: '',
      operationId: 'secrets_secret-roles_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SecretRoleSchema) } },
          description: '',
        },
      },
      tags: ['secrets'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', SecretRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/secrets/secrets/',
    describeRoute({
      description: '',
      operationId: 'secrets_secrets_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(SecretSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['secrets'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'name?': 'string',
        'created?': 'string',
        'created__gte?': 'string',
        'created__lte?': 'string',
        'last_updated?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__lte?': 'string',
        'q?': 'string',
        'role_id?': 'string',
        'role?': 'string',
        'device_id?': 'string',
        'device?': 'string',
        'tag?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'role_id__n?': 'string',
        'role__n?': 'string',
        'device_id__n?': 'string',
        'device__n?': 'string',
        'tag__n?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/secrets/secrets/',
    describeRoute({
      description: '',
      operationId: 'secrets_secrets_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SecretSchema) } },
          description: '',
        },
      },
      tags: ['secrets'],
    }),
    validator('json', WritableSecretSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/secrets/secrets/:id/',
    describeRoute({
      description: '',
      operationId: 'secrets_secrets_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SecretSchema) } },
          description: '',
        },
      },
      tags: ['secrets'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/secrets/secrets/:id/',
    describeRoute({
      description: '',
      operationId: 'secrets_secrets_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SecretSchema) } },
          description: '',
        },
      },
      tags: ['secrets'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableSecretSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/secrets/secrets/:id/',
    describeRoute({
      description: '',
      operationId: 'secrets_secrets_delete',
      responses: { '204': { description: '' } },
      tags: ['secrets'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/secrets/secrets/:id/',
    describeRoute({
      description: '',
      operationId: 'secrets_secrets_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SecretSchema) } },
          description: '',
        },
      },
      tags: ['secrets'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableSecretSchema),
    (c) => { throw new Error('Not implemented') },
  )
