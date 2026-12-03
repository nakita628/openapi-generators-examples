import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const cqactionsHtmlHandler = new Hono().post(
  '/.cqactions.html',
  sValidator('query', z.object({ authorizableId: z.string(), changelog: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
