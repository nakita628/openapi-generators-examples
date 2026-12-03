import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const statementsHandler = new Hono().get(
  '/statements',
  sValidator(
    'query',
    v.partial(
      v.object({
        accountId: v.string(),
        container: v.string(),
        fromDate: v.string(),
        isLatest: v.string(),
        status: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
