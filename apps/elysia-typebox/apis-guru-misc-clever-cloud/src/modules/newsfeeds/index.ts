import { Elysia, t } from 'elysia'
import { NewsfeedsModel } from './model'

export const newsfeeds = new Elysia()
  .get('/newsfeeds/blog', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['all'], operationId: 'getNewsfeedsBlog' },
  })
  .get('/newsfeeds/engineering', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['all'], operationId: 'getNewsfeedEngineering' },
  })
