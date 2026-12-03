import { Elysia } from 'elysia'
import {
  AppVisibilitySchema,
  CreateEntitlementRequestSchema,
  CreateEntitlementResultSchema,
  DescriptionSchema,
  EntitlementSchema,
  EntitlementAlreadyExistsExceptionSchema,
  EntitlementAttributeSchema,
  EntitlementAttributeListSchema,
  LimitExceededExceptionSchema,
  NameSchema,
  OperationNotPermittedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceCreateentitlementModel } from './model'

export const xAmzTargetPhotonadminproxyserviceCreateentitlement = new Elysia()
  .model({
    AppVisibility: AppVisibilitySchema,
    CreateEntitlementRequest: CreateEntitlementRequestSchema,
    CreateEntitlementResult: CreateEntitlementResultSchema,
    Description: DescriptionSchema,
    Entitlement: EntitlementSchema,
    EntitlementAlreadyExistsException: EntitlementAlreadyExistsExceptionSchema,
    EntitlementAttribute: EntitlementAttributeSchema,
    EntitlementAttributeList: EntitlementAttributeListSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Name: NameSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=PhotonAdminProxyService.CreateEntitlement', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetPhotonadminproxyserviceCreateentitlementModel.CreateEntitlementHeaders,
    body: 'CreateEntitlementRequest',
    response: {
      200: 'CreateEntitlementResult',
      480: 'OperationNotPermittedException',
      481: 'ResourceNotFoundException',
      482: 'LimitExceededException',
      483: 'EntitlementAlreadyExistsException',
    },
    detail: {
      tags: [],
      description:
        "Creates a new entitlement. Entitlements control access to specific applications within a stack, based on user attributes. Entitlements apply to SAML 2.0 federated user identities. Amazon AppStream 2.0 user pool and streaming URL users are entitled to all applications in a stack. Entitlements don't apply to the desktop stream view application, or to applications managed by a dynamic app provider using the Dynamic Application Framework.",
      operationId: 'CreateEntitlement',
    },
  })
