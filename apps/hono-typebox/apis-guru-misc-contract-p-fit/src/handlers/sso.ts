import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SsoConfigModelSchema, SsoModelSchema } from '../components'

export const ssoHandler = new Hono()
  .get(
    '/sso/config',
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sso/config',
    tbValidator('header', Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    tbValidator('json', SsoConfigModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sso/config/:sso_config_id',
    tbValidator('param', Type.Object({ sso_config_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sso/login', tbValidator('json', SsoModelSchema), (c) => { throw new Error('Not implemented') })
