import { Elysia } from 'elysia'
import {
  ExecutionEngineConfigSchema,
  ExecutionEngineTypeSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  StartNotebookExecutionInputSchema,
  StartNotebookExecutionOutputSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  XmlStringSchema,
  XmlStringMaxLen256Schema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceStartnotebookexecutionModel } from './model'

export const xAmzTargetElasticmapreduceStartnotebookexecution = new Elysia()
  .model({
    ExecutionEngineConfig: ExecutionEngineConfigSchema,
    ExecutionEngineType: ExecutionEngineTypeSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    StartNotebookExecutionInput: StartNotebookExecutionInputSchema,
    StartNotebookExecutionOutput: StartNotebookExecutionOutputSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    XmlString: XmlStringSchema,
    XmlStringMaxLen256: XmlStringMaxLen256Schema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.StartNotebookExecution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetElasticmapreduceStartnotebookexecutionModel.StartNotebookExecutionHeaders,
    body: 'StartNotebookExecutionInput',
    response: {
      200: 'StartNotebookExecutionOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description: 'Starts a notebook execution.',
      operationId: 'StartNotebookExecution',
    },
  })
