import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PasswordResetBodySchema } from '../components'

export const meHandler = new Hono()
  .get(
    '/me',
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/me/password',
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('cookie', v.object({ 'influxdb-oss-session': v.string() })),
    sValidator('json', PasswordResetBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
