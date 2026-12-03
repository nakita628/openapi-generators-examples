import { Elysia } from 'elysia'
import {
  BucketNameSchema,
  CreatePipelineRequestSchema,
  CreatePipelineResponseSchema,
  IdempotencyTokenSchema,
  KeySchema,
  MaxParallelExecutionStepsSchema,
  ParallelismConfigurationSchema,
  PipelineArnSchema,
  PipelineDefinitionSchema,
  PipelineDefinitionS3LocationSchema,
  PipelineDescriptionSchema,
  PipelineNameSchema,
  ResourceLimitExceededSchema,
  ResourceNotFoundSchema,
  RoleArnSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  VersionIdSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerCreatepipelineModel } from './model'

export const xAmzTargetSagemakerCreatepipeline = new Elysia()
  .model({
    BucketName: BucketNameSchema,
    CreatePipelineRequest: CreatePipelineRequestSchema,
    CreatePipelineResponse: CreatePipelineResponseSchema,
    IdempotencyToken: IdempotencyTokenSchema,
    Key: KeySchema,
    MaxParallelExecutionSteps: MaxParallelExecutionStepsSchema,
    ParallelismConfiguration: ParallelismConfigurationSchema,
    PipelineArn: PipelineArnSchema,
    PipelineDefinition: PipelineDefinitionSchema,
    PipelineDefinitionS3Location: PipelineDefinitionS3LocationSchema,
    PipelineDescription: PipelineDescriptionSchema,
    PipelineName: PipelineNameSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    RoleArn: RoleArnSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    VersionId: VersionIdSchema,
  })
  .post('/#X-Amz-Target=SageMaker.CreatePipeline', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerCreatepipelineModel.CreatePipelineHeaders,
    body: 'CreatePipelineRequest',
    response: {
      200: 'CreatePipelineResponse',
      480: 'ResourceNotFound',
      481: 'ResourceLimitExceeded',
    },
    detail: {
      tags: [],
      description: 'Creates a pipeline using a JSON pipeline definition.',
      operationId: 'CreatePipeline',
    },
  })
