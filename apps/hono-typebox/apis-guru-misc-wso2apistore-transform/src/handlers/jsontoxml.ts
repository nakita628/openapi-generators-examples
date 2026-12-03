import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const jsontoxmlHandler = new Hono().post(
  '/jsontoxml',
  tbValidator('json', Type.Optional(Type.String({ default: '{"foo":"bar"}' }))),
  (c) => { throw new Error('Not implemented') },
)
