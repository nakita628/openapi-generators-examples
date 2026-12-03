import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { PersonIncludeSchema } from '../components'

export const peopleGeoHandler = new Hono().get(
  '/people.geo',
  tbValidator(
    'query',
    Type.Object({
      lat: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      lng: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      include: Type.Optional(
        Type.Array(PersonIncludeSchema, {
          description: 'Additional information to include in the response.',
          default: [],
        }),
      ),
      apikey: Type.Optional(Type.String()),
    }),
  ),
  tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
