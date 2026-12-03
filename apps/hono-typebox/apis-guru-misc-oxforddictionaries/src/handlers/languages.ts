import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const languagesHandler = new Hono().get(
  '/languages',
  tbValidator(
    'query',
    Type.Object({
      sourceLanguage: Type.Optional(
        Type.Union([
          Type.Literal('es'),
          Type.Literal('en'),
          Type.Literal('lv'),
          Type.Literal('nso'),
          Type.Literal('zu'),
          Type.Literal('ms'),
          Type.Literal('id'),
          Type.Literal('tn'),
          Type.Literal('ur'),
          Type.Literal('hi'),
          Type.Literal('sw'),
          Type.Literal('ro'),
          Type.Literal('de'),
          Type.Literal('pt'),
          Type.Literal('ta'),
          Type.Literal('gu'),
        ]),
      ),
      targetLanguage: Type.Optional(
        Type.Union([
          Type.Literal('es'),
          Type.Literal('en'),
          Type.Literal('lv'),
          Type.Literal('nso'),
          Type.Literal('zu'),
          Type.Literal('ms'),
          Type.Literal('id'),
          Type.Literal('tn'),
          Type.Literal('ur'),
          Type.Literal('hi'),
          Type.Literal('sw'),
          Type.Literal('ro'),
        ]),
      ),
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
