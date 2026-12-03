import { Elysia, t } from 'elysia'
import { RootModel } from './model'

export const root = new Elysia()
  .get('/', ({ params }) => { throw new Error('Not implemented') }, {
    params: RootModel.getParams,
    response: { 200: t.Void() },
    detail: { tags: ['StaticResource'], operationId: 'get' },
  })
  .get('/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: RootModel.getByPathParams,
    response: { 200: t.Void() },
    detail: { tags: ['StaticResource'], operationId: 'getByPath' },
  })
