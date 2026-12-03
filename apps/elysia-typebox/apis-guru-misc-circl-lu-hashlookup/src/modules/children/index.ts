import { Elysia, t } from 'elysia'
import { ChildrenModel } from './model'

export const children = new Elysia().get('/children/:sha1/:count/:cursor', ({ params }) => { throw new Error('Not implemented') }, {
  params: ChildrenModel.get_childrenParams,
  response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
  detail: {
    tags: ['default'],
    description:
      'Return children from a given SHA1.  A number of element to return and an offset must be given. If not set it will be the 100 first elements. A cursor must be given to paginate over. The starting cursor is 0.',
    operationId: 'get_children',
  },
})
