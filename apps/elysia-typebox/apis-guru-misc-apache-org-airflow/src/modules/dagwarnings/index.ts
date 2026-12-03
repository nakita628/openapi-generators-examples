import { Elysia } from 'elysia'
import {
  CollectionInfoSchema,
  DagWarningSchema,
  DagWarningCollectionSchema,
  ErrorSchema,
} from '../../components/schemas'
import { DagwarningsModel } from './model'

export const dagwarnings = new Elysia()
  .model({
    CollectionInfo: CollectionInfoSchema,
    DagWarning: DagWarningSchema,
    DagWarningCollection: DagWarningCollectionSchema,
    Error: ErrorSchema,
  })
  .get('/dagWarnings', ({ query }) => { throw new Error('Not implemented') }, {
    query: DagwarningsModel.get_dag_warningsQuery,
    response: { 200: 'DagWarningCollection', 401: 'Error', 403: 'Error' },
    detail: { tags: ['DagWarning'], summary: 'List dag warnings', operationId: 'get_dag_warnings' },
  })
