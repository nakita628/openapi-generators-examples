import { Elysia, t } from 'elysia'
import { BadwordsModel } from './model'

export const badwords = new Elysia().get('/badWords', ({ query }) => { throw new Error('Not implemented') }, {
  query: BadwordsModel.getBadWordsQuery,
  response: { 200: t.Void(), 400: t.Void(), 500: t.Void() },
  detail: {
    tags: [],
    description: 'badWords endpoint: Detects whether user inputs contain profanity or not.',
    operationId: 'getBadWords',
  },
})
