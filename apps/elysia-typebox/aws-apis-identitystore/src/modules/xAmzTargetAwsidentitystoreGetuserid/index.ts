import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AlternateIdentifierSchema,
  AttributePathSchema,
  AttributeValueSchema,
  ExternalIdSchema,
  ExternalIdIdentifierSchema,
  ExternalIdIssuerSchema,
  GetUserIdRequestSchema,
  GetUserIdResponseSchema,
  IdentityStoreIdSchema,
  InternalServerExceptionSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UniqueAttributeSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsidentitystoreGetuseridModel } from './model'

export const xAmzTargetAwsidentitystoreGetuserid = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AlternateIdentifier: AlternateIdentifierSchema,
    AttributePath: AttributePathSchema,
    AttributeValue: AttributeValueSchema,
    ExternalId: ExternalIdSchema,
    ExternalIdIdentifier: ExternalIdIdentifierSchema,
    ExternalIdIssuer: ExternalIdIssuerSchema,
    GetUserIdRequest: GetUserIdRequestSchema,
    GetUserIdResponse: GetUserIdResponseSchema,
    IdentityStoreId: IdentityStoreIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UniqueAttribute: UniqueAttributeSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSIdentityStore.GetUserId', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsidentitystoreGetuseridModel.GetUserIdHeaders,
    body: 'GetUserIdRequest',
    response: {
      200: 'GetUserIdResponse',
      480: 'ResourceNotFoundException',
      481: 'ThrottlingException',
      482: 'AccessDeniedException',
      483: 'InternalServerException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the <code>UserId</code> in an identity store.',
      operationId: 'GetUserId',
    },
  })
