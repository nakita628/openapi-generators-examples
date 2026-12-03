import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  CreateDatabaseRequestSchema,
  CreateDatabaseResponseSchema,
  DatabaseSchema,
  DateSchema,
  InternalServerExceptionSchema,
  InvalidEndpointExceptionSchema,
  LongSchema,
  ResourceCreateAPINameSchema,
  ResourceNameSchema,
  ServiceQuotaExceededExceptionSchema,
  StringSchema,
  StringValue2048Schema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTimestream20181101CreatedatabaseModel } from './model'

export const xAmzTargetTimestream20181101Createdatabase = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    CreateDatabaseRequest: CreateDatabaseRequestSchema,
    CreateDatabaseResponse: CreateDatabaseResponseSchema,
    Database: DatabaseSchema,
    Date: DateSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidEndpointException: InvalidEndpointExceptionSchema,
    Long: LongSchema,
    ResourceCreateAPIName: ResourceCreateAPINameSchema,
    ResourceName: ResourceNameSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    String: StringSchema,
    StringValue2048: StringValue2048Schema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Timestream_20181101.CreateDatabase', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTimestream20181101CreatedatabaseModel.CreateDatabaseHeaders,
    body: 'CreateDatabaseRequest',
    response: {
      200: 'CreateDatabaseResponse',
      480: 'ConflictException',
      481: 'ValidationException',
      482: 'AccessDeniedException',
      483: 'ServiceQuotaExceededException',
      484: 'ThrottlingException',
      485: 'InvalidEndpointException',
      486: 'InternalServerException',
      487: 'InvalidEndpointException',
    },
    detail: {
      tags: [],
      description:
        'Creates a new Timestream database. If the KMS key is not specified, the database will be encrypted with a Timestream managed KMS key located in your account. For more information, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#aws-managed-cmk">Amazon Web Services managed keys</a>. <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/ts-limits.html">Service quotas apply</a>. For details, see <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.create-db.html">code sample</a>. ',
      operationId: 'CreateDatabase',
    },
  })
