import { Elysia, t } from 'elysia'
import { HandpickedModel } from './model'

export const handpicked = new Elysia().get('/handpicked/:slug', ({ params, query }) => { throw new Error('Not implemented') }, {
  params: HandpickedModel.getHandpickedBySlugParams,
  query: HandpickedModel.getHandpickedBySlugQuery,
  response: { default: t.Void() },
  detail: {
    tags: ['handpicked'],
    summary: 'Get results from a handpicked collection',
    description: 'Get results from a handpicked collection',
    operationId: 'getHandpickedBySlug',
  },
})
