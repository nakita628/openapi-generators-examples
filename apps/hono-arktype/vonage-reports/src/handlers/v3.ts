import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v3Handler = new Hono().get(
  '/v3/media/:file_id',
  sValidator('param', type({ file_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
