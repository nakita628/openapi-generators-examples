import { Elysia } from 'elysia'
import {
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  PipelineDeletedExceptionSchema,
  PipelineNotFoundExceptionSchema,
  RemoveTagsInputSchema,
  RemoveTagsOutputSchema,
  IdSchema,
  StringSchema,
  StringListSchema,
} from '../../components/schemas'
import { XAmzTargetDatapipelineRemovetagsModel } from './model'

export const xAmzTargetDatapipelineRemovetags = new Elysia()
  .model({
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    PipelineDeletedException: PipelineDeletedExceptionSchema,
    PipelineNotFoundException: PipelineNotFoundExceptionSchema,
    RemoveTagsInput: RemoveTagsInputSchema,
    RemoveTagsOutput: RemoveTagsOutputSchema,
    Id: IdSchema,
    String: StringSchema,
    StringList: StringListSchema,
  })
  .post('/#X-Amz-Target=DataPipeline.RemoveTags', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDatapipelineRemovetagsModel.RemoveTagsHeaders,
    body: 'RemoveTagsInput',
    response: {
      200: 'RemoveTagsOutput',
      480: 'InternalServiceError',
      481: 'InvalidRequestException',
      482: 'PipelineNotFoundException',
      483: 'PipelineDeletedException',
    },
    detail: {
      tags: [],
      description: 'Removes existing tags from the specified pipeline.',
      operationId: 'RemoveTags',
    },
  })
