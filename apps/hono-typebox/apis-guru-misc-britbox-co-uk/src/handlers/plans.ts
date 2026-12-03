import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const plansHandler = new Hono().get(
  '/plans/:id',
  tbValidator('param', Type.Object({ id: Type.String() })),
  tbValidator(
    'query',
    Type.Object({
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
