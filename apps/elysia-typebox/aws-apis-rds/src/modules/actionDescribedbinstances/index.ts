import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribedbinstancesModel } from './model'

export const actionDescribedbinstances = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeDBInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbinstancesModel.GET_DescribeDBInstancesQuery,
    headers: ActionDescribedbinstancesModel.GET_DescribeDBInstancesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes provisioned RDS instances. This API supports pagination.</p> <note> <p>This operation can also return information for Amazon Neptune DB instances and Amazon DocumentDB instances.</p> </note>',
      operationId: 'GET_DescribeDBInstances',
    },
  })
  .post('/#Action=DescribeDBInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbinstancesModel.POST_DescribeDBInstancesQuery,
    headers: ActionDescribedbinstancesModel.POST_DescribeDBInstancesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes provisioned RDS instances. This API supports pagination.</p> <note> <p>This operation can also return information for Amazon Neptune DB instances and Amazon DocumentDB instances.</p> </note>',
      operationId: 'POST_DescribeDBInstances',
    },
  })
