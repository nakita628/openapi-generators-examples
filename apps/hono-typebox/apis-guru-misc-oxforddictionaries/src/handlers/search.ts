import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const searchHandler = new Hono()
  .get(
    '/search/:source_lang',
    tbValidator(
      'param',
      Type.Object({
        source_lang: Type.Union([
          Type.Literal('en'),
          Type.Literal('es'),
          Type.Literal('hi'),
          Type.Literal('lv'),
          Type.Literal('sw'),
          Type.Literal('ta'),
          Type.Literal('gu'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ default: 'eye' })),
        prefix: Type.Optional(
          Type.Union([Type.Literal('false'), Type.Literal('true')], { default: 'false' }),
        ),
        regions: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String()),
        offset: Type.Optional(Type.String()),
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
  .get(
    '/search/:source_search_language/translations=:target_search_language',
    tbValidator(
      'param',
      Type.Object({
        source_search_language: Type.Union([
          Type.Literal('en'),
          Type.Literal('es'),
          Type.Literal('nso'),
          Type.Literal('zu'),
          Type.Literal('ms'),
          Type.Literal('id'),
          Type.Literal('tn'),
          Type.Literal('ur'),
          Type.Literal('de'),
          Type.Literal('pt'),
        ]),
        target_search_language: Type.Union([
          Type.Literal('es'),
          Type.Literal('nso'),
          Type.Literal('zu'),
          Type.Literal('ms'),
          Type.Literal('id'),
          Type.Literal('tn'),
          Type.Literal('ro'),
          Type.Literal('de'),
          Type.Literal('pt'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ default: 'eye' })),
        prefix: Type.Optional(
          Type.Union([Type.Literal('false'), Type.Literal('true')], { default: 'false' }),
        ),
        regions: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String()),
        offset: Type.Optional(Type.String()),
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
