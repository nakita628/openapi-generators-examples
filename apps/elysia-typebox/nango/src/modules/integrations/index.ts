import { Elysia } from 'elysia'
import {
  FunctionAvailabilitySchema,
  FunctionMetaSchema,
  IntegrationSchema,
  IntegrationCredentialsSchema,
  IntegrationCredentialsInputSchema,
  IntegrationCredentialsWithConfigSchema,
  IntegrationFullSchema,
  IntegrationNangoManagedCredentialsInputSchema,
  ListedNangoFunctionSchema,
  NangoActionFunctionSchema,
  NangoOnEventFunctionSchema,
  NangoSyncFunctionSchema,
  NangoToolFunctionSchema,
  RequiredScopesSchema,
  StdErrorSchema,
} from '../../components/schemas'
import { IntegrationsModel } from './model'

export const integrations = new Elysia()
  .model({
    FunctionAvailability: FunctionAvailabilitySchema,
    FunctionMeta: FunctionMetaSchema,
    Integration: IntegrationSchema,
    IntegrationCredentials: IntegrationCredentialsSchema,
    IntegrationCredentialsInput: IntegrationCredentialsInputSchema,
    IntegrationCredentialsWithConfig: IntegrationCredentialsWithConfigSchema,
    IntegrationFull: IntegrationFullSchema,
    IntegrationNangoManagedCredentialsInput: IntegrationNangoManagedCredentialsInputSchema,
    ListedNangoFunction: ListedNangoFunctionSchema,
    NangoActionFunction: NangoActionFunctionSchema,
    NangoOnEventFunction: NangoOnEventFunctionSchema,
    NangoSyncFunction: NangoSyncFunctionSchema,
    NangoToolFunction: NangoToolFunctionSchema,
    RequiredScopes: RequiredScopesSchema,
    StdError: StdErrorSchema,
  })
  .get('/integrations', () => { throw new Error('Not implemented') }, {
    response: {
      200: IntegrationsModel.getIntegrationsResponse200,
      400: 'StdError',
      401: 'StdError',
      404: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'List integrations',
      description: 'Returns a list of integrations',
      operationId: 'getIntegrations',
    },
  })
  .post('/integrations', ({ body }) => { throw new Error('Not implemented') }, {
    body: IntegrationsModel.postIntegrationsBody,
    response: {
      200: IntegrationsModel.postIntegrationsResponse200,
      400: 'StdError',
      401: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'Create an integration',
      description: 'Create an integration',
      operationId: 'postIntegrations',
    },
  })
  .post('/integrations/quickstart', ({ body }) => { throw new Error('Not implemented') }, {
    body: IntegrationsModel.postIntegrationsQuickstartBody,
    response: {
      200: IntegrationsModel.postIntegrationsQuickstartResponse200,
      400: 'StdError',
      401: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'Create a quickstart integration',
      description:
        'Deprecated: use `POST /integrations` with `credentials: { "type": "NANGO_MANAGED" }` instead. Creates an integration that uses a Nango-managed OAuth app for providers that require a developer app. Returns a 400 error if no Nango-managed app is configured for the provider.\n',
      operationId: 'postIntegrationsQuickstart',
    },
  })
  .get('/integrations/:uniqueKey', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IntegrationsModel.getIntegrationsByUniqueKeyParams,
    query: IntegrationsModel.getIntegrationsByUniqueKeyQuery,
    response: {
      200: IntegrationsModel.getIntegrationsByUniqueKeyResponse200,
      400: 'StdError',
      401: 'StdError',
      404: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'Get an integration',
      description: 'Returns a specific integration',
      operationId: 'getIntegrationsByUniqueKey',
    },
  })
  .delete('/integrations/:uniqueKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: IntegrationsModel.deleteIntegrationsByUniqueKeyParams,
    response: {
      200: IntegrationsModel.deleteIntegrationsByUniqueKeyResponse200,
      400: 'StdError',
      401: 'StdError',
      404: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'Delete an integration',
      description: 'Deletes a specific integration.',
      operationId: 'deleteIntegrationsByUniqueKey',
    },
  })
  .patch('/integrations/:uniqueKey', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IntegrationsModel.patchIntegrationsByUniqueKeyParams,
    body: IntegrationsModel.patchIntegrationsByUniqueKeyBody,
    response: {
      200: IntegrationsModel.patchIntegrationsByUniqueKeyResponse200,
      400: 'StdError',
      401: 'StdError',
      404: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'Edit an integration',
      description: 'Edit an integration',
      operationId: 'patchIntegrationsByUniqueKey',
    },
  })
  .get('/integrations/:uniqueKey/functions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IntegrationsModel.getIntegrationsByUniqueKeyFunctionsParams,
    query: IntegrationsModel.getIntegrationsByUniqueKeyFunctionsQuery,
    response: {
      200: IntegrationsModel.getIntegrationsByUniqueKeyFunctionsResponse200,
      400: 'StdError',
      401: 'StdError',
      403: 'StdError',
      404: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'List functions',
      description:
        'Returns the functions available to an integration, including Nango catalog tools when available. Requires an API key with the `environment:functions:list` scope.',
      operationId: 'getIntegrationsByUniqueKeyFunctions',
    },
  })
  .get('/integrations/:uniqueKey/functions/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IntegrationsModel.getIntegrationsByUniqueKeyFunctionsByNameParams,
    query: IntegrationsModel.getIntegrationsByUniqueKeyFunctionsByNameQuery,
    response: {
      200: IntegrationsModel.getIntegrationsByUniqueKeyFunctionsByNameResponse200,
      400: 'StdError',
      401: 'StdError',
      403: 'StdError',
      404: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'Get a function',
      description:
        'Returns a single function available to an integration, including HTTP-triggered tools and Nango catalog tools. Use the type filter to select a function type. Requires an API key with the `environment:functions:read` scope.',
      operationId: 'getIntegrationsByUniqueKeyFunctionsByName',
    },
  })
  .delete('/integrations/:uniqueKey/functions/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IntegrationsModel.deleteIntegrationsByUniqueKeyFunctionsByNameParams,
    query: IntegrationsModel.deleteIntegrationsByUniqueKeyFunctionsByNameQuery,
    response: {
      200: IntegrationsModel.deleteIntegrationsByUniqueKeyFunctionsByNameResponse200,
      400: IntegrationsModel.deleteIntegrationsByUniqueKeyFunctionsByNameResponse400,
      401: 'StdError',
      403: 'StdError',
      404: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'Delete a function',
      description:
        'Deletes a deployed function and enqueues its async teardown. Supports standalone native functions, tools, syncs, and deprecated actions. Functions managed by `nango deploy` (repo source) and catalog functions cannot be deleted through this endpoint. Requires an API key with the `environment:functions:delete` scope.',
      operationId: 'deleteIntegrationsByUniqueKeyFunctionsByName',
    },
  })
  .get('/integrations/:uniqueKey/functions/:name/code', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IntegrationsModel.getIntegrationsByUniqueKeyFunctionsByNameCodeParams,
    query: IntegrationsModel.getIntegrationsByUniqueKeyFunctionsByNameCodeQuery,
    response: {
      200: IntegrationsModel.getIntegrationsByUniqueKeyFunctionsByNameCodeResponse200,
      400: 'StdError',
      401: 'StdError',
      403: 'StdError',
      404: 'StdError',
    },
    detail: {
      tags: [],
      summary: "Get a function's source code",
      description:
        'Returns the TypeScript source code of a function for a given integration. Requires an API key with the `environment:functions:read` scope.',
      operationId: 'getIntegrationsByUniqueKeyFunctionsByNameCode',
    },
  })
