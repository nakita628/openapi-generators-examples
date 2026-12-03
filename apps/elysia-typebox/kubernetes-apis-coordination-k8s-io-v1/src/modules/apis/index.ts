import { Elysia, t } from 'elysia'
import {
  IoK8sApiCoordinationV1LeaseSchema,
  IoK8sApiCoordinationV1LeaseListSchema,
  IoK8sApiCoordinationV1LeaseSpecSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1FieldsV1Schema,
  IoK8sApimachineryPkgApisMetaV1ListMetaSchema,
  IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema,
  IoK8sApimachineryPkgApisMetaV1MicroTimeSchema,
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
    IoK8sApiCoordinationV1Lease: IoK8sApiCoordinationV1LeaseSchema,
    IoK8sApiCoordinationV1LeaseList: IoK8sApiCoordinationV1LeaseListSchema,
    IoK8sApiCoordinationV1LeaseSpec: IoK8sApiCoordinationV1LeaseSpecSchema,
    IoK8sApimachineryPkgApisMetaV1APIResource: IoK8sApimachineryPkgApisMetaV1APIResourceSchema,
    IoK8sApimachineryPkgApisMetaV1APIResourceList:
      IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
    IoK8sApimachineryPkgApisMetaV1FieldsV1: IoK8sApimachineryPkgApisMetaV1FieldsV1Schema,
    IoK8sApimachineryPkgApisMetaV1ListMeta: IoK8sApimachineryPkgApisMetaV1ListMetaSchema,
    IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntry:
      IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema,
    IoK8sApimachineryPkgApisMetaV1MicroTime: IoK8sApimachineryPkgApisMetaV1MicroTimeSchema,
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
  .get('/apis/coordination.k8s.io/v1', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1APIResourceList', 401: t.Void() },
    detail: {
      tags: ['coordination_v1'],
      description: 'get available resources',
      operationId: 'getCoordinationV1APIResources',
    },
  })
  .get('/apis/coordination.k8s.io/v1/leases', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listCoordinationV1LeaseForAllNamespacesQuery,
    response: { 200: 'IoK8sApiCoordinationV1LeaseList', 401: t.Void() },
    detail: {
      tags: ['coordination_v1'],
      description: 'list or watch objects of kind Lease',
      operationId: 'listCoordinationV1LeaseForAllNamespaces',
    },
  })
  .get('/apis/coordination.k8s.io/v1/namespaces/:namespace/leases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.listCoordinationV1NamespacedLeaseParams,
    query: ApisModel.listCoordinationV1NamespacedLeaseQuery,
    response: { 200: 'IoK8sApiCoordinationV1LeaseList', 401: t.Void() },
    detail: {
      tags: ['coordination_v1'],
      description: 'list or watch objects of kind Lease',
      operationId: 'listCoordinationV1NamespacedLease',
    },
  })
  .post('/apis/coordination.k8s.io/v1/namespaces/:namespace/leases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.createCoordinationV1NamespacedLeaseParams,
    query: ApisModel.createCoordinationV1NamespacedLeaseQuery,
    response: {
      200: 'IoK8sApiCoordinationV1Lease',
      201: 'IoK8sApiCoordinationV1Lease',
      202: 'IoK8sApiCoordinationV1Lease',
      401: t.Void(),
    },
    detail: {
      tags: ['coordination_v1'],
      description: 'create a Lease',
      operationId: 'createCoordinationV1NamespacedLease',
    },
  })
  .delete('/apis/coordination.k8s.io/v1/namespaces/:namespace/leases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteCoordinationV1CollectionNamespacedLeaseParams,
    query: ApisModel.deleteCoordinationV1CollectionNamespacedLeaseQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['coordination_v1'],
      description: 'delete collection of Lease',
      operationId: 'deleteCoordinationV1CollectionNamespacedLease',
    },
  })
  .get(
    '/apis/coordination.k8s.io/v1/namespaces/:namespace/leases/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readCoordinationV1NamespacedLeaseParams,
      query: ApisModel.readCoordinationV1NamespacedLeaseQuery,
      response: { 200: 'IoK8sApiCoordinationV1Lease', 401: t.Void() },
      detail: {
        tags: ['coordination_v1'],
        description: 'read the specified Lease',
        operationId: 'readCoordinationV1NamespacedLease',
      },
    },
  )
  .put(
    '/apis/coordination.k8s.io/v1/namespaces/:namespace/leases/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceCoordinationV1NamespacedLeaseParams,
      query: ApisModel.replaceCoordinationV1NamespacedLeaseQuery,
      response: {
        200: 'IoK8sApiCoordinationV1Lease',
        201: 'IoK8sApiCoordinationV1Lease',
        401: t.Void(),
      },
      detail: {
        tags: ['coordination_v1'],
        description: 'replace the specified Lease',
        operationId: 'replaceCoordinationV1NamespacedLease',
      },
    },
  )
  .delete(
    '/apis/coordination.k8s.io/v1/namespaces/:namespace/leases/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteCoordinationV1NamespacedLeaseParams,
      query: ApisModel.deleteCoordinationV1NamespacedLeaseQuery,
      response: {
        200: 'IoK8sApimachineryPkgApisMetaV1Status',
        202: 'IoK8sApimachineryPkgApisMetaV1Status',
        401: t.Void(),
      },
      detail: {
        tags: ['coordination_v1'],
        description: 'delete a Lease',
        operationId: 'deleteCoordinationV1NamespacedLease',
      },
    },
  )
  .patch(
    '/apis/coordination.k8s.io/v1/namespaces/:namespace/leases/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchCoordinationV1NamespacedLeaseParams,
      query: ApisModel.patchCoordinationV1NamespacedLeaseQuery,
      response: {
        200: 'IoK8sApiCoordinationV1Lease',
        201: 'IoK8sApiCoordinationV1Lease',
        401: t.Void(),
      },
      detail: {
        tags: ['coordination_v1'],
        description: 'partially update the specified Lease',
        operationId: 'patchCoordinationV1NamespacedLease',
      },
    },
  )
  .get('/apis/coordination.k8s.io/v1/watch/leases', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchCoordinationV1LeaseListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['coordination_v1'],
      description:
        "watch individual changes to a list of Lease. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoordinationV1LeaseListForAllNamespaces',
    },
  })
  .get(
    '/apis/coordination.k8s.io/v1/watch/namespaces/:namespace/leases',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchCoordinationV1NamespacedLeaseListParams,
      query: ApisModel.watchCoordinationV1NamespacedLeaseListQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['coordination_v1'],
        description:
          "watch individual changes to a list of Lease. deprecated: use the 'watch' parameter with a list operation instead.",
        operationId: 'watchCoordinationV1NamespacedLeaseList',
      },
    },
  )
  .get(
    '/apis/coordination.k8s.io/v1/watch/namespaces/:namespace/leases/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchCoordinationV1NamespacedLeaseParams,
      query: ApisModel.watchCoordinationV1NamespacedLeaseQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['coordination_v1'],
        description:
          "watch changes to an object of kind Lease. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
        operationId: 'watchCoordinationV1NamespacedLease',
      },
    },
  )
