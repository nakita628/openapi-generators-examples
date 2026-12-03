import { Elysia, t } from 'elysia'
import {
  AuthenticationExecutionExportRepresentationSchema,
  AuthenticationExecutionInfoRepresentationSchema,
  AuthenticationExecutionRepresentationSchema,
  AuthenticationFlowRepresentationSchema,
  AuthenticatorConfigInfoRepresentationSchema,
  AuthenticatorConfigRepresentationSchema,
  ConfigPropertyRepresentationSchema,
  RequiredActionProviderRepresentationSchema,
} from '../../components/schemas'
import { AuthenticationModel } from './model'

export const authentication = new Elysia()
  .model({
    AuthenticationExecutionExportRepresentation: AuthenticationExecutionExportRepresentationSchema,
    AuthenticationExecutionInfoRepresentation: AuthenticationExecutionInfoRepresentationSchema,
    AuthenticationExecutionRepresentation: AuthenticationExecutionRepresentationSchema,
    AuthenticationFlowRepresentation: AuthenticationFlowRepresentationSchema,
    AuthenticatorConfigInfoRepresentation: AuthenticatorConfigInfoRepresentationSchema,
    AuthenticatorConfigRepresentation: AuthenticatorConfigRepresentationSchema,
    ConfigPropertyRepresentation: ConfigPropertyRepresentationSchema,
    RequiredActionProviderRepresentation: RequiredActionProviderRepresentationSchema,
  })
  .get('/:realm/authentication/authenticator-providers', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.getByRealmAuthenticationAuthenticatorProvidersParams,
    response: {
      '2XX': AuthenticationModel.getByRealmAuthenticationAuthenticatorProvidersResponse2XX,
    },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Get authenticator providers   Returns a list of authenticator providers.',
      operationId: 'getByRealmAuthenticationAuthenticatorProviders',
    },
  })
  .get('/:realm/authentication/client-authenticator-providers', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.getByRealmAuthenticationClientAuthenticatorProvidersParams,
    response: {
      '2XX': AuthenticationModel.getByRealmAuthenticationClientAuthenticatorProvidersResponse2XX,
    },
    detail: {
      tags: ['Authentication Management'],
      summary:
        'Get client authenticator providers   Returns a list of client authenticator providers.',
      operationId: 'getByRealmAuthenticationClientAuthenticatorProviders',
    },
  })
  .get('/:realm/authentication/config-description/:providerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.getByRealmAuthenticationConfigDescriptionByProviderIdParams,
    response: { '2XX': 'AuthenticatorConfigInfoRepresentation' },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Get authenticator provider’s configuration description',
      operationId: 'getByRealmAuthenticationConfigDescriptionByProviderId',
    },
  })
  .get('/:realm/authentication/config/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.getByRealmAuthenticationConfigByIdParams,
    response: { '2XX': 'AuthenticatorConfigRepresentation' },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Get authenticator configuration',
      operationId: 'getByRealmAuthenticationConfigById',
    },
  })
  .put('/:realm/authentication/config/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.putByRealmAuthenticationConfigByIdParams,
    body: 'AuthenticatorConfigRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Update authenticator configuration',
      operationId: 'putByRealmAuthenticationConfigById',
    },
  })
  .delete('/:realm/authentication/config/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.deleteByRealmAuthenticationConfigByIdParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Delete authenticator configuration',
      operationId: 'deleteByRealmAuthenticationConfigById',
    },
  })
  .post('/:realm/authentication/executions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.postByRealmAuthenticationExecutionsParams,
    body: 'AuthenticationExecutionRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Add new authentication execution',
      operationId: 'postByRealmAuthenticationExecutions',
    },
  })
  .get('/:realm/authentication/executions/:executionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.getByRealmAuthenticationExecutionsByExecutionIdParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Get Single Execution',
      operationId: 'getByRealmAuthenticationExecutionsByExecutionId',
    },
  })
  .delete('/:realm/authentication/executions/:executionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.deleteByRealmAuthenticationExecutionsByExecutionIdParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Delete execution',
      operationId: 'deleteByRealmAuthenticationExecutionsByExecutionId',
    },
  })
  .post('/:realm/authentication/executions/:executionId/config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.postByRealmAuthenticationExecutionsByExecutionIdConfigParams,
    body: 'AuthenticatorConfigRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Update execution with new configuration',
      operationId: 'postByRealmAuthenticationExecutionsByExecutionIdConfig',
    },
  })
  .post('/:realm/authentication/executions/:executionId/lower-priority', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.postByRealmAuthenticationExecutionsByExecutionIdLowerPriorityParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Lower execution’s priority',
      operationId: 'postByRealmAuthenticationExecutionsByExecutionIdLowerPriority',
    },
  })
  .post('/:realm/authentication/executions/:executionId/raise-priority', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.postByRealmAuthenticationExecutionsByExecutionIdRaisePriorityParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Raise execution’s priority',
      operationId: 'postByRealmAuthenticationExecutionsByExecutionIdRaisePriority',
    },
  })
  .get('/:realm/authentication/flows', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.getByRealmAuthenticationFlowsParams,
    response: { '2XX': AuthenticationModel.getByRealmAuthenticationFlowsResponse2XX },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Get authentication flows   Returns a list of authentication flows.',
      operationId: 'getByRealmAuthenticationFlows',
    },
  })
  .post('/:realm/authentication/flows', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.postByRealmAuthenticationFlowsParams,
    body: 'AuthenticationFlowRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Create a new authentication flow',
      operationId: 'postByRealmAuthenticationFlows',
    },
  })
  .post('/:realm/authentication/flows/:flowAlias/copy', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.postByRealmAuthenticationFlowsByFlowAliasCopyParams,
    body: AuthenticationModel.postByRealmAuthenticationFlowsByFlowAliasCopyBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary:
        "Copy existing authentication flow under a new name   The new name is given as 'newName' attribute of the passed JSON object",
      operationId: 'postByRealmAuthenticationFlowsByFlowAliasCopy',
    },
  })
  .get('/:realm/authentication/flows/:flowAlias/executions', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.getByRealmAuthenticationFlowsByFlowAliasExecutionsParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Get authentication executions for a flow',
      operationId: 'getByRealmAuthenticationFlowsByFlowAliasExecutions',
    },
  })
  .put('/:realm/authentication/flows/:flowAlias/executions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.putByRealmAuthenticationFlowsByFlowAliasExecutionsParams,
    body: 'AuthenticationExecutionInfoRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Update authentication executions of a flow',
      operationId: 'putByRealmAuthenticationFlowsByFlowAliasExecutions',
    },
  })
  .post('/:realm/authentication/flows/:flowAlias/executions/execution', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.postByRealmAuthenticationFlowsByFlowAliasExecutionsExecutionParams,
    body: AuthenticationModel.postByRealmAuthenticationFlowsByFlowAliasExecutionsExecutionBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Add new authentication execution to a flow',
      operationId: 'postByRealmAuthenticationFlowsByFlowAliasExecutionsExecution',
    },
  })
  .post('/:realm/authentication/flows/:flowAlias/executions/flow', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.postByRealmAuthenticationFlowsByFlowAliasExecutionsFlowParams,
    body: AuthenticationModel.postByRealmAuthenticationFlowsByFlowAliasExecutionsFlowBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Add new flow with new execution to existing flow',
      operationId: 'postByRealmAuthenticationFlowsByFlowAliasExecutionsFlow',
    },
  })
  .get('/:realm/authentication/flows/:flowAlias', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.getByRealmAuthenticationFlowsByFlowAliasParams,
    response: { '2XX': 'AuthenticationFlowRepresentation' },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Get authentication flow for id',
      operationId: 'getByRealmAuthenticationFlowsByFlowAlias',
    },
  })
  .put('/:realm/authentication/flows/:flowAlias', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.putByRealmAuthenticationFlowsByFlowAliasParams,
    body: 'AuthenticationFlowRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Update an authentication flow',
      operationId: 'putByRealmAuthenticationFlowsByFlowAlias',
    },
  })
  .delete('/:realm/authentication/flows/:flowAlias', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.deleteByRealmAuthenticationFlowsByFlowAliasParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Delete an authentication flow',
      operationId: 'deleteByRealmAuthenticationFlowsByFlowAlias',
    },
  })
  .get('/:realm/authentication/form-action-providers', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.getByRealmAuthenticationFormActionProvidersParams,
    response: { '2XX': AuthenticationModel.getByRealmAuthenticationFormActionProvidersResponse2XX },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Get form action providers   Returns a list of form action providers.',
      operationId: 'getByRealmAuthenticationFormActionProviders',
    },
  })
  .get('/:realm/authentication/form-providers', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.getByRealmAuthenticationFormProvidersParams,
    response: { '2XX': AuthenticationModel.getByRealmAuthenticationFormProvidersResponse2XX },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Get form providers   Returns a list of form providers.',
      operationId: 'getByRealmAuthenticationFormProviders',
    },
  })
  .get('/:realm/authentication/per-client-config-description', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.getByRealmAuthenticationPerClientConfigDescriptionParams,
    response: {
      '2XX': AuthenticationModel.getByRealmAuthenticationPerClientConfigDescriptionResponse2XX,
    },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Get configuration descriptions for all clients',
      operationId: 'getByRealmAuthenticationPerClientConfigDescription',
    },
  })
  .post('/:realm/authentication/register-required-action', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.postByRealmAuthenticationRegisterRequiredActionParams,
    body: AuthenticationModel.postByRealmAuthenticationRegisterRequiredActionBody,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Register a new required actions',
      operationId: 'postByRealmAuthenticationRegisterRequiredAction',
    },
  })
  .get('/:realm/authentication/required-actions', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.getByRealmAuthenticationRequiredActionsParams,
    response: { '2XX': AuthenticationModel.getByRealmAuthenticationRequiredActionsResponse2XX },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Get required actions   Returns a list of required actions.',
      operationId: 'getByRealmAuthenticationRequiredActions',
    },
  })
  .get('/:realm/authentication/required-actions/:alias', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.getByRealmAuthenticationRequiredActionsByAliasParams,
    response: { '2XX': 'RequiredActionProviderRepresentation' },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Get required action for alias',
      operationId: 'getByRealmAuthenticationRequiredActionsByAlias',
    },
  })
  .put('/:realm/authentication/required-actions/:alias', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.putByRealmAuthenticationRequiredActionsByAliasParams,
    body: 'RequiredActionProviderRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Update required action',
      operationId: 'putByRealmAuthenticationRequiredActionsByAlias',
    },
  })
  .delete('/:realm/authentication/required-actions/:alias', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.deleteByRealmAuthenticationRequiredActionsByAliasParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Delete required action',
      operationId: 'deleteByRealmAuthenticationRequiredActionsByAlias',
    },
  })
  .post('/:realm/authentication/required-actions/:alias/lower-priority', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.postByRealmAuthenticationRequiredActionsByAliasLowerPriorityParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Lower required action’s priority',
      operationId: 'postByRealmAuthenticationRequiredActionsByAliasLowerPriority',
    },
  })
  .post('/:realm/authentication/required-actions/:alias/raise-priority', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.postByRealmAuthenticationRequiredActionsByAliasRaisePriorityParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Authentication Management'],
      summary: 'Raise required action’s priority',
      operationId: 'postByRealmAuthenticationRequiredActionsByAliasRaisePriority',
    },
  })
  .get('/:realm/authentication/unregistered-required-actions', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthenticationModel.getByRealmAuthenticationUnregisteredRequiredActionsParams,
    response: {
      '2XX': AuthenticationModel.getByRealmAuthenticationUnregisteredRequiredActionsResponse2XX,
    },
    detail: {
      tags: ['Authentication Management'],
      summary:
        'Get unregistered required actions   Returns a list of unregistered required actions.',
      operationId: 'getByRealmAuthenticationUnregisteredRequiredActions',
    },
  })
