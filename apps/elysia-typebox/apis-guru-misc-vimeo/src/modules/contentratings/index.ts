import { Elysia, t } from 'elysia'
import { ContentratingsModel } from './model'

export const contentratings = new Elysia().get('/contentratings', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Videos\\Content Ratings'],
    summary: 'Get all content ratings',
    operationId: 'get_content_ratings',
  },
})
