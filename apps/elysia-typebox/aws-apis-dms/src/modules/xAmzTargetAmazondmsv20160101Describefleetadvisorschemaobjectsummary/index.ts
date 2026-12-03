import { Elysia } from 'elysia'
import {
  DescribeFleetAdvisorSchemaObjectSummaryRequestSchema,
  DescribeFleetAdvisorSchemaObjectSummaryResponseSchema,
  FilterSchema,
  FilterListSchema,
  FilterValueListSchema,
  FleetAdvisorSchemaObjectListSchema,
  FleetAdvisorSchemaObjectResponseSchema,
  IntegerOptionalSchema,
  InvalidResourceStateFaultSchema,
  LongOptionalSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DescribefleetadvisorschemaobjectsummaryModel } from './model'

export const xAmzTargetAmazondmsv20160101Describefleetadvisorschemaobjectsummary = new Elysia()
  .model({
    DescribeFleetAdvisorSchemaObjectSummaryRequest:
      DescribeFleetAdvisorSchemaObjectSummaryRequestSchema,
    DescribeFleetAdvisorSchemaObjectSummaryResponse:
      DescribeFleetAdvisorSchemaObjectSummaryResponseSchema,
    Filter: FilterSchema,
    FilterList: FilterListSchema,
    FilterValueList: FilterValueListSchema,
    FleetAdvisorSchemaObjectList: FleetAdvisorSchemaObjectListSchema,
    FleetAdvisorSchemaObjectResponse: FleetAdvisorSchemaObjectResponseSchema,
    IntegerOptional: IntegerOptionalSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    LongOptional: LongOptionalSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazondmsv20160101DescribefleetadvisorschemaobjectsummaryModel.DescribeFleetAdvisorSchemaObjectSummaryQuery,
      headers:
        XAmzTargetAmazondmsv20160101DescribefleetadvisorschemaobjectsummaryModel.DescribeFleetAdvisorSchemaObjectSummaryHeaders,
      body: 'DescribeFleetAdvisorSchemaObjectSummaryRequest',
      response: {
        200: 'DescribeFleetAdvisorSchemaObjectSummaryResponse',
        480: 'InvalidResourceStateFault',
      },
      detail: {
        tags: [],
        description:
          'Provides descriptions of the schemas discovered by your Fleet Advisor collectors.',
        operationId: 'DescribeFleetAdvisorSchemaObjectSummary',
      },
    },
  )
