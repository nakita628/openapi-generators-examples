import { Elysia, t } from 'elysia'
import {
  IoK8sApiSchedulingV1PriorityClassSchema,
  IoK8sApiSchedulingV1PriorityClassListSchema,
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
    IoK8sApiSchedulingV1PriorityClass: IoK8sApiSchedulingV1PriorityClassSchema,
    IoK8sApiSchedulingV1PriorityClassList: IoK8sApiSchedulingV1PriorityClassListSchema,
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
  .get('/apis/scheduling.k8s.io/v1', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1APIResourceList', 401: t.Void() },
    detail: {
      tags: ['scheduling_v1'],
      description: 'get available resources',
      operationId: 'getSchedulingV1APIResources',
    },
  })
  .get('/apis/scheduling.k8s.io/v1/priorityclasses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listSchedulingV1PriorityClassQuery,
    response: { 200: 'IoK8sApiSchedulingV1PriorityClassList', 401: t.Void() },
    detail: {
      tags: ['scheduling_v1'],
      description: 'list or watch objects of kind PriorityClass',
      operationId: 'listSchedulingV1PriorityClass',
    },
  })
  .post('/apis/scheduling.k8s.io/v1/priorityclasses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createSchedulingV1PriorityClassQuery,
    response: {
      200: 'IoK8sApiSchedulingV1PriorityClass',
      201: 'IoK8sApiSchedulingV1PriorityClass',
      202: 'IoK8sApiSchedulingV1PriorityClass',
      401: t.Void(),
    },
    detail: {
      tags: ['scheduling_v1'],
      description: 'create a PriorityClass',
      operationId: 'createSchedulingV1PriorityClass',
    },
  })
  .delete('/apis/scheduling.k8s.io/v1/priorityclasses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.deleteSchedulingV1CollectionPriorityClassQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['scheduling_v1'],
      description: 'delete collection of PriorityClass',
      operationId: 'deleteSchedulingV1CollectionPriorityClass',
    },
  })
  .get('/apis/scheduling.k8s.io/v1/priorityclasses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readSchedulingV1PriorityClassParams,
    query: ApisModel.readSchedulingV1PriorityClassQuery,
    response: { 200: 'IoK8sApiSchedulingV1PriorityClass', 401: t.Void() },
    detail: {
      tags: ['scheduling_v1'],
      description: 'read the specified PriorityClass',
      operationId: 'readSchedulingV1PriorityClass',
    },
  })
  .put('/apis/scheduling.k8s.io/v1/priorityclasses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceSchedulingV1PriorityClassParams,
    query: ApisModel.replaceSchedulingV1PriorityClassQuery,
    response: {
      200: 'IoK8sApiSchedulingV1PriorityClass',
      201: 'IoK8sApiSchedulingV1PriorityClass',
      401: t.Void(),
    },
    detail: {
      tags: ['scheduling_v1'],
      description: 'replace the specified PriorityClass',
      operationId: 'replaceSchedulingV1PriorityClass',
    },
  })
  .delete('/apis/scheduling.k8s.io/v1/priorityclasses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteSchedulingV1PriorityClassParams,
    query: ApisModel.deleteSchedulingV1PriorityClassQuery,
    response: {
      200: 'IoK8sApimachineryPkgApisMetaV1Status',
      202: 'IoK8sApimachineryPkgApisMetaV1Status',
      401: t.Void(),
    },
    detail: {
      tags: ['scheduling_v1'],
      description: 'delete a PriorityClass',
      operationId: 'deleteSchedulingV1PriorityClass',
    },
  })
  .patch('/apis/scheduling.k8s.io/v1/priorityclasses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.patchSchedulingV1PriorityClassParams,
    query: ApisModel.patchSchedulingV1PriorityClassQuery,
    response: {
      200: 'IoK8sApiSchedulingV1PriorityClass',
      201: 'IoK8sApiSchedulingV1PriorityClass',
      401: t.Void(),
    },
    detail: {
      tags: ['scheduling_v1'],
      description: 'partially update the specified PriorityClass',
      operationId: 'patchSchedulingV1PriorityClass',
    },
  })
  .get('/apis/scheduling.k8s.io/v1/watch/priorityclasses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchSchedulingV1PriorityClassListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['scheduling_v1'],
      description:
        "watch individual changes to a list of PriorityClass. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchSchedulingV1PriorityClassList',
    },
  })
  .get('/apis/scheduling.k8s.io/v1/watch/priorityclasses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.watchSchedulingV1PriorityClassParams,
    query: ApisModel.watchSchedulingV1PriorityClassQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['scheduling_v1'],
      description:
        "watch changes to an object of kind PriorityClass. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchSchedulingV1PriorityClass',
    },
  })
