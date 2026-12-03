import { Elysia } from 'elysia'
import {
  DisassociateApplicationFromEntitlementRequestSchema,
  DisassociateApplicationFromEntitlementResultSchema,
  EntitlementNotFoundExceptionSchema,
  NameSchema,
  OperationNotPermittedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceDisassociateapplicationfromentitlementModel } from './model'

export const xAmzTargetPhotonadminproxyserviceDisassociateapplicationfromentitlement = new Elysia()
  .model({
    DisassociateApplicationFromEntitlementRequest:
      DisassociateApplicationFromEntitlementRequestSchema,
    DisassociateApplicationFromEntitlementResult:
      DisassociateApplicationFromEntitlementResultSchema,
    EntitlementNotFoundException: EntitlementNotFoundExceptionSchema,
    Name: NameSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFromEntitlement',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetPhotonadminproxyserviceDisassociateapplicationfromentitlementModel.DisassociateApplicationFromEntitlementHeaders,
      body: 'DisassociateApplicationFromEntitlementRequest',
      response: {
        200: 'DisassociateApplicationFromEntitlementResult',
        480: 'OperationNotPermittedException',
        481: 'ResourceNotFoundException',
        482: 'EntitlementNotFoundException',
        483: 'OperationNotPermittedException',
      },
      detail: {
        tags: [],
        description: 'Deletes the specified application from the specified entitlement.',
        operationId: 'DisassociateApplicationFromEntitlement',
      },
    },
  )
