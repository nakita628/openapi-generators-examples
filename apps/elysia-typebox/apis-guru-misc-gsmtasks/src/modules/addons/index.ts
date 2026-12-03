import { Elysia, t } from 'elysia'
import { AddonsModel } from './model'

export const addons = new Elysia()
  .get('/addons', ({ query }) => { throw new Error('Not implemented') }, {
    query: AddonsModel.addons_listQuery,
    response: { 200: t.Void() },
    detail: { tags: ['addons'], operationId: 'addons_list', security: [{ tokenAuth: [] }] },
  })
  .get('/addons/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AddonsModel.addons_retrieveParams,
    query: AddonsModel.addons_retrieveQuery,
    response: { 200: t.Void() },
    detail: { tags: ['addons'], operationId: 'addons_retrieve', security: [{ tokenAuth: [] }] },
  })
