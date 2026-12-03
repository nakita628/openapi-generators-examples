import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const versionHandler = new Hono().get(
  '/:version',
  sValidator('param', z.object({ version: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
