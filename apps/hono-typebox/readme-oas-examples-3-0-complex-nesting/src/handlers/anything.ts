import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ObjectOfEverythingSchema, ArrayOfFlatObjectsSchema, FlatObjectSchema } from '../components'

export const anythingHandler = new Hono()
  .put(
    '/anything/top-level-array',
    tbValidator('json', Type.Array(ObjectOfEverythingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/anything/top-level-array', tbValidator('json', ArrayOfFlatObjectsSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/anything/top-level-object/simple',
    tbValidator(
      'json',
      Type.Object({
        nestedObject_1: Type.Optional(FlatObjectSchema),
        nestedObject_2: Type.Optional(FlatObjectSchema),
        nestedObject_3: Type.Optional(FlatObjectSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
