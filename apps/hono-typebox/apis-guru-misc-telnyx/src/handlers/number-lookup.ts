import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const numberLookupHandler = new Hono().get(
  '/number_lookup/:phone_number',
  tbValidator('param', Type.Object({ phone_number: Type.String({ examples: ['+18665552368'] }) })),
  tbValidator(
    'query',
    Type.Object({
      type: Type.Optional(Type.Union([Type.Literal('carrier'), Type.Literal('caller-name')])),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
