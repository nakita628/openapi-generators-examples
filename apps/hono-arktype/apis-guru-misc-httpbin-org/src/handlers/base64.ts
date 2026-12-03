import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const base64Handler = new Hono().get(
  '/base64/:value',
  sValidator('param', type({ value: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
