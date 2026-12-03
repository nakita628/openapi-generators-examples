import { Elysia, t } from 'elysia'
import {
  CatSchema,
  DogSchema,
  PetSchema,
  Object1Schema,
  Object2Schema,
} from '../../components/schemas'
import { NestedOneOfObjectWithNestedOneOfModel } from './model'

export const nestedOneOfObjectWithNestedOneOf = new Elysia()
  .model({
    Cat: CatSchema,
    Dog: DogSchema,
    Pet: PetSchema,
    Object1: Object1Schema,
    Object2: Object2Schema,
  })
  .patch('/nested-one-of-object-with-nested-one-of', ({ body }) => { throw new Error('Not implemented') }, {
    body: NestedOneOfObjectWithNestedOneOfModel.patchNestedOneOfObjectWithNestedOneOfBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'oneOf request with a nested oneOf, and embedded discriminator',
      operationId: 'patchNestedOneOfObjectWithNestedOneOf',
    },
  })
