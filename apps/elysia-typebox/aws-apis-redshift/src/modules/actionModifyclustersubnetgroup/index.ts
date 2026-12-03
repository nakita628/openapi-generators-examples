import { Elysia, t } from 'elysia'
import { ActionModifyclustersubnetgroupModel } from './model'

export const actionModifyclustersubnetgroup = new Elysia()
  .get('/#Action=ModifyClusterSubnetGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyclustersubnetgroupModel.GET_ModifyClusterSubnetGroupQuery,
    headers: ActionModifyclustersubnetgroupModel.GET_ModifyClusterSubnetGroupHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Modifies a cluster subnet group to include the specified list of VPC subnets. The operation replaces the existing list of subnets with the new list of subnets.',
      operationId: 'GET_ModifyClusterSubnetGroup',
    },
  })
  .post('/#Action=ModifyClusterSubnetGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyclustersubnetgroupModel.POST_ModifyClusterSubnetGroupQuery,
    headers: ActionModifyclustersubnetgroupModel.POST_ModifyClusterSubnetGroupHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Modifies a cluster subnet group to include the specified list of VPC subnets. The operation replaces the existing list of subnets with the new list of subnets.',
      operationId: 'POST_ModifyClusterSubnetGroup',
    },
  })
