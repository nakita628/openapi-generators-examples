import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateApiKeySchema } from '../components'

export const apiKeysHandler = new Hono()
  .get(
    '/api-keys',
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api-keys',
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', CreateApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api-keys/current',
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api-keys/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api-keys/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api-keys/:userId/:name',
    tbValidator('param', Type.Object({ userId: Type.String(), name: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
