import { Elysia } from 'elysia'
import {
  DescribePipelinesInputSchema,
  DescribePipelinesOutputSchema,
  FieldSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  PipelineDeletedExceptionSchema,
  PipelineDescriptionSchema,
  PipelineDescriptionListSchema,
  PipelineNotFoundExceptionSchema,
  TagSchema,
  FieldListSchema,
  FieldNameStringSchema,
  FieldStringValueSchema,
  IdSchema,
  IdListSchema,
  StringSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetDatapipelineDescribepipelinesModel } from './model'

export const xAmzTargetDatapipelineDescribepipelines = new Elysia()
  .model({
    DescribePipelinesInput: DescribePipelinesInputSchema,
    DescribePipelinesOutput: DescribePipelinesOutputSchema,
    Field: FieldSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    PipelineDeletedException: PipelineDeletedExceptionSchema,
    PipelineDescription: PipelineDescriptionSchema,
    PipelineDescriptionList: PipelineDescriptionListSchema,
    PipelineNotFoundException: PipelineNotFoundExceptionSchema,
    Tag: TagSchema,
    FieldList: FieldListSchema,
    FieldNameString: FieldNameStringSchema,
    FieldStringValue: FieldStringValueSchema,
    Id: IdSchema,
    IdList: IdListSchema,
    String: StringSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=DataPipeline.DescribePipelines', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDatapipelineDescribepipelinesModel.DescribePipelinesHeaders,
    body: 'DescribePipelinesInput',
    response: {
      200: 'DescribePipelinesOutput',
      480: 'PipelineNotFoundException',
      481: 'PipelineDeletedException',
      482: 'InternalServiceError',
      483: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves metadata about one or more pipelines. The information retrieved includes the name of the pipeline, the pipeline identifier, its current state, and the user account that owns the pipeline. Using account credentials, you can retrieve metadata about pipelines that you or your IAM users have created. If you are using an IAM user account, you can retrieve metadata about only those pipelines for which you have read permissions.</p> <p>To retrieve the full pipeline definition instead of metadata about the pipeline, call <a>GetPipelineDefinition</a>.</p>',
      operationId: 'DescribePipelines',
    },
  })
