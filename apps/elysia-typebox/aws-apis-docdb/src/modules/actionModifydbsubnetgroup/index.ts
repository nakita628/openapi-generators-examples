import { Elysia, t } from 'elysia'
import { ActionModifydbsubnetgroupModel } from './model'

export const actionModifydbsubnetgroup = new Elysia()
  .get('/#Action=ModifyDBSubnetGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifydbsubnetgroupModel.GET_ModifyDBSubnetGroupQuery,
    headers: ActionModifydbsubnetgroupModel.GET_ModifyDBSubnetGroupHeaders,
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
      description:
        'Modifies an existing subnet group. subnet groups must contain at least one subnet in at least two Availability Zones in the Amazon Web Services Region.',
      operationId: 'GET_ModifyDBSubnetGroup',
    },
  })
  .post('/#Action=ModifyDBSubnetGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifydbsubnetgroupModel.POST_ModifyDBSubnetGroupQuery,
    headers: ActionModifydbsubnetgroupModel.POST_ModifyDBSubnetGroupHeaders,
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
      description:
        'Modifies an existing subnet group. subnet groups must contain at least one subnet in at least two Availability Zones in the Amazon Web Services Region.',
      operationId: 'POST_ModifyDBSubnetGroup',
    },
  })
