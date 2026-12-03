import { Elysia } from 'elysia'
import {
  AgentArnSchema,
  AgentArnListSchema,
  CreateLocationObjectStorageRequestSchema,
  CreateLocationObjectStorageResponseSchema,
  InputTagListSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  LocationArnSchema,
  ObjectStorageAccessKeySchema,
  ObjectStorageBucketNameSchema,
  ObjectStorageCertificateSchema,
  ObjectStorageSecretKeySchema,
  ObjectStorageServerPortSchema,
  ObjectStorageServerProtocolSchema,
  S3SubdirectorySchema,
  ServerHostnameSchema,
  TagKeySchema,
  TagListEntrySchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceCreatelocationobjectstorageModel } from './model'

export const xAmzTargetFmrsserviceCreatelocationobjectstorage = new Elysia()
  .model({
    AgentArn: AgentArnSchema,
    AgentArnList: AgentArnListSchema,
    CreateLocationObjectStorageRequest: CreateLocationObjectStorageRequestSchema,
    CreateLocationObjectStorageResponse: CreateLocationObjectStorageResponseSchema,
    InputTagList: InputTagListSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LocationArn: LocationArnSchema,
    ObjectStorageAccessKey: ObjectStorageAccessKeySchema,
    ObjectStorageBucketName: ObjectStorageBucketNameSchema,
    ObjectStorageCertificate: ObjectStorageCertificateSchema,
    ObjectStorageSecretKey: ObjectStorageSecretKeySchema,
    ObjectStorageServerPort: ObjectStorageServerPortSchema,
    ObjectStorageServerProtocol: ObjectStorageServerProtocolSchema,
    S3Subdirectory: S3SubdirectorySchema,
    ServerHostname: ServerHostnameSchema,
    TagKey: TagKeySchema,
    TagListEntry: TagListEntrySchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=FmrsService.CreateLocationObjectStorage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetFmrsserviceCreatelocationobjectstorageModel.CreateLocationObjectStorageHeaders,
    body: 'CreateLocationObjectStorageRequest',
    response: {
      200: 'CreateLocationObjectStorageResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        'Creates an endpoint for an object storage system that DataSync can access for a transfer. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-object-location.html">Creating a location for object storage</a>.',
      operationId: 'CreateLocationObjectStorage',
    },
  })
