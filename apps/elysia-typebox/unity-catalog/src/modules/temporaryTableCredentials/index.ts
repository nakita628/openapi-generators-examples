import { Elysia } from 'elysia'
import {
  AwsCredentialsSchema,
  AzureUserDelegationSASSchema,
  GcpOauthTokenSchema,
  GenerateTemporaryTableCredentialSchema,
  TableOperationSchema,
  TemporaryCredentialsSchema,
} from '../../components/schemas'
import { TemporaryTableCredentialsModel } from './model'

export const temporaryTableCredentials = new Elysia()
  .model({
    AwsCredentials: AwsCredentialsSchema,
    AzureUserDelegationSAS: AzureUserDelegationSASSchema,
    GcpOauthToken: GcpOauthTokenSchema,
    GenerateTemporaryTableCredential: GenerateTemporaryTableCredentialSchema,
    TableOperation: TableOperationSchema,
    TemporaryCredentials: TemporaryCredentialsSchema,
  })
  .post('/temporary-table-credentials', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GenerateTemporaryTableCredential',
    response: { 200: 'TemporaryCredentials' },
    detail: {
      tags: ['TemporaryCredentials'],
      summary: 'Generate temporary table credentials.',
      operationId: 'generateTemporaryTableCredentials',
    },
  })
