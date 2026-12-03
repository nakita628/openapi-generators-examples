import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const licenseHandler = new Hono().get(
  '/license/:license_id/',
  sValidator('param', z.object({ license_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
