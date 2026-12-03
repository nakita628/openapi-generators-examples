import { Elysia } from 'elysia'
import {
  AvailabilityZonesListSchema,
  DescribeOrderableReplicationInstancesMessageSchema,
  DescribeOrderableReplicationInstancesResponseSchema,
  IntegerSchema,
  IntegerOptionalSchema,
  OrderableReplicationInstanceSchema,
  OrderableReplicationInstanceListSchema,
  ReleaseStatusValuesSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DescribeorderablereplicationinstancesModel } from './model'

export const xAmzTargetAmazondmsv20160101Describeorderablereplicationinstances = new Elysia()
  .model({
    AvailabilityZonesList: AvailabilityZonesListSchema,
    DescribeOrderableReplicationInstancesMessage:
      DescribeOrderableReplicationInstancesMessageSchema,
    DescribeOrderableReplicationInstancesResponse:
      DescribeOrderableReplicationInstancesResponseSchema,
    Integer: IntegerSchema,
    IntegerOptional: IntegerOptionalSchema,
    OrderableReplicationInstance: OrderableReplicationInstanceSchema,
    OrderableReplicationInstanceList: OrderableReplicationInstanceListSchema,
    ReleaseStatusValues: ReleaseStatusValuesSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazondmsv20160101DescribeorderablereplicationinstancesModel.DescribeOrderableReplicationInstancesQuery,
      headers:
        XAmzTargetAmazondmsv20160101DescribeorderablereplicationinstancesModel.DescribeOrderableReplicationInstancesHeaders,
      body: 'DescribeOrderableReplicationInstancesMessage',
      response: { 200: 'DescribeOrderableReplicationInstancesResponse' },
      detail: {
        tags: [],
        description:
          'Returns information about the replication instance types that can be created in the specified region.',
        operationId: 'DescribeOrderableReplicationInstances',
      },
    },
  )
