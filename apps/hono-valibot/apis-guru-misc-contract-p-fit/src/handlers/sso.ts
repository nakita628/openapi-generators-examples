import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SsoConfigModelSchema, SsoModelSchema } from '../components'

export const ssoHandler = new Hono()
  .get(
    '/sso/config',
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sso/config',
    sValidator('header', v.partial(v.object({ 'x-fields': v.string() }))),
    sValidator('json', SsoConfigModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sso/config/:sso_config_id',
    sValidator('param', v.object({ sso_config_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sso/login', sValidator('json', SsoModelSchema), (c) => { throw new Error('Not implemented') })
