import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v1Handler = new Hono().get(
  '/v1/iec/:iec',
  sValidator('param', type({ iec: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
