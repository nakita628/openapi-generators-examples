import { Elysia } from 'elysia'
import {
  AuthTypeSchema,
  InvalidInputExceptionSchema,
  ListSourceCredentialsInputSchema,
  ListSourceCredentialsOutputSchema,
  NonEmptyStringSchema,
  ServerTypeSchema,
  SourceCredentialsInfoSchema,
  SourceCredentialsInfosSchema,
} from '../../components/schemas'
import { XAmzTargetCodebuild20161006ListsourcecredentialsModel } from './model'

export const xAmzTargetCodebuild20161006Listsourcecredentials = new Elysia()
  .model({
    AuthType: AuthTypeSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListSourceCredentialsInput: ListSourceCredentialsInputSchema,
    ListSourceCredentialsOutput: ListSourceCredentialsOutputSchema,
    NonEmptyString: NonEmptyStringSchema,
    ServerType: ServerTypeSchema,
    SourceCredentialsInfo: SourceCredentialsInfoSchema,
    SourceCredentialsInfos: SourceCredentialsInfosSchema,
  })
  .post('/#X-Amz-Target=CodeBuild_20161006.ListSourceCredentials', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodebuild20161006ListsourcecredentialsModel.ListSourceCredentialsHeaders,
    body: 'ListSourceCredentialsInput',
    response: { 200: 'ListSourceCredentialsOutput', 480: 'InvalidInputException' },
    detail: {
      tags: [],
      description: ' Returns a list of <code>SourceCredentialsInfo</code> objects. ',
      operationId: 'ListSourceCredentials',
    },
  })
