import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const codeHandler = new Hono().get(
  '/code/:code',
  sValidator('param', type({ code: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
