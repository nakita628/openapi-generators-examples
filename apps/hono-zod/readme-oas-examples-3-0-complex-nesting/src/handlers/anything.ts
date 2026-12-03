import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ObjectOfEverythingSchema, ArrayOfFlatObjectsSchema, FlatObjectSchema } from '../components'

export const anythingHandler = new Hono()
  .put(
    '/anything/top-level-array',
    sValidator('json', z.array(ObjectOfEverythingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/anything/top-level-array', sValidator('json', ArrayOfFlatObjectsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/anything/top-level-object/simple',
    sValidator(
      'json',
      z.object({
        nestedObject_1: FlatObjectSchema.exactOptional(),
        nestedObject_2: FlatObjectSchema.exactOptional(),
        nestedObject_3: FlatObjectSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
