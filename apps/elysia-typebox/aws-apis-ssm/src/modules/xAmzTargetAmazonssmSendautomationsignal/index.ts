import { Elysia } from 'elysia'
import {
  AutomationExecutionIdSchema,
  AutomationExecutionNotFoundExceptionSchema,
  AutomationParameterMapSchema,
  AutomationParameterValueSchema,
  AutomationParameterValueListSchema,
  AutomationStepNotFoundExceptionSchema,
  InternalServerErrorSchema,
  InvalidAutomationSignalExceptionSchema,
  SendAutomationSignalRequestSchema,
  SendAutomationSignalResultSchema,
  SignalTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmSendautomationsignalModel } from './model'

export const xAmzTargetAmazonssmSendautomationsignal = new Elysia()
  .model({
    AutomationExecutionId: AutomationExecutionIdSchema,
    AutomationExecutionNotFoundException: AutomationExecutionNotFoundExceptionSchema,
    AutomationParameterMap: AutomationParameterMapSchema,
    AutomationParameterValue: AutomationParameterValueSchema,
    AutomationParameterValueList: AutomationParameterValueListSchema,
    AutomationStepNotFoundException: AutomationStepNotFoundExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidAutomationSignalException: InvalidAutomationSignalExceptionSchema,
    SendAutomationSignalRequest: SendAutomationSignalRequestSchema,
    SendAutomationSignalResult: SendAutomationSignalResultSchema,
    SignalType: SignalTypeSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.SendAutomationSignal', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmSendautomationsignalModel.SendAutomationSignalHeaders,
    body: 'SendAutomationSignalRequest',
    response: {
      200: 'SendAutomationSignalResult',
      480: 'AutomationExecutionNotFoundException',
      481: 'AutomationStepNotFoundException',
      482: 'InvalidAutomationSignalException',
      483: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Sends a signal to an Automation execution to change the current behavior or status of the execution. ',
      operationId: 'SendAutomationSignal',
    },
  })
