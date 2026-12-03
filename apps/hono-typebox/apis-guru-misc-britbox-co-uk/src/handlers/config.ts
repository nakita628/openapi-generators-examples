import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const configHandler = new Hono().get(
  '/config',
  tbValidator(
    'query',
    Type.Object({
      include: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal('classification'),
            Type.Literal('playback'),
            Type.Literal('sitemap'),
            Type.Literal('navigation'),
            Type.Literal('subscription'),
            Type.Literal('general'),
            Type.Literal('display'),
            Type.Literal('i18n'),
            Type.Literal('linear'),
          ]),
        ),
      ),
      system: Type.Optional(Type.String()),
      device: Type.Optional(Type.String({ default: 'web_browser' })),
      sub: Type.Optional(Type.String()),
      segments: Type.Optional(Type.Array(Type.String())),
      ff: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal('all'),
            Type.Literal('idp'),
            Type.Literal('ldp'),
            Type.Literal('hb'),
            Type.Literal('rpt'),
            Type.Literal('cas'),
            Type.Literal('lrl'),
            Type.Literal('cd'),
          ]),
        ),
      ),
      lang: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
