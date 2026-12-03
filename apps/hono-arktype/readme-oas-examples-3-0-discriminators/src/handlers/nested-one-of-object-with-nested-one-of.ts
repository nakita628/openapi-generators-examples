import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DogSchema, CatSchema, Object1Schema, Object2Schema } from '../components'

export const nestedOneOfObjectWithNestedOneOfHandler = new Hono().patch(
  '/nested-one-of-object-with-nested-one-of',
  sValidator(
    'json',
    type({
      'config?': type(type(Object1Schema).or(Object2Schema)).or(type(CatSchema).or(DogSchema)),
      '+': 'reject',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
