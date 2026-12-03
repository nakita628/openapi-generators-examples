import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const resultsHandler = new Hono().get(
  '/results/:result_file_id/',
  sValidator('param', type({ result_file_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
