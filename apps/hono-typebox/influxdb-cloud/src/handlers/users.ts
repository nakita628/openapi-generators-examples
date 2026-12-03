import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PasswordResetBodySchema, UserSchema } from '../components'

export const usersHandler = new Hono()
  .put(
    '/users/:userID/password',
    tbValidator('param', Type.Object({ userID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('json', PasswordResetBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userID/password',
    tbValidator('param', Type.Object({ userID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('json', PasswordResetBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users',
    tbValidator(
      'query',
      Type.Object({ name: Type.Optional(Type.String()), id: Type.Optional(Type.String()) }),
    ),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userID',
    tbValidator('param', Type.Object({ userID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userID',
    tbValidator('param', Type.Object({ userID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userID',
    tbValidator('param', Type.Object({ userID: Type.String() })),
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
