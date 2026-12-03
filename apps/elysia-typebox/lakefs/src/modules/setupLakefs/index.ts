import { Elysia, t } from 'elysia'
import {
  AccessKeyCredentialsSchema,
  CredentialsWithSecretSchema,
  ErrorSchema,
  LoginConfigSchema,
  SetupSchema,
  SetupStateSchema,
} from '../../components/schemas'
import { SetupLakefsModel } from './model'

export const setupLakefs = new Elysia()
  .model({
    AccessKeyCredentials: AccessKeyCredentialsSchema,
    CredentialsWithSecret: CredentialsWithSecretSchema,
    Error: ErrorSchema,
    LoginConfig: LoginConfigSchema,
    Setup: SetupSchema,
    SetupState: SetupStateSchema,
  })
  .get('/setup_lakefs', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SetupState', 429: t.Void(), default: 'Error' },
    detail: {
      tags: ['internal'],
      summary: 'check if the lakeFS installation is already set up',
      operationId: 'getSetupState',
    },
  })
  .post('/setup_lakefs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Setup',
    response: {
      200: 'CredentialsWithSecret',
      400: 'Error',
      409: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['internal'],
      summary: 'setup lakeFS and create a first user',
      operationId: 'setup',
    },
  })
