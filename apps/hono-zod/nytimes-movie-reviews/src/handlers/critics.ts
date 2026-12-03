import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const criticsHandler = new Hono().get(
  '/critics/:resource-type.json',
  sValidator('param', z.object({ 'resource-type': z.string() })),
  (c) => { throw new Error('Not implemented') },
)
