import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  DeleteEntitlementRequestSchema,
  DeleteEntitlementResultSchema,
  EntitlementNotFoundExceptionSchema,
  NameSchema,
  OperationNotPermittedExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceDeleteentitlementModel } from './model'

export const xAmzTargetPhotonadminproxyserviceDeleteentitlement = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteEntitlementRequest: DeleteEntitlementRequestSchema,
    DeleteEntitlementResult: DeleteEntitlementResultSchema,
    EntitlementNotFoundException: EntitlementNotFoundExceptionSchema,
    Name: NameSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=PhotonAdminProxyService.DeleteEntitlement', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetPhotonadminproxyserviceDeleteentitlementModel.DeleteEntitlementHeaders,
    body: 'DeleteEntitlementRequest',
    response: {
      200: 'DeleteEntitlementResult',
      480: 'OperationNotPermittedException',
      481: 'ResourceNotFoundException',
      482: 'EntitlementNotFoundException',
      483: 'OperationNotPermittedException',
      484: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description: 'Deletes the specified entitlement.',
      operationId: 'DeleteEntitlement',
    },
  })
