import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AuthorizationPostRequestSchema, AuthorizationUpdateRequestSchema } from '../components'

export const authorizationsHandler = new Hono()
  .get(
    '/authorizations',
    tbValidator(
      'query',
      Type.Object({
        userID: Type.Optional(Type.String()),
        user: Type.Optional(Type.String()),
        orgID: Type.Optional(Type.String()),
        org: Type.Optional(Type.String()),
        token: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorizations',
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('json', AuthorizationPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authorizations/:authID',
    tbValidator('param', Type.Object({ authID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authorizations/:authID',
    tbValidator('param', Type.Object({ authID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authorizations/:authID',
    tbValidator('param', Type.Object({ authID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('json', AuthorizationUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
