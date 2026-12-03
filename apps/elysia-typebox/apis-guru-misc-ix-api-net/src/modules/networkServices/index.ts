import { Elysia } from 'elysia'
import {
  CancellationPolicySchema,
  CancellationPolicyPartialSchema,
  CancellationRequestSchema,
  CancellationRequestPartialSchema,
  CloudNetworkServiceSchema,
  CloudNetworkServicePartialSchema,
  CloudNetworkServiceRequestSchema,
  CloudNetworkServiceRequestPartialSchema,
  ExchangeLanNetworkServiceSchema,
  ExchangeLanNetworkServicePartialSchema,
  MP2MPNetworkServiceSchema,
  MP2MPNetworkServicePartialSchema,
  MP2MPNetworkServiceRequestSchema,
  MP2MPNetworkServiceRequestPartialSchema,
  NetworkServiceSchema,
  NetworkServiceChangeRequestSchema,
  NetworkServiceChangeRequestPartialSchema,
  NetworkServiceRequestSchema,
  P2MPNetworkServiceSchema,
  P2MPNetworkServicePartialSchema,
  P2MPNetworkServiceRequestSchema,
  P2MPNetworkServiceRequestPartialSchema,
  P2PNetworkServiceSchema,
  P2PNetworkServicePartialSchema,
  P2PNetworkServiceRequestSchema,
  P2PNetworkServiceRequestPartialSchema,
  ProblemResponseSchema,
  ProblemResponsePartialSchema,
  StatusSchema,
  StatusPartialSchema,
} from '../../components/schemas'
import { NetworkServicesModel } from './model'

