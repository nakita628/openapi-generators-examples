import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const resultsHandler = new Hono().get(
  '/results/:result_file_id/',
  sValidator('param', z.object({ result_file_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
