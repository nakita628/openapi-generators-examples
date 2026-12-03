import { Elysia, t } from 'elysia'
import {
  IoK8sApiCoreV1ObjectReferenceSchema,
  IoK8sApiDiscoveryV1EndpointSchema,
  IoK8sApiDiscoveryV1EndpointConditionsSchema,
  IoK8sApiDiscoveryV1EndpointHintsSchema,
  IoK8sApiDiscoveryV1EndpointPortSchema,
  IoK8sApiDiscoveryV1EndpointSliceSchema,
  IoK8sApiDiscoveryV1EndpointSliceListSchema,
  IoK8sApiDiscoveryV1ForNodeSchema,
  IoK8sApiDiscoveryV1ForZoneSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1FieldsV1Schema,
  IoK8sApimachineryPkgApisMetaV1ListMetaSchema,
  IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema,
  IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema,
  IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema,
  IoK8sApimachineryPkgApisMetaV1ShardInfoSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1StatusCauseSchema,
  IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema,
  IoK8sApimachineryPkgApisMetaV1TimeSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
  IoK8sApimachineryPkgRuntimeRawExtensionSchema,
} from '../../components/schemas'
import { ApisModel } from './model'

export const apis = new Elysia()
  .model({
    IoK8sApiCoreV1ObjectReference: IoK8sApiCoreV1ObjectReferenceSchema,
    IoK8sApiDiscoveryV1Endpoint: IoK8sApiDiscoveryV1EndpointSchema,
    IoK8sApiDiscoveryV1EndpointConditions: IoK8sApiDiscoveryV1EndpointConditionsSchema,
    IoK8sApiDiscoveryV1EndpointHints: IoK8sApiDiscoveryV1EndpointHintsSchema,
    IoK8sApiDiscoveryV1EndpointPort: IoK8sApiDiscoveryV1EndpointPortSchema,
    IoK8sApiDiscoveryV1EndpointSlice: IoK8sApiDiscoveryV1EndpointSliceSchema,
    IoK8sApiDiscoveryV1EndpointSliceList: IoK8sApiDiscoveryV1EndpointSliceListSchema,
    IoK8sApiDiscoveryV1ForNode: IoK8sApiDiscoveryV1ForNodeSchema,
    IoK8sApiDiscoveryV1ForZone: IoK8sApiDiscoveryV1ForZoneSchema,
    IoK8sApimachineryPkgApisMetaV1APIResource: IoK8sApimachineryPkgApisMetaV1APIResourceSchema,
    IoK8sApimachineryPkgApisMetaV1APIResourceList:
      IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
    IoK8sApimachineryPkgApisMetaV1FieldsV1: IoK8sApimachineryPkgApisMetaV1FieldsV1Schema,
    IoK8sApimachineryPkgApisMetaV1ListMeta: IoK8sApimachineryPkgApisMetaV1ListMetaSchema,
    IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntry:
      IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema,
    IoK8sApimachineryPkgApisMetaV1ObjectMeta: IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema,
    IoK8sApimachineryPkgApisMetaV1OwnerReference:
      IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema,
    IoK8sApimachineryPkgApisMetaV1ShardInfo: IoK8sApimachineryPkgApisMetaV1ShardInfoSchema,
    IoK8sApimachineryPkgApisMetaV1Status: IoK8sApimachineryPkgApisMetaV1StatusSchema,
    IoK8sApimachineryPkgApisMetaV1StatusCause: IoK8sApimachineryPkgApisMetaV1StatusCauseSchema,
    IoK8sApimachineryPkgApisMetaV1StatusDetails: IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema,
    IoK8sApimachineryPkgApisMetaV1Time: IoK8sApimachineryPkgApisMetaV1TimeSchema,
    IoK8sApimachineryPkgApisMetaV1WatchEvent: IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
    IoK8sApimachineryPkgRuntimeRawExtension: IoK8sApimachineryPkgRuntimeRawExtensionSchema,
  })
  .get('/apis/discovery.k8s.io/v1', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1APIResourceList', 401: t.Void() },
    detail: {
      tags: ['discovery_v1'],
      description: 'get available resources',
      operationId: 'getDiscoveryV1APIResources',
    },
  })
  .get('/apis/discovery.k8s.io/v1/endpointslices', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listDiscoveryV1EndpointSliceForAllNamespacesQuery,
    response: { 200: 'IoK8sApiDiscoveryV1EndpointSliceList', 401: t.Void() },
    detail: {
      tags: ['discovery_v1'],
      description: 'list or watch objects of kind EndpointSlice',
      operationId: 'listDiscoveryV1EndpointSliceForAllNamespaces',
    },
  })
  .get(
    '/apis/discovery.k8s.io/v1/namespaces/:namespace/endpointslices',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.listDiscoveryV1NamespacedEndpointSliceParams,
      query: ApisModel.listDiscoveryV1NamespacedEndpointSliceQuery,
      response: { 200: 'IoK8sApiDiscoveryV1EndpointSliceList', 401: t.Void() },
      detail: {
        tags: ['discovery_v1'],
        description: 'list or watch objects of kind EndpointSlice',
        operationId: 'listDiscoveryV1NamespacedEndpointSlice',
      },
    },
  )
  .post(
    '/apis/discovery.k8s.io/v1/namespaces/:namespace/endpointslices',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.createDiscoveryV1NamespacedEndpointSliceParams,
      query: ApisModel.createDiscoveryV1NamespacedEndpointSliceQuery,
      response: {
        200: 'IoK8sApiDiscoveryV1EndpointSlice',
        201: 'IoK8sApiDiscoveryV1EndpointSlice',
        202: 'IoK8sApiDiscoveryV1EndpointSlice',
        401: t.Void(),
      },
      detail: {
        tags: ['discovery_v1'],
        description: 'create an EndpointSlice',
        operationId: 'createDiscoveryV1NamespacedEndpointSlice',
      },
    },
  )
  .delete(
    '/apis/discovery.k8s.io/v1/namespaces/:namespace/endpointslices',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteDiscoveryV1CollectionNamespacedEndpointSliceParams,
      query: ApisModel.deleteDiscoveryV1CollectionNamespacedEndpointSliceQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
      detail: {
        tags: ['discovery_v1'],
        description: 'delete collection of EndpointSlice',
        operationId: 'deleteDiscoveryV1CollectionNamespacedEndpointSlice',
      },
    },
  )
  .get(
    '/apis/discovery.k8s.io/v1/namespaces/:namespace/endpointslices/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readDiscoveryV1NamespacedEndpointSliceParams,
      query: ApisModel.readDiscoveryV1NamespacedEndpointSliceQuery,
      response: { 200: 'IoK8sApiDiscoveryV1EndpointSlice', 401: t.Void() },
      detail: {
        tags: ['discovery_v1'],
        description: 'read the specified EndpointSlice',
        operationId: 'readDiscoveryV1NamespacedEndpointSlice',
      },
    },
  )
  .put(
    '/apis/discovery.k8s.io/v1/namespaces/:namespace/endpointslices/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceDiscoveryV1NamespacedEndpointSliceParams,
      query: ApisModel.replaceDiscoveryV1NamespacedEndpointSliceQuery,
      response: {
        200: 'IoK8sApiDiscoveryV1EndpointSlice',
        201: 'IoK8sApiDiscoveryV1EndpointSlice',
        401: t.Void(),
      },
      detail: {
        tags: ['discovery_v1'],
        description: 'replace the specified EndpointSlice',
        operationId: 'replaceDiscoveryV1NamespacedEndpointSlice',
      },
    },
  )
  .delete(
    '/apis/discovery.k8s.io/v1/namespaces/:namespace/endpointslices/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteDiscoveryV1NamespacedEndpointSliceParams,
      query: ApisModel.deleteDiscoveryV1NamespacedEndpointSliceQuery,
      response: {
        200: 'IoK8sApimachineryPkgApisMetaV1Status',
        202: 'IoK8sApimachineryPkgApisMetaV1Status',
        401: t.Void(),
      },
      detail: {
        tags: ['discovery_v1'],
        description: 'delete an EndpointSlice',
        operationId: 'deleteDiscoveryV1NamespacedEndpointSlice',
      },
    },
  )
  .patch(
    '/apis/discovery.k8s.io/v1/namespaces/:namespace/endpointslices/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchDiscoveryV1NamespacedEndpointSliceParams,
      query: ApisModel.patchDiscoveryV1NamespacedEndpointSliceQuery,
      response: {
        200: 'IoK8sApiDiscoveryV1EndpointSlice',
        201: 'IoK8sApiDiscoveryV1EndpointSlice',
        401: t.Void(),
      },
      detail: {
        tags: ['discovery_v1'],
        description: 'partially update the specified EndpointSlice',
        operationId: 'patchDiscoveryV1NamespacedEndpointSlice',
      },
    },
  )
  .get('/apis/discovery.k8s.io/v1/watch/endpointslices', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchDiscoveryV1EndpointSliceListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['discovery_v1'],
      description:
        "watch individual changes to a list of EndpointSlice. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchDiscoveryV1EndpointSliceListForAllNamespaces',
    },
  })
  .get(
    '/apis/discovery.k8s.io/v1/watch/namespaces/:namespace/endpointslices',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchDiscoveryV1NamespacedEndpointSliceListParams,
      query: ApisModel.watchDiscoveryV1NamespacedEndpointSliceListQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['discovery_v1'],
        description:
          "watch individual changes to a list of EndpointSlice. deprecated: use the 'watch' parameter with a list operation instead.",
        operationId: 'watchDiscoveryV1NamespacedEndpointSliceList',
      },
    },
  )
  .get(
    '/apis/discovery.k8s.io/v1/watch/namespaces/:namespace/endpointslices/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchDiscoveryV1NamespacedEndpointSliceParams,
      query: ApisModel.watchDiscoveryV1NamespacedEndpointSliceQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['discovery_v1'],
        description:
          "watch changes to an object of kind EndpointSlice. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
        operationId: 'watchDiscoveryV1NamespacedEndpointSlice',
      },
    },
  )
