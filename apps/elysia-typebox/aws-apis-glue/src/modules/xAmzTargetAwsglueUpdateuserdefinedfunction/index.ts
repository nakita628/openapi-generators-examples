import { Elysia } from 'elysia'
import {
  CatalogIdStringSchema,
  EntityNotFoundExceptionSchema,
  GlueEncryptionExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  PrincipalTypeSchema,
  ResourceTypeSchema,
  ResourceUriSchema,
  ResourceUriListSchema,
  URISchema,
  UpdateUserDefinedFunctionRequestSchema,
  UpdateUserDefinedFunctionResponseSchema,
  UserDefinedFunctionInputSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueUpdateuserdefinedfunctionModel } from './model'

export const xAmzTargetAwsglueUpdateuserdefinedfunction = new Elysia()
  .model({
    CatalogIdString: CatalogIdStringSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GlueEncryptionException: GlueEncryptionExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PrincipalType: PrincipalTypeSchema,
    ResourceType: ResourceTypeSchema,
    ResourceUri: ResourceUriSchema,
    ResourceUriList: ResourceUriListSchema,
    URI: URISchema,
    UpdateUserDefinedFunctionRequest: UpdateUserDefinedFunctionRequestSchema,
    UpdateUserDefinedFunctionResponse: UpdateUserDefinedFunctionResponseSchema,
    UserDefinedFunctionInput: UserDefinedFunctionInputSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.UpdateUserDefinedFunction', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueUpdateuserdefinedfunctionModel.UpdateUserDefinedFunctionHeaders,
    body: 'UpdateUserDefinedFunctionRequest',
    response: {
      200: 'UpdateUserDefinedFunctionResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
      484: 'GlueEncryptionException',
    },
    detail: {
      tags: [],
      description: 'Updates an existing function definition in the Data Catalog.',
      operationId: 'UpdateUserDefinedFunction',
    },
  })
