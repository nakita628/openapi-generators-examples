import { Elysia } from 'elysia'
import {
  NetworkFeatureConfigSchema,
  NetworkFeatureConfigRequestSchema,
  NetworkFeatureConfigUpdateSchema,
  ProblemResponseSchema,
  ProblemResponsePartialSchema,
  RouteServerNetworkFeatureConfigSchema,
  RouteServerNetworkFeatureConfigPartialSchema,
  RouteServerNetworkFeatureConfigRequestSchema,
  RouteServerNetworkFeatureConfigRequestPartialSchema,
  RouteServerNetworkFeatureConfigUpdateSchema,
  RouteServerNetworkFeatureConfigUpdatePartialSchema,
  StatusSchema,
  StatusPartialSchema,
} from '../../components/schemas'
import { NetworkFeatureConfigsModel } from './model'

export const networkFeatureConfigs = new Elysia()
  .model({
    NetworkFeatureConfig: NetworkFeatureConfigSchema,
    NetworkFeatureConfigRequest: NetworkFeatureConfigRequestSchema,
    NetworkFeatureConfigUpdate: NetworkFeatureConfigUpdateSchema,
    ProblemResponse: ProblemResponseSchema,
    ProblemResponsePartial: ProblemResponsePartialSchema,
    RouteServerNetworkFeatureConfig: RouteServerNetworkFeatureConfigSchema,
    RouteServerNetworkFeatureConfigPartial: RouteServerNetworkFeatureConfigPartialSchema,
    RouteServerNetworkFeatureConfigRequest: RouteServerNetworkFeatureConfigRequestSchema,
    RouteServerNetworkFeatureConfigRequestPartial:
      RouteServerNetworkFeatureConfigRequestPartialSchema,
    RouteServerNetworkFeatureConfigUpdate: RouteServerNetworkFeatureConfigUpdateSchema,
    RouteServerNetworkFeatureConfigUpdatePartial:
      RouteServerNetworkFeatureConfigUpdatePartialSchema,
    Status: StatusSchema,
    StatusPartial: StatusPartialSchema,
  })
  .get('/network-feature-configs', ({ query }) => { throw new Error('Not implemented') }, {
    query: NetworkFeatureConfigsModel.network_feature_configs_listQuery,
    response: {
      200: NetworkFeatureConfigsModel.network_feature_configs_listResponse200,
      400: NetworkFeatureConfigsModel.network_feature_configs_listResponse400,
      401: NetworkFeatureConfigsModel.network_feature_configs_listResponse401,
      403: NetworkFeatureConfigsModel.network_feature_configs_listResponse403,
    },
    detail: {
      tags: ['network-feature-configs'],
      description: 'Get all network feature configs.',
      operationId: 'network_feature_configs_list',
    },
  })
  .post('/network-feature-configs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NetworkFeatureConfigRequest',
    response: {
      201: 'NetworkFeatureConfig',
      400: NetworkFeatureConfigsModel.network_feature_configs_createResponse400,
      401: NetworkFeatureConfigsModel.network_feature_configs_createResponse401,
      403: NetworkFeatureConfigsModel.network_feature_configs_createResponse403,
    },
    detail: {
      tags: ['network-feature-configs'],
      description:
        'Create a configuration for a `NetworkFeature`\ndefined in the `NetworkFeature`s collection.',
      operationId: 'network_feature_configs_create',
    },
  })
  .get('/network-feature-configs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworkFeatureConfigsModel.network_feature_configs_readParams,
    response: {
      200: 'NetworkFeatureConfig',
      401: NetworkFeatureConfigsModel.network_feature_configs_readResponse401,
      403: NetworkFeatureConfigsModel.network_feature_configs_readResponse403,
      404: NetworkFeatureConfigsModel.network_feature_configs_readResponse404,
    },
    detail: {
      tags: ['network-feature-configs'],
      description: 'Get a single network feature config.',
      operationId: 'network_feature_configs_read',
    },
  })
  .put('/network-feature-configs/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworkFeatureConfigsModel.network_feature_configs_updateParams,
    body: 'NetworkFeatureConfigUpdate',
    response: {
      202: 'NetworkFeatureConfig',
      400: NetworkFeatureConfigsModel.network_feature_configs_updateResponse400,
      401: NetworkFeatureConfigsModel.network_feature_configs_updateResponse401,
      403: NetworkFeatureConfigsModel.network_feature_configs_updateResponse403,
      404: NetworkFeatureConfigsModel.network_feature_configs_updateResponse404,
    },
    detail: {
      tags: ['network-feature-configs'],
      description: 'Update a network feature configuration',
      operationId: 'network_feature_configs_update',
    },
  })
  .delete('/network-feature-configs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworkFeatureConfigsModel.network_feature_configs_destroyParams,
    response: {
      202: 'NetworkFeatureConfig',
      400: NetworkFeatureConfigsModel.network_feature_configs_destroyResponse400,
      401: NetworkFeatureConfigsModel.network_feature_configs_destroyResponse401,
      403: NetworkFeatureConfigsModel.network_feature_configs_destroyResponse403,
      404: NetworkFeatureConfigsModel.network_feature_configs_destroyResponse404,
    },
    detail: {
      tags: ['network-feature-configs'],
      description:
        'Remove a network feature config.\n\nThe network feature config will be marked as\n`decommission_requested`.\nDecommissioning a network feature config will not\ncascade to related services or service configs.',
      operationId: 'network_feature_configs_destroy',
    },
  })
  .patch('/network-feature-configs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworkFeatureConfigsModel.network_feature_configs_partial_updateParams,
    response: {
      202: 'NetworkFeatureConfig',
      400: NetworkFeatureConfigsModel.network_feature_configs_partial_updateResponse400,
      401: NetworkFeatureConfigsModel.network_feature_configs_partial_updateResponse401,
      403: NetworkFeatureConfigsModel.network_feature_configs_partial_updateResponse403,
      404: NetworkFeatureConfigsModel.network_feature_configs_partial_updateResponse404,
    },
    detail: {
      tags: ['network-feature-configs'],
      description: 'Update parts of a network feature configuration',
      operationId: 'network_feature_configs_partial_update',
    },
  })
