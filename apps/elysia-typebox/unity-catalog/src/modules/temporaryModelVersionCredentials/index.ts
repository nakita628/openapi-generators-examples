import { Elysia } from 'elysia'
import {
  AwsCredentialsSchema,
  AzureUserDelegationSASSchema,
  GcpOauthTokenSchema,
  GenerateTemporaryModelVersionCredentialSchema,
  ModelVersionOperationSchema,
  TemporaryCredentialsSchema,
} from '../../components/schemas'
import { TemporaryModelVersionCredentialsModel } from './model'

export const temporaryModelVersionCredentials = new Elysia()
  .model({
    AwsCredentials: AwsCredentialsSchema,
    AzureUserDelegationSAS: AzureUserDelegationSASSchema,
    GcpOauthToken: GcpOauthTokenSchema,
    GenerateTemporaryModelVersionCredential: GenerateTemporaryModelVersionCredentialSchema,
    ModelVersionOperation: ModelVersionOperationSchema,
    TemporaryCredentials: TemporaryCredentialsSchema,
  })
  .post('/temporary-model-version-credentials', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GenerateTemporaryModelVersionCredential',
    response: { 200: 'TemporaryCredentials' },
    detail: {
      tags: ['TemporaryCredentials'],
      summary:
        'Generate temporary model version credentials. These credentials are used by clients to write and retrieve model artifacts from the model versions external storage location.',
      operationId: 'generateTemporaryModelVersionCredentials',
    },
  })
