import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const healthHandler = new Hono().get(
  '/health/check',
  sValidator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
  (c) => { throw new Error('Not implemented') },
)