export const networkServices = new Elysia()
  .model({
    CancellationPolicy: CancellationPolicySchema,
    CancellationPolicyPartial: CancellationPolicyPartialSchema,
    CancellationRequest: CancellationRequestSchema,
    CancellationRequestPartial: CancellationRequestPartialSchema,
    CloudNetworkService: CloudNetworkServiceSchema,
    CloudNetworkServicePartial: CloudNetworkServicePartialSchema,
    CloudNetworkServiceRequest: CloudNetworkServiceRequestSchema,
    CloudNetworkServiceRequestPartial: CloudNetworkServiceRequestPartialSchema,
    ExchangeLanNetworkService: ExchangeLanNetworkServiceSchema,
    ExchangeLanNetworkServicePartial: ExchangeLanNetworkServicePartialSchema,
    MP2MPNetworkService: MP2MPNetworkServiceSchema,
    MP2MPNetworkServicePartial: MP2MPNetworkServicePartialSchema,
    MP2MPNetworkServiceRequest: MP2MPNetworkServiceRequestSchema,
    MP2MPNetworkServiceRequestPartial: MP2MPNetworkServiceRequestPartialSchema,
    NetworkService: NetworkServiceSchema,
    NetworkServiceChangeRequest: NetworkServiceChangeRequestSchema,
    NetworkServiceChangeRequestPartial: NetworkServiceChangeRequestPartialSchema,
    NetworkServiceRequest: NetworkServiceRequestSchema,
    P2MPNetworkService: P2MPNetworkServiceSchema,
    P2MPNetworkServicePartial: P2MPNetworkServicePartialSchema,
    P2MPNetworkServiceRequest: P2MPNetworkServiceRequestSchema,
    P2MPNetworkServiceRequestPartial: P2MPNetworkServiceRequestPartialSchema,
    P2PNetworkService: P2PNetworkServiceSchema,
    P2PNetworkServicePartial: P2PNetworkServicePartialSchema,
    P2PNetworkServiceRequest: P2PNetworkServiceRequestSchema,
    P2PNetworkServiceRequestPartial: P2PNetworkServiceRequestPartialSchema,
    ProblemResponse: ProblemResponseSchema,
    ProblemResponsePartial: ProblemResponsePartialSchema,
    Status: StatusSchema,
    StatusPartial: StatusPartialSchema,
  })
  .get('/network-services', ({ query }) => { throw new Error('Not implemented') }, {
    query: NetworkServicesModel.network_services_listQuery,
    response: {
      200: NetworkServicesModel.network_services_listResponse200,
      400: NetworkServicesModel.network_services_listResponse400,
      401: NetworkServicesModel.network_services_listResponse401,
      403: NetworkServicesModel.network_services_listResponse403,
    },
    detail: {
      tags: ['network-services'],
      description: 'List available `NetworkService`s.',
      operationId: 'network_services_list',
    },
  })
  .post('/network-services', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NetworkServiceRequest',
    response: {
      201: 'NetworkService',
      400: NetworkServicesModel.network_services_createResponse400,
      401: NetworkServicesModel.network_services_createResponse401,
      403: NetworkServicesModel.network_services_createResponse403,
    },
    detail: {
      tags: ['network-services'],
      description: 'Create a new network service',
      operationId: 'network_services_create',
    },
  })
  .get('/network-services/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworkServicesModel.network_services_readParams,
    response: {
      200: 'NetworkService',
      401: NetworkServicesModel.network_services_readResponse401,
      403: NetworkServicesModel.network_services_readResponse403,
      404: NetworkServicesModel.network_services_readResponse404,
    },
    detail: {
      tags: ['network-services'],
      description: 'Get a specific `network-service` by id.',
      operationId: 'network_services_read',
    },
  })
  .put('/network-services/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworkServicesModel.network_services_updateParams,
    body: 'NetworkServiceRequest',
    response: {
      202: 'NetworkService',
      400: NetworkServicesModel.network_services_updateResponse400,
      401: NetworkServicesModel.network_services_updateResponse401,
      403: NetworkServicesModel.network_services_updateResponse403,
      404: NetworkServicesModel.network_services_updateResponse404,
    },
    detail: {
      tags: ['network-services'],
      description: 'Update a network service',
      operationId: 'network_services_update',
    },
  })
  .delete('/network-services/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworkServicesModel.network_services_destroyParams,
    body: 'CancellationRequest',
    response: {
      202: 'NetworkService',
      400: NetworkServicesModel.network_services_destroyResponse400,
      401: NetworkServicesModel.network_services_destroyResponse401,
      403: NetworkServicesModel.network_services_destroyResponse403,
      404: NetworkServicesModel.network_services_destroyResponse404,
    },
    detail: {
      tags: ['network-services'],
      description:
        'Request decomissioning of the network service.\n\nThe network service will enter the state of\n`decommission_requested`. The request will\ncascade to related network service and feature\nconfigs.\n\nAn *optional request body* can be provided to request\na specific service termination date.\n\nIf no date is given in the request body, it is assumed to\nbe the earliest possible date.\n\nPossible values for `decommission_at` can be queried\nthrough the `network_service_cancellation_policy_read`\noperation.\n\nThe response will contain the dates on which the\nchanges will be effected.',
      operationId: 'network_services_destroy',
    },
  })
  .patch('/network-services/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworkServicesModel.network_services_partial_updateParams,
    response: {
      202: 'NetworkService',
      400: NetworkServicesModel.network_services_partial_updateResponse400,
      401: NetworkServicesModel.network_services_partial_updateResponse401,
      403: NetworkServicesModel.network_services_partial_updateResponse403,
      404: NetworkServicesModel.network_services_partial_updateResponse404,
    },
    detail: {
      tags: ['network-services'],
      description: 'Partially update a network service',
      operationId: 'network_services_partial_update',
    },
  })
  .get('/network-services/:id/cancellation-policy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: NetworkServicesModel.network_service_cancellation_policy_readParams,
    query: NetworkServicesModel.network_service_cancellation_policy_readQuery,
    response: {
      200: 'CancellationPolicy',
      401: NetworkServicesModel.network_service_cancellation_policy_readResponse401,
      403: NetworkServicesModel.network_service_cancellation_policy_readResponse403,
      404: NetworkServicesModel.network_service_cancellation_policy_readResponse404,
    },
    detail: {
      tags: ['network-services'],
      description:
        'The cancellation-policy can be queried to answer\nthe questions:\n\nIf I cancel my service, *when will it be technically\ndecommissioned*?\nIf I cancel my service, *until what date will I be charged*?\n\nWhen the query parameter `decommision_at` is not provided\nit will provide the first possible cancellation date\nand charge period if cancelled at above date.\n\nThe granularity of the date field is a day, the start and end\nof which are to be interpreted by the IXP (some may use UTC,\nsome may use their local time zone).',
      operationId: 'network_service_cancellation_policy_read',
    },
  })
  .get('/network-services/:id/change-request', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworkServicesModel.network_service_change_request_readParams,
    response: {
      202: 'NetworkServiceChangeRequest',
      401: NetworkServicesModel.network_service_change_request_readResponse401,
      403: NetworkServicesModel.network_service_change_request_readResponse403,
      404: NetworkServicesModel.network_service_change_request_readResponse404,
    },
    detail: {
      tags: ['network-services'],
      description: 'Get the change request.',
      operationId: 'network_service_change_request_read',
    },
  })
  .post('/network-services/:id/change-request', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworkServicesModel.networkServiceChangeRequestCreateParams,
    body: 'NetworkServiceChangeRequest',
    response: {
      202: 'NetworkServiceChangeRequest',
      400: NetworkServicesModel.networkServiceChangeRequestCreateResponse400,
      401: NetworkServicesModel.networkServiceChangeRequestCreateResponse401,
      403: NetworkServicesModel.networkServiceChangeRequestCreateResponse403,
    },
    detail: {
      tags: ['network-services'],
      description:
        "Request a change to the network service.\n\nA participant in a network service of type\n`p2p_vc` can issue a change request, expressing a\ndesired change in the capacity.\nThe change is accepted when all sides have configured\nthe network service configs with the new bandwidth.\nThese changes can sometimes require a change of the\nproduct offering.\nThe product offering may only differ in regards to\nbandwidth.\n\nThe network service will change it's state from `production`\ninto `production_change_pending`.\n\nOnly one change request may be issued at a time.",
      operationId: 'network-service-change-request_create',
    },
  })
  .delete('/network-services/:id/change-request', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworkServicesModel.network_service_change_request_destroyParams,
    response: {
      202: 'NetworkServiceChangeRequest',
      400: NetworkServicesModel.network_service_change_request_destroyResponse400,
      401: NetworkServicesModel.network_service_change_request_destroyResponse401,
      403: NetworkServicesModel.network_service_change_request_destroyResponse403,
      404: NetworkServicesModel.network_service_change_request_destroyResponse404,
    },
    detail: {
      tags: ['network-services'],
      description: 'Retract or reject a change to the network service.',
      operationId: 'network_service_change_request_destroy',
    },
  })
