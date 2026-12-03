import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const spellcheckHandler = new Hono().get(
  '/spellcheck',
  sValidator(
    'query',
    v.object({ q: v.pipe(v.string(), v.metadata({ examples: ['evergrand stok'] })) }),
  ),
  sValidator('header', v.object({ 'x-listenapi-key': v.string() })),
  (c) => { throw new Error('Not implemented') },
)
