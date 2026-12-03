import { Elysia, t } from 'elysia'
import { ContentModel } from './model'

export const content = new Elysia().get('/content/:path', ({ params }) => { throw new Error('Not implemented') }, {
  params: ContentModel.getContentByPathParams,
  response: { 200: t.Void() },
  detail: { tags: ['StaticResource'], operationId: 'getContentByPath' },
})
