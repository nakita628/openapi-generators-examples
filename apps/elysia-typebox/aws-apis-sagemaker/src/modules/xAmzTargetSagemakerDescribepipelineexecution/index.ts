import { Elysia } from 'elysia'
import {
  DescribePipelineExecutionRequestSchema,
  DescribePipelineExecutionResponseSchema,
  ExperimentEntityNameSchema,
  IamIdentitySchema,
  MaxParallelExecutionStepsSchema,
  ParallelismConfigurationSchema,
  PipelineArnSchema,
  PipelineExecutionArnSchema,
  PipelineExecutionDescriptionSchema,
  PipelineExecutionFailureReasonSchema,
  PipelineExecutionNameSchema,
  PipelineExecutionStatusSchema,
  PipelineExperimentConfigSchema,
  ResourceNotFoundSchema,
  StringSchema,
  TimestampSchema,
  UserContextSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDescribepipelineexecutionModel } from './model'

export const xAmzTargetSagemakerDescribepipelineexecution = new Elysia()
  .model({
    DescribePipelineExecutionRequest: DescribePipelineExecutionRequestSchema,
    DescribePipelineExecutionResponse: DescribePipelineExecutionResponseSchema,
    ExperimentEntityName: ExperimentEntityNameSchema,
    IamIdentity: IamIdentitySchema,
    MaxParallelExecutionSteps: MaxParallelExecutionStepsSchema,
    ParallelismConfiguration: ParallelismConfigurationSchema,
    PipelineArn: PipelineArnSchema,
    PipelineExecutionArn: PipelineExecutionArnSchema,
    PipelineExecutionDescription: PipelineExecutionDescriptionSchema,
    PipelineExecutionFailureReason: PipelineExecutionFailureReasonSchema,
    PipelineExecutionName: PipelineExecutionNameSchema,
    PipelineExecutionStatus: PipelineExecutionStatusSchema,
    PipelineExperimentConfig: PipelineExperimentConfigSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    UserContext: UserContextSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DescribePipelineExecution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDescribepipelineexecutionModel.DescribePipelineExecutionHeaders,
    body: 'DescribePipelineExecutionRequest',
    response: { 200: 'DescribePipelineExecutionResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'Describes the details of a pipeline execution.',
      operationId: 'DescribePipelineExecution',
    },
  })
