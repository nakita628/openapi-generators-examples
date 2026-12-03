import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const bookmarkHandler = new Hono().post(
  '/bookmark/:gameId',
  sValidator('param', z.object({ gameId: z.string().meta({ examples: ['5IrD6Gzz'] }) })),
  sValidator('query', z.object({ v: z.stringbool().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
