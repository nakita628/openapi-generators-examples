import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const appsUninstallHandler = new Hono().get(
  '/apps.uninstall',
  sValidator(
    'query',
    v.partial(v.object({ token: v.string(), client_id: v.string(), client_secret: v.string() })),
  ),
  (c) => { throw new Error('Not implemented') },
)
