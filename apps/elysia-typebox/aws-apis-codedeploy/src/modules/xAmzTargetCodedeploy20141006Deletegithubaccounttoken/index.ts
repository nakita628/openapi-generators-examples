import { Elysia } from 'elysia'
import {
  DeleteGitHubAccountTokenInputSchema,
  DeleteGitHubAccountTokenOutputSchema,
  GitHubAccountTokenDoesNotExistExceptionSchema,
  GitHubAccountTokenNameSchema,
  GitHubAccountTokenNameRequiredExceptionSchema,
  InvalidGitHubAccountTokenNameExceptionSchema,
  OperationNotSupportedExceptionSchema,
  ResourceValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodedeploy20141006DeletegithubaccounttokenModel } from './model'

export const xAmzTargetCodedeploy20141006Deletegithubaccounttoken = new Elysia()
  .model({
    DeleteGitHubAccountTokenInput: DeleteGitHubAccountTokenInputSchema,
    DeleteGitHubAccountTokenOutput: DeleteGitHubAccountTokenOutputSchema,
    GitHubAccountTokenDoesNotExistException: GitHubAccountTokenDoesNotExistExceptionSchema,
    GitHubAccountTokenName: GitHubAccountTokenNameSchema,
    GitHubAccountTokenNameRequiredException: GitHubAccountTokenNameRequiredExceptionSchema,
    InvalidGitHubAccountTokenNameException: InvalidGitHubAccountTokenNameExceptionSchema,
    OperationNotSupportedException: OperationNotSupportedExceptionSchema,
    ResourceValidationException: ResourceValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeDeploy_20141006.DeleteGitHubAccountToken', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetCodedeploy20141006DeletegithubaccounttokenModel.DeleteGitHubAccountTokenHeaders,
    body: 'DeleteGitHubAccountTokenInput',
    response: {
      200: 'DeleteGitHubAccountTokenOutput',
      480: 'GitHubAccountTokenNameRequiredException',
      481: 'GitHubAccountTokenDoesNotExistException',
      482: 'InvalidGitHubAccountTokenNameException',
      483: 'ResourceValidationException',
      484: 'OperationNotSupportedException',
    },
    detail: {
      tags: [],
      description: 'Deletes a GitHub account connection.',
      operationId: 'DeleteGitHubAccountToken',
    },
  })
