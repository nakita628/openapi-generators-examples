import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const resultsHandler = new Hono().get(
  '/results/:result_file_id/',
  tbValidator('param', Type.Object({ result_file_id: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
