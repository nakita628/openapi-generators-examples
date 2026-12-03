import { Elysia } from 'elysia'
import { HypernymsModel } from './model'

export const hypernyms = new Elysia().get('/hypernyms', ({ query, headers }) => { throw new Error('Not implemented') }, {
  query: HypernymsModel.listHypernymsQuery,
  headers: HypernymsModel.listHypernymsHeaders,
  response: { 200: HypernymsModel.listHypernymsResponse200 },
  detail: {
    tags: ['Language Model Direct Access'],
    summary: 'List hypernyms',
    description:
      'Lists all hypernyms related to a family. A hypernym is a parent concent. E.g. "vehicle" is a hypernym of "truck".',
    operationId: 'listHypernyms',
  },
})
