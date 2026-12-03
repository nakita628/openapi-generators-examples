import { Elysia } from 'elysia'
import {
  AwsCredentialsSchema,
  AzureUserDelegationSASSchema,
  GcpOauthTokenSchema,
  GenerateTemporaryPathCredentialSchema,
  PathOperationSchema,
  TemporaryCredentialsSchema,
} from '../../components/schemas'
import { TemporaryPathCredentialsModel } from './model'

export const temporaryPathCredentials = new Elysia()
  .model({
    AwsCredentials: AwsCredentialsSchema,
    AzureUserDelegationSAS: AzureUserDelegationSASSchema,
    GcpOauthToken: GcpOauthTokenSchema,
    GenerateTemporaryPathCredential: GenerateTemporaryPathCredentialSchema,
    PathOperation: PathOperationSchema,
    TemporaryCredentials: TemporaryCredentialsSchema,
  })
  .post('/temporary-path-credentials', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GenerateTemporaryPathCredential',
    response: { 200: 'TemporaryCredentials' },
    detail: {
      tags: ['TemporaryCredentials'],
      summary: 'Generate temporary path credentials.',
      operationId: 'generateTemporaryPathCredentials',
    },
  })
