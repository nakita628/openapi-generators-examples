import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ObjectOfEverythingSchema, ArrayOfFlatObjectsSchema, FlatObjectSchema } from '../components'

export const anythingHandler = new Hono()
  .put(
    '/anything/top-level-array',
    sValidator('json', type(ObjectOfEverythingSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/anything/top-level-array', sValidator('json', ArrayOfFlatObjectsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/anything/top-level-object/simple',
    sValidator(
      'json',
      type({
        'nestedObject_1?': FlatObjectSchema,
        'nestedObject_2?': FlatObjectSchema,
        'nestedObject_3?': FlatObjectSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
