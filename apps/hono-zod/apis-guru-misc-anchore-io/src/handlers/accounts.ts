import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AccessCredentialSchema,
  AccountCreationRequestSchema,
  AccountStatusSchema,
  UserCreationRequestSchema,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    sValidator(
      'query',
      z.object({ state: z.enum(['enabled', 'disabled', 'deleting']).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/accounts', sValidator('json', AccountCreationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/accounts/:accountname',
    sValidator('param', z.object({ accountname: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountname',
    sValidator('param', z.object({ accountname: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:accountname/state',
    sValidator('param', z.object({ accountname: z.string() })),
    sValidator('json', AccountStatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountname/users',
    sValidator('param', z.object({ accountname: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountname/users',
    sValidator('param', z.object({ accountname: z.string() })),
    sValidator('json', UserCreationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountname/users/:username',
    sValidator('param', z.object({ accountname: z.string(), username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountname/users/:username',
    sValidator('param', z.object({ accountname: z.string(), username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountname/users/:username/credentials',
    sValidator('param', z.object({ accountname: z.string(), username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountname/users/:username/credentials',
    sValidator('param', z.object({ accountname: z.string(), username: z.string() })),
    sValidator('json', AccessCredentialSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountname/users/:username/credentials',
    sValidator('param', z.object({ accountname: z.string(), username: z.string() })),
    sValidator('query', z.object({ credential_type: z.literal('password') })),
    (c) => { throw new Error('Not implemented') },
  )
