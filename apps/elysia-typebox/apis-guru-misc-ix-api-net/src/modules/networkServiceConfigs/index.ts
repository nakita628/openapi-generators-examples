import { Elysia } from 'elysia'
import {
  CancellationPolicySchema,
  CancellationPolicyPartialSchema,
  CancellationRequestSchema,
  CancellationRequestPartialSchema,
  CloudNetworkServiceConfigSchema,
  CloudNetworkServiceConfigPartialSchema,
  CloudNetworkServiceConfigRequestSchema,
  CloudNetworkServiceConfigRequestPartialSchema,
  CloudNetworkServiceConfigUpdateSchema,
  CloudNetworkServiceConfigUpdatePartialSchema,
  ExchangeLanNetworkServiceConfigSchema,
  ExchangeLanNetworkServiceConfigPartialSchema,
  ExchangeLanNetworkServiceConfigRequestSchema,
  ExchangeLanNetworkServiceConfigRequestPartialSchema,
  ExchangeLanNetworkServiceConfigUpdateSchema,
  ExchangeLanNetworkServiceConfigUpdatePartialSchema,
  MP2MPNetworkServiceConfigSchema,
  MP2MPNetworkServiceConfigPartialSchema,
  MP2MPNetworkServiceConfigRequestSchema,
  MP2MPNetworkServiceConfigRequestPartialSchema,
  NetworkServiceConfigSchema,
  NetworkServiceConfigRequestSchema,
  NetworkServiceConfigUpdateSchema,
  P2MPNetworkServiceConfigSchema,
  P2MPNetworkServiceConfigPartialSchema,
  P2MPNetworkServiceConfigRequestSchema,
  P2MPNetworkServiceConfigRequestPartialSchema,
  P2PNetworkServiceConfigSchema,
  P2PNetworkServiceConfigPartialSchema,
  P2PNetworkServiceConfigRequestSchema,
  P2PNetworkServiceConfigRequestPartialSchema,
  P2PNetworkServiceConfigUpdateSchema,
  P2PNetworkServiceConfigUpdatePartialSchema,
  ProblemResponseSchema,
  ProblemResponsePartialSchema,
  StatusSchema,
  StatusPartialSchema,
  VLanConfigDot1QSchema,
  VLanConfigDot1QPartialSchema,
  VLanConfigPortSchema,
  VLanConfigPortPartialSchema,
  VLanConfigQinQSchema,
  VLanConfigQinQPartialSchema,
  VlanConfigSchema,
} from '../../components/schemas'
import { NetworkServiceConfigsModel } from './model'

