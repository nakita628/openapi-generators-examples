import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const inflectionsHandler = new Hono().get(
  '/inflections/:source_lang/:word_id/:filters',
  tbValidator(
    'param',
    Type.Object({
      source_lang: Type.Union([
        Type.Literal('en'),
        Type.Literal('es'),
        Type.Literal('hi'),
        Type.Literal('nso'),
        Type.Literal('tn'),
        Type.Literal('zu'),
        Type.Literal('de'),
        Type.Literal('pt'),
      ]),
      filters: Type.Optional(
        Type.String({ default: 'grammaticalFeatures=singular,past;lexicalCategory=noun' }),
      ),
      word_id: Type.Optional(Type.String({ default: 'swimming' })),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      app_id: Type.Optional(Type.String({ default: '5037d509' })),
      app_key: Type.Optional(Type.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
