import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ObjectOfEverythingSchema, ArrayOfFlatObjectsSchema, FlatObjectSchema } from '../components'

export const anythingHandler = new Hono()
  .put(
    '/anything/top-level-array',
    sValidator('json', v.array(ObjectOfEverythingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/anything/top-level-array', sValidator('json', ArrayOfFlatObjectsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/anything/top-level-object/simple',
    sValidator(
      'json',
      v.partial(
        v.object({
          nestedObject_1: FlatObjectSchema,
          nestedObject_2: FlatObjectSchema,
          nestedObject_3: FlatObjectSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
