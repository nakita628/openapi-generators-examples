import { Elysia } from 'elysia'
import {
  CallbackTokenSchema,
  IdempotencyTokenSchema,
  PipelineExecutionArnSchema,
  ResourceLimitExceededSchema,
  ResourceNotFoundSchema,
  SendPipelineExecutionStepFailureRequestSchema,
  SendPipelineExecutionStepFailureResponseSchema,
  String256Schema,
} from '../../components/schemas'
import { XAmzTargetSagemakerSendpipelineexecutionstepfailureModel } from './model'

export const xAmzTargetSagemakerSendpipelineexecutionstepfailure = new Elysia()
  .model({
    CallbackToken: CallbackTokenSchema,
    IdempotencyToken: IdempotencyTokenSchema,
    PipelineExecutionArn: PipelineExecutionArnSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    SendPipelineExecutionStepFailureRequest: SendPipelineExecutionStepFailureRequestSchema,
    SendPipelineExecutionStepFailureResponse: SendPipelineExecutionStepFailureResponseSchema,
    String256: String256Schema,
  })
  .post('/#X-Amz-Target=SageMaker.SendPipelineExecutionStepFailure', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetSagemakerSendpipelineexecutionstepfailureModel.SendPipelineExecutionStepFailureHeaders,
    body: 'SendPipelineExecutionStepFailureRequest',
    response: {
      200: 'SendPipelineExecutionStepFailureResponse',
      480: 'ResourceNotFound',
      481: 'ResourceLimitExceeded',
    },
    detail: {
      tags: [],
      description:
        'Notifies the pipeline that the execution of a callback step failed, along with a message describing why. When a callback step is run, the pipeline generates a callback token and includes the token in a message sent to Amazon Simple Queue Service (Amazon SQS).',
      operationId: 'SendPipelineExecutionStepFailure',
    },
  })
