import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(SecretRoleSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          q: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(SecretSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          created: v.string(),
          created__gte: v.string(),
          created__lte: v.string(),
          last_updated: v.string(),
          last_updated__gte: v.string(),
          last_updated__lte: v.string(),
          q: v.string(),
          role_id: v.string(),
          role: v.string(),
          device_id: v.string(),
          device: v.string(),
          tag: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          role_id__n: v.string(),
          role__n: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          tag__n: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', WritableSecretSchema),
    (c) => { throw new Error('Not implemented') },
  )
