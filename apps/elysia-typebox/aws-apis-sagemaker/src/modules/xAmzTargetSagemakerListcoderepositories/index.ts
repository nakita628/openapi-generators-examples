import { Elysia } from 'elysia'
import {
  BranchSchema,
  CodeRepositoryArnSchema,
  CodeRepositoryNameContainsSchema,
  CodeRepositorySortBySchema,
  CodeRepositorySortOrderSchema,
  CodeRepositorySummarySchema,
  CodeRepositorySummaryListSchema,
  CreationTimeSchema,
  EntityNameSchema,
  GitConfigSchema,
  GitConfigUrlSchema,
  LastModifiedTimeSchema,
  ListCodeRepositoriesInputSchema,
  ListCodeRepositoriesOutputSchema,
  MaxResultsSchema,
  NextTokenSchema,
  SecretArnSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListcoderepositoriesModel } from './model'

export const xAmzTargetSagemakerListcoderepositories = new Elysia()
  .model({
    Branch: BranchSchema,
    CodeRepositoryArn: CodeRepositoryArnSchema,
    CodeRepositoryNameContains: CodeRepositoryNameContainsSchema,
    CodeRepositorySortBy: CodeRepositorySortBySchema,
    CodeRepositorySortOrder: CodeRepositorySortOrderSchema,
    CodeRepositorySummary: CodeRepositorySummarySchema,
    CodeRepositorySummaryList: CodeRepositorySummaryListSchema,
    CreationTime: CreationTimeSchema,
    EntityName: EntityNameSchema,
    GitConfig: GitConfigSchema,
    GitConfigUrl: GitConfigUrlSchema,
    LastModifiedTime: LastModifiedTimeSchema,
    ListCodeRepositoriesInput: ListCodeRepositoriesInputSchema,
    ListCodeRepositoriesOutput: ListCodeRepositoriesOutputSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    SecretArn: SecretArnSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListCodeRepositories', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListcoderepositoriesModel.ListCodeRepositoriesQuery,
    headers: XAmzTargetSagemakerListcoderepositoriesModel.ListCodeRepositoriesHeaders,
    body: 'ListCodeRepositoriesInput',
    response: { 200: 'ListCodeRepositoriesOutput' },
    detail: {
      tags: [],
      description: 'Gets a list of the Git repositories in your account.',
      operationId: 'ListCodeRepositories',
    },
  })
