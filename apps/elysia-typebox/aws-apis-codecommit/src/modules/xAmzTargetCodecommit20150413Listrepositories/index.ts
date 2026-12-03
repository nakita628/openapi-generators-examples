import { Elysia } from 'elysia'
import {
  InvalidContinuationTokenExceptionSchema,
  InvalidOrderExceptionSchema,
  InvalidSortByExceptionSchema,
  ListRepositoriesInputSchema,
  ListRepositoriesOutputSchema,
  NextTokenSchema,
  OrderEnumSchema,
  RepositoryIdSchema,
  RepositoryNameSchema,
  RepositoryNameIdPairSchema,
  RepositoryNameIdPairListSchema,
  SortByEnumSchema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413ListrepositoriesModel } from './model'

export const xAmzTargetCodecommit20150413Listrepositories = new Elysia()
  .model({
    InvalidContinuationTokenException: InvalidContinuationTokenExceptionSchema,
    InvalidOrderException: InvalidOrderExceptionSchema,
    InvalidSortByException: InvalidSortByExceptionSchema,
    ListRepositoriesInput: ListRepositoriesInputSchema,
    ListRepositoriesOutput: ListRepositoriesOutputSchema,
    NextToken: NextTokenSchema,
    OrderEnum: OrderEnumSchema,
    RepositoryId: RepositoryIdSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNameIdPair: RepositoryNameIdPairSchema,
    RepositoryNameIdPairList: RepositoryNameIdPairListSchema,
    SortByEnum: SortByEnumSchema,
  })
  .post('/#X-Amz-Target=CodeCommit_20150413.ListRepositories', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetCodecommit20150413ListrepositoriesModel.ListRepositoriesQuery,
    headers: XAmzTargetCodecommit20150413ListrepositoriesModel.ListRepositoriesHeaders,
    body: 'ListRepositoriesInput',
    response: {
      200: 'ListRepositoriesOutput',
      480: 'InvalidSortByException',
      481: 'InvalidOrderException',
      482: 'InvalidContinuationTokenException',
    },
    detail: {
      tags: [],
      description: 'Gets information about one or more repositories.',
      operationId: 'ListRepositories',
    },
  })
