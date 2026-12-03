import { Elysia } from 'elysia'
import {
  DescribePipelineRequestSchema,
  DescribePipelineResponseSchema,
  IamIdentitySchema,
  MaxParallelExecutionStepsSchema,
  ParallelismConfigurationSchema,
  PipelineArnSchema,
  PipelineDefinitionSchema,
  PipelineDescriptionSchema,
  PipelineNameSchema,
  PipelineNameOrArnSchema,
  PipelineStatusSchema,
  ResourceNotFoundSchema,
  RoleArnSchema,
  StringSchema,
  TimestampSchema,
  UserContextSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDescribepipelineModel } from './model'

export const xAmzTargetSagemakerDescribepipeline = new Elysia()
  .model({
    DescribePipelineRequest: DescribePipelineRequestSchema,
    DescribePipelineResponse: DescribePipelineResponseSchema,
    IamIdentity: IamIdentitySchema,
    MaxParallelExecutionSteps: MaxParallelExecutionStepsSchema,
    ParallelismConfiguration: ParallelismConfigurationSchema,
    PipelineArn: PipelineArnSchema,
    PipelineDefinition: PipelineDefinitionSchema,
    PipelineDescription: PipelineDescriptionSchema,
    PipelineName: PipelineNameSchema,
    PipelineNameOrArn: PipelineNameOrArnSchema,
    PipelineStatus: PipelineStatusSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    RoleArn: RoleArnSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    UserContext: UserContextSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DescribePipeline', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDescribepipelineModel.DescribePipelineHeaders,
    body: 'DescribePipelineRequest',
    response: { 200: 'DescribePipelineResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'Describes the details of a pipeline.',
      operationId: 'DescribePipeline',
    },
  })
