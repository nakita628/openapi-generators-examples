import { Elysia } from 'elysia'
import {
  DateSchema,
  InternalServerErrorSchema,
  InvalidRequestExceptionSchema,
  ListNotebookExecutionsInputSchema,
  ListNotebookExecutionsOutputSchema,
  MarkerSchema,
  NotebookExecutionStatusSchema,
  NotebookExecutionSummarySchema,
  NotebookExecutionSummaryListSchema,
  XmlStringMaxLen256Schema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceListnotebookexecutionsModel } from './model'

export const xAmzTargetElasticmapreduceListnotebookexecutions = new Elysia()
  .model({
    Date: DateSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListNotebookExecutionsInput: ListNotebookExecutionsInputSchema,
    ListNotebookExecutionsOutput: ListNotebookExecutionsOutputSchema,
    Marker: MarkerSchema,
    NotebookExecutionStatus: NotebookExecutionStatusSchema,
    NotebookExecutionSummary: NotebookExecutionSummarySchema,
    NotebookExecutionSummaryList: NotebookExecutionSummaryListSchema,
    XmlStringMaxLen256: XmlStringMaxLen256Schema,
  })
  .post(
    '/#X-Amz-Target=ElasticMapReduce.ListNotebookExecutions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetElasticmapreduceListnotebookexecutionsModel.ListNotebookExecutionsQuery,
      headers: XAmzTargetElasticmapreduceListnotebookexecutionsModel.ListNotebookExecutionsHeaders,
      body: 'ListNotebookExecutionsInput',
      response: {
        200: 'ListNotebookExecutionsOutput',
        480: 'InternalServerError',
        481: 'InvalidRequestException',
      },
      detail: {
        tags: [],
        description:
          'Provides summaries of all notebook executions. You can filter the list based on multiple criteria such as status, time range, and editor id. Returns a maximum of 50 notebook executions and a marker to track the paging of a longer notebook execution list across multiple <code>ListNotebookExecution</code> calls.',
        operationId: 'ListNotebookExecutions',
      },
    },
  )
