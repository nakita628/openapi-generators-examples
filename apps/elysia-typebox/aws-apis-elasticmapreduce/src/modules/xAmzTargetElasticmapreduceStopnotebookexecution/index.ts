import { Elysia, t } from 'elysia'
import {
  InternalServerErrorSchema,
  InvalidRequestExceptionSchema,
  StopNotebookExecutionInputSchema,
  XmlStringMaxLen256Schema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceStopnotebookexecutionModel } from './model'

export const xAmzTargetElasticmapreduceStopnotebookexecution = new Elysia()
  .model({
    InternalServerError: InternalServerErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    StopNotebookExecutionInput: StopNotebookExecutionInputSchema,
    XmlStringMaxLen256: XmlStringMaxLen256Schema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.StopNotebookExecution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetElasticmapreduceStopnotebookexecutionModel.StopNotebookExecutionHeaders,
    body: 'StopNotebookExecutionInput',
    response: { 200: t.Void(), 480: 'InternalServerError', 481: 'InvalidRequestException' },
    detail: {
      tags: [],
      description: 'Stops a notebook execution.',
      operationId: 'StopNotebookExecution',
    },
  })
