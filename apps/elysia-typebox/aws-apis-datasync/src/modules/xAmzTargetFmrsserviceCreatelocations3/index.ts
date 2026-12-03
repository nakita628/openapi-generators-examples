import { Elysia } from 'elysia'
import {
  AgentArnSchema,
  AgentArnListSchema,
  CreateLocationS3RequestSchema,
  CreateLocationS3ResponseSchema,
  IamRoleArnSchema,
  InputTagListSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  LocationArnSchema,
  S3BucketArnSchema,
  S3ConfigSchema,
  S3StorageClassSchema,
  S3SubdirectorySchema,
  TagKeySchema,
  TagListEntrySchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceCreatelocations3Model } from './model'

export const xAmzTargetFmrsserviceCreatelocations3 = new Elysia()
  .model({
    AgentArn: AgentArnSchema,
    AgentArnList: AgentArnListSchema,
    CreateLocationS3Request: CreateLocationS3RequestSchema,
    CreateLocationS3Response: CreateLocationS3ResponseSchema,
    IamRoleArn: IamRoleArnSchema,
    InputTagList: InputTagListSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LocationArn: LocationArnSchema,
    S3BucketArn: S3BucketArnSchema,
    S3Config: S3ConfigSchema,
    S3StorageClass: S3StorageClassSchema,
    S3Subdirectory: S3SubdirectorySchema,
    TagKey: TagKeySchema,
    TagListEntry: TagListEntrySchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=FmrsService.CreateLocationS3', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFmrsserviceCreatelocations3Model.CreateLocationS3Headers,
    body: 'CreateLocationS3Request',
    response: {
      200: 'CreateLocationS3Response',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        'Creates an endpoint for an Amazon S3 bucket that DataSync can access for a transfer. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-locations-cli.html#create-location-s3-cli">Create an Amazon S3 location</a>.',
      operationId: 'CreateLocationS3',
    },
  })
