import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ocsHandler = new Hono().get(
  '/ocs/v2.php/apps/profile/api/v1/resources/:userId',
  sValidator('param', z.object({ userId: z.string() })),
  sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
  (c) => { throw new Error('Not implemented') },
)
