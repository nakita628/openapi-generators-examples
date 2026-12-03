import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribefleetsModel } from './model'

export const actionDescribefleets = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeFleets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribefleetsModel.GET_DescribeFleetsQuery,
    headers: ActionDescribefleetsModel.GET_DescribeFleetsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the specified EC2 Fleets or all of your EC2 Fleets.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/manage-ec2-fleet.html#monitor-ec2-fleet">Monitor your EC2 Fleet</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'GET_DescribeFleets',
    },
  })
  .post('/#Action=DescribeFleets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribefleetsModel.POST_DescribeFleetsQuery,
    headers: ActionDescribefleetsModel.POST_DescribeFleetsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the specified EC2 Fleets or all of your EC2 Fleets.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/manage-ec2-fleet.html#monitor-ec2-fleet">Monitor your EC2 Fleet</a> in the <i>Amazon EC2 User Guide</i>.</p>',
      operationId: 'POST_DescribeFleets',
    },
  })
