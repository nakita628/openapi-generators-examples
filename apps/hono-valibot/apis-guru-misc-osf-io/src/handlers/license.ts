import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const licenseHandler = new Hono().get(
  '/license/:license_id/',
  sValidator('param', v.object({ license_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
