import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DogSchema, CatSchema, Object1Schema, Object2Schema } from '../components'

export const nestedOneOfObjectWithNestedOneOfHandler = new Hono().patch(
  '/nested-one-of-object-with-nested-one-of',
  sValidator(
    'json',
    v.partial(
      v.strictObject({
        config: v.union([Object1Schema, Object2Schema, v.union([CatSchema, DogSchema])]),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
