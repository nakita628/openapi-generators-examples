import { Elysia } from 'elysia'
import {
  CreatePipelineInputSchema,
  CreatePipelineOutputSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  TagSchema,
  IdSchema,
  StringSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetDatapipelineCreatepipelineModel } from './model'

export const xAmzTargetDatapipelineCreatepipeline = new Elysia()
  .model({
    CreatePipelineInput: CreatePipelineInputSchema,
    CreatePipelineOutput: CreatePipelineOutputSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    Tag: TagSchema,
    Id: IdSchema,
    String: StringSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=DataPipeline.CreatePipeline', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDatapipelineCreatepipelineModel.CreatePipelineHeaders,
    body: 'CreatePipelineInput',
    response: {
      200: 'CreatePipelineOutput',
      480: 'InternalServiceError',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Creates a new, empty pipeline. Use <a>PutPipelineDefinition</a> to populate the pipeline.',
      operationId: 'CreatePipeline',
    },
  })
