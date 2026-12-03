import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreateroutetableModel } from './model'

export const actionCreateroutetable = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateRouteTable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateroutetableModel.GET_CreateRouteTableQuery,
    headers: ActionCreateroutetableModel.GET_CreateRouteTableHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a route table for the specified VPC. After you create a route table, you can add routes and associate the table with a subnet.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html">Route tables</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
      operationId: 'GET_CreateRouteTable',
    },
  })
  .post('/#Action=CreateRouteTable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateroutetableModel.POST_CreateRouteTableQuery,
    headers: ActionCreateroutetableModel.POST_CreateRouteTableHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates a route table for the specified VPC. After you create a route table, you can add routes and associate the table with a subnet.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html">Route tables</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
      operationId: 'POST_CreateRouteTable',
    },
  })
