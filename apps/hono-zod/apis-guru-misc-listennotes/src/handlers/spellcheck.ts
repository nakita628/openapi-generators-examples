import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const spellcheckHandler = new Hono().get(
  '/spellcheck',
  sValidator('query', z.object({ q: z.string().meta({ examples: ['evergrand stok'] }) })),
  sValidator('header', z.object({ 'x-listenapi-key': z.string() })),
  (c) => { throw new Error('Not implemented') },
)
