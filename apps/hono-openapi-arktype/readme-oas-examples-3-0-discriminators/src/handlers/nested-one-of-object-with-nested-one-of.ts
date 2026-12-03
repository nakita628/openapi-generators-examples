import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DogSchema, CatSchema, Object1Schema, Object2Schema } from '../components'

export const nestedOneOfObjectWithNestedOneOfHandler = new Hono().patch(
  '/nested-one-of-object-with-nested-one-of',
  describeRoute({
    summary: 'oneOf request with a nested oneOf, and embedded discriminator',
    responses: { '200': { description: 'OK' } },
  }),
  validator(
    'json',
    type({
      'config?': type(type(Object1Schema).or(Object2Schema)).or(type(CatSchema).or(DogSchema)),
      '+': 'reject',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
