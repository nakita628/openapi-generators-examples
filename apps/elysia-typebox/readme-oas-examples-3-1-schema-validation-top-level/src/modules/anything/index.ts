import { Elysia, t } from 'elysia'
import { AnythingModel } from './model'

export const anything = new Elysia().get('/anything/numbers', ({ query }) => { throw new Error('Not implemented') }, {
  query: AnythingModel.getAnythingNumbersQuery,
  response: { 200: t.Void() },
  detail: {
    tags: [],
    summary: 'Number validation',
    description:
      'This operation has a top-level `jsonSchemaDialect` set to abide by [JSON Schema Draft 04](https://json-schema.org/specification-links.html#draft-4).',
    operationId: 'getAnythingNumbers',
  },
})
