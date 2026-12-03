import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const scriptsHandler = new Hono().get(
  '/scripts/config',
  tbValidator(
    'query',
    Type.Object({
      format: Type.Optional(Type.Union([Type.Literal('nango'), Type.Literal('openai')])),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
