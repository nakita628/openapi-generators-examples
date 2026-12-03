import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const makePdfHandler = new Hono().post(
  '/make-pdf',
  tbValidator(
    'json',
    Type.Object({
      html: Type.Optional(Type.String()),
      key: Type.String(),
      url: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
