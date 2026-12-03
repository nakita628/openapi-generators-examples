import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribetrunkinterfaceassociationsModel } from './model'

export const actionDescribetrunkinterfaceassociations = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeTrunkInterfaceAssociations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribetrunkinterfaceassociationsModel.GET_DescribeTrunkInterfaceAssociationsQuery,
    headers:
      ActionDescribetrunkinterfaceassociationsModel.GET_DescribeTrunkInterfaceAssociationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<note> <p>This API action is currently in <b>limited preview only</b>. If you are interested in using this feature, contact your account manager.</p> </note> <p>Describes one or more network interface trunk associations.</p>',
      operationId: 'GET_DescribeTrunkInterfaceAssociations',
    },
  })
  .post('/#Action=DescribeTrunkInterfaceAssociations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribetrunkinterfaceassociationsModel.POST_DescribeTrunkInterfaceAssociationsQuery,
    headers:
      ActionDescribetrunkinterfaceassociationsModel.POST_DescribeTrunkInterfaceAssociationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<note> <p>This API action is currently in <b>limited preview only</b>. If you are interested in using this feature, contact your account manager.</p> </note> <p>Describes one or more network interface trunk associations.</p>',
      operationId: 'POST_DescribeTrunkInterfaceAssociations',
    },
  })
