import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DogSchema, CatSchema, Object1Schema, Object2Schema } from '../components'

export const nestedOneOfObjectWithNestedOneOfHandler = new Hono().patch(
  '/nested-one-of-object-with-nested-one-of',
  describeRoute({
    summary: 'oneOf request with a nested oneOf, and embedded discriminator',
    responses: { '200': { description: 'OK' } },
  }),
  validator(
    'json',
    v.partial(
      v.strictObject({
        config: v.union([Object1Schema, Object2Schema, v.union([CatSchema, DogSchema])]),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
