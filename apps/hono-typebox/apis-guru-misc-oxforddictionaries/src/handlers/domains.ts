import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const domainsHandler = new Hono()
  .get(
    '/domains/:source_domains_language/:target_domains_language',
    tbValidator(
      'param',
      Type.Object({
        source_domains_language: Type.Union([
          Type.Literal('en'),
          Type.Literal('es'),
          Type.Literal('nso'),
          Type.Literal('zu'),
          Type.Literal('ur'),
          Type.Literal('de'),
          Type.Literal('pt'),
        ]),
        target_domains_language: Type.Union([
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
      'header',
      Type.Object({
        app_id: Type.Optional(Type.String({ default: '5037d509' })),
        app_key: Type.Optional(Type.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:source_language',
    tbValidator(
      'param',
      Type.Object({
        source_language: Type.Union([
          Type.Literal('en'),
          Type.Literal('es'),
          Type.Literal('nso'),
          Type.Literal('zu'),
          Type.Literal('hi'),
          Type.Literal('sw'),
          Type.Literal('ur'),
          Type.Literal('de'),
          Type.Literal('pt'),
          Type.Literal('ta'),
          Type.Literal('gu'),
        ]),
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
