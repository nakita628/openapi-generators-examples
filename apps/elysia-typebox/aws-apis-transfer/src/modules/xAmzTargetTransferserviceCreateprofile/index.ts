import { Elysia } from 'elysia'
import {
  As2IdSchema,
  CertificateIdSchema,
  CertificateIdsSchema,
  CreateProfileRequestSchema,
  CreateProfileResponseSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ProfileIdSchema,
  ProfileTypeSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceCreateprofileModel } from './model'

export const xAmzTargetTransferserviceCreateprofile = new Elysia()
  .model({
    As2Id: As2IdSchema,
    CertificateId: CertificateIdSchema,
    CertificateIds: CertificateIdsSchema,
    CreateProfileRequest: CreateProfileRequestSchema,
    CreateProfileResponse: CreateProfileResponseSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ProfileId: ProfileIdSchema,
    ProfileType: ProfileTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=TransferService.CreateProfile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceCreateprofileModel.CreateProfileHeaders,
    body: 'CreateProfileRequest',
    response: {
      200: 'CreateProfileResponse',
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Creates the local or partner profile to use for AS2 transfers.',
      operationId: 'CreateProfile',
    },
  })
