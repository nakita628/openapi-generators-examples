import { Elysia } from 'elysia'
import {
  AppBlockSchema,
  ArnSchema,
  ConcurrentModificationExceptionSchema,
  CreateAppBlockRequestSchema,
  CreateAppBlockResultSchema,
  DescriptionSchema,
  DisplayNameSchema,
  IntegerSchema,
  LimitExceededExceptionSchema,
  NameSchema,
  OperationNotPermittedExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  S3BucketSchema,
  S3KeySchema,
  S3LocationSchema,
  ScriptDetailsSchema,
  StringSchema,
  TagValueSchema,
  TagsSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceCreateappblockModel } from './model'

export const xAmzTargetPhotonadminproxyserviceCreateappblock = new Elysia()
  .model({
    AppBlock: AppBlockSchema,
    Arn: ArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    CreateAppBlockRequest: CreateAppBlockRequestSchema,
    CreateAppBlockResult: CreateAppBlockResultSchema,
    Description: DescriptionSchema,
    DisplayName: DisplayNameSchema,
    Integer: IntegerSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Name: NameSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    S3Bucket: S3BucketSchema,
    S3Key: S3KeySchema,
    S3Location: S3LocationSchema,
    ScriptDetails: ScriptDetailsSchema,
    String: StringSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=PhotonAdminProxyService.CreateAppBlock', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetPhotonadminproxyserviceCreateappblockModel.CreateAppBlockHeaders,
    body: 'CreateAppBlockRequest',
    response: {
      200: 'CreateAppBlockResult',
      480: 'ConcurrentModificationException',
      481: 'LimitExceededException',
      482: 'OperationNotPermittedException',
      483: 'ResourceAlreadyExistsException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates an app block.</p> <p>App blocks are an Amazon AppStream 2.0 resource that stores the details about the virtual hard disk in an S3 bucket. It also stores the setup script with details about how to mount the virtual hard disk. The virtual hard disk includes the application binaries and other files necessary to launch your applications. Multiple applications can be assigned to a single app block.</p> <p>This is only supported for Elastic fleets.</p>',
      operationId: 'CreateAppBlock',
    },
  })
