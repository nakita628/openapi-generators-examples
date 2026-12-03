import { Elysia } from 'elysia'
import {
  CertificateIdSchema,
  CertificateIdsSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ProfileIdSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateProfileRequestSchema,
  UpdateProfileResponseSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceUpdateprofileModel } from './model'

export const xAmzTargetTransferserviceUpdateprofile = new Elysia()
  .model({
    CertificateId: CertificateIdSchema,
    CertificateIds: CertificateIdsSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ProfileId: ProfileIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateProfileRequest: UpdateProfileRequestSchema,
    UpdateProfileResponse: UpdateProfileResponseSchema,
  })
  .post('/#X-Amz-Target=TransferService.UpdateProfile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceUpdateprofileModel.UpdateProfileHeaders,
    body: 'UpdateProfileRequest',
    response: {
      200: 'UpdateProfileResponse',
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Updates some of the parameters for an existing profile. Provide the <code>ProfileId</code> for the profile that you want to update, along with the new values for the parameters to update.',
      operationId: 'UpdateProfile',
    },
  })
