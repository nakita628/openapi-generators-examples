import { Elysia } from 'elysia'
import {
  BooleanOptionalSchema,
  CollectorHealthCheckSchema,
  CollectorResponseSchema,
  CollectorResponsesSchema,
  CollectorStatusSchema,
  DescribeFleetAdvisorCollectorsRequestSchema,
  DescribeFleetAdvisorCollectorsResponseSchema,
  FilterSchema,
  FilterListSchema,
  FilterValueListSchema,
  IntegerOptionalSchema,
  InvalidResourceStateFaultSchema,
  InventoryDataSchema,
  StringSchema,
  VersionStatusSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DescribefleetadvisorcollectorsModel } from './model'

export const xAmzTargetAmazondmsv20160101Describefleetadvisorcollectors = new Elysia()
  .model({
    BooleanOptional: BooleanOptionalSchema,
    CollectorHealthCheck: CollectorHealthCheckSchema,
    CollectorResponse: CollectorResponseSchema,
    CollectorResponses: CollectorResponsesSchema,
    CollectorStatus: CollectorStatusSchema,
    DescribeFleetAdvisorCollectorsRequest: DescribeFleetAdvisorCollectorsRequestSchema,
    DescribeFleetAdvisorCollectorsResponse: DescribeFleetAdvisorCollectorsResponseSchema,
    Filter: FilterSchema,
    FilterList: FilterListSchema,
    FilterValueList: FilterValueListSchema,
    IntegerOptional: IntegerOptionalSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    InventoryData: InventoryDataSchema,
    String: StringSchema,
    VersionStatus: VersionStatusSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazondmsv20160101DescribefleetadvisorcollectorsModel.DescribeFleetAdvisorCollectorsQuery,
      headers:
        XAmzTargetAmazondmsv20160101DescribefleetadvisorcollectorsModel.DescribeFleetAdvisorCollectorsHeaders,
      body: 'DescribeFleetAdvisorCollectorsRequest',
      response: { 200: 'DescribeFleetAdvisorCollectorsResponse', 480: 'InvalidResourceStateFault' },
      detail: {
        tags: [],
        description: 'Returns a list of the Fleet Advisor collectors in your account.',
        operationId: 'DescribeFleetAdvisorCollectors',
      },
    },
  )