export const networkServiceConfigs = new Elysia()
  .model({
    CancellationPolicy: CancellationPolicySchema,
    CancellationPolicyPartial: CancellationPolicyPartialSchema,
    CancellationRequest: CancellationRequestSchema,
    CancellationRequestPartial: CancellationRequestPartialSchema,
    CloudNetworkServiceConfig: CloudNetworkServiceConfigSchema,
    CloudNetworkServiceConfigPartial: CloudNetworkServiceConfigPartialSchema,
    CloudNetworkServiceConfigRequest: CloudNetworkServiceConfigRequestSchema,
    CloudNetworkServiceConfigRequestPartial: CloudNetworkServiceConfigRequestPartialSchema,
    CloudNetworkServiceConfigUpdate: CloudNetworkServiceConfigUpdateSchema,
    CloudNetworkServiceConfigUpdatePartial: CloudNetworkServiceConfigUpdatePartialSchema,
    ExchangeLanNetworkServiceConfig: ExchangeLanNetworkServiceConfigSchema,
    ExchangeLanNetworkServiceConfigPartial: ExchangeLanNetworkServiceConfigPartialSchema,
    ExchangeLanNetworkServiceConfigRequest: ExchangeLanNetworkServiceConfigRequestSchema,
    ExchangeLanNetworkServiceConfigRequestPartial:
      ExchangeLanNetworkServiceConfigRequestPartialSchema,
    ExchangeLanNetworkServiceConfigUpdate: ExchangeLanNetworkServiceConfigUpdateSchema,
    ExchangeLanNetworkServiceConfigUpdatePartial:
      ExchangeLanNetworkServiceConfigUpdatePartialSchema,
    MP2MPNetworkServiceConfig: MP2MPNetworkServiceConfigSchema,
    MP2MPNetworkServiceConfigPartial: MP2MPNetworkServiceConfigPartialSchema,
    MP2MPNetworkServiceConfigRequest: MP2MPNetworkServiceConfigRequestSchema,
    MP2MPNetworkServiceConfigRequestPartial: MP2MPNetworkServiceConfigRequestPartialSchema,
    NetworkServiceConfig: NetworkServiceConfigSchema,
    NetworkServiceConfigRequest: NetworkServiceConfigRequestSchema,
    NetworkServiceConfigUpdate: NetworkServiceConfigUpdateSchema,
    P2MPNetworkServiceConfig: P2MPNetworkServiceConfigSchema,
    P2MPNetworkServiceConfigPartial: P2MPNetworkServiceConfigPartialSchema,
    P2MPNetworkServiceConfigRequest: P2MPNetworkServiceConfigRequestSchema,
    P2MPNetworkServiceConfigRequestPartial: P2MPNetworkServiceConfigRequestPartialSchema,
    P2PNetworkServiceConfig: P2PNetworkServiceConfigSchema,
    P2PNetworkServiceConfigPartial: P2PNetworkServiceConfigPartialSchema,
    P2PNetworkServiceConfigRequest: P2PNetworkServiceConfigRequestSchema,
    P2PNetworkServiceConfigRequestPartial: P2PNetworkServiceConfigRequestPartialSchema,
    P2PNetworkServiceConfigUpdate: P2PNetworkServiceConfigUpdateSchema,
    P2PNetworkServiceConfigUpdatePartial: P2PNetworkServiceConfigUpdatePartialSchema,
    ProblemResponse: ProblemResponseSchema,
    ProblemResponsePartial: ProblemResponsePartialSchema,
    Status: StatusSchema,
    StatusPartial: StatusPartialSchema,
    VLanConfigDot1Q: VLanConfigDot1QSchema,
    VLanConfigDot1QPartial: VLanConfigDot1QPartialSchema,
    VLanConfigPort: VLanConfigPortSchema,
    VLanConfigPortPartial: VLanConfigPortPartialSchema,
    VLanConfigQinQ: VLanConfigQinQSchema,
    VLanConfigQinQPartial: VLanConfigQinQPartialSchema,
    VlanConfig: VlanConfigSchema,
  })
  .get('/network-service-configs', ({ query }) => { throw new Error('Not implemented') }, {
    query: NetworkServiceConfigsModel.network_service_configs_listQuery,
    response: {
      200: NetworkServiceConfigsModel.network_service_configs_listResponse200,
      400: NetworkServiceConfigsModel.network_service_configs_listResponse400,
      401: NetworkServiceConfigsModel.network_service_configs_listResponse401,
      403: NetworkServiceConfigsModel.network_service_configs_listResponse403,
    },
    detail: {
      tags: ['network-service-configs'],
      description: 'Get all `network-service-config`s.',
      operationId: 'network_service_configs_list',
    },
  })
  .post('/network-service-configs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NetworkServiceConfigRequest',
    response: {
      201: 'NetworkServiceConfig',
      400: NetworkServiceConfigsModel.network_service_configs_createResponse400,
      401: NetworkServiceConfigsModel.network_service_configs_createResponse401,
      403: NetworkServiceConfigsModel.network_service_configs_createResponse403,
    },
    detail: {
      tags: ['network-service-configs'],
      description: 'Create a `network-service-config`.',
      operationId: 'network_service_configs_create',
    },
  })
  .get('/network-service-configs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworkServiceConfigsModel.network_service_configs_readParams,
    response: {
      200: 'NetworkServiceConfig',
      401: NetworkServiceConfigsModel.network_service_configs_readResponse401,
      403: NetworkServiceConfigsModel.network_service_configs_readResponse403,
      404: NetworkServiceConfigsModel.network_service_configs_readResponse404,
    },
    detail: {
      tags: ['network-service-configs'],
      description: 'Get a `network-service-config`',
      operationId: 'network_service_configs_read',
    },
  })
  .put('/network-service-configs/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworkServiceConfigsModel.network_service_configs_updateParams,
    body: 'NetworkServiceConfigUpdate',
    response: {
      202: 'NetworkServiceConfig',
      400: NetworkServiceConfigsModel.network_service_configs_updateResponse400,
      401: NetworkServiceConfigsModel.network_service_configs_updateResponse401,
      403: NetworkServiceConfigsModel.network_service_configs_updateResponse403,
      404: NetworkServiceConfigsModel.network_service_configs_updateResponse404,
    },
    detail: {
      tags: ['network-service-configs'],
      description: 'Update an exisiting `network-service-config`',
      operationId: 'network_service_configs_update',
    },
  })
  .delete('/network-service-configs/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworkServiceConfigsModel.network_service_configs_destroyParams,
    body: 'CancellationRequest',
    response: {
      202: 'NetworkServiceConfig',
      400: NetworkServiceConfigsModel.network_service_configs_destroyResponse400,
      401: NetworkServiceConfigsModel.network_service_configs_destroyResponse401,
      403: NetworkServiceConfigsModel.network_service_configs_destroyResponse403,
      404: NetworkServiceConfigsModel.network_service_configs_destroyResponse404,
    },
    detail: {
      tags: ['network-service-configs'],
      description:
        'Request decommissioning the network service configuration.\n\nThe network service config will assume the state\n`decommission_requested`.\nThis will cascade to related resources like\n`network-feature-configs`.',
      operationId: 'network_service_configs_destroy',
    },
  })
  .patch('/network-service-configs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworkServiceConfigsModel.network_service_configs_partial_updateParams,
    response: {
      202: 'NetworkServiceConfig',
      400: NetworkServiceConfigsModel.network_service_configs_partial_updateResponse400,
      401: NetworkServiceConfigsModel.network_service_configs_partial_updateResponse401,
      403: NetworkServiceConfigsModel.network_service_configs_partial_updateResponse403,
      404: NetworkServiceConfigsModel.network_service_configs_partial_updateResponse404,
    },
    detail: {
      tags: ['network-service-configs'],
      description: 'Update parts of an exisiting `network-service-config`.',
      operationId: 'network_service_configs_partial_update',
    },
  })
  .get('/network-service-configs/:id/cancellation-policy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworkServiceConfigsModel.network_service_config_cancellation_policy_readParams,
    query: NetworkServiceConfigsModel.network_service_config_cancellation_policy_readQuery,
    response: {
      200: 'CancellationPolicy',
      401: NetworkServiceConfigsModel.network_service_config_cancellation_policy_readResponse401,
      403: NetworkServiceConfigsModel.network_service_config_cancellation_policy_readResponse403,
      404: NetworkServiceConfigsModel.network_service_config_cancellation_policy_readResponse404,
    },
    detail: {
      tags: ['network-service-configs'],
      description:
        'The cancellation-policy can be queried to answer\nthe questions:\n\nIf I cancel my subscription, *when will it be technically\ndecommissioned*?\nIf I cancel my subscription, *until what date will I be charged*?\n\nWhen the query parameter `decommision_at` is not provided\nit will provide the first possible cancellation date\nand charge period if cancelled at above date.\n\nThe granularity of the date field is a day, the start and end\nof which are to be interpreted by the IXP (some may use UTC,\nsome may use their local time zone).',
      operationId: 'network_service_config_cancellation_policy_read',
    },
  })
