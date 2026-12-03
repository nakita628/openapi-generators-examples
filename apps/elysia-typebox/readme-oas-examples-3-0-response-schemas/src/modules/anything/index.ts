import { Elysia } from 'elysia'
import { NodeSchema, ObjectSchema, PetSchema } from '../../components/schemas'
import { AnythingModel } from './model'

export const anything = new Elysia()
  .model({ Node: NodeSchema, Object: ObjectSchema, Pet: PetSchema })
  .get('/anything/array-of-primitives', () => { throw new Error('Not implemented') }, {
    response: { 200: AnythingModel.getAnythingArrayOfPrimitivesResponse200 },
    detail: {
      tags: [],
      summary: 'Array of primitives',
      operationId: 'getAnythingArrayOfPrimitives',
    },
  })
  .get('/anything/object', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Object',
    response: { 200: 'Object' },
    detail: {
      tags: [],
      summary: 'Object (also demonstrates readonly/writeonly)',
      operationId: 'getAnythingObject',
    },
  })
  .get('/anything/markdown', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Object', 400: 'Object' },
    detail: { tags: [], summary: 'Markdown', operationId: 'getAnythingMarkdown' },
  })
  .get('/anything/array-of-objects', () => { throw new Error('Not implemented') }, {
    response: { 200: AnythingModel.getAnythingArrayOfObjectsResponse200 },
    detail: { tags: [], summary: 'Array of objects', operationId: 'getAnythingArrayOfObjects' },
  })
  .get('/anything/polymorphism', () => { throw new Error('Not implemented') }, {
    response: { 200: AnythingModel.getAnythingPolymorphismResponse200 },
    detail: { tags: [], summary: 'Polymorphism', operationId: 'getAnythingPolymorphism' },
  })
  .get('/anything/recursive', () => { throw new Error('Not implemented') }, {
    response: { 200: AnythingModel.getAnythingRecursiveResponse200 },
    detail: { tags: [], summary: 'Recursive $ref lookup', operationId: 'getAnythingRecursive' },
  })
  .get('/anything/returns-as-json-but-is-actually-string', () => { throw new Error('Not implemented') }, {
    response: { 200: AnythingModel.getAnythingReturnsAsJsonButIsActuallyStringResponse200 },
    detail: {
      tags: [],
      summary: 'Returns as JSON, but is actually a simple string',
      description:
        "This example is to ensure that we don't hard fail out on attempting to parse a non-JSON string as JSON, and instead fallback to the standard syntax highlighter.",
      operationId: 'getAnythingReturnsAsJsonButIsActuallyString',
    },
  })
