import { Elysia } from 'elysia'
import {
  DescribeJobLogItemsResponseSchema,
  EC2InstanceIDSchema,
  ISO8601DatetimeStringSchema,
  JobLogSchema,
  JobLogEventSchema,
  JobLogEventDataSchema,
  JobLogsSchema,
  LargeBoundedStringSchema,
  PaginationTokenSchema,
  SourceServerIDSchema,
  UninitializedAccountExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { DescribejoblogitemsModel } from './model'

export const describejoblogitems = new Elysia()
  .model({
    DescribeJobLogItemsResponse: DescribeJobLogItemsResponseSchema,
    EC2InstanceID: EC2InstanceIDSchema,
    ISO8601DatetimeString: ISO8601DatetimeStringSchema,
    JobLog: JobLogSchema,
    JobLogEvent: JobLogEventSchema,
    JobLogEventData: JobLogEventDataSchema,
    JobLogs: JobLogsSchema,
    LargeBoundedString: LargeBoundedStringSchema,
    PaginationToken: PaginationTokenSchema,
    SourceServerID: SourceServerIDSchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/DescribeJobLogItems', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: DescribejoblogitemsModel.DescribeJobLogItemsQuery,
    headers: DescribejoblogitemsModel.DescribeJobLogItemsHeaders,
    body: DescribejoblogitemsModel.DescribeJobLogItemsBody,
    response: {
      200: 'DescribeJobLogItemsResponse',
      480: 'UninitializedAccountException',
      481: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Retrieves detailed job log items with paging.',
      operationId: 'DescribeJobLogItems',
    },
  })
