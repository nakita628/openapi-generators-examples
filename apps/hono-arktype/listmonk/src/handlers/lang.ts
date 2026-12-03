import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const langHandler = new Hono().get(
  '/lang/:lang',
  sValidator('param', type({ lang: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
