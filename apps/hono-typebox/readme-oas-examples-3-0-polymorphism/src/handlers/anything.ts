import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  DogSchema,
  CatSchema,
  Object1Schema,
  Object2Schema,
  String1Schema,
  String2Schema,
} from '../components'

export const anythingHandler = new Hono()
  .post(
    '/anything/all-of-object',
    tbValidator(
      'json',
      Type.Intersect([
        Type.Object({ a: Type.Optional(Type.String()), b: Type.Optional(Type.String()) }),
        Type.Object({ c: Type.Optional(Type.String()), d: Type.Optional(Type.String()) }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/any-of-object',
    tbValidator(
      'json',
      Type.Union([
        Type.Object({ a: Type.Optional(Type.String()), b: Type.Optional(Type.String()) }),
        Type.Object({ c: Type.Optional(Type.String()), d: Type.Optional(Type.String()) }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/any-of-primitive',
    tbValidator('json', Type.Union([Type.String(), Type.Integer()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/one-of-object',
    tbValidator(
      'json',
      Type.Union([
        Type.Object({ a: Type.Optional(Type.String()), b: Type.Optional(Type.String()) }),
        Type.Object({ c: Type.Optional(Type.String()), d: Type.Optional(Type.String()) }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/one-of-primitive',
    tbValidator('json', Type.Union([Type.String(), Type.Integer()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/one-of-object-ref',
    tbValidator('json', Type.Union([Object1Schema, Object2Schema])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/nested-one-of-object-ref',
    tbValidator(
      'json',
      Type.Object(
        { config: Type.Optional(Type.Union([Object1Schema, Object2Schema])) },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/nested-one-of-ref',
    tbValidator(
      'json',
      Type.Object(
        { config: Type.Optional(Type.Union([String1Schema, String2Schema])) },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/nested-one-of-object-with-nested-one-of',
    tbValidator(
      'json',
      Type.Object(
        {
          config: Type.Optional(
            Type.Union([
              Object1Schema,
              Object2Schema,
              Type.Union([
                Type.Intersect([CatSchema, Type.Object({ pet_type: Type.Literal('Cat') })]),
                Type.Intersect([DogSchema, Type.Object({ pet_type: Type.Literal('Dog') })]),
              ]),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
