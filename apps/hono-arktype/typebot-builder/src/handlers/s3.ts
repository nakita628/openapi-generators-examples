import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const s3Handler = new Hono().get(
  '/s3/private/:rest',
  sValidator('param', type({ rest: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
