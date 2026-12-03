import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DatabaseSchema,
  DateSchema,
  DescribeDatabaseRequestSchema,
  DescribeDatabaseResponseSchema,
  InternalServerExceptionSchema,
  InvalidEndpointExceptionSchema,
  LongSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  StringValue2048Schema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTimestream20181101DescribedatabaseModel } from './model'

export const xAmzTargetTimestream20181101Describedatabase = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Database: DatabaseSchema,
    Date: DateSchema,
    DescribeDatabaseRequest: DescribeDatabaseRequestSchema,
    DescribeDatabaseResponse: DescribeDatabaseResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidEndpointException: InvalidEndpointExceptionSchema,
    Long: LongSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    StringValue2048: StringValue2048Schema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Timestream_20181101.DescribeDatabase', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTimestream20181101DescribedatabaseModel.DescribeDatabaseHeaders,
    body: 'DescribeDatabaseRequest',
    response: {
      200: 'DescribeDatabaseResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'AccessDeniedException',
      483: 'ThrottlingException',
      484: 'InternalServerException',
      485: 'InvalidEndpointException',
    },
    detail: {
      tags: [],
      description:
        'Returns information about the database, including the database name, time that the database was created, and the total number of tables found within the database. <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/ts-limits.html">Service quotas apply</a>. See <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.describe-db.html">code sample</a> for details.',
      operationId: 'DescribeDatabase',
    },
  })
