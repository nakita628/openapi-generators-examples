import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const languagesHandler = new Hono().get(
  '/languages',
  sValidator('query', z.object({ filter: z.literal('texttracks').exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
