import { Elysia } from 'elysia'
import {
  ArnSchema,
  ConcurrentModificationExceptionSchema,
  DeleteNetworkProfileRequestSchema,
  DeleteNetworkProfileResponseSchema,
  NotFoundExceptionSchema,
  ResourceInUseExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessDeletenetworkprofileModel } from './model'

export const xAmzTargetAlexaforbusinessDeletenetworkprofile = new Elysia()
  .model({
    Arn: ArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteNetworkProfileRequest: DeleteNetworkProfileRequestSchema,
    DeleteNetworkProfileResponse: DeleteNetworkProfileResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.DeleteNetworkProfile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessDeletenetworkprofileModel.DeleteNetworkProfileHeaders,
    body: 'DeleteNetworkProfileRequest',
    response: {
      200: 'DeleteNetworkProfileResponse',
      480: 'ResourceInUseException',
      481: 'ConcurrentModificationException',
      482: 'NotFoundException',
    },
    detail: {
      tags: [],
      description: 'Deletes a network profile by the network profile ARN.',
      operationId: 'DeleteNetworkProfile',
    },
  })
