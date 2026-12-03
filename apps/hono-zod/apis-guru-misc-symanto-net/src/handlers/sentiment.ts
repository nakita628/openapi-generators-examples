import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PostRequestSchema } from '../components'

export const sentimentHandler = new Hono().post(
  '/sentiment',
  sValidator('query', z.object({ all: z.stringbool().default(false).exactOptional() })),
  sValidator('json', PostRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
