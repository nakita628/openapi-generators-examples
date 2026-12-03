import { Elysia } from 'elysia'
import {
  CardinalitySchema,
  EmptySchema,
  EndConditionSchema,
  ListConfigsResponseSchema,
  ListVariablesResponseSchema,
  ListWaitersResponseSchema,
  OperationSchema,
  RuntimeConfigSchema,
  StatusSchema,
  VariableSchema,
  WaiterSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    Cardinality: CardinalitySchema,
    Empty: EmptySchema,
    EndCondition: EndConditionSchema,
    ListConfigsResponse: ListConfigsResponseSchema,
    ListVariablesResponse: ListVariablesResponseSchema,
    ListWaitersResponse: ListWaitersResponseSchema,
    Operation: OperationSchema,
    RuntimeConfig: RuntimeConfigSchema,
    Status: StatusSchema,
    Variable: VariableSchema,
    Waiter: WaiterSchema,
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.runtimeconfigProjectsConfigsWaitersGetParams,
    query: V1beta1Model.runtimeconfigProjectsConfigsWaitersGetQuery,
    response: { 200: 'Waiter' },
    detail: {
      tags: ['projects'],
      description: 'Gets information about a single waiter.',
      operationId: 'runtimeconfig.projects.configs.waiters.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudruntimeconfig'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudruntimeconfig'],
        },
      ],
    },
  })
  .put('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.runtimeconfigProjectsConfigsVariablesUpdateParams,
    query: V1beta1Model.runtimeconfigProjectsConfigsVariablesUpdateQuery,
    body: 'Variable',
    response: { 200: 'Variable' },
    detail: {
      tags: ['projects'],
      description: 'Updates an existing variable with a new value.',
      operationId: 'runtimeconfig.projects.configs.variables.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudruntimeconfig'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudruntimeconfig'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.runtimeconfigProjectsConfigsWaitersDeleteParams,
    query: V1beta1Model.runtimeconfigProjectsConfigsWaitersDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes the waiter with the specified name.',
      operationId: 'runtimeconfig.projects.configs.waiters.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudruntimeconfig'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudruntimeconfig'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/configs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.runtimeconfigProjectsConfigsListParams,
    query: V1beta1Model.runtimeconfigProjectsConfigsListQuery,
    response: { 200: 'ListConfigsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all the RuntimeConfig resources within project.',
      operationId: 'runtimeconfig.projects.configs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudruntimeconfig'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudruntimeconfig'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/configs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.runtimeconfigProjectsConfigsCreateParams,
    query: V1beta1Model.runtimeconfigProjectsConfigsCreateQuery,
    body: 'RuntimeConfig',
    response: { 200: 'RuntimeConfig' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a new RuntimeConfig resource. The configuration name must be unique within project.',
      operationId: 'runtimeconfig.projects.configs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudruntimeconfig'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudruntimeconfig'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/variables', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.runtimeconfigProjectsConfigsVariablesListParams,
    query: V1beta1Model.runtimeconfigProjectsConfigsVariablesListQuery,
    response: { 200: 'ListVariablesResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists variables within given a configuration, matching any provided filters. This only lists variable names, not the values, unless `return_values` is true, in which case only variables that user has IAM permission to GetVariable will be returned.',
      operationId: 'runtimeconfig.projects.configs.variables.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudruntimeconfig'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudruntimeconfig'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/variables', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.runtimeconfigProjectsConfigsVariablesCreateParams,
    query: V1beta1Model.runtimeconfigProjectsConfigsVariablesCreateQuery,
    body: 'Variable',
    response: { 200: 'Variable' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a variable within the given configuration. You cannot create a variable with a name that is a prefix of an existing variable name, or a name that has an existing variable name as a prefix. To learn more about creating a variable, read the [Setting and Getting Data](/deployment-manager/runtime-configurator/set-and-get-variables) documentation.',
      operationId: 'runtimeconfig.projects.configs.variables.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudruntimeconfig'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudruntimeconfig'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/waiters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.runtimeconfigProjectsConfigsWaitersListParams,
    query: V1beta1Model.runtimeconfigProjectsConfigsWaitersListQuery,
    response: { 200: 'ListWaitersResponse' },
    detail: {
      tags: ['projects'],
      description: 'List waiters within the given configuration.',
      operationId: 'runtimeconfig.projects.configs.waiters.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudruntimeconfig'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudruntimeconfig'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/waiters', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.runtimeconfigProjectsConfigsWaitersCreateParams,
    query: V1beta1Model.runtimeconfigProjectsConfigsWaitersCreateQuery,
    body: 'Waiter',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a Waiter resource. This operation returns a long-running Operation resource which can be polled for completion. However, a waiter with the given name will exist (and can be retrieved) prior to the operation completing. If the operation fails, the failed Waiter resource will still exist and must be deleted prior to subsequent creation attempts.',
      operationId: 'runtimeconfig.projects.configs.waiters.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloudruntimeconfig'],
          Oauth2c: ['https://www.googleapis.com/auth/cloudruntimeconfig'],
        },
      ],
    },
  })
