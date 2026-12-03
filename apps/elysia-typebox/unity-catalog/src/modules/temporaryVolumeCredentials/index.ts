import { Elysia } from 'elysia'
import {
  AwsCredentialsSchema,
  AzureUserDelegationSASSchema,
  GcpOauthTokenSchema,
  GenerateTemporaryVolumeCredentialSchema,
  TemporaryCredentialsSchema,
  VolumeOperationSchema,
} from '../../components/schemas'
import { TemporaryVolumeCredentialsModel } from './model'

export const temporaryVolumeCredentials = new Elysia()
  .model({
    AwsCredentials: AwsCredentialsSchema,
    AzureUserDelegationSAS: AzureUserDelegationSASSchema,
    GcpOauthToken: GcpOauthTokenSchema,
    GenerateTemporaryVolumeCredential: GenerateTemporaryVolumeCredentialSchema,
    TemporaryCredentials: TemporaryCredentialsSchema,
    VolumeOperation: VolumeOperationSchema,
  })
  .post('/temporary-volume-credentials', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GenerateTemporaryVolumeCredential',
    response: { 200: 'TemporaryCredentials' },
    detail: {
      tags: ['TemporaryCredentials'],
      summary: 'Generate temporary volume credentials.',
      operationId: 'generateTemporaryVolumeCredentials',
    },
  })
