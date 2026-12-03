import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(SecretRoleSchema),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        q: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(SecretSchema),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        created: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        q: z.string().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableSecretSchema),
    (c) => { throw new Error('Not implemented') },
  )
