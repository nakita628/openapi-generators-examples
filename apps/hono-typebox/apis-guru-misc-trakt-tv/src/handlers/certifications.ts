import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const certificationsHandler = new Hono().get(
  '/certifications/:type',
  tbValidator(
    'param',
    Type.Object({ type: Type.Union([Type.Literal('movies'), Type.Literal('shows')]) }),
  ),
  tbValidator(
    'header',
    Type.Object({
      'trakt-api-version': Type.Optional(Type.String()),
      'trakt-api-key': Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
