import { Elysia, t } from 'elysia'
import { ParentsModel } from './model'

export const parents = new Elysia().get('/parents/:sha1/:count/:cursor', ({ params }) => { throw new Error('Not implemented') }, {
  params: ParentsModel.get_parentsParams,
  response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
  detail: {
    tags: ['default'],
    description:
      'Return parents from a given SHA1. A number of element to return and an offset must be given. If not set it will be the 100 first elements. A cursor must be given to paginate over. The starting cursor is 0.',
    operationId: 'get_parents',
  },
})
