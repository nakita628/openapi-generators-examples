import { Elysia, t } from 'elysia'
import { GetxreflistModel } from './model'

export const getxreflist = new Elysia().get('/getXrefList', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetxreflistModel.getGetXrefListQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['Download', 'All functions'],
    description: 'getXrefList',
    operationId: 'getGetXrefList',
  },
})
