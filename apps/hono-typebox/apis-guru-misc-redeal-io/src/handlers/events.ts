import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const eventsHandler = new Hono().get(
  '/events',
  tbValidator(
    'query',
    Type.Object({
      company: Type.Optional(Type.String()),
      site: Type.Optional(Type.String()),
      deal: Type.Optional(Type.String()),
      type: Type.Optional(
        Type.Union([Type.Literal('all'), Type.Literal('clicks'), Type.Literal('contacts')]),
      ),
      nexttoken: Type.Optional(Type.String()),
      queryexecutionid: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
