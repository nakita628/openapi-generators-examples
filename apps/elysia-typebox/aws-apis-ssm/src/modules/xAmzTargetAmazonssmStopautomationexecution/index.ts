import { Elysia } from 'elysia'
import {
  AutomationExecutionIdSchema,
  AutomationExecutionNotFoundExceptionSchema,
  InternalServerErrorSchema,
  InvalidAutomationStatusUpdateExceptionSchema,
  StopAutomationExecutionRequestSchema,
  StopAutomationExecutionResultSchema,
  StopTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmStopautomationexecutionModel } from './model'

export const xAmzTargetAmazonssmStopautomationexecution = new Elysia()
  .model({
    AutomationExecutionId: AutomationExecutionIdSchema,
    AutomationExecutionNotFoundException: AutomationExecutionNotFoundExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidAutomationStatusUpdateException: InvalidAutomationStatusUpdateExceptionSchema,
    StopAutomationExecutionRequest: StopAutomationExecutionRequestSchema,
    StopAutomationExecutionResult: StopAutomationExecutionResultSchema,
    StopType: StopTypeSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.StopAutomationExecution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmStopautomationexecutionModel.StopAutomationExecutionHeaders,
    body: 'StopAutomationExecutionRequest',
    response: {
      200: 'StopAutomationExecutionResult',
      480: 'AutomationExecutionNotFoundException',
      481: 'InvalidAutomationStatusUpdateException',
      482: 'InternalServerError',
    },
    detail: {
      tags: [],
      description: 'Stop an Automation that is currently running.',
      operationId: 'StopAutomationExecution',
    },
  })
