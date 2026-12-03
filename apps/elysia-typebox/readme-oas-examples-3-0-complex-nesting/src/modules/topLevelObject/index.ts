import { Elysia } from 'elysia'
import {
  ArrayOfFlatObjectsSchema,
  ArrayOfObjectsOfObjectsAndArraysSchema,
  ArrayOfPrimitivesSchema,
  FlatObjectSchema,
  ObjectOfAdditionalPropertiesObjectPolymorphismSchema,
  ObjectOfEverythingSchema,
  ObjectOfObjectsAndArraysSchema,
  ObjectWithArraySchema,
} from '../../components/schemas'
import { TopLevelObjectModel } from './model'

export const topLevelObject = new Elysia()
  .model({
    ArrayOfFlatObjects: ArrayOfFlatObjectsSchema,
    ArrayOfObjectsOfObjectsAndArrays: ArrayOfObjectsOfObjectsAndArraysSchema,
    ArrayOfPrimitives: ArrayOfPrimitivesSchema,
    FlatObject: FlatObjectSchema,
    ObjectOfAdditionalPropertiesObjectPolymorphism:
      ObjectOfAdditionalPropertiesObjectPolymorphismSchema,
    ObjectOfEverything: ObjectOfEverythingSchema,
    ObjectOfObjectsAndArrays: ObjectOfObjectsAndArraysSchema,
    ObjectWithArray: ObjectWithArraySchema,
  })
  .post('/top-level-object/of-everything', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ObjectOfEverything',
    response: { 200: 'ObjectOfEverything' },
    detail: {
      tags: [],
      summary: 'Object of Everything',
      operationId: 'postTopLevelObjectOfEverything',
    },
  })
