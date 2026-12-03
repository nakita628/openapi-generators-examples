import { Elysia } from 'elysia'
import {
  CatalogGetterPageSizeSchema,
  CatalogIdStringSchema,
  EntityNotFoundExceptionSchema,
  GetUserDefinedFunctionsRequestSchema,
  GetUserDefinedFunctionsResponseSchema,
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
  TokenSchema,
  URISchema,
  UserDefinedFunctionSchema,
  UserDefinedFunctionListSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueGetuserdefinedfunctionsModel } from './model'

export const xAmzTargetAwsglueGetuserdefinedfunctions = new Elysia()
  .model({
    CatalogGetterPageSize: CatalogGetterPageSizeSchema,
    CatalogIdString: CatalogIdStringSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GetUserDefinedFunctionsRequest: GetUserDefinedFunctionsRequestSchema,
    GetUserDefinedFunctionsResponse: GetUserDefinedFunctionsResponseSchema,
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
    Token: TokenSchema,
    URI: URISchema,
    UserDefinedFunction: UserDefinedFunctionSchema,
    UserDefinedFunctionList: UserDefinedFunctionListSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.GetUserDefinedFunctions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsglueGetuserdefinedfunctionsModel.GetUserDefinedFunctionsQuery,
    headers: XAmzTargetAwsglueGetuserdefinedfunctionsModel.GetUserDefinedFunctionsHeaders,
    body: 'GetUserDefinedFunctionsRequest',
    response: {
      200: 'GetUserDefinedFunctionsResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'OperationTimeoutException',
      483: 'InternalServiceException',
      484: 'GlueEncryptionException',
    },
    detail: {
      tags: [],
      description: 'Retrieves multiple function definitions from the Data Catalog.',
      operationId: 'GetUserDefinedFunctions',
    },
  })
