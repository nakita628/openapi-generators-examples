import { Elysia } from 'elysia'
import {
  ClusterIdSchema,
  CommandSchema,
  CommandListSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListBootstrapActionsInputSchema,
  ListBootstrapActionsOutputSchema,
  MarkerSchema,
  StringSchema,
  StringListSchema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceListbootstrapactionsModel } from './model'

export const xAmzTargetElasticmapreduceListbootstrapactions = new Elysia()
  .model({
    ClusterId: ClusterIdSchema,
    Command: CommandSchema,
    CommandList: CommandListSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListBootstrapActionsInput: ListBootstrapActionsInputSchema,
    ListBootstrapActionsOutput: ListBootstrapActionsOutputSchema,
    Marker: MarkerSchema,
    String: StringSchema,
    StringList: StringListSchema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.ListBootstrapActions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetElasticmapreduceListbootstrapactionsModel.ListBootstrapActionsQuery,
    headers: XAmzTargetElasticmapreduceListbootstrapactionsModel.ListBootstrapActionsHeaders,
    body: 'ListBootstrapActionsInput',
    response: {
      200: 'ListBootstrapActionsOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description: 'Provides information about the bootstrap actions associated with a cluster.',
      operationId: 'ListBootstrapActions',
    },
  })
