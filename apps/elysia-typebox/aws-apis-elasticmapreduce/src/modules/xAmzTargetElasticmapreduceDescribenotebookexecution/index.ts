import { Elysia } from 'elysia'
import {
  DateSchema,
  DescribeNotebookExecutionInputSchema,
  DescribeNotebookExecutionOutputSchema,
  ExecutionEngineConfigSchema,
  ExecutionEngineTypeSchema,
  InternalServerErrorSchema,
  InvalidRequestExceptionSchema,
  NotebookExecutionSchema,
  NotebookExecutionStatusSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  XmlStringSchema,
  XmlStringMaxLen256Schema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceDescribenotebookexecutionModel } from './model'

export const xAmzTargetElasticmapreduceDescribenotebookexecution = new Elysia()
  .model({
    Date: DateSchema,
    DescribeNotebookExecutionInput: DescribeNotebookExecutionInputSchema,
    DescribeNotebookExecutionOutput: DescribeNotebookExecutionOutputSchema,
    ExecutionEngineConfig: ExecutionEngineConfigSchema,
    ExecutionEngineType: ExecutionEngineTypeSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NotebookExecution: NotebookExecutionSchema,
    NotebookExecutionStatus: NotebookExecutionStatusSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    XmlString: XmlStringSchema,
    XmlStringMaxLen256: XmlStringMaxLen256Schema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.DescribeNotebookExecution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetElasticmapreduceDescribenotebookexecutionModel.DescribeNotebookExecutionHeaders,
    body: 'DescribeNotebookExecutionInput',
    response: {
      200: 'DescribeNotebookExecutionOutput',
      480: 'InternalServerError',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description: 'Provides details of a notebook execution.',
      operationId: 'DescribeNotebookExecution',
    },
  })
