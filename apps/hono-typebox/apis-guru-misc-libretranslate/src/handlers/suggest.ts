import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const suggestHandler = new Hono().post(
  '/suggest',
  tbValidator('form', Type.String({ examples: ['es'] })),
  (c) => { throw new Error('Not implemented') },
)
