import { Elysia } from 'elysia'
import {
  CatalogIdStringSchema,
  EntityNotFoundExceptionSchema,
  GetUserDefinedFunctionRequestSchema,
  GetUserDefinedFunctionResponseSchema,
  GlueEncryptionExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  PrincipalTypeSchema,
  ResourceTypeSchema,
  ResourceUriSchema,
  ResourceUriListSchema,
  TimestampSchema,
  URISchema,
  UserDefinedFunctionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueGetuserdefinedfunctionModel } from './model'

export const xAmzTargetAwsglueGetuserdefinedfunction = new Elysia()
  .model({
    CatalogIdString: CatalogIdStringSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GetUserDefinedFunctionRequest: GetUserDefinedFunctionRequestSchema,
    GetUserDefinedFunctionResponse: GetUserDefinedFunctionResponseSchema,
    GlueEncryptionException: GlueEncryptionExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PrincipalType: PrincipalTypeSchema,
    ResourceType: ResourceTypeSchema,
    ResourceUri: ResourceUriSchema,
    ResourceUriList: ResourceUriListSchema,
    Timestamp: TimestampSchema,
    URI: URISchema,
    UserDefinedFunction: UserDefinedFunctionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.GetUserDefinedFunction', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueGetuserdefinedfunctionModel.GetUserDefinedFunctionHeaders,
    body: 'GetUserDefinedFunctionRequest',
    response: {
      200: 'GetUserDefinedFunctionResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
      484: 'GlueEncryptionException',
    },
    detail: {
      tags: [],
      description: 'Retrieves a specified function definition from the Data Catalog.',
      operationId: 'GetUserDefinedFunction',
    },
  })
