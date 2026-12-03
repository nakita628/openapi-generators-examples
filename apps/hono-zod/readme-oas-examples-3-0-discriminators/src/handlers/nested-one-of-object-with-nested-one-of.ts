import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DogSchema, CatSchema, Object1Schema, Object2Schema } from '../components'

export const nestedOneOfObjectWithNestedOneOfHandler = new Hono().patch(
  '/nested-one-of-object-with-nested-one-of',
  sValidator(
    'json',
    z.strictObject({
      config: z.xor([Object1Schema, Object2Schema, z.xor([CatSchema, DogSchema])]).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
