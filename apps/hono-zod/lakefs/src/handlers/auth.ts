import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        prefix: z.string().exactOptional(),
        after: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/users', sValidator('json', UserCreationSchema), (c) => { throw new Error('Not implemented') })
  .get('/auth/users/:userId', sValidator('param', z.object({ userId: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/auth/users/:userId', sValidator('param', z.object({ userId: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/auth/groups',
    sValidator(
      'query',
      z.object({
        prefix: z.string().exactOptional(),
        after: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/groups', sValidator('json', GroupCreationSchema), (c) => { throw new Error('Not implemented') })
  .get('/auth/groups/:groupId', sValidator('param', z.object({ groupId: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/auth/groups/:groupId',
    sValidator('param', z.object({ groupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/policies',
    sValidator(
      'query',
      z.object({
        prefix: z.string().exactOptional(),
        after: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/policies', sValidator('json', PolicySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/auth/policies/:policyId',
    sValidator('param', z.object({ policyId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/auth/policies/:policyId',
    sValidator('param', z.object({ policyId: z.string() })),
    sValidator('json', PolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/policies/:policyId',
    sValidator('param', z.object({ policyId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/groups/:groupId/members',
    sValidator('param', z.object({ groupId: z.string() })),
    sValidator(
      'query',
      z.object({
        prefix: z.string().exactOptional(),
        after: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/auth/groups/:groupId/members/:userId',
    sValidator('param', z.object({ groupId: z.string(), userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/groups/:groupId/members/:userId',
    sValidator('param', z.object({ groupId: z.string(), userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users/:userId/credentials',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'query',
      z.object({
        prefix: z.string().exactOptional(),
        after: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/users/:userId/credentials',
    sValidator('param', z.object({ userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users/:userId/credentials/:accessKeyId',
    sValidator('param', z.object({ userId: z.string(), accessKeyId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/users/:userId/credentials/:accessKeyId',
    sValidator('param', z.object({ userId: z.string(), accessKeyId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users/:userId/groups',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'query',
      z.object({
        prefix: z.string().exactOptional(),
        after: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users/:userId/policies',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'query',
      z.object({
        prefix: z.string().exactOptional(),
        after: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
        effective: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/auth/users/:userId/policies/:policyId',
    sValidator('param', z.object({ userId: z.string(), policyId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/users/:userId/policies/:policyId',
    sValidator('param', z.object({ userId: z.string(), policyId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/users/:userId/external/principals',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('query', z.object({ principalId: z.string() })),
    sValidator('json', ExternalPrincipalCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/users/:userId/external/principals',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator('query', z.object({ principalId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users/:userId/external/principals/ls',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'query',
      z.object({
        prefix: z.string().exactOptional(),
        after: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/external/principals',
    sValidator('query', z.object({ principalId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/groups/:groupId/policies',
    sValidator('param', z.object({ groupId: z.string() })),
    sValidator(
      'query',
      z.object({
        prefix: z.string().exactOptional(),
        after: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/auth/groups/:groupId/policies/:policyId',
    sValidator('param', z.object({ groupId: z.string(), policyId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/groups/:groupId/policies/:policyId',
    sValidator('param', z.object({ groupId: z.string(), policyId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
