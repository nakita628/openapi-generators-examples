import { Elysia } from 'elysia'
import {
  AddTagsInputSchema,
  AddTagsOutputSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  PipelineDeletedExceptionSchema,
  PipelineNotFoundExceptionSchema,
  TagSchema,
  IdSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetDatapipelineAddtagsModel } from './model'

export const xAmzTargetDatapipelineAddtags = new Elysia()
  .model({
    AddTagsInput: AddTagsInputSchema,
    AddTagsOutput: AddTagsOutputSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    PipelineDeletedException: PipelineDeletedExceptionSchema,
    PipelineNotFoundException: PipelineNotFoundExceptionSchema,
    Tag: TagSchema,
    Id: IdSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=DataPipeline.AddTags', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDatapipelineAddtagsModel.AddTagsHeaders,
    body: 'AddTagsInput',
    response: {
      200: 'AddTagsOutput',
      480: 'InternalServiceError',
      481: 'InvalidRequestException',
      482: 'PipelineNotFoundException',
      483: 'PipelineDeletedException',
    },
    detail: {
      tags: [],
      description: 'Adds or modifies tags for the specified pipeline.',
      operationId: 'AddTags',
    },
  })
