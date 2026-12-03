import { Elysia } from 'elysia'
import { InflectionsModel } from './model'

export const inflections = new Elysia().get('/inflections', ({ query, headers }) => { throw new Error('Not implemented') }, {
  query: InflectionsModel.listInflectedFormsQuery,
  headers: InflectionsModel.listInflectedFormsHeaders,
  response: { 200: InflectionsModel.listInflectedFormsResponse200 },
  detail: {
    tags: ['Language Model Direct Access'],
    summary: 'List inflected forms',
    description: 'List inflected forms',
    operationId: 'listInflectedForms',
  },
})
