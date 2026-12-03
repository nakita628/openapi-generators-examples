import { Elysia, t } from 'elysia'
import { ActionDeleteclustersubnetgroupModel } from './model'

export const actionDeleteclustersubnetgroup = new Elysia()
  .get('/#Action=DeleteClusterSubnetGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteclustersubnetgroupModel.GET_DeleteClusterSubnetGroupQuery,
    headers: ActionDeleteclustersubnetgroupModel.GET_DeleteClusterSubnetGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified cluster subnet group.',
      operationId: 'GET_DeleteClusterSubnetGroup',
    },
  })
  .post('/#Action=DeleteClusterSubnetGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteclustersubnetgroupModel.POST_DeleteClusterSubnetGroupQuery,
    headers: ActionDeleteclustersubnetgroupModel.POST_DeleteClusterSubnetGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified cluster subnet group.',
      operationId: 'POST_DeleteClusterSubnetGroup',
    },
  })
