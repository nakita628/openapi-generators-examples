import { Elysia } from 'elysia'
import {
  AssociateApplicationToEntitlementRequestSchema,
  AssociateApplicationToEntitlementResultSchema,
  EntitlementNotFoundExceptionSchema,
  LimitExceededExceptionSchema,
  NameSchema,
  OperationNotPermittedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceAssociateapplicationtoentitlementModel } from './model'

export const xAmzTargetPhotonadminproxyserviceAssociateapplicationtoentitlement = new Elysia()
  .model({
    AssociateApplicationToEntitlementRequest: AssociateApplicationToEntitlementRequestSchema,
    AssociateApplicationToEntitlementResult: AssociateApplicationToEntitlementResultSchema,
    EntitlementNotFoundException: EntitlementNotFoundExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Name: NameSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationToEntitlement',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetPhotonadminproxyserviceAssociateapplicationtoentitlementModel.AssociateApplicationToEntitlementHeaders,
      body: 'AssociateApplicationToEntitlementRequest',
      response: {
        200: 'AssociateApplicationToEntitlementResult',
        480: 'OperationNotPermittedException',
        481: 'ResourceNotFoundException',
        482: 'EntitlementNotFoundException',
        483: 'LimitExceededException',
        484: 'OperationNotPermittedException',
      },
      detail: {
        tags: [],
        description: 'Associates an application to entitle.',
        operationId: 'AssociateApplicationToEntitlement',
      },
    },
  )
