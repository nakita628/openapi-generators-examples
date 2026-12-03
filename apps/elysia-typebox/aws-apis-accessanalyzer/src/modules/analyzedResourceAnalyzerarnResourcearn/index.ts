import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ActionListSchema,
  AnalyzedResourceSchema,
  BooleanSchema,
  FindingStatusSchema,
  GetAnalyzedResourceResponseSchema,
  InternalServerExceptionSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
  ResourceTypeSchema,
  SharedViaListSchema,
  StringSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { AnalyzedResourceAnalyzerarnResourcearnModel } from './model'

export const analyzedResourceAnalyzerarnResourcearn = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ActionList: ActionListSchema,
    AnalyzedResource: AnalyzedResourceSchema,
    Boolean: BooleanSchema,
    FindingStatus: FindingStatusSchema,
    GetAnalyzedResourceResponse: GetAnalyzedResourceResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceArn: ResourceArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceType: ResourceTypeSchema,
    SharedViaList: SharedViaListSchema,
    String: StringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/analyzed-resource#analyzerArn&resourceArn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AnalyzedResourceAnalyzerarnResourcearnModel.GetAnalyzedResourceQuery,
    headers: AnalyzedResourceAnalyzerarnResourcearnModel.GetAnalyzedResourceHeaders,
    response: {
      200: 'GetAnalyzedResourceResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Retrieves information about a resource that was analyzed.',
      operationId: 'GetAnalyzedResource',
    },
  })
