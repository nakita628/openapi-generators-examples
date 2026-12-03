import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DatabaseSchema,
  DatabaseListSchema,
  DateSchema,
  InternalServerExceptionSchema,
  InvalidEndpointExceptionSchema,
  ListDatabasesRequestSchema,
  ListDatabasesResponseSchema,
  LongSchema,
  PaginationLimitSchema,
  ResourceNameSchema,
  StringSchema,
  StringValue2048Schema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTimestream20181101ListdatabasesModel } from './model'

export const xAmzTargetTimestream20181101Listdatabases = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Database: DatabaseSchema,
    DatabaseList: DatabaseListSchema,
    Date: DateSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidEndpointException: InvalidEndpointExceptionSchema,
    ListDatabasesRequest: ListDatabasesRequestSchema,
    ListDatabasesResponse: ListDatabasesResponseSchema,
    Long: LongSchema,
    PaginationLimit: PaginationLimitSchema,
    ResourceName: ResourceNameSchema,
    String: StringSchema,
    StringValue2048: StringValue2048Schema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Timestream_20181101.ListDatabases', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetTimestream20181101ListdatabasesModel.ListDatabasesQuery,
    headers: XAmzTargetTimestream20181101ListdatabasesModel.ListDatabasesHeaders,
    body: 'ListDatabasesRequest',
    response: {
      200: 'ListDatabasesResponse',
      480: 'InternalServerException',
      481: 'ThrottlingException',
      482: 'ValidationException',
      483: 'AccessDeniedException',
      484: 'InvalidEndpointException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of your Timestream databases. <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/ts-limits.html">Service quotas apply</a>. See <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.list-db.html">code sample</a> for details. ',
      operationId: 'ListDatabases',
    },
  })
