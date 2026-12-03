import { Elysia } from 'elysia'
import {
  AgentArnSchema,
  AgentArnListSchema,
  DescribeLocationObjectStorageRequestSchema,
  DescribeLocationObjectStorageResponseSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  LocationArnSchema,
  LocationUriSchema,
  ObjectStorageAccessKeySchema,
  ObjectStorageCertificateSchema,
  ObjectStorageServerPortSchema,
  ObjectStorageServerProtocolSchema,
  TimeSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceDescribelocationobjectstorageModel } from './model'

export const xAmzTargetFmrsserviceDescribelocationobjectstorage = new Elysia()
  .model({
    AgentArn: AgentArnSchema,
    AgentArnList: AgentArnListSchema,
    DescribeLocationObjectStorageRequest: DescribeLocationObjectStorageRequestSchema,
    DescribeLocationObjectStorageResponse: DescribeLocationObjectStorageResponseSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LocationArn: LocationArnSchema,
    LocationUri: LocationUriSchema,
    ObjectStorageAccessKey: ObjectStorageAccessKeySchema,
    ObjectStorageCertificate: ObjectStorageCertificateSchema,
    ObjectStorageServerPort: ObjectStorageServerPortSchema,
    ObjectStorageServerProtocol: ObjectStorageServerProtocolSchema,
    Time: TimeSchema,
  })
  .post('/#X-Amz-Target=FmrsService.DescribeLocationObjectStorage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetFmrsserviceDescribelocationobjectstorageModel.DescribeLocationObjectStorageHeaders,
    body: 'DescribeLocationObjectStorageRequest',
    response: {
      200: 'DescribeLocationObjectStorageResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description: 'Returns metadata about your DataSync location for an object storage system.',
      operationId: 'DescribeLocationObjectStorage',
    },
  })
