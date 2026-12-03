import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { DogSchema, CatSchema } from '../components'

export const petsHandler = new Hono().patch(
  '/pets',
  describeRoute({
    summary: 'oneOf request with a nested allOf',
    responses: { '200': { description: 'Updated' } },
  }),
  validator(
    'json',
    z.xor([
      z.intersection(CatSchema, z.object({ pet_type: z.literal('Cat') })),
      z.intersection(DogSchema, z.object({ pet_type: z.literal('Dog') })),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
