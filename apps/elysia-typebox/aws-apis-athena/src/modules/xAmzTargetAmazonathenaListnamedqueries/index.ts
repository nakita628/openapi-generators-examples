import { Elysia } from 'elysia'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListNamedQueriesInputSchema,
  ListNamedQueriesOutputSchema,
  MaxNamedQueriesCountSchema,
  NamedQueryIdSchema,
  NamedQueryIdListSchema,
  TokenSchema,
  WorkGroupNameSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaListnamedqueriesModel } from './model'

export const xAmzTargetAmazonathenaListnamedqueries = new Elysia()
  .model({
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListNamedQueriesInput: ListNamedQueriesInputSchema,
    ListNamedQueriesOutput: ListNamedQueriesOutputSchema,
    MaxNamedQueriesCount: MaxNamedQueriesCountSchema,
    NamedQueryId: NamedQueryIdSchema,
    NamedQueryIdList: NamedQueryIdListSchema,
    Token: TokenSchema,
    WorkGroupName: WorkGroupNameSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.ListNamedQueries', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonathenaListnamedqueriesModel.ListNamedQueriesQuery,
    headers: XAmzTargetAmazonathenaListnamedqueriesModel.ListNamedQueriesHeaders,
    body: 'ListNamedQueriesInput',
    response: {
      200: 'ListNamedQueriesOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Provides a list of available query IDs only for queries saved in the specified workgroup. Requires that you have access to the specified workgroup. If a workgroup is not specified, lists the saved queries for the primary workgroup.</p> <p>For code samples using the Amazon Web Services SDK for Java, see <a href="http://docs.aws.amazon.com/athena/latest/ug/code-samples.html">Examples and Code Samples</a> in the <i>Amazon Athena User Guide</i>.</p>',
      operationId: 'ListNamedQueries',
    },
  })
