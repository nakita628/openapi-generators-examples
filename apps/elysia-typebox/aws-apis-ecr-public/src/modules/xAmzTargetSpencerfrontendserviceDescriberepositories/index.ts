import { Elysia } from 'elysia'
import {
  ArnSchema,
  CreationTimestampSchema,
  DescribeRepositoriesRequestSchema,
  DescribeRepositoriesResponseSchema,
  InvalidParameterExceptionSchema,
  MaxResultsSchema,
  NextTokenSchema,
  RegistryIdSchema,
  RepositorySchema,
  RepositoryListSchema,
  RepositoryNameSchema,
  RepositoryNameListSchema,
  RepositoryNotFoundExceptionSchema,
  ServerExceptionSchema,
  UnsupportedCommandExceptionSchema,
  UrlSchema,
} from '../../components/schemas'
import { XAmzTargetSpencerfrontendserviceDescriberepositoriesModel } from './model'

export const xAmzTargetSpencerfrontendserviceDescriberepositories = new Elysia()
  .model({
    Arn: ArnSchema,
    CreationTimestamp: CreationTimestampSchema,
    DescribeRepositoriesRequest: DescribeRepositoriesRequestSchema,
    DescribeRepositoriesResponse: DescribeRepositoriesResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    RegistryId: RegistryIdSchema,
    Repository: RepositorySchema,
    RepositoryList: RepositoryListSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNameList: RepositoryNameListSchema,
    RepositoryNotFoundException: RepositoryNotFoundExceptionSchema,
    ServerException: ServerExceptionSchema,
    UnsupportedCommandException: UnsupportedCommandExceptionSchema,
    Url: UrlSchema,
  })
  .post(
    '/#X-Amz-Target=SpencerFrontendService.DescribeRepositories',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetSpencerfrontendserviceDescriberepositoriesModel.DescribeRepositoriesQuery,
      headers:
        XAmzTargetSpencerfrontendserviceDescriberepositoriesModel.DescribeRepositoriesHeaders,
      body: 'DescribeRepositoriesRequest',
      response: {
        200: 'DescribeRepositoriesResponse',
        480: 'ServerException',
        481: 'InvalidParameterException',
        482: 'RepositoryNotFoundException',
        483: 'UnsupportedCommandException',
      },
      detail: {
        tags: [],
        description: 'Describes repositories that are in a public registry.',
        operationId: 'DescribeRepositories',
      },
    },
  )
