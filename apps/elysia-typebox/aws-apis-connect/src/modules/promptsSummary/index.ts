import { Elysia } from 'elysia'
import {
  ARNSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  ListPromptsResponseSchema,
  NextTokenSchema,
  PromptIdSchema,
  PromptNameSchema,
  PromptSummarySchema,
  PromptSummaryListSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { PromptsSummaryModel } from './model'

export const promptsSummary = new Elysia()
  .model({
    ARN: ARNSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListPromptsResponse: ListPromptsResponseSchema,
    NextToken: NextTokenSchema,
    PromptId: PromptIdSchema,
    PromptName: PromptNameSchema,
    PromptSummary: PromptSummarySchema,
    PromptSummaryList: PromptSummaryListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .get('/prompts-summary/:InstanceId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: PromptsSummaryModel.ListPromptsParams,
    query: PromptsSummaryModel.ListPromptsQuery,
    headers: PromptsSummaryModel.ListPromptsHeaders,
    response: {
      200: 'ListPromptsResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        'Provides information about the prompts for the specified Amazon Connect instance.',
      operationId: 'ListPrompts',
    },
  })
