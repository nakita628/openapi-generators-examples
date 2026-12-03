import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const businessUnitsHandler = new Hono().get(
  '/business-units/public/2026-09/business-units/user/:userId',
  tbValidator('param', Type.Object({ userId: Type.String({ examples: [null] }) })),
  tbValidator(
    'query',
    Type.Object({
      name: Type.Optional(Type.Array(Type.String({ examples: [null] }), { examples: [null] })),
      properties: Type.Optional(
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
