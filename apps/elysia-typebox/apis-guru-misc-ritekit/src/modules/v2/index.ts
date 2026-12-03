import { Elysia, t } from 'elysia'
import { V2Model } from './model'

export const v2 = new Elysia().get('/v2/instagram/hashtags-cleaner', ({ query }) => { throw new Error('Not implemented') }, {
  query: V2Model.HashtagsCleanerQuery,
  response: { 200: t.Void() },
  detail: {
    tags: [],
    summary: 'Hashtags cleaner',
    description: 'Remove banned hashtags before posting to Instagram',
    operationId: 'Hashtags cleaner',
  },
})
