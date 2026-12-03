import { Elysia, t } from 'elysia'
import { RootModel } from './model'

export const root = new Elysia()
  .post('/:intermediatePath', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RootModel.postPathParams,
    query: RootModel.postPathQuery,
    response: { default: t.Void() },
    detail: { tags: ['sling'], operationId: 'postPath' },
  })
  .get('/:intermediatePath/:authorizableId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RootModel.getNodeParams,
    response: { default: t.Void() },
    detail: { tags: ['sling'], operationId: 'getNode' },
  })
  .post('/:intermediatePath/:authorizableId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RootModel.postNodeParams,
    query: RootModel.postNodeQuery,
    body: RootModel.postNodeBody,
    response: { default: t.Void() },
    detail: { tags: ['sling'], operationId: 'postNode' },
  })
  .delete('/:intermediatePath/:authorizableId', ({ params }) => { throw new Error('Not implemented') }, {
    params: RootModel.deleteNodeParams,
    response: { default: t.Void() },
    detail: { tags: ['sling'], operationId: 'deleteNode' },
  })
