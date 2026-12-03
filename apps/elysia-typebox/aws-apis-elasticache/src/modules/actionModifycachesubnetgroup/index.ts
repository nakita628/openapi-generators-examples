import { Elysia, t } from 'elysia'
import { ActionModifycachesubnetgroupModel } from './model'

export const actionModifycachesubnetgroup = new Elysia()
  .get('/#Action=ModifyCacheSubnetGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifycachesubnetgroupModel.GET_ModifyCacheSubnetGroupQuery,
    headers: ActionModifycachesubnetgroupModel.GET_ModifyCacheSubnetGroupHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Modifies an existing cache subnet group.',
      operationId: 'GET_ModifyCacheSubnetGroup',
    },
  })
  .post('/#Action=ModifyCacheSubnetGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifycachesubnetgroupModel.POST_ModifyCacheSubnetGroupQuery,
    headers: ActionModifycachesubnetgroupModel.POST_ModifyCacheSubnetGroupHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Modifies an existing cache subnet group.',
      operationId: 'POST_ModifyCacheSubnetGroup',
    },
  })
