import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PasswordResetBodySchema } from '../components'

export const meHandler = new Hono()
  .get(
    '/me',
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/me/password',
    tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    tbValidator('cookie', Type.Object({ 'influxdb-oss-session': Type.String() })),
    tbValidator('json', PasswordResetBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
