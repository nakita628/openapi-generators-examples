import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  UserCreationSchema,
  LoginInformationSchema,
  ExternalLoginInformationSchema,
  GroupCreationSchema,
  PolicySchema,
  ExternalPrincipalCreationSchema,
} from '../components'

export const authHandler = new Hono()
  .post('/auth/login', sValidator('json', LoginInformationSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/external/principal/login',
    sValidator('json', ExternalLoginInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users',
    sValidator(
      'query',
      v.object({
        prefix: v.optional(v.string()),
        after: v.optional(v.string()),
        amount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/users', sValidator('json', UserCreationSchema), (c) => { throw new Error('Not implemented') })
  .get('/auth/users/:userId', sValidator('param', v.object({ userId: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/auth/users/:userId', sValidator('param', v.object({ userId: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/auth/groups',
    sValidator(
      'query',
      v.object({
        prefix: v.optional(v.string()),
        after: v.optional(v.string()),
        amount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/groups', sValidator('json', GroupCreationSchema), (c) => { throw new Error('Not implemented') })
  .get('/auth/groups/:groupId', sValidator('param', v.object({ groupId: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/auth/groups/:groupId',
    sValidator('param', v.object({ groupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/policies',
    sValidator(
      'query',
      v.object({
        prefix: v.optional(v.string()),
        after: v.optional(v.string()),
        amount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/policies', sValidator('json', PolicySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/auth/policies/:policyId',
    sValidator('param', v.object({ policyId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/auth/policies/:policyId',
    sValidator('param', v.object({ policyId: v.string() })),
    sValidator('json', PolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/policies/:policyId',
    sValidator('param', v.object({ policyId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/groups/:groupId/members',
    sValidator('param', v.object({ groupId: v.string() })),
    sValidator(
      'query',
      v.object({
        prefix: v.optional(v.string()),
        after: v.optional(v.string()),
        amount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/auth/groups/:groupId/members/:userId',
    sValidator('param', v.object({ groupId: v.string(), userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/groups/:groupId/members/:userId',
    sValidator('param', v.object({ groupId: v.string(), userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users/:userId/credentials',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'query',
      v.object({
        prefix: v.optional(v.string()),
        after: v.optional(v.string()),
        amount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/users/:userId/credentials',
    sValidator('param', v.object({ userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users/:userId/credentials/:accessKeyId',
    sValidator('param', v.object({ userId: v.string(), accessKeyId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/users/:userId/credentials/:accessKeyId',
    sValidator('param', v.object({ userId: v.string(), accessKeyId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users/:userId/groups',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'query',
      v.object({
        prefix: v.optional(v.string()),
        after: v.optional(v.string()),
        amount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users/:userId/policies',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'query',
      v.object({
        prefix: v.optional(v.string()),
        after: v.optional(v.string()),
        amount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        effective: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/auth/users/:userId/policies/:policyId',
    sValidator('param', v.object({ userId: v.string(), policyId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/users/:userId/policies/:policyId',
    sValidator('param', v.object({ userId: v.string(), policyId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/users/:userId/external/principals',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator('query', v.object({ principalId: v.string() })),
    sValidator('json', ExternalPrincipalCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/users/:userId/external/principals',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator('query', v.object({ principalId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users/:userId/external/principals/ls',
    sValidator('param', v.object({ userId: v.string() })),
    sValidator(
      'query',
      v.object({
        prefix: v.optional(v.string()),
        after: v.optional(v.string()),
        amount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/external/principals',
    sValidator('query', v.object({ principalId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/groups/:groupId/policies',
    sValidator('param', v.object({ groupId: v.string() })),
    sValidator(
      'query',
      v.object({
        prefix: v.optional(v.string()),
        after: v.optional(v.string()),
        amount: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/auth/groups/:groupId/policies/:policyId',
    sValidator('param', v.object({ groupId: v.string(), policyId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/groups/:groupId/policies/:policyId',
    sValidator('param', v.object({ groupId: v.string(), policyId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
