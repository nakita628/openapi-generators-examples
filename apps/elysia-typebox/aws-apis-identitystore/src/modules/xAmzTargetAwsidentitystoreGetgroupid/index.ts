import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AlternateIdentifierSchema,
  AttributePathSchema,
  AttributeValueSchema,
  ExternalIdSchema,
  ExternalIdIdentifierSchema,
  ExternalIdIssuerSchema,
  GetGroupIdRequestSchema,
  GetGroupIdResponseSchema,
  IdentityStoreIdSchema,
  InternalServerExceptionSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UniqueAttributeSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsidentitystoreGetgroupidModel } from './model'

export const xAmzTargetAwsidentitystoreGetgroupid = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AlternateIdentifier: AlternateIdentifierSchema,
    AttributePath: AttributePathSchema,
    AttributeValue: AttributeValueSchema,
    ExternalId: ExternalIdSchema,
    ExternalIdIdentifier: ExternalIdIdentifierSchema,
    ExternalIdIssuer: ExternalIdIssuerSchema,
    GetGroupIdRequest: GetGroupIdRequestSchema,
    GetGroupIdResponse: GetGroupIdResponseSchema,
    IdentityStoreId: IdentityStoreIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UniqueAttribute: UniqueAttributeSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSIdentityStore.GetGroupId', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsidentitystoreGetgroupidModel.GetGroupIdHeaders,
    body: 'GetGroupIdRequest',
    response: {
      200: 'GetGroupIdResponse',
      480: 'ResourceNotFoundException',
      481: 'ThrottlingException',
      482: 'AccessDeniedException',
      483: 'InternalServerException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Retrieves <code>GroupId</code> in an identity store.',
      operationId: 'GetGroupId',
    },
  })
