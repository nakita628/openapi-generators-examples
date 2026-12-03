import { Elysia, t } from 'elysia'
import {
  IoK8sApiCoreV1TolerationSchema,
  IoK8sApiNodeV1OverheadSchema,
  IoK8sApiNodeV1RuntimeClassSchema,
  IoK8sApiNodeV1RuntimeClassListSchema,
  IoK8sApiNodeV1SchedulingSchema,
  IoK8sApimachineryPkgApiResourceQuantitySchema,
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
    IoK8sApiCoreV1Toleration: IoK8sApiCoreV1TolerationSchema,
    IoK8sApiNodeV1Overhead: IoK8sApiNodeV1OverheadSchema,
    IoK8sApiNodeV1RuntimeClass: IoK8sApiNodeV1RuntimeClassSchema,
    IoK8sApiNodeV1RuntimeClassList: IoK8sApiNodeV1RuntimeClassListSchema,
    IoK8sApiNodeV1Scheduling: IoK8sApiNodeV1SchedulingSchema,
    IoK8sApimachineryPkgApiResourceQuantity: IoK8sApimachineryPkgApiResourceQuantitySchema,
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
  .get('/apis/node.k8s.io/v1', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1APIResourceList', 401: t.Void() },
    detail: {
      tags: ['node_v1'],
      description: 'get available resources',
      operationId: 'getNodeV1APIResources',
    },
  })
  .get('/apis/node.k8s.io/v1/runtimeclasses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listNodeV1RuntimeClassQuery,
    response: { 200: 'IoK8sApiNodeV1RuntimeClassList', 401: t.Void() },
    detail: {
      tags: ['node_v1'],
      description: 'list or watch objects of kind RuntimeClass',
      operationId: 'listNodeV1RuntimeClass',
    },
  })
  .post('/apis/node.k8s.io/v1/runtimeclasses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createNodeV1RuntimeClassQuery,
    response: {
      200: 'IoK8sApiNodeV1RuntimeClass',
      201: 'IoK8sApiNodeV1RuntimeClass',
      202: 'IoK8sApiNodeV1RuntimeClass',
      401: t.Void(),
    },
    detail: {
      tags: ['node_v1'],
      description: 'create a RuntimeClass',
      operationId: 'createNodeV1RuntimeClass',
    },
  })
  .delete('/apis/node.k8s.io/v1/runtimeclasses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.deleteNodeV1CollectionRuntimeClassQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['node_v1'],
      description: 'delete collection of RuntimeClass',
      operationId: 'deleteNodeV1CollectionRuntimeClass',
    },
  })
  .get('/apis/node.k8s.io/v1/runtimeclasses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readNodeV1RuntimeClassParams,
    query: ApisModel.readNodeV1RuntimeClassQuery,
    response: { 200: 'IoK8sApiNodeV1RuntimeClass', 401: t.Void() },
    detail: {
      tags: ['node_v1'],
      description: 'read the specified RuntimeClass',
      operationId: 'readNodeV1RuntimeClass',
    },
  })
  .put('/apis/node.k8s.io/v1/runtimeclasses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceNodeV1RuntimeClassParams,
    query: ApisModel.replaceNodeV1RuntimeClassQuery,
    response: {
      200: 'IoK8sApiNodeV1RuntimeClass',
      201: 'IoK8sApiNodeV1RuntimeClass',
      401: t.Void(),
    },
    detail: {
      tags: ['node_v1'],
      description: 'replace the specified RuntimeClass',
      operationId: 'replaceNodeV1RuntimeClass',
    },
  })
  .delete('/apis/node.k8s.io/v1/runtimeclasses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteNodeV1RuntimeClassParams,
    query: ApisModel.deleteNodeV1RuntimeClassQuery,
    response: {
      200: 'IoK8sApimachineryPkgApisMetaV1Status',
      202: 'IoK8sApimachineryPkgApisMetaV1Status',
      401: t.Void(),
    },
    detail: {
      tags: ['node_v1'],
      description: 'delete a RuntimeClass',
      operationId: 'deleteNodeV1RuntimeClass',
    },
  })
  .patch('/apis/node.k8s.io/v1/runtimeclasses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.patchNodeV1RuntimeClassParams,
    query: ApisModel.patchNodeV1RuntimeClassQuery,
    response: {
      200: 'IoK8sApiNodeV1RuntimeClass',
      201: 'IoK8sApiNodeV1RuntimeClass',
      401: t.Void(),
    },
    detail: {
      tags: ['node_v1'],
      description: 'partially update the specified RuntimeClass',
      operationId: 'patchNodeV1RuntimeClass',
    },
  })
  .get('/apis/node.k8s.io/v1/watch/runtimeclasses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchNodeV1RuntimeClassListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['node_v1'],
      description:
        "watch individual changes to a list of RuntimeClass. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchNodeV1RuntimeClassList',
    },
  })
  .get('/apis/node.k8s.io/v1/watch/runtimeclasses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.watchNodeV1RuntimeClassParams,
    query: ApisModel.watchNodeV1RuntimeClassQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['node_v1'],
      description:
        "watch changes to an object of kind RuntimeClass. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchNodeV1RuntimeClass',
    },
  })
