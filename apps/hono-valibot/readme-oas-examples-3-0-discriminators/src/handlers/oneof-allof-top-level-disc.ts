import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DogNoDiscSchema, CatNoDiscSchema } from '../components'

export const oneofAllofTopLevelDiscHandler = new Hono().patch(
  '/oneof-allof-top-level-disc',
  sValidator(
    'json',
    v.union([
      v.intersect([CatNoDiscSchema, v.object({ pet_type: v.literal('CatNoDisc') })]),
      v.intersect([DogNoDiscSchema, v.object({ pet_type: v.literal('DogNoDisc') })]),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
