import { Elysia } from 'elysia'
import {
  CallRateLimitExceededExceptionSchema,
  ClientExceptionSchema,
  DateTimeSchema,
  ForbiddenExceptionSchema,
  GetWorkflowExecutionResponseSchema,
  ImageBuildVersionArnSchema,
  InvalidRequestExceptionSchema,
  NonEmptyStringSchema,
  ServiceExceptionSchema,
  ServiceUnavailableExceptionSchema,
  WorkflowBuildVersionArnSchema,
  WorkflowExecutionIdSchema,
  WorkflowExecutionMessageSchema,
  WorkflowExecutionStatusSchema,
  WorkflowStepCountSchema,
  WorkflowTypeSchema,
} from '../../components/schemas'
import { GetworkflowexecutionWorkflowexecutionidModel } from './model'

export const getworkflowexecutionWorkflowexecutionid = new Elysia()
  .model({
    CallRateLimitExceededException: CallRateLimitExceededExceptionSchema,
    ClientException: ClientExceptionSchema,
    DateTime: DateTimeSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    GetWorkflowExecutionResponse: GetWorkflowExecutionResponseSchema,
    ImageBuildVersionArn: ImageBuildVersionArnSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    WorkflowBuildVersionArn: WorkflowBuildVersionArnSchema,
    WorkflowExecutionId: WorkflowExecutionIdSchema,
    WorkflowExecutionMessage: WorkflowExecutionMessageSchema,
    WorkflowExecutionStatus: WorkflowExecutionStatusSchema,
    WorkflowStepCount: WorkflowStepCountSchema,
    WorkflowType: WorkflowTypeSchema,
  })
  .get('/GetWorkflowExecution#workflowExecutionId', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GetworkflowexecutionWorkflowexecutionidModel.GetWorkflowExecutionQuery,
    headers: GetworkflowexecutionWorkflowexecutionidModel.GetWorkflowExecutionHeaders,
    response: {
      200: 'GetWorkflowExecutionResponse',
      480: 'ServiceException',
      481: 'ClientException',
      482: 'ServiceUnavailableException',
      483: 'InvalidRequestException',
      484: 'ForbiddenException',
      485: 'CallRateLimitExceededException',
    },
    detail: {
      tags: [],
      description:
        'Get the runtime information that was logged for a specific runtime instance of the workflow.',
      operationId: 'GetWorkflowExecution',
    },
  })
