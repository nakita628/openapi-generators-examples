import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const cqactionsHtmlHandler = new Hono().post(
  '/.cqactions.html',
  sValidator('query', v.object({ authorizableId: v.string(), changelog: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
