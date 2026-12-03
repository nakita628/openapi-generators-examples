import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AccountCreateUpdatePayloadSchema,
  AccountUserCreateUpdatePayloadSchema,
  PlatformAgentBotCreateUpdatePayloadSchema,
  UserCreateUpdatePayloadSchema,
} from '../components'

export const platformHandler = new Hono()
  .post(
    '/platform/api/v1/accounts',
    sValidator('json', AccountCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/api/v1/accounts/:account_id',
    sValidator(
      'param',
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/platform/api/v1/accounts/:account_id',
    sValidator(
      'param',
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/platform/api/v1/accounts/:account_id',
    sValidator(
      'param',
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', AccountCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/api/v1/accounts/:account_id/account_users',
    sValidator(
      'param',
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/api/v1/accounts/:account_id/account_users',
    sValidator(
      'param',
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', AccountUserCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/platform/api/v1/accounts/:account_id/account_users',
    sValidator(
      'param',
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/platform/api/v1/agent_bots', (c) => { throw new Error('Not implemented') })
  .post(
    '/platform/api/v1/agent_bots',
    sValidator('json', PlatformAgentBotCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/api/v1/agent_bots/:id',
    sValidator(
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
  .delete(
    '/platform/api/v1/agent_bots/:id',
    sValidator(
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
    '/platform/api/v1/agent_bots/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', PlatformAgentBotCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/platform/api/v1/users', sValidator('json', UserCreateUpdatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/platform/api/v1/users/:id',
    sValidator(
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
  .delete(
    '/platform/api/v1/users/:id',
    sValidator(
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
    '/platform/api/v1/users/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', UserCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/api/v1/users/:id/login',
    sValidator(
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
  .post(
    '/platform/api/v1/users/:id/token',
    sValidator(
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
