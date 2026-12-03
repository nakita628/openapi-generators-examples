import { Elysia, t } from 'elysia'
import { AnythingModel } from './model'

export const anything = new Elysia()
  .get('/anything/numbers', ({ query }) => { throw new Error('Not implemented') }, {
    query: AnythingModel.getAnythingNumbersQuery,
    response: { 200: t.Void() },
    detail: { tags: [], summary: 'Number validation', operationId: 'getAnythingNumbers' },
  })
  .get('/anything/strings', ({ query }) => { throw new Error('Not implemented') }, {
    query: AnythingModel.getAnythingStringsQuery,
    response: { 200: t.Void() },
    detail: { tags: [], summary: 'String validation', operationId: 'getAnythingStrings' },
  })
  .get('/anything/jsonschema-formats', ({ query }) => { throw new Error('Not implemented') }, {
    query: AnythingModel.getAnythingJsonschemaFormatsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Formats defined by JSON Schema',
      operationId: 'getAnythingJsonschemaFormats',
    },
  })
  .get('/anything/oas-formats', ({ query }) => { throw new Error('Not implemented') }, {
    query: AnythingModel.getAnythingOasFormatsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Formats defined by OpenAPI',
      operationId: 'getAnythingOasFormats',
    },
  })
  .get('/anything/booleans', ({ query }) => { throw new Error('Not implemented') }, {
    query: AnythingModel.getAnythingBooleansQuery,
    response: { 200: t.Void() },
    detail: { tags: [], summary: 'Booleans', operationId: 'getAnythingBooleans' },
  })
