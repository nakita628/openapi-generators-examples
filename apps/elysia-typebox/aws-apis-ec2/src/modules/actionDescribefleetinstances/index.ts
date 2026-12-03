import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribefleetinstancesModel } from './model'

export const actionDescribefleetinstances = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeFleetInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribefleetinstancesModel.GET_DescribeFleetInstancesQuery,
    headers: ActionDescribefleetinstancesModel.GET_DescribeFleetInstancesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the running instances for the specified EC2 Fleet.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/manage-ec2-fleet.html#monitor-ec2-fleet">Monitor your EC2 Fleet</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'GET_DescribeFleetInstances',
    },
  })
  .post('/#Action=DescribeFleetInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribefleetinstancesModel.POST_DescribeFleetInstancesQuery,
    headers: ActionDescribefleetinstancesModel.POST_DescribeFleetInstancesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the running instances for the specified EC2 Fleet.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/manage-ec2-fleet.html#monitor-ec2-fleet">Monitor your EC2 Fleet</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'POST_DescribeFleetInstances',
    },
  })
