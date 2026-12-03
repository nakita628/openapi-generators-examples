import { Elysia, t } from 'elysia'
import {
  CatSchema,
  DogSchema,
  PetSchema,
  Object1Schema,
  Object2Schema,
  String1Schema,
  String2Schema,
} from '../../components/schemas'
import { AnythingModel } from './model'

export const anything = new Elysia()
  .model({
    Cat: CatSchema,
    Dog: DogSchema,
    Pet: PetSchema,
    Object1: Object1Schema,
    Object2: Object2Schema,
    String1: String1Schema,
    String2: String2Schema,
  })
  .post('/anything/all-of-object', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.postAnythingAllOfObjectBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'allOf with listed objects',
      operationId: 'postAnythingAllOfObject',
    },
  })
  .post('/anything/any-of-object', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.postAnythingAnyOfObjectBody,
    response: { 200: t.Void() },
    detail: { tags: [], summary: 'anyOf object', operationId: 'postAnythingAnyOfObject' },
  })
  .post('/anything/any-of-primitive', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.postAnythingAnyOfPrimitiveBody,
    response: { 200: t.Void() },
    detail: { tags: [], summary: 'anyOf primitive', operationId: 'postAnythingAnyOfPrimitive' },
  })
  .post('/anything/one-of-object', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.postAnythingOneOfObjectBody,
    response: { 200: t.Void() },
    detail: { tags: [], summary: 'oneOf object', operationId: 'postAnythingOneOfObject' },
  })
  .post('/anything/one-of-primitive', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.postAnythingOneOfPrimitiveBody,
    response: { 200: t.Void() },
    detail: { tags: [], summary: 'oneOf primitive', operationId: 'postAnythingOneOfPrimitive' },
  })
  .post('/anything/one-of-object-ref', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.postAnythingOneOfObjectRefBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'oneOf object with $ref pointers',
      operationId: 'postAnythingOneOfObjectRef',
    },
  })
  .post('/anything/nested-one-of-object-ref', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.postAnythingNestedOneOfObjectRefBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'nested oneOf object with $ref pointers',
      operationId: 'postAnythingNestedOneOfObjectRef',
    },
  })
  .post('/anything/nested-one-of-ref', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.postAnythingNestedOneOfRefBody,
    response: { 200: t.Void() },
    detail: { tags: [], operationId: 'postAnythingNestedOneOfRef' },
  })
  .post('/anything/nested-one-of-object-with-nested-one-of', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnythingModel.postAnythingNestedOneOfObjectWithNestedOneOfBody,
    response: { 200: t.Void() },
    detail: { tags: [], operationId: 'postAnythingNestedOneOfObjectWithNestedOneOf' },
  })
