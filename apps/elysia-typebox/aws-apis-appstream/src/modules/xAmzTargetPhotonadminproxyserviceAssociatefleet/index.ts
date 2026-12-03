import { Elysia } from 'elysia'
import {
  AssociateFleetRequestSchema,
  AssociateFleetResultSchema,
  ConcurrentModificationExceptionSchema,
  IncompatibleImageExceptionSchema,
  InvalidAccountStatusExceptionSchema,
  LimitExceededExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceAssociatefleetModel } from './model'

export const xAmzTargetPhotonadminproxyserviceAssociatefleet = new Elysia()
  .model({
    AssociateFleetRequest: AssociateFleetRequestSchema,
    AssociateFleetResult: AssociateFleetResultSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    IncompatibleImageException: IncompatibleImageExceptionSchema,
    InvalidAccountStatusException: InvalidAccountStatusExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=PhotonAdminProxyService.AssociateFleet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetPhotonadminproxyserviceAssociatefleetModel.AssociateFleetHeaders,
    body: 'AssociateFleetRequest',
    response: {
      200: 'AssociateFleetResult',
      480: 'LimitExceededException',
      481: 'InvalidAccountStatusException',
      482: 'ResourceNotFoundException',
      483: 'ConcurrentModificationException',
      484: 'IncompatibleImageException',
      485: 'OperationNotPermittedException',
    },
    detail: {
      tags: [],
      description: 'Associates the specified fleet with the specified stack.',
      operationId: 'AssociateFleet',
    },
  })
