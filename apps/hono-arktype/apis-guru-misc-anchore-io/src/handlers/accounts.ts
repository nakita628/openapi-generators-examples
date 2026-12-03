import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AccessCredentialSchema,
  AccountCreationRequestSchema,
  AccountStatusSchema,
  UserCreationRequestSchema,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    sValidator('query', type({ 'state?': "'enabled' | 'disabled' | 'deleting'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/accounts', sValidator('json', AccountCreationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/accounts/:accountname', sValidator('param', type({ accountname: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/accounts/:accountname', sValidator('param', type({ accountname: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/accounts/:accountname/state',
    sValidator('param', type({ accountname: 'string' })),
    sValidator('json', AccountStatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountname/users',
    sValidator('param', type({ accountname: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountname/users',
    sValidator('param', type({ accountname: 'string' })),
    sValidator('json', UserCreationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountname/users/:username',
    sValidator('param', type({ accountname: 'string', username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountname/users/:username',
    sValidator('param', type({ accountname: 'string', username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountname/users/:username/credentials',
    sValidator('param', type({ accountname: 'string', username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountname/users/:username/credentials',
    sValidator('param', type({ accountname: 'string', username: 'string' })),
    sValidator('json', AccessCredentialSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountname/users/:username/credentials',
    sValidator('param', type({ accountname: 'string', username: 'string' })),
    sValidator('query', type({ credential_type: "'password'" })),
    (c) => { throw new Error('Not implemented') },
  )
