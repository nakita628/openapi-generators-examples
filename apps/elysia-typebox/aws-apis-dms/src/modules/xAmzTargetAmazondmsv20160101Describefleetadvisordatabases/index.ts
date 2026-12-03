import { Elysia } from 'elysia'
import {
  CollectorShortInfoResponseSchema,
  CollectorsListSchema,
  DatabaseInstanceSoftwareDetailsResponseSchema,
  DatabaseListSchema,
  DatabaseResponseSchema,
  DescribeFleetAdvisorDatabasesRequestSchema,
  DescribeFleetAdvisorDatabasesResponseSchema,
  FilterSchema,
  FilterListSchema,
  FilterValueListSchema,
  IntegerOptionalSchema,
  InvalidResourceStateFaultSchema,
  LongOptionalSchema,
  ServerShortInfoResponseSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DescribefleetadvisordatabasesModel } from './model'

export const xAmzTargetAmazondmsv20160101Describefleetadvisordatabases = new Elysia()
  .model({
    CollectorShortInfoResponse: CollectorShortInfoResponseSchema,
    CollectorsList: CollectorsListSchema,
    DatabaseInstanceSoftwareDetailsResponse: DatabaseInstanceSoftwareDetailsResponseSchema,
    DatabaseList: DatabaseListSchema,
    DatabaseResponse: DatabaseResponseSchema,
    DescribeFleetAdvisorDatabasesRequest: DescribeFleetAdvisorDatabasesRequestSchema,
    DescribeFleetAdvisorDatabasesResponse: DescribeFleetAdvisorDatabasesResponseSchema,
    Filter: FilterSchema,
    FilterList: FilterListSchema,
    FilterValueList: FilterValueListSchema,
    IntegerOptional: IntegerOptionalSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    LongOptional: LongOptionalSchema,
    ServerShortInfoResponse: ServerShortInfoResponseSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorDatabases',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazondmsv20160101DescribefleetadvisordatabasesModel.DescribeFleetAdvisorDatabasesQuery,
      headers:
        XAmzTargetAmazondmsv20160101DescribefleetadvisordatabasesModel.DescribeFleetAdvisorDatabasesHeaders,
      body: 'DescribeFleetAdvisorDatabasesRequest',
      response: { 200: 'DescribeFleetAdvisorDatabasesResponse', 480: 'InvalidResourceStateFault' },
      detail: {
        tags: [],
        description: 'Returns a list of Fleet Advisor databases in your account.',
        operationId: 'DescribeFleetAdvisorDatabases',
      },
    },
  )
