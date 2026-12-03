import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(v.object({ state: v.picklist(['enabled', 'disabled', 'deleting']) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/accounts', sValidator('json', AccountCreationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/accounts/:accountname',
    sValidator('param', v.object({ accountname: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountname',
    sValidator('param', v.object({ accountname: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:accountname/state',
    sValidator('param', v.object({ accountname: v.string() })),
    sValidator('json', AccountStatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountname/users',
    sValidator('param', v.object({ accountname: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountname/users',
    sValidator('param', v.object({ accountname: v.string() })),
    sValidator('json', UserCreationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountname/users/:username',
    sValidator('param', v.object({ accountname: v.string(), username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountname/users/:username',
    sValidator('param', v.object({ accountname: v.string(), username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountname/users/:username/credentials',
    sValidator('param', v.object({ accountname: v.string(), username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountname/users/:username/credentials',
    sValidator('param', v.object({ accountname: v.string(), username: v.string() })),
    sValidator('json', AccessCredentialSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountname/users/:username/credentials',
    sValidator('param', v.object({ accountname: v.string(), username: v.string() })),
    sValidator('query', v.object({ credential_type: v.literal('password') })),
    (c) => { throw new Error('Not implemented') },
  )
