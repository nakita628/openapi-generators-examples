import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AuthTokenInputSchema, UserUpdateInputSchema } from '../components'

export const userHandler = new Hono()
  .get(
    '/user',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.Array(Type.String())),
        exclude: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.Array(Type.String())),
        exclude: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator('json', UserUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/api-keys',
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String()),
        include: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/api-keys',
    tbValidator('query', Type.Object({ include: Type.Optional(Type.Array(Type.String())) })),
    tbValidator('json', AuthTokenInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/api-keys/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/user/otp/app', (c) => { throw new Error('Not implemented') })
  .delete('/user/otp/app', (c) => { throw new Error('Not implemented') })
  .get('/user/otp/recovery-codes', (c) => { throw new Error('Not implemented') })
  .post('/user/otp/recovery-codes', (c) => { throw new Error('Not implemented') })
  .post('/user/otp/sms', (c) => { throw new Error('Not implemented') })
  .delete('/user/otp/sms', (c) => { throw new Error('Not implemented') })
  .post('/user/otp/sms/receive', (c) => { throw new Error('Not implemented') })
  .post(
    '/user/otp/verify/:otp',
    tbValidator('param', Type.Object({ otp: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
