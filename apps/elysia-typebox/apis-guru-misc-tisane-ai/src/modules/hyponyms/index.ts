import { Elysia, t } from 'elysia'
import { HyponymsModel } from './model'

export const hyponyms = new Elysia().get('/hyponyms', ({ query, headers }) => { throw new Error('Not implemented') }, {
  query: HyponymsModel.listHyponymsQuery,
  headers: HyponymsModel.listHyponymsHeaders,
  response: { 200: t.Void() },
  detail: {
    tags: ['Language Model Direct Access'],
    summary: 'List hyponyms',
    description:
      'Lists all hyponyms related to a family. A hyponym is a child concent. E.g. "truck" is a hypernym of "vehicle".',
    operationId: 'listHyponyms',
  },
})
