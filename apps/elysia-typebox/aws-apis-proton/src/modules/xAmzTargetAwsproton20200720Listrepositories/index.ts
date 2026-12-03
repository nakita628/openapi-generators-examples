import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  InternalServerExceptionSchema,
  ListRepositoriesInputSchema,
  ListRepositoriesOutputSchema,
  MaxPageResultsSchema,
  NextTokenSchema,
  RepositoryArnSchema,
  RepositoryNameSchema,
  RepositoryProviderSchema,
  RepositorySummarySchema,
  RepositorySummaryListSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720ListrepositoriesModel } from './model'

export const xAmzTargetAwsproton20200720Listrepositories = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListRepositoriesInput: ListRepositoriesInputSchema,
    ListRepositoriesOutput: ListRepositoriesOutputSchema,
    MaxPageResults: MaxPageResultsSchema,
    NextToken: NextTokenSchema,
    RepositoryArn: RepositoryArnSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryProvider: RepositoryProviderSchema,
    RepositorySummary: RepositorySummarySchema,
    RepositorySummaryList: RepositorySummaryListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.ListRepositories', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsproton20200720ListrepositoriesModel.ListRepositoriesQuery,
    headers: XAmzTargetAwsproton20200720ListrepositoriesModel.ListRepositoriesHeaders,
    body: 'ListRepositoriesInput',
    response: {
      200: 'ListRepositoriesOutput',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'ResourceNotFoundException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'List linked repositories with detail data.',
      operationId: 'ListRepositories',
    },
  })
