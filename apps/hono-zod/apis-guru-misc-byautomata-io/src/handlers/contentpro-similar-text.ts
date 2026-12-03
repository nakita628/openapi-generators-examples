import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const contentproSimilarTextHandler = new Hono().post(
  '/contentpro-similar-text',
  sValidator('json', z.object({ text: z.string().meta({ description: 'Any piece of text' }) })),
  (c) => { throw new Error('Not implemented') },
)
