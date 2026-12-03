import { Elysia } from 'elysia'
import {
  AlreadyExistsExceptionSchema,
  CatalogIdStringSchema,
  CreateUserDefinedFunctionRequestSchema,
  CreateUserDefinedFunctionResponseSchema,
  EntityNotFoundExceptionSchema,
  GlueEncryptionExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  PrincipalTypeSchema,
  ResourceNumberLimitExceededExceptionSchema,
  ResourceTypeSchema,
  ResourceUriSchema,
  ResourceUriListSchema,
  URISchema,
  UserDefinedFunctionInputSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueCreateuserdefinedfunctionModel } from './model'

export const xAmzTargetAwsglueCreateuserdefinedfunction = new Elysia()
  .model({
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    CatalogIdString: CatalogIdStringSchema,
    CreateUserDefinedFunctionRequest: CreateUserDefinedFunctionRequestSchema,
    CreateUserDefinedFunctionResponse: CreateUserDefinedFunctionResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GlueEncryptionException: GlueEncryptionExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PrincipalType: PrincipalTypeSchema,
    ResourceNumberLimitExceededException: ResourceNumberLimitExceededExceptionSchema,
    ResourceType: ResourceTypeSchema,
    ResourceUri: ResourceUriSchema,
    ResourceUriList: ResourceUriListSchema,
    URI: URISchema,
    UserDefinedFunctionInput: UserDefinedFunctionInputSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.CreateUserDefinedFunction', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueCreateuserdefinedfunctionModel.CreateUserDefinedFunctionHeaders,
    body: 'CreateUserDefinedFunctionRequest',
    response: {
      200: 'CreateUserDefinedFunctionResponse',
      480: 'AlreadyExistsException',
      481: 'InvalidInputException',
      482: 'InternalServiceException',
      483: 'EntityNotFoundException',
      484: 'OperationTimeoutException',
      485: 'ResourceNumberLimitExceededException',
      486: 'GlueEncryptionException',
    },
    detail: {
      tags: [],
      description: 'Creates a new function definition in the Data Catalog.',
      operationId: 'CreateUserDefinedFunction',
    },
  })
