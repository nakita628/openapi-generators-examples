import { Elysia } from 'elysia'
import {
  BucketNameSchema,
  KeySchema,
  MaxParallelExecutionStepsSchema,
  ParallelismConfigurationSchema,
  PipelineArnSchema,
  PipelineDefinitionSchema,
  PipelineDefinitionS3LocationSchema,
  PipelineDescriptionSchema,
  PipelineNameSchema,
  ResourceNotFoundSchema,
  RoleArnSchema,
  UpdatePipelineRequestSchema,
  UpdatePipelineResponseSchema,
  VersionIdSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerUpdatepipelineModel } from './model'

export const xAmzTargetSagemakerUpdatepipeline = new Elysia()
  .model({
    BucketName: BucketNameSchema,
    Key: KeySchema,
    MaxParallelExecutionSteps: MaxParallelExecutionStepsSchema,
    ParallelismConfiguration: ParallelismConfigurationSchema,
    PipelineArn: PipelineArnSchema,
    PipelineDefinition: PipelineDefinitionSchema,
    PipelineDefinitionS3Location: PipelineDefinitionS3LocationSchema,
    PipelineDescription: PipelineDescriptionSchema,
    PipelineName: PipelineNameSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    RoleArn: RoleArnSchema,
    UpdatePipelineRequest: UpdatePipelineRequestSchema,
    UpdatePipelineResponse: UpdatePipelineResponseSchema,
    VersionId: VersionIdSchema,
  })
  .post('/#X-Amz-Target=SageMaker.UpdatePipeline', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerUpdatepipelineModel.UpdatePipelineHeaders,
    body: 'UpdatePipelineRequest',
    response: { 200: 'UpdatePipelineResponse', 480: 'ResourceNotFound' },
    detail: { tags: [], description: 'Updates a pipeline.', operationId: 'UpdatePipeline' },
  })
