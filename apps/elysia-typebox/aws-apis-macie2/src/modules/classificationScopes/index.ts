import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClassificationScopeIdSchema,
  ClassificationScopeNameSchema,
  ClassificationScopeSummarySchema,
  ClassificationScopeUpdateOperationSchema,
  GetClassificationScopeResponseSchema,
  InternalServerExceptionSchema,
  ListClassificationScopesResponseSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  S3BucketNameSchema,
  S3ClassificationScopeSchema,
  S3ClassificationScopeExclusionSchema,
  S3ClassificationScopeExclusionUpdateSchema,
  ThrottlingExceptionSchema,
  UpdateClassificationScopeResponseSchema,
  ValidationExceptionSchema,
  ListOfClassificationScopeSummarySchema,
  ListOfS3BucketNameSchema,
} from '../../components/schemas'
import { ClassificationScopesModel } from './model'

export const classificationScopes = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClassificationScopeId: ClassificationScopeIdSchema,
    ClassificationScopeName: ClassificationScopeNameSchema,
    ClassificationScopeSummary: ClassificationScopeSummarySchema,
    ClassificationScopeUpdateOperation: ClassificationScopeUpdateOperationSchema,
    GetClassificationScopeResponse: GetClassificationScopeResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListClassificationScopesResponse: ListClassificationScopesResponseSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3BucketName: S3BucketNameSchema,
    S3ClassificationScope: S3ClassificationScopeSchema,
    S3ClassificationScopeExclusion: S3ClassificationScopeExclusionSchema,
    S3ClassificationScopeExclusionUpdate: S3ClassificationScopeExclusionUpdateSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateClassificationScopeResponse: UpdateClassificationScopeResponseSchema,
    ValidationException: ValidationExceptionSchema,
    ListOfClassificationScopeSummary: ListOfClassificationScopeSummarySchema,
    ListOfS3BucketName: ListOfS3BucketNameSchema,
  })
  .get('/classification-scopes/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ClassificationScopesModel.GetClassificationScopeParams,
    headers: ClassificationScopesModel.GetClassificationScopeHeaders,
    response: {
      200: 'GetClassificationScopeResponse',
      480: 'ResourceNotFoundException',
      481: 'ThrottlingException',
      482: 'ValidationException',
      483: 'InternalServerException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the classification scope settings for an account.',
      operationId: 'GetClassificationScope',
    },
  })
  .patch('/classification-scopes/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ClassificationScopesModel.UpdateClassificationScopeParams,
    headers: ClassificationScopesModel.UpdateClassificationScopeHeaders,
    body: ClassificationScopesModel.UpdateClassificationScopeBody,
    response: {
      200: 'UpdateClassificationScopeResponse',
      480: 'ResourceNotFoundException',
      481: 'ThrottlingException',
      482: 'ValidationException',
      483: 'InternalServerException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Updates the classification scope settings for an account.',
      operationId: 'UpdateClassificationScope',
    },
  })
  .get('/classification-scopes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ClassificationScopesModel.ListClassificationScopesQuery,
    headers: ClassificationScopesModel.ListClassificationScopesHeaders,
    response: {
      200: 'ListClassificationScopesResponse',
      480: 'ThrottlingException',
      481: 'ValidationException',
      482: 'InternalServerException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves a subset of information about the classification scope for an account.',
      operationId: 'ListClassificationScopes',
    },
  })
