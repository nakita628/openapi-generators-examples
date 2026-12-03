import { Elysia } from 'elysia'
import { ValuesModel } from './model'

export const values = new Elysia().get('/values', ({ query, headers }) => { throw new Error('Not implemented') }, {
  query: ValuesModel.listFeatureValuesQuery,
  headers: ValuesModel.listFeatureValuesHeaders,
  response: { 200: ValuesModel.listFeatureValuesResponse200 },
  detail: {
    tags: ['Language Model Direct Access'],
    summary: 'List feature values',
    description:
      'Lists feature values for a particular category of features. This allows obtaining all the values such as entity types, subtypes, abuse types and tags, and more.\n\nReturns the values as a JSON array of strings.',
    operationId: 'listFeatureValues',
  },
})
