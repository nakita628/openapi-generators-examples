import { Elysia, t } from 'elysia'
import {
  OperationResultFilterSchema,
  OperationResultFilterNameSchema,
  OperationResultFilterValuesSchema,
} from '../../components/schemas'
import { ActionListstacksetoperationresultsModel } from './model'

export const actionListstacksetoperationresults = new Elysia()
  .model({
    OperationResultFilter: OperationResultFilterSchema,
    OperationResultFilterName: OperationResultFilterNameSchema,
    OperationResultFilterValues: OperationResultFilterValuesSchema,
  })
  .get('/#Action=ListStackSetOperationResults', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListstacksetoperationresultsModel.GET_ListStackSetOperationResultsQuery,
    headers: ActionListstacksetoperationresultsModel.GET_ListStackSetOperationResultsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Returns summary information about the results of a stack set operation.',
      operationId: 'GET_ListStackSetOperationResults',
    },
  })
  .post('/#Action=ListStackSetOperationResults', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListstacksetoperationresultsModel.POST_ListStackSetOperationResultsQuery,
    headers: ActionListstacksetoperationresultsModel.POST_ListStackSetOperationResultsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Returns summary information about the results of a stack set operation.',
      operationId: 'POST_ListStackSetOperationResults',
    },
  })
