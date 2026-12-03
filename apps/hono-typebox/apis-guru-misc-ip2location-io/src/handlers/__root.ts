import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const rootHandler = new Hono().get(
  '/',
  tbValidator(
    'query',
    Type.Object({
      key: Type.String(),
      ip: Type.String({ examples: ['8.8.8.8'] }),
      format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
      lang: Type.Optional(
        Type.Union([
          Type.Literal('ar'),
          Type.Literal('cs'),
          Type.Literal('da'),
          Type.Literal('de'),
          Type.Literal('en'),
          Type.Literal('es'),
          Type.Literal('et'),
          Type.Literal('fi'),
          Type.Literal('fr'),
          Type.Literal('ga'),
          Type.Literal('it'),
          Type.Literal('ja'),
          Type.Literal('ko'),
          Type.Literal('ms'),
          Type.Literal('nl'),
          Type.Literal('pt'),
          Type.Literal('ru'),
          Type.Literal('sv'),
          Type.Literal('tr'),
          Type.Literal('vi'),
          Type.Literal('zh-cn'),
          Type.Literal('zh-tw'),
        ]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
