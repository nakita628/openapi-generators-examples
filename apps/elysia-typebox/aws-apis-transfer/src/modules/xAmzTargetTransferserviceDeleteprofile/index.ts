import { Elysia, t } from 'elysia'
import {
  DeleteProfileRequestSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ProfileIdSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceDeleteprofileModel } from './model'

export const xAmzTargetTransferserviceDeleteprofile = new Elysia()
  .model({
    DeleteProfileRequest: DeleteProfileRequestSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ProfileId: ProfileIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .post('/#X-Amz-Target=TransferService.DeleteProfile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceDeleteprofileModel.DeleteProfileHeaders,
    body: 'DeleteProfileRequest',
    response: {
      200: t.Void(),
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: "Deletes the profile that's specified in the <code>ProfileId</code> parameter.",
      operationId: 'DeleteProfile',
    },
  })
