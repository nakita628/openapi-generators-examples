import { Elysia } from 'elysia'
import {
  AppVisibilitySchema,
  ConcurrentModificationExceptionSchema,
  DescriptionSchema,
  EntitlementSchema,
  EntitlementAttributeSchema,
  EntitlementAttributeListSchema,
  EntitlementNotFoundExceptionSchema,
  NameSchema,
  OperationNotPermittedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  TimestampSchema,
  UpdateEntitlementRequestSchema,
  UpdateEntitlementResultSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceUpdateentitlementModel } from './model'

export const xAmzTargetPhotonadminproxyserviceUpdateentitlement = new Elysia()
  .model({
    AppVisibility: AppVisibilitySchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    Description: DescriptionSchema,
    Entitlement: EntitlementSchema,
    EntitlementAttribute: EntitlementAttributeSchema,
    EntitlementAttributeList: EntitlementAttributeListSchema,
    EntitlementNotFoundException: EntitlementNotFoundExceptionSchema,
    Name: NameSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    UpdateEntitlementRequest: UpdateEntitlementRequestSchema,
    UpdateEntitlementResult: UpdateEntitlementResultSchema,
  })
  .post('/#X-Amz-Target=PhotonAdminProxyService.UpdateEntitlement', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetPhotonadminproxyserviceUpdateentitlementModel.UpdateEntitlementHeaders,
    body: 'UpdateEntitlementRequest',
    response: {
      200: 'UpdateEntitlementResult',
      480: 'OperationNotPermittedException',
      481: 'ResourceNotFoundException',
      482: 'EntitlementNotFoundException',
      483: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description: 'Updates the specified entitlement.',
      operationId: 'UpdateEntitlement',
    },
  })
