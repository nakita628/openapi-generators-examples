import { Elysia } from 'elysia'
import {
  CallbackTokenSchema,
  IdempotencyTokenSchema,
  OutputParameterSchema,
  OutputParameterListSchema,
  PipelineExecutionArnSchema,
  ResourceLimitExceededSchema,
  ResourceNotFoundSchema,
  SendPipelineExecutionStepSuccessRequestSchema,
  SendPipelineExecutionStepSuccessResponseSchema,
  String1024Schema,
  String256Schema,
} from '../../components/schemas'
import { XAmzTargetSagemakerSendpipelineexecutionstepsuccessModel } from './model'

export const xAmzTargetSagemakerSendpipelineexecutionstepsuccess = new Elysia()
  .model({
    CallbackToken: CallbackTokenSchema,
    IdempotencyToken: IdempotencyTokenSchema,
    OutputParameter: OutputParameterSchema,
    OutputParameterList: OutputParameterListSchema,
    PipelineExecutionArn: PipelineExecutionArnSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    SendPipelineExecutionStepSuccessRequest: SendPipelineExecutionStepSuccessRequestSchema,
    SendPipelineExecutionStepSuccessResponse: SendPipelineExecutionStepSuccessResponseSchema,
    String1024: String1024Schema,
    String256: String256Schema,
  })
  .post('/#X-Amz-Target=SageMaker.SendPipelineExecutionStepSuccess', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetSagemakerSendpipelineexecutionstepsuccessModel.SendPipelineExecutionStepSuccessHeaders,
    body: 'SendPipelineExecutionStepSuccessRequest',
    response: {
      200: 'SendPipelineExecutionStepSuccessResponse',
      480: 'ResourceNotFound',
      481: 'ResourceLimitExceeded',
    },
    detail: {
      tags: [],
      description:
        "Notifies the pipeline that the execution of a callback step succeeded and provides a list of the step's output parameters. When a callback step is run, the pipeline generates a callback token and includes the token in a message sent to Amazon Simple Queue Service (Amazon SQS).",
      operationId: 'SendPipelineExecutionStepSuccess',
    },
  })
