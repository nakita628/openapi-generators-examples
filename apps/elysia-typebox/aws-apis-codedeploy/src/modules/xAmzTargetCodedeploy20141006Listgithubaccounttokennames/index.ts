import { Elysia } from 'elysia'
import {
  GitHubAccountTokenNameSchema,
  GitHubAccountTokenNameListSchema,
  InvalidNextTokenExceptionSchema,
  ListGitHubAccountTokenNamesInputSchema,
  ListGitHubAccountTokenNamesOutputSchema,
  NextTokenSchema,
  OperationNotSupportedExceptionSchema,
  ResourceValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodedeploy20141006ListgithubaccounttokennamesModel } from './model'

export const xAmzTargetCodedeploy20141006Listgithubaccounttokennames = new Elysia()
  .model({
    GitHubAccountTokenName: GitHubAccountTokenNameSchema,
    GitHubAccountTokenNameList: GitHubAccountTokenNameListSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListGitHubAccountTokenNamesInput: ListGitHubAccountTokenNamesInputSchema,
    ListGitHubAccountTokenNamesOutput: ListGitHubAccountTokenNamesOutputSchema,
    NextToken: NextTokenSchema,
    OperationNotSupportedException: OperationNotSupportedExceptionSchema,
    ResourceValidationException: ResourceValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=CodeDeploy_20141006.ListGitHubAccountTokenNames',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetCodedeploy20141006ListgithubaccounttokennamesModel.ListGitHubAccountTokenNamesHeaders,
      body: 'ListGitHubAccountTokenNamesInput',
      response: {
        200: 'ListGitHubAccountTokenNamesOutput',
        480: 'InvalidNextTokenException',
        481: 'ResourceValidationException',
        482: 'OperationNotSupportedException',
      },
      detail: {
        tags: [],
        description: 'Lists the names of stored connections to GitHub accounts.',
        operationId: 'ListGitHubAccountTokenNames',
      },
    },
  )
