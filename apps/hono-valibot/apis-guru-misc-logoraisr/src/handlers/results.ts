import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const resultsHandler = new Hono().get(
  '/results/:result_file_id/',
  sValidator('param', v.object({ result_file_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
