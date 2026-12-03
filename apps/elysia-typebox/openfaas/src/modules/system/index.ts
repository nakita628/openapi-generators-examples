import { Elysia, t } from 'elysia'
import {
  DeleteFunctionRequestSchema,
  FunctionDeploymentSchema,
  FunctionResourcesSchema,
  FunctionStatusSchema,
  FunctionUsageSchema,
  GatewayInfoSchema,
  ListNamespaceResponseSchema,
  PrometheusAlertSchema,
  PrometheusInnerAlertSchema,
  PrometheusInnerAlertLabelSchema,
  ProviderInfoSchema,
  ScaleServiceRequestSchema,
  SecretSchema,
  SecretDescriptionSchema,
  SecretValuesSchema,
  VersionInfoSchema,
} from '../../components/schemas'
import { SystemModel } from './model'

export const system = new Elysia()
  .model({
    DeleteFunctionRequest: DeleteFunctionRequestSchema,
    FunctionDeployment: FunctionDeploymentSchema,
    FunctionResources: FunctionResourcesSchema,
    FunctionStatus: FunctionStatusSchema,
    FunctionUsage: FunctionUsageSchema,
    GatewayInfo: GatewayInfoSchema,
    ListNamespaceResponse: ListNamespaceResponseSchema,
    PrometheusAlert: PrometheusAlertSchema,
    PrometheusInnerAlert: PrometheusInnerAlertSchema,
    PrometheusInnerAlertLabel: PrometheusInnerAlertLabelSchema,
    ProviderInfo: ProviderInfoSchema,
    ScaleServiceRequest: ScaleServiceRequestSchema,
    Secret: SecretSchema,
    SecretDescription: SecretDescriptionSchema,
    SecretValues: SecretValuesSchema,
    VersionInfo: VersionInfoSchema,
  })
  .get('/system/info', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GatewayInfo', 500: t.Void() },
    detail: {
      tags: ['system'],
      summary: 'Get info such as provider version number and provider orchestrator',
      description: 'Get system provider information',
      operationId: 'GetSystemInfo',
    },
  })
  .post('/system/alert', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PrometheusAlert',
    response: { 200: t.Void(), 500: t.Void() },
    detail: {
      tags: ['internal'],
      summary:
        'Event-sink for AlertManager, for auto-scaling\n\nInternal use for AlertManager, requires valid AlertManager alert\nJSON\n',
      description: 'Scale a function based on an alert',
      operationId: 'ScaleAlert',
    },
  })
  .get('/system/functions', () => { throw new Error('Not implemented') }, {
    response: { 200: SystemModel.GetFunctionsResponse200 },
    detail: {
      tags: ['system'],
      summary: 'Get a list of deployed functions with: stats and image digest',
      description: 'Get a list of deployed functions',
      operationId: 'GetFunctions',
    },
  })
  .put('/system/functions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FunctionDeployment',
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['system'],
      summary: 'Update a function.',
      description: 'update a function spec',
      operationId: 'UpdateFunction',
    },
  })
  .post('/system/functions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FunctionDeployment',
    response: { 202: t.Void(), 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['system'],
      summary: 'Deploy a new function.',
      description: 'Deploy a new function.',
      operationId: 'DeployFunction',
    },
  })
  .delete('/system/functions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeleteFunctionRequest',
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['system'],
      summary: 'Remove a deployed function.',
      description: 'Remove a deployed function.',
      operationId: 'DeleteFunction',
    },
  })
  .post('/system/scale-function/:functionName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SystemModel.ScaleFunctionParams,
    body: 'ScaleServiceRequest',
    response: { 200: t.Void(), 202: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['system'],
      summary: 'Scale a function to a specific replica count',
      description: 'Scale a function',
      operationId: 'ScaleFunction',
    },
  })
  .get('/system/function/:functionName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SystemModel.GetFunctionStatusParams,
    query: SystemModel.GetFunctionStatusQuery,
    response: { 200: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['system'],
      description: 'Get the status of a function by name',
      operationId: 'GetFunctionStatus',
    },
  })
  .get('/system/secrets', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SecretDescription' },
    detail: {
      tags: ['system'],
      summary: 'Get a list of secret names and metadata from the provider',
      description: 'Get a list of secret names and metadata from the provider',
      operationId: 'ListSecrets',
    },
  })
  .put('/system/secrets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Secret',
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: {
      tags: ['system'],
      summary: 'Update a secret, the value is replaced.',
      description: 'Update a secret.',
      operationId: 'UpdateSecret',
    },
  })
  .post('/system/secrets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Secret',
    response: { 201: t.Void(), 400: t.Void(), 500: t.Void() },
    detail: { tags: ['system'], description: 'Create a new secret.', operationId: 'CreateSecret' },
  })
  .delete('/system/secrets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SecretDescription',
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: { tags: ['system'], description: 'Remove a secret.', operationId: 'DeleteSecret' },
  })
  .get('/system/logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: SystemModel.GetFunctionLogsQuery,
    response: { 200: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['system'],
      description: 'Get a stream of the logs for a specific function',
      operationId: 'GetFunctionLogs',
    },
  })
  .get('/system/namespaces', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListNamespaceResponse', 500: t.Void() },
    detail: {
      tags: ['system'],
      description: 'Get a list of namespaces',
      operationId: 'ListNamespaces',
    },
  })
