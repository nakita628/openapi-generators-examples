import { Elysia } from 'elysia'
import {
  ArrayOfFlatObjectsSchema,
  ArrayOfObjectsOfObjectsAndArraysSchema,
  ArrayOfPrimitivesSchema,
  FlatObjectSchema,
  MultischemaOfEverythingSchema,
  ObjectOfAdditionalPropertiesObjectPolymorphismSchema,
  ObjectOfEverythingSchema,
  ObjectOfObjectsAndArraysSchema,
  ObjectWithArraySchema,
} from '../../components/schemas'
import { MultischemaModel } from './model'

export const multischema = new Elysia()
  .model({
    ArrayOfFlatObjects: ArrayOfFlatObjectsSchema,
    ArrayOfObjectsOfObjectsAndArrays: ArrayOfObjectsOfObjectsAndArraysSchema,
    ArrayOfPrimitives: ArrayOfPrimitivesSchema,
    FlatObject: FlatObjectSchema,
    MultischemaOfEverything: MultischemaOfEverythingSchema,
    ObjectOfAdditionalPropertiesObjectPolymorphism:
      ObjectOfAdditionalPropertiesObjectPolymorphismSchema,
    ObjectOfEverything: ObjectOfEverythingSchema,
    ObjectOfObjectsAndArrays: ObjectOfObjectsAndArraysSchema,
    ObjectWithArray: ObjectWithArraySchema,
  })
  .post('/multischema/of-everything', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MultischemaOfEverything',
    response: { 200: 'MultischemaOfEverything' },
    detail: {
      tags: [],
      summary: 'Multischema of Everything',
      operationId: 'postMultischemaOfEverything',
    },
  })
