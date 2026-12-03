import { Elysia, t } from 'elysia'
import {
  InvalidRepositoryNameExceptionSchema,
  RepositoryDoesNotExistExceptionSchema,
  RepositoryNameSchema,
  RepositoryNameExistsExceptionSchema,
  RepositoryNameRequiredExceptionSchema,
  UpdateRepositoryNameInputSchema,
} from '../../components/schemas'
import { XAmzTargetCodecommit20150413UpdaterepositorynameModel } from './model'

export const xAmzTargetCodecommit20150413Updaterepositoryname = new Elysia()
  .model({
    InvalidRepositoryNameException: InvalidRepositoryNameExceptionSchema,
    RepositoryDoesNotExistException: RepositoryDoesNotExistExceptionSchema,
    RepositoryName: RepositoryNameSchema,
    RepositoryNameExistsException: RepositoryNameExistsExceptionSchema,
    RepositoryNameRequiredException: RepositoryNameRequiredExceptionSchema,
    UpdateRepositoryNameInput: UpdateRepositoryNameInputSchema,
  })
  .post('/#X-Amz-Target=CodeCommit_20150413.UpdateRepositoryName', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodecommit20150413UpdaterepositorynameModel.UpdateRepositoryNameHeaders,
    body: 'UpdateRepositoryNameInput',
    response: {
      200: t.Void(),
      480: 'RepositoryDoesNotExistException',
      481: 'RepositoryNameExistsException',
      482: 'RepositoryNameRequiredException',
      483: 'InvalidRepositoryNameException',
    },
    detail: {
      tags: [],
      description:
        'Renames a repository. The repository name must be unique across the calling AWS account. Repository names are limited to 100 alphanumeric, dash, and underscore characters, and cannot include certain characters. The suffix .git is prohibited. For more information about the limits on repository names, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/limits.html">Limits</a> in the AWS CodeCommit User Guide.',
      operationId: 'UpdateRepositoryName',
    },
  })
