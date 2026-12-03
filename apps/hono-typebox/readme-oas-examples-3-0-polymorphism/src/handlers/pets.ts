import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DogSchema, CatSchema } from '../components'

export const petsHandler = new Hono().patch(
  '/pets',
  tbValidator(
    'json',
    Type.Union([
      Type.Intersect([CatSchema, Type.Object({ pet_type: Type.Literal('Cat') })]),
      Type.Intersect([DogSchema, Type.Object({ pet_type: Type.Literal('Dog') })]),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
