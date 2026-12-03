import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DogNoDiscSchema, CatNoDiscSchema } from '../components'

export const oneofAllofTopLevelDiscHandler = new Hono().patch(
  '/oneof-allof-top-level-disc',
  tbValidator(
    'json',
    Type.Union([
      Type.Intersect([CatNoDiscSchema, Type.Object({ pet_type: Type.Literal('CatNoDisc') })]),
      Type.Intersect([DogNoDiscSchema, Type.Object({ pet_type: Type.Literal('DogNoDisc') })]),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
