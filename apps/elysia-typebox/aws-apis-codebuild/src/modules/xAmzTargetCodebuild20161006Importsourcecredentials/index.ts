import { Elysia } from 'elysia'
import {
  AccountLimitExceededExceptionSchema,
  AuthTypeSchema,
  ImportSourceCredentialsInputSchema,
  ImportSourceCredentialsOutputSchema,
  InvalidInputExceptionSchema,
  NonEmptyStringSchema,
  ResourceAlreadyExistsExceptionSchema,
  SensitiveNonEmptyStringSchema,
  ServerTypeSchema,
  WrapperBooleanSchema,
} from '../../components/schemas'
import { XAmzTargetCodebuild20161006ImportsourcecredentialsModel } from './model'

export const xAmzTargetCodebuild20161006Importsourcecredentials = new Elysia()
  .model({
    AccountLimitExceededException: AccountLimitExceededExceptionSchema,
    AuthType: AuthTypeSchema,
    ImportSourceCredentialsInput: ImportSourceCredentialsInputSchema,
    ImportSourceCredentialsOutput: ImportSourceCredentialsOutputSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    SensitiveNonEmptyString: SensitiveNonEmptyStringSchema,
    ServerType: ServerTypeSchema,
    WrapperBoolean: WrapperBooleanSchema,
  })
  .post('/#X-Amz-Target=CodeBuild_20161006.ImportSourceCredentials', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodebuild20161006ImportsourcecredentialsModel.ImportSourceCredentialsHeaders,
    body: 'ImportSourceCredentialsInput',
    response: {
      200: 'ImportSourceCredentialsOutput',
      480: 'InvalidInputException',
      481: 'AccountLimitExceededException',
      482: 'ResourceAlreadyExistsException',
    },
    detail: {
      tags: [],
      description:
        ' Imports the source repository credentials for an CodeBuild project that has its source code stored in a GitHub, GitHub Enterprise, or Bitbucket repository. ',
      operationId: 'ImportSourceCredentials',
    },
  })
