import { Elysia } from 'elysia'
import {
  DeleteSourceCredentialsInputSchema,
  DeleteSourceCredentialsOutputSchema,
  InvalidInputExceptionSchema,
  NonEmptyStringSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodebuild20161006DeletesourcecredentialsModel } from './model'

export const xAmzTargetCodebuild20161006Deletesourcecredentials = new Elysia()
  .model({
    DeleteSourceCredentialsInput: DeleteSourceCredentialsInputSchema,
    DeleteSourceCredentialsOutput: DeleteSourceCredentialsOutputSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeBuild_20161006.DeleteSourceCredentials', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodebuild20161006DeletesourcecredentialsModel.DeleteSourceCredentialsHeaders,
    body: 'DeleteSourceCredentialsInput',
    response: {
      200: 'DeleteSourceCredentialsOutput',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: ' Deletes a set of GitHub, GitHub Enterprise, or Bitbucket source credentials. ',
      operationId: 'DeleteSourceCredentials',
    },
  })
