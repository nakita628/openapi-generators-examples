import { Elysia } from 'elysia'
import { SensesModel } from './model'

export const senses = new Elysia().get('/senses', ({ query, headers }) => { throw new Error('Not implemented') }, {
  query: SensesModel.listWordSensesQuery,
  headers: SensesModel.listWordSensesHeaders,
  response: { 200: SensesModel.listWordSensesResponse200 },
  detail: {
    tags: ['Language Model Direct Access'],
    summary: 'List word senses',
    description: 'Fetches and outputs all senses related to a word.',
    operationId: 'listWordSenses',
  },
})
