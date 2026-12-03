import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SsoConfigModelSchema, SsoModelSchema } from '../components'

export const ssoHandler = new Hono()
  .get(
    '/sso/config',
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sso/config',
    sValidator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    sValidator('json', SsoConfigModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sso/config/:sso_config_id',
    sValidator('param', z.object({ sso_config_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sso/login', sValidator('json', SsoModelSchema), (c) => { throw new Error('Not implemented') })
