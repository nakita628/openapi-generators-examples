import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const suggestHandler = new Hono().post(
  '/suggest',
  sValidator('form', v.pipe(v.string(), v.metadata({ examples: ['es'] }))),
  (c) => { throw new Error('Not implemented') },
)
