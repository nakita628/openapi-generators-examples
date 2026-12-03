import { Elysia, t } from 'elysia'
import {
  AccountMembershipSchema,
  AccountSetupSchema,
  AccountTypeSchema,
  AccountUpdateSetupSchema,
  AccountUsageCapabilitySchema,
  AiGatewayTokenSchema,
  AuditLogSchema,
  EnvVarSchema,
  EnvVarUserSchema,
  EnvVarValueSchema,
  ErrorSchema,
} from '../../components/schemas'
import { AccountsModel } from './model'

export const accounts = new Elysia()
  .model({
    AccountMembership: AccountMembershipSchema,
    AccountSetup: AccountSetupSchema,
    AccountType: AccountTypeSchema,
    AccountUpdateSetup: AccountUpdateSetupSchema,
    AccountUsageCapability: AccountUsageCapabilitySchema,
    AiGatewayToken: AiGatewayTokenSchema,
    AuditLog: AuditLogSchema,
    EnvVar: EnvVarSchema,
    EnvVarUser: EnvVarUserSchema,
    EnvVarValue: EnvVarValueSchema,
    Error: ErrorSchema,
  })
  .get('/accounts/:account_id/env', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getEnvVarsParams,
    query: AccountsModel.getEnvVarsQuery,
    response: { 200: AccountsModel.getEnvVarsResponse200, default: 'Error' },
    detail: {
      tags: ['environmentVariables'],
      summary: 'List environment variables for a team or site',
      description:
        'Returns all environment variables for an account or site. An account corresponds to a team in the Netlify UI.',
      operationId: 'getEnvVars',
    },
  })
  .post('/accounts/:account_id/env', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.createEnvVarsParams,
    query: AccountsModel.createEnvVarsQuery,
    body: AccountsModel.createEnvVarsBody,
    response: { 201: AccountsModel.createEnvVarsResponse201, default: 'Error' },
    detail: {
      tags: ['environmentVariables'],
      summary: 'Create environment variables',
      description:
        'Creates new environment variables. Granular scopes are available on Pro plans and above.',
      operationId: 'createEnvVars',
    },
  })
  .get('/accounts/:account_id/env/:key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getEnvVarParams,
    query: AccountsModel.getEnvVarQuery,
    response: { 200: 'EnvVar', default: 'Error' },
    detail: {
      tags: ['environmentVariables'],
      summary: 'Get an environment variable',
      description: 'Returns an individual environment variable.',
      operationId: 'getEnvVar',
    },
  })
  .put('/accounts/:account_id/env/:key', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.updateEnvVarParams,
    query: AccountsModel.updateEnvVarQuery,
    body: AccountsModel.updateEnvVarBody,
    response: { 200: 'EnvVar', default: 'Error' },
    detail: {
      tags: ['environmentVariables'],
      summary: 'Update an environment variable',
      description:
        'Updates an existing environment variable and all of its values. Existing values will be replaced by values provided.',
      operationId: 'updateEnvVar',
    },
  })
  .delete('/accounts/:account_id/env/:key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.deleteEnvVarParams,
    query: AccountsModel.deleteEnvVarQuery,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['environmentVariables'],
      summary: 'Delete an environment variable',
      description: 'Deletes an environment variable',
      operationId: 'deleteEnvVar',
    },
  })
  .patch('/accounts/:account_id/env/:key', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.setEnvVarValueParams,
    query: AccountsModel.setEnvVarValueQuery,
    body: AccountsModel.setEnvVarValueBody,
    response: { 201: 'EnvVar', default: 'Error' },
    detail: {
      tags: ['environmentVariables'],
      summary: 'Set a value on an environment variable',
      description: 'Updates or creates a new value for an existing environment variable.',
      operationId: 'setEnvVarValue',
    },
  })
  .delete('/accounts/:account_id/env/:key/value/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.deleteEnvVarValueParams,
    query: AccountsModel.deleteEnvVarValueQuery,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['environmentVariables'],
      summary: 'Delete an environment variable value',
      description: 'Deletes a specific environment variable value.',
      operationId: 'deleteEnvVarValue',
    },
  })
  .get('/accounts/types', () => { throw new Error('Not implemented') }, {
    response: { 200: AccountsModel.listAccountTypesForUserResponse200, default: 'Error' },
    detail: {
      tags: ['accountType'],
      summary: 'List plans available for new teams',
      operationId: 'listAccountTypesForUser',
    },
  })
  .get('/accounts', () => { throw new Error('Not implemented') }, {
    response: { 200: AccountsModel.listAccountsForUserResponse200, default: 'Error' },
    detail: {
      tags: ['accountMembership'],
      summary: "List the current user's teams",
      operationId: 'listAccountsForUser',
    },
  })
  .post('/accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountSetup',
    response: { 201: 'AccountMembership', default: 'Error' },
    detail: { tags: ['accountMembership'], summary: 'Create a team', operationId: 'createAccount' },
  })
  .get('/accounts/:account_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountParams,
    response: { 200: 'AccountMembership', default: 'Error' },
    detail: { tags: ['accountMembership'], summary: 'Get a team', operationId: 'getAccount' },
  })
  .put('/accounts/:account_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.updateAccountParams,
    body: 'AccountUpdateSetup',
    response: { 200: 'AccountMembership', default: 'Error' },
    detail: { tags: ['accountMembership'], summary: 'Update a team', operationId: 'updateAccount' },
  })
  .delete('/accounts/:account_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.cancelAccountParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: { tags: ['accountMembership'], summary: 'Cancel a team', operationId: 'cancelAccount' },
  })
  .get('/accounts/:account_id/audit', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.listAccountAuditEventsParams,
    query: AccountsModel.listAccountAuditEventsQuery,
    response: { 200: AccountsModel.listAccountAuditEventsResponse200, default: 'Error' },
    detail: {
      tags: ['auditLog'],
      summary: "List a team's audit log events",
      operationId: 'listAccountAuditEvents',
    },
  })
  .get('/accounts/:account_id/ai-gateway/token', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountAIGatewayTokenParams,
    response: { 200: 'AiGatewayToken', 404: t.Void(), default: 'Error' },
    detail: {
      tags: ['aiGateway'],
      summary: "Get a team's AI Gateway token",
      description: 'Returns an AI Gateway token scoped to an account',
      operationId: 'getAccountAIGatewayToken',
    },
  })
