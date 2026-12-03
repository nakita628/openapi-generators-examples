import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  AccessCredentialSchema,
  AccountCreationRequestSchema,
  AccountStatusSchema,
  UserCreationRequestSchema,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    tbValidator(
      'query',
      Type.Object({
        state: Type.Optional(
          Type.Union([Type.Literal('enabled'), Type.Literal('disabled'), Type.Literal('deleting')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/accounts', tbValidator('json', AccountCreationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/accounts/:accountname',
    tbValidator('param', Type.Object({ accountname: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountname',
    tbValidator('param', Type.Object({ accountname: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:accountname/state',
    tbValidator('param', Type.Object({ accountname: Type.String() })),
    tbValidator('json', AccountStatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountname/users',
    tbValidator('param', Type.Object({ accountname: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountname/users',
    tbValidator('param', Type.Object({ accountname: Type.String() })),
    tbValidator('json', UserCreationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountname/users/:username',
    tbValidator('param', Type.Object({ accountname: Type.String(), username: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountname/users/:username',
    tbValidator('param', Type.Object({ accountname: Type.String(), username: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountname/users/:username/credentials',
    tbValidator('param', Type.Object({ accountname: Type.String(), username: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountname/users/:username/credentials',
    tbValidator('param', Type.Object({ accountname: Type.String(), username: Type.String() })),
    tbValidator('json', AccessCredentialSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountname/users/:username/credentials',
    tbValidator('param', Type.Object({ accountname: Type.String(), username: Type.String() })),
    tbValidator('query', Type.Object({ credential_type: Type.Literal('password') })),
    (c) => { throw new Error('Not implemented') },
  )
