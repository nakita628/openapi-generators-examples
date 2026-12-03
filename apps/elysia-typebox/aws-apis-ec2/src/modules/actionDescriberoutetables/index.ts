import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescriberoutetablesModel } from './model'

export const actionDescriberoutetables = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeRouteTables', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescriberoutetablesModel.GET_DescribeRouteTablesQuery,
    headers: ActionDescriberoutetablesModel.GET_DescribeRouteTablesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes one or more of your route tables.</p> <p>Each subnet in your VPC must be associated with a route table. If a subnet is not explicitly associated with any route table, it is implicitly associated with the main route table. This command does not return the subnet ID for implicit associations.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html">Route tables</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
      operationId: 'GET_DescribeRouteTables',
    },
  })
  .post('/#Action=DescribeRouteTables', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescriberoutetablesModel.POST_DescribeRouteTablesQuery,
    headers: ActionDescriberoutetablesModel.POST_DescribeRouteTablesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes one or more of your route tables.</p> <p>Each subnet in your VPC must be associated with a route table. If a subnet is not explicitly associated with any route table, it is implicitly associated with the main route table. This command does not return the subnet ID for implicit associations.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html">Route tables</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
      operationId: 'POST_DescribeRouteTables',
    },
  })
