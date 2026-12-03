import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const docsHandler = new Hono().get(
  '/docs/schema/',
  tbValidator(
    'query',
    Type.Object({
      format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('yaml')])),
      lang: Type.Optional(
        Type.Union([
          Type.Literal('de'),
          Type.Literal('en'),
          Type.Literal('es'),
          Type.Literal('et'),
          Type.Literal('fi'),
          Type.Literal('fr'),
          Type.Literal('it'),
          Type.Literal('lt'),
          Type.Literal('lv'),
          Type.Literal('pl'),
          Type.Literal('ru'),
          Type.Literal('sv'),
        ]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
