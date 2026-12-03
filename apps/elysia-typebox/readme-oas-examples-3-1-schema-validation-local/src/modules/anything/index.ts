import { Elysia, t } from 'elysia'
import { AnythingModel } from './model'

export const anything = new Elysia()
  .get('/anything/numbers', ({ query }) => { throw new Error('Not implemented') }, {
    query: AnythingModel.getAnythingNumbersQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Number validation',
      description:
        'The parameter schemas contained within this operation have their own individual JSON Schema dialects specified with the [$schema](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#specifying-schema-dialects) property.',
      operationId: 'getAnythingNumbers',
    },
  })
  .get('/anything/strings', ({ query }) => { throw new Error('Not implemented') }, {
    query: AnythingModel.getAnythingStringsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'String validation',
      description:
        'The parameter schemas contained within this operation have their own individual JSON Schema dialects specified with the [$schema](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#specifying-schema-dialects) property.',
      operationId: 'getAnythingStrings',
    },
  })
  .get('/anything/jsonschema-formats', ({ query }) => { throw new Error('Not implemented') }, {
    query: AnythingModel.getAnythingJsonschemaFormatsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Formats defined by JSON Schema',
      description:
        'The parameter schemas contained within this operation have their own individual JSON Schema dialects specified with the [$schema](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#specifying-schema-dialects) property.',
      operationId: 'getAnythingJsonschemaFormats',
    },
  })
  .get('/anything/oas-formats', ({ query }) => { throw new Error('Not implemented') }, {
    query: AnythingModel.getAnythingOasFormatsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Formats defined by OAS',
      description:
        'The parameter schemas contained within this operation have their own individual JSON Schema dialects specified with the [$schema](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#specifying-schema-dialects) property.',
      operationId: 'getAnythingOasFormats',
    },
  })
  .get('/anything/booleans', ({ query }) => { throw new Error('Not implemented') }, {
    query: AnythingModel.getAnythingBooleansQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Booleans',
      description:
        'The parameter schemas contained within this operation have their own individual JSON Schema dialects specified with the [$schema](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#specifying-schema-dialects) property.',
      operationId: 'getAnythingBooleans',
    },
  })
