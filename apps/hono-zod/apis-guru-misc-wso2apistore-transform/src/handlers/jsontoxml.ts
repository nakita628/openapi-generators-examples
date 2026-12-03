import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const jsontoxmlHandler = new Hono().post(
  '/jsontoxml',
  sValidator('json', z.string().default('{"foo":"bar"}')),
  (c) => { throw new Error('Not implemented') },
)
