import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DogSchema, CatSchema } from '../components'

export const petsHandler = new Hono().patch(
  '/pets',
  sValidator(
    'json',
    v.union([
      v.intersect([CatSchema, v.object({ pet_type: v.literal('Cat') })]),
      v.intersect([DogSchema, v.object({ pet_type: v.literal('Dog') })]),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
