import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const referencesHandler = new Hono().get(
  '/references/seatdetails/:aircraftCode/:cabinCode',
  tbValidator(
    'param',
    Type.Object({
      aircraftCode: Type.String(),
      cabinCode: Type.Optional(Type.String({ default: 'C' })),
    }),
  ),
  tbValidator('query', Type.Object({ lang: Type.Optional(Type.String()) })),
  tbValidator('header', Type.Object({ accept: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
