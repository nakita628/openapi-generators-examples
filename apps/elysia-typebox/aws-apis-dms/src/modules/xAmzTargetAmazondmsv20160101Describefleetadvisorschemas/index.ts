import { Elysia } from 'elysia'
import {
  DatabaseShortInfoResponseSchema,
  DescribeFleetAdvisorSchemasRequestSchema,
  DescribeFleetAdvisorSchemasResponseSchema,
  DoubleOptionalSchema,
  FilterSchema,
  FilterListSchema,
  FilterValueListSchema,
  FleetAdvisorSchemaListSchema,
  IntegerOptionalSchema,
  InvalidResourceStateFaultSchema,
  LongOptionalSchema,
  SchemaResponseSchema,
  SchemaShortInfoResponseSchema,
  ServerShortInfoResponseSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DescribefleetadvisorschemasModel } from './model'

export const xAmzTargetAmazondmsv20160101Describefleetadvisorschemas = new Elysia()
  .model({
    DatabaseShortInfoResponse: DatabaseShortInfoResponseSchema,
    DescribeFleetAdvisorSchemasRequest: DescribeFleetAdvisorSchemasRequestSchema,
    DescribeFleetAdvisorSchemasResponse: DescribeFleetAdvisorSchemasResponseSchema,
    DoubleOptional: DoubleOptionalSchema,
    Filter: FilterSchema,
    FilterList: FilterListSchema,
    FilterValueList: FilterValueListSchema,
    FleetAdvisorSchemaList: FleetAdvisorSchemaListSchema,
    IntegerOptional: IntegerOptionalSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    LongOptional: LongOptionalSchema,
    SchemaResponse: SchemaResponseSchema,
    SchemaShortInfoResponse: SchemaShortInfoResponseSchema,
    ServerShortInfoResponse: ServerShortInfoResponseSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazondmsv20160101DescribefleetadvisorschemasModel.DescribeFleetAdvisorSchemasQuery,
      headers:
        XAmzTargetAmazondmsv20160101DescribefleetadvisorschemasModel.DescribeFleetAdvisorSchemasHeaders,
      body: 'DescribeFleetAdvisorSchemasRequest',
      response: { 200: 'DescribeFleetAdvisorSchemasResponse', 480: 'InvalidResourceStateFault' },
      detail: {
        tags: [],
        description:
          'Returns a list of schemas detected by Fleet Advisor Collectors in your account.',
        operationId: 'DescribeFleetAdvisorSchemas',
      },
    },
  )
