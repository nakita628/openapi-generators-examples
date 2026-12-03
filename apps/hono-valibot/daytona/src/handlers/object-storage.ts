import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const objectStorageHandler = new Hono().get(
  '/object-storage/push-access',
  sValidator('header', v.partial(v.object({ 'x-daytona-organization-id': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
