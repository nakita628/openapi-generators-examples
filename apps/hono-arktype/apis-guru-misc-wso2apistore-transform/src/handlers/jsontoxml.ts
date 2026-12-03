import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const jsontoxmlHandler = new Hono().post(
  '/jsontoxml',
  sValidator('json', type('string')),
  (c) => { throw new Error('Not implemented') },
)
