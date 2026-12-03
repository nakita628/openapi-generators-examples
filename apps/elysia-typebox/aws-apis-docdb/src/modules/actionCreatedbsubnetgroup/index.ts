import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionCreatedbsubnetgroupModel } from './model'

export const actionCreatedbsubnetgroup = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=CreateDBSubnetGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatedbsubnetgroupModel.GET_CreateDBSubnetGroupQuery,
    headers: ActionCreatedbsubnetgroupModel.GET_CreateDBSubnetGroupHeaders,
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
        'Creates a new subnet group. subnet groups must contain at least one subnet in at least two Availability Zones in the Amazon Web Services Region.',
      operationId: 'GET_CreateDBSubnetGroup',
    },
  })
  .post('/#Action=CreateDBSubnetGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatedbsubnetgroupModel.POST_CreateDBSubnetGroupQuery,
    headers: ActionCreatedbsubnetgroupModel.POST_CreateDBSubnetGroupHeaders,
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
        'Creates a new subnet group. subnet groups must contain at least one subnet in at least two Availability Zones in the Amazon Web Services Region.',
      operationId: 'POST_CreateDBSubnetGroup',
    },
  })
