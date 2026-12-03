import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const contentproSimilarTextHandler = new Hono().post(
  '/contentpro-similar-text',
  tbValidator('json', Type.Object({ text: Type.String({ description: 'Any piece of text' }) })),
  (c) => { throw new Error('Not implemented') },
)
