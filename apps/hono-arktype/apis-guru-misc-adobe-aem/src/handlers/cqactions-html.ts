import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const cqactionsHtmlHandler = new Hono().post(
  '/.cqactions.html',
  sValidator('query', type({ authorizableId: 'string', changelog: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
