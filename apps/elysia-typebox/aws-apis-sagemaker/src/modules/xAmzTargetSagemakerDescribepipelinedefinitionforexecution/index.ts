import { Elysia } from 'elysia'
import {
  DescribePipelineDefinitionForExecutionRequestSchema,
  DescribePipelineDefinitionForExecutionResponseSchema,
  PipelineDefinitionSchema,
  PipelineExecutionArnSchema,
  ResourceNotFoundSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDescribepipelinedefinitionforexecutionModel } from './model'

export const xAmzTargetSagemakerDescribepipelinedefinitionforexecution = new Elysia()
  .model({
    DescribePipelineDefinitionForExecutionRequest:
      DescribePipelineDefinitionForExecutionRequestSchema,
    DescribePipelineDefinitionForExecutionResponse:
      DescribePipelineDefinitionForExecutionResponseSchema,
    PipelineDefinition: PipelineDefinitionSchema,
    PipelineExecutionArn: PipelineExecutionArnSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=SageMaker.DescribePipelineDefinitionForExecution',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetSagemakerDescribepipelinedefinitionforexecutionModel.DescribePipelineDefinitionForExecutionHeaders,
      body: 'DescribePipelineDefinitionForExecutionRequest',
      response: { 200: 'DescribePipelineDefinitionForExecutionResponse', 480: 'ResourceNotFound' },
      detail: {
        tags: [],
        description: "Describes the details of an execution's pipeline definition.",
        operationId: 'DescribePipelineDefinitionForExecution',
      },
    },
  )
