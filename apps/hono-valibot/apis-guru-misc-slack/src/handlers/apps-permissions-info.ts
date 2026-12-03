import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const appsPermissionsInfoHandler = new Hono().get(
  '/apps.permissions.info',
  sValidator('query', v.partial(v.object({ token: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
