import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribereservedinstancesModel } from './model'

export const actionDescribereservedinstances = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeReservedInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribereservedinstancesModel.GET_DescribeReservedInstancesQuery,
    headers: ActionDescribereservedinstancesModel.GET_DescribeReservedInstancesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes one or more of the Reserved Instances that you purchased.</p> <p>For more information about Reserved Instances, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts-on-demand-reserved-instances.html">Reserved Instances</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'GET_DescribeReservedInstances',
    },
  })
  .post('/#Action=DescribeReservedInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribereservedinstancesModel.POST_DescribeReservedInstancesQuery,
    headers: ActionDescribereservedinstancesModel.POST_DescribeReservedInstancesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes one or more of the Reserved Instances that you purchased.</p> <p>For more information about Reserved Instances, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts-on-demand-reserved-instances.html">Reserved Instances</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'POST_DescribeReservedInstances',
    },
  })
