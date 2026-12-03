import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const contentproSimilarTextHandler = new Hono().post(
  '/contentpro-similar-text',
  sValidator('json', v.object({ text: v.pipe(v.string(), v.description('Any piece of text')) })),
  (c) => { throw new Error('Not implemented') },
)
