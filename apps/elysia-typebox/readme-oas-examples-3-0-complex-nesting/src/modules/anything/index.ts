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
import { AnythingModel } from './model'

export const anything = new Elysia()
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
  .put('/anything/top-level-array', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.putAnythingTopLevelArrayBody,
    response: { 200: AnythingModel.putAnythingTopLevelArrayResponse200 },
    detail: {
      tags: [],
      summary: 'Array of Everything',
      description:
        'This payload is an array containing a complex payload of arrays, objects, and primitives.',
      operationId: 'putAnythingTopLevelArray',
    },
  })
  .post('/anything/top-level-array', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ArrayOfFlatObjects',
    response: { 200: 'ArrayOfFlatObjects' },
    detail: {
      tags: [],
      summary: 'Simple Array',
      description: 'This payload is an array containing a simple flat object.',
      operationId: 'postAnythingTopLevelArray',
    },
  })
  .post('/anything/top-level-object/simple', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.postAnythingTopLevelObjectSimpleBody,
    response: { 200: AnythingModel.postAnythingTopLevelObjectSimpleResponse200 },
    detail: {
      tags: [],
      summary: 'Simple Object',
      description: 'This payload is an object comprised of simple flat objects.',
      operationId: 'postAnythingTopLevelObjectSimple',
    },
  })
