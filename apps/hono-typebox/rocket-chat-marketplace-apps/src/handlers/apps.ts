import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const appsHandler = new Hono()
  .get(
    '/apps/count',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/buildExternalAppRequest',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
