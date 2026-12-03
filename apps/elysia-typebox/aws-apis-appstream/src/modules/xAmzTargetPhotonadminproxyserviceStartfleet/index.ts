import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  InvalidAccountStatusExceptionSchema,
  InvalidRoleExceptionSchema,
  LimitExceededExceptionSchema,
  OperationNotPermittedExceptionSchema,
  RequestLimitExceededExceptionSchema,
  ResourceNotAvailableExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StartFleetRequestSchema,
  StartFleetResultSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceStartfleetModel } from './model'

export const xAmzTargetPhotonadminproxyserviceStartfleet = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    InvalidAccountStatusException: InvalidAccountStatusExceptionSchema,
    InvalidRoleException: InvalidRoleExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    RequestLimitExceededException: RequestLimitExceededExceptionSchema,
    ResourceNotAvailableException: ResourceNotAvailableExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StartFleetRequest: StartFleetRequestSchema,
    StartFleetResult: StartFleetResultSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=PhotonAdminProxyService.StartFleet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetPhotonadminproxyserviceStartfleetModel.StartFleetHeaders,
    body: 'StartFleetRequest',
    response: {
      200: 'StartFleetResult',
      480: 'ResourceNotFoundException',
      481: 'OperationNotPermittedException',
      482: 'LimitExceededException',
      483: 'RequestLimitExceededException',
      484: 'InvalidAccountStatusException',
      485: 'ConcurrentModificationException',
      486: 'ResourceNotAvailableException',
      487: 'InvalidRoleException',
    },
    detail: { tags: [], description: 'Starts the specified fleet.', operationId: 'StartFleet' },
  })
