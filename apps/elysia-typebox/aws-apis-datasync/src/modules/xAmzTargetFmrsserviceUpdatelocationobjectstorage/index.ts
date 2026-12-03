import { Elysia } from 'elysia'
import {
  AgentArnSchema,
  AgentArnListSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  LocationArnSchema,
  ObjectStorageAccessKeySchema,
  ObjectStorageCertificateSchema,
  ObjectStorageSecretKeySchema,
  ObjectStorageServerPortSchema,
  ObjectStorageServerProtocolSchema,
  S3SubdirectorySchema,
  UpdateLocationObjectStorageRequestSchema,
  UpdateLocationObjectStorageResponseSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceUpdatelocationobjectstorageModel } from './model'

export const xAmzTargetFmrsserviceUpdatelocationobjectstorage = new Elysia()
  .model({
    AgentArn: AgentArnSchema,
    AgentArnList: AgentArnListSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LocationArn: LocationArnSchema,
    ObjectStorageAccessKey: ObjectStorageAccessKeySchema,
    ObjectStorageCertificate: ObjectStorageCertificateSchema,
    ObjectStorageSecretKey: ObjectStorageSecretKeySchema,
    ObjectStorageServerPort: ObjectStorageServerPortSchema,
    ObjectStorageServerProtocol: ObjectStorageServerProtocolSchema,
    S3Subdirectory: S3SubdirectorySchema,
    UpdateLocationObjectStorageRequest: UpdateLocationObjectStorageRequestSchema,
    UpdateLocationObjectStorageResponse: UpdateLocationObjectStorageResponseSchema,
  })
  .post('/#X-Amz-Target=FmrsService.UpdateLocationObjectStorage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetFmrsserviceUpdatelocationobjectstorageModel.UpdateLocationObjectStorageHeaders,
    body: 'UpdateLocationObjectStorageRequest',
    response: {
      200: 'UpdateLocationObjectStorageResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        'Updates some parameters of an existing object storage location that DataSync accesses for a transfer. For information about creating a self-managed object storage location, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-object-location.html">Creating a location for object storage</a>.',
      operationId: 'UpdateLocationObjectStorage',
    },
  })
