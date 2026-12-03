import { Elysia } from 'elysia'
import {
  ConnectionSchema,
  ConnectionListSchema,
  DescribeConnectionsMessageSchema,
  DescribeConnectionsResponseSchema,
  FilterSchema,
  FilterListSchema,
  FilterValueListSchema,
  IntegerOptionalSchema,
  ResourceNotFoundFaultSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DescribeconnectionsModel } from './model'

export const xAmzTargetAmazondmsv20160101Describeconnections = new Elysia()
  .model({
    Connection: ConnectionSchema,
    ConnectionList: ConnectionListSchema,
    DescribeConnectionsMessage: DescribeConnectionsMessageSchema,
    DescribeConnectionsResponse: DescribeConnectionsResponseSchema,
    Filter: FilterSchema,
    FilterList: FilterListSchema,
    FilterValueList: FilterValueListSchema,
    IntegerOptional: IntegerOptionalSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AmazonDMSv20160101.DescribeConnections', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazondmsv20160101DescribeconnectionsModel.DescribeConnectionsQuery,
    headers: XAmzTargetAmazondmsv20160101DescribeconnectionsModel.DescribeConnectionsHeaders,
    body: 'DescribeConnectionsMessage',
    response: { 200: 'DescribeConnectionsResponse', 480: 'ResourceNotFoundFault' },
    detail: {
      tags: [],
      description:
        'Describes the status of the connections that have been made between the replication instance and an endpoint. Connections are created when you test an endpoint.',
      operationId: 'DescribeConnections',
    },
  })
