import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SsoConfigModelSchema, SsoModelSchema } from '../components'

export const ssoHandler = new Hono()
  .get('/sso/config', sValidator('header', type({ 'x-fields?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/sso/config',
    sValidator('header', type({ 'x-fields?': 'string' })),
    sValidator('json', SsoConfigModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sso/config/:sso_config_id',
    sValidator('param', type({ sso_config_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sso/login', sValidator('json', SsoModelSchema), (c) => { throw new Error('Not implemented') })
