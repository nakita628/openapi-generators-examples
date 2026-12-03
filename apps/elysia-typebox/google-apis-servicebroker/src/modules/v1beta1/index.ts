import { Elysia, t } from 'elysia'
import {
  GoogleCloudServicebrokerV1beta1BindingSchema,
  GoogleCloudServicebrokerV1beta1BrokerSchema,
  GoogleCloudServicebrokerV1beta1ServiceInstanceSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    GoogleCloudServicebrokerV1beta1Binding: GoogleCloudServicebrokerV1beta1BindingSchema,
    GoogleCloudServicebrokerV1beta1Broker: GoogleCloudServicebrokerV1beta1BrokerSchema,
    GoogleCloudServicebrokerV1beta1ServiceInstance:
      GoogleCloudServicebrokerV1beta1ServiceInstanceSchema,
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.servicebrokerProjectsBrokersV2ServiceInstancesServiceBindingsGetParams,
    query: V1beta1Model.servicebrokerProjectsBrokersV2ServiceInstancesServiceBindingsGetQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['projects'],
      description: 'GetBinding returns the binding information.',
      operationId: 'servicebroker.projects.brokers.v2.service_instances.service_bindings.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.servicebrokerProjectsBrokersV2ServiceInstancesServiceBindingsDeleteParams,
    query: V1beta1Model.servicebrokerProjectsBrokersV2ServiceInstancesServiceBindingsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['projects'],
      description:
        'Unbinds from a service instance.\nFor synchronous/asynchronous request details see CreateServiceInstance\nmethod.\nIf binding does not exist HTTP 410 status will be returned.',
      operationId: 'servicebroker.projects.brokers.v2.service_instances.service_bindings.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.servicebrokerProjectsBrokersV2ServiceInstancesPatchParams,
    query: V1beta1Model.servicebrokerProjectsBrokersV2ServiceInstancesPatchQuery,
    body: 'GoogleCloudServicebrokerV1beta1ServiceInstance',
    response: { 200: t.Void() },
    detail: {
      tags: ['projects'],
      description:
        'Updates an existing service instance.\nSee CreateServiceInstance for possible response codes.',
      operationId: 'servicebroker.projects.brokers.v2.service_instances.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/last_operation', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      V1beta1Model.servicebrokerProjectsBrokersV2ServiceInstancesServiceBindingsGetLastOperationParams,
    query:
      V1beta1Model.servicebrokerProjectsBrokersV2ServiceInstancesServiceBindingsGetLastOperationQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['projects'],
      description:
        'Returns the state of the last operation for the binding.\nOnly last (or current) operation can be polled.',
      operationId:
        'servicebroker.projects.brokers.v2.service_instances.service_bindings.getLast_operation',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/bindings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.servicebrokerProjectsBrokersInstancesBindingsListParams,
    query: V1beta1Model.servicebrokerProjectsBrokersInstancesBindingsListQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['projects'],
      description: 'Lists all the bindings in the instance.',
      operationId: 'servicebroker.projects.brokers.instances.bindings.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/brokers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.servicebrokerProjectsBrokersListParams,
    query: V1beta1Model.servicebrokerProjectsBrokersListQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['projects'],
      description: 'ListBrokers lists brokers.',
      operationId: 'servicebroker.projects.brokers.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/brokers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.servicebrokerProjectsBrokersCreateParams,
    query: V1beta1Model.servicebrokerProjectsBrokersCreateQuery,
    body: 'GoogleCloudServicebrokerV1beta1Broker',
    response: { 200: t.Void() },
    detail: {
      tags: ['projects'],
      description: 'CreateBroker creates a Broker.',
      operationId: 'servicebroker.projects.brokers.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/instances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.servicebrokerProjectsBrokersInstancesListParams,
    query: V1beta1Model.servicebrokerProjectsBrokersInstancesListQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['projects'],
      description:
        'Lists all the instances in the brokers\nThis API is an extension and not part of the OSB spec.\nHence the path is a standard Google API URL.',
      operationId: 'servicebroker.projects.brokers.instances.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .put('/v1beta1/:parent/service_bindings/:binding_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.servicebrokerProjectsBrokersV2ServiceInstancesServiceBindingsCreateParams,
    query: V1beta1Model.servicebrokerProjectsBrokersV2ServiceInstancesServiceBindingsCreateQuery,
    body: 'GoogleCloudServicebrokerV1beta1Binding',
    response: { 200: t.Void() },
    detail: {
      tags: ['projects'],
      description:
        'CreateBinding generates a service binding to an existing service instance.\nSee ProviServiceInstance for async operation details.',
      operationId: 'servicebroker.projects.brokers.v2.service_instances.service_bindings.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/v2/catalog', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.servicebrokerProjectsBrokersV2CatalogListParams,
    query: V1beta1Model.servicebrokerProjectsBrokersV2CatalogListQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['projects'],
      description:
        'Lists all the Services registered with this broker for consumption for\ngiven service registry broker, which contains an set of services.\nNote, that Service producer API is separate from Broker API.',
      operationId: 'servicebroker.projects.brokers.v2.catalog.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .put('/v1beta1/:parent/v2/service_instances/:instance_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.servicebrokerProjectsBrokersV2ServiceInstancesCreateParams,
    query: V1beta1Model.servicebrokerProjectsBrokersV2ServiceInstancesCreateQuery,
    body: 'GoogleCloudServicebrokerV1beta1ServiceInstance',
    response: { 200: t.Void() },
    detail: {
      tags: ['projects'],
      description:
        'Provisions a service instance.\nIf `request.accepts_incomplete` is false and Broker cannot execute request\nsynchronously HTTP 422 error will be returned along with\nFAILED_PRECONDITION status.\nIf `request.accepts_incomplete` is true and the Broker decides to execute\nresource asynchronously then HTTP 202 response code will be returned and a\nvalid polling operation in the response will be included.\nIf Broker executes the request synchronously and it succeeds HTTP 201\nresponse will be furnished.\nIf identical instance exists, then HTTP 200 response will be returned.\nIf an instance with identical ID but mismatching parameters exists, then\nHTTP 409 status code will be returned.',
      operationId: 'servicebroker.projects.brokers.v2.service_instances.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
