import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const contentproSimilarTextHandler = new Hono().post(
  '/contentpro-similar-text',
  sValidator('json', type({ text: type('string').describe('Any piece of text') })),
  (c) => { throw new Error('Not implemented') },
)
