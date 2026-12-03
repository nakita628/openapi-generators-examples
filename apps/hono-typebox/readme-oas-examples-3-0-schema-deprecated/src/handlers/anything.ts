import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PetSchema } from '../components'

export const anythingHandler = new Hono().post(
  '/anything',
  tbValidator(
    'query',
    Type.Object({
      filter: Type.Optional(Type.Union([Type.Literal('active'), Type.Literal('inactive')])),
      filterLegacy: Type.Optional(Type.Union([Type.Literal('active'), Type.Literal('inactive')])),
      status: Type.Array(
        Type.Optional(
          Type.Union([Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')], {
            deprecated: true,
            default: 'available',
          }),
        ),
      ),
    }),
  ),
  tbValidator('json', PetSchema),
  (c) => { throw new Error('Not implemented') },
)
