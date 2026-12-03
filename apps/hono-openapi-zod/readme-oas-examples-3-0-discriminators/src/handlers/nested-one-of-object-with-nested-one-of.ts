import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { DogSchema, CatSchema, Object1Schema, Object2Schema } from '../components'

export const nestedOneOfObjectWithNestedOneOfHandler = new Hono().patch(
  '/nested-one-of-object-with-nested-one-of',
  describeRoute({
    summary: 'oneOf request with a nested oneOf, and embedded discriminator',
    responses: { '200': { description: 'OK' } },
  }),
  validator(
    'json',
    z.strictObject({
      config: z.xor([Object1Schema, Object2Schema, z.xor([CatSchema, DogSchema])]).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
