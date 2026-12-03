import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DogSchema, CatSchema } from '../components'

export const petsHandler = new Hono().patch(
  '/pets',
  describeRoute({
    summary: 'oneOf request with a nested allOf',
    responses: { '200': { description: 'Updated' } },
  }),
  validator(
    'json',
    v.union([
      v.intersect([CatSchema, v.object({ pet_type: v.literal('Cat') })]),
      v.intersect([DogSchema, v.object({ pet_type: v.literal('Dog') })]),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
