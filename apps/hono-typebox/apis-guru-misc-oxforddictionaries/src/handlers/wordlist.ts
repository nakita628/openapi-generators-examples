import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const wordlistHandler = new Hono()
  .get(
    '/wordlist/:source_lang/:filters_advanced',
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
        filters_advanced: Type.Optional(
          Type.String({ default: 'lexicalCategory=Noun;domains=sport' }),
        ),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        exclude: Type.Optional(Type.String()),
        exclude_senses: Type.Optional(Type.String()),
        exclude_prime_senses: Type.Optional(Type.String()),
        word_length: Type.Optional(Type.String({ default: '>5,<10' })),
        prefix: Type.Optional(Type.String({ default: 'goal' })),
        exact: Type.Optional(
          Type.Union([Type.Literal('false'), Type.Literal('true')], { default: 'false' }),
        ),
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
    '/wordlist/:source_lang/:filters_basic',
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
        filters_basic: Type.Optional(Type.String({ default: 'registers=Rare;domains=Art' })),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ limit: Type.Optional(Type.String()), offset: Type.Optional(Type.String()) }),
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
