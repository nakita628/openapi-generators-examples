import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ObjectOfEverythingSchema, ArrayOfFlatObjectsSchema, FlatObjectSchema } from '../components'

export const anythingHandler = new Hono()
  .put(
    '/anything/top-level-array',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(ObjectOfEverythingSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/top-level-array',
    sValidator('json', Schema.toStandardSchemaV1(ArrayOfFlatObjectsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/top-level-object/simple',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nestedObject_1: Schema.optionalKey(FlatObjectSchema),
          nestedObject_2: Schema.optionalKey(FlatObjectSchema),
          nestedObject_3: Schema.optionalKey(FlatObjectSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
