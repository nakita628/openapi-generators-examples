import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  GraphSchema,
  GraphArnSchema,
  GraphListSchema,
  InternalServerExceptionSchema,
  ListGraphsResponseSchema,
  PaginationTokenSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { GraphsModel } from './model'

export const graphs = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Graph: GraphSchema,
    GraphArn: GraphArnSchema,
    GraphList: GraphListSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListGraphsResponse: ListGraphsResponseSchema,
    PaginationToken: PaginationTokenSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/graphs/list', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: GraphsModel.ListGraphsQuery,
    headers: GraphsModel.ListGraphsHeaders,
    body: GraphsModel.ListGraphsBody,
    response: {
      200: 'ListGraphsResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns the list of behavior graphs that the calling account is an administrator account of. This operation can only be called by an administrator account.</p> <p>Because an account can currently only be the administrator of one behavior graph within a Region, the results always contain a single behavior graph.</p>',
      operationId: 'ListGraphs',
    },
  })
