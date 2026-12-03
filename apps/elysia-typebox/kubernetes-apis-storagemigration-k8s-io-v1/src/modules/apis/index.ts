import { Elysia, t } from 'elysia'
import {
  IoK8sApiStoragemigrationV1StorageVersionMigrationSchema,
  IoK8sApiStoragemigrationV1StorageVersionMigrationListSchema,
  IoK8sApiStoragemigrationV1StorageVersionMigrationSpecSchema,
  IoK8sApiStoragemigrationV1StorageVersionMigrationStatusSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1ConditionSchema,
  IoK8sApimachineryPkgApisMetaV1FieldsV1Schema,
  IoK8sApimachineryPkgApisMetaV1GroupResourceSchema,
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
    IoK8sApiStoragemigrationV1StorageVersionMigration:
      IoK8sApiStoragemigrationV1StorageVersionMigrationSchema,
    IoK8sApiStoragemigrationV1StorageVersionMigrationList:
      IoK8sApiStoragemigrationV1StorageVersionMigrationListSchema,
    IoK8sApiStoragemigrationV1StorageVersionMigrationSpec:
      IoK8sApiStoragemigrationV1StorageVersionMigrationSpecSchema,
    IoK8sApiStoragemigrationV1StorageVersionMigrationStatus:
      IoK8sApiStoragemigrationV1StorageVersionMigrationStatusSchema,
    IoK8sApimachineryPkgApisMetaV1APIResource: IoK8sApimachineryPkgApisMetaV1APIResourceSchema,
    IoK8sApimachineryPkgApisMetaV1APIResourceList:
      IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
    IoK8sApimachineryPkgApisMetaV1Condition: IoK8sApimachineryPkgApisMetaV1ConditionSchema,
    IoK8sApimachineryPkgApisMetaV1FieldsV1: IoK8sApimachineryPkgApisMetaV1FieldsV1Schema,
    IoK8sApimachineryPkgApisMetaV1GroupResource: IoK8sApimachineryPkgApisMetaV1GroupResourceSchema,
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
  .get('/apis/storagemigration.k8s.io/v1', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1APIResourceList', 401: t.Void() },
    detail: {
      tags: ['storagemigration_v1'],
      description: 'get available resources',
      operationId: 'getStoragemigrationV1APIResources',
    },
  })
  .get('/apis/storagemigration.k8s.io/v1/storageversionmigrations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listStoragemigrationV1StorageVersionMigrationQuery,
    response: { 200: 'IoK8sApiStoragemigrationV1StorageVersionMigrationList', 401: t.Void() },
    detail: {
      tags: ['storagemigration_v1'],
      description: 'list or watch objects of kind StorageVersionMigration',
      operationId: 'listStoragemigrationV1StorageVersionMigration',
    },
  })
  .post('/apis/storagemigration.k8s.io/v1/storageversionmigrations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createStoragemigrationV1StorageVersionMigrationQuery,
    response: {
      200: 'IoK8sApiStoragemigrationV1StorageVersionMigration',
      201: 'IoK8sApiStoragemigrationV1StorageVersionMigration',
      202: 'IoK8sApiStoragemigrationV1StorageVersionMigration',
      401: t.Void(),
    },
    detail: {
      tags: ['storagemigration_v1'],
      description: 'create a StorageVersionMigration',
      operationId: 'createStoragemigrationV1StorageVersionMigration',
    },
  })
  .delete('/apis/storagemigration.k8s.io/v1/storageversionmigrations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.deleteStoragemigrationV1CollectionStorageVersionMigrationQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['storagemigration_v1'],
      description: 'delete collection of StorageVersionMigration',
      operationId: 'deleteStoragemigrationV1CollectionStorageVersionMigration',
    },
  })
  .get(
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readStoragemigrationV1StorageVersionMigrationParams,
      query: ApisModel.readStoragemigrationV1StorageVersionMigrationQuery,
      response: { 200: 'IoK8sApiStoragemigrationV1StorageVersionMigration', 401: t.Void() },
      detail: {
        tags: ['storagemigration_v1'],
        description: 'read the specified StorageVersionMigration',
        operationId: 'readStoragemigrationV1StorageVersionMigration',
      },
    },
  )
  .put(
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceStoragemigrationV1StorageVersionMigrationParams,
      query: ApisModel.replaceStoragemigrationV1StorageVersionMigrationQuery,
      response: {
        200: 'IoK8sApiStoragemigrationV1StorageVersionMigration',
        201: 'IoK8sApiStoragemigrationV1StorageVersionMigration',
        401: t.Void(),
      },
      detail: {
        tags: ['storagemigration_v1'],
        description: 'replace the specified StorageVersionMigration',
        operationId: 'replaceStoragemigrationV1StorageVersionMigration',
      },
    },
  )
  .delete(
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteStoragemigrationV1StorageVersionMigrationParams,
      query: ApisModel.deleteStoragemigrationV1StorageVersionMigrationQuery,
      response: {
        200: 'IoK8sApimachineryPkgApisMetaV1Status',
        202: 'IoK8sApimachineryPkgApisMetaV1Status',
        401: t.Void(),
      },
      detail: {
        tags: ['storagemigration_v1'],
        description: 'delete a StorageVersionMigration',
        operationId: 'deleteStoragemigrationV1StorageVersionMigration',
      },
    },
  )
  .patch(
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchStoragemigrationV1StorageVersionMigrationParams,
      query: ApisModel.patchStoragemigrationV1StorageVersionMigrationQuery,
      response: {
        200: 'IoK8sApiStoragemigrationV1StorageVersionMigration',
        201: 'IoK8sApiStoragemigrationV1StorageVersionMigration',
        401: t.Void(),
      },
      detail: {
        tags: ['storagemigration_v1'],
        description: 'partially update the specified StorageVersionMigration',
        operationId: 'patchStoragemigrationV1StorageVersionMigration',
      },
    },
  )
  .get(
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readStoragemigrationV1StorageVersionMigrationStatusParams,
      query: ApisModel.readStoragemigrationV1StorageVersionMigrationStatusQuery,
      response: { 200: 'IoK8sApiStoragemigrationV1StorageVersionMigration', 401: t.Void() },
      detail: {
        tags: ['storagemigration_v1'],
        description: 'read status of the specified StorageVersionMigration',
        operationId: 'readStoragemigrationV1StorageVersionMigrationStatus',
      },
    },
  )
  .put(
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceStoragemigrationV1StorageVersionMigrationStatusParams,
      query: ApisModel.replaceStoragemigrationV1StorageVersionMigrationStatusQuery,
      response: {
        200: 'IoK8sApiStoragemigrationV1StorageVersionMigration',
        201: 'IoK8sApiStoragemigrationV1StorageVersionMigration',
        401: t.Void(),
      },
      detail: {
        tags: ['storagemigration_v1'],
        description: 'replace status of the specified StorageVersionMigration',
        operationId: 'replaceStoragemigrationV1StorageVersionMigrationStatus',
      },
    },
  )
  .patch(
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchStoragemigrationV1StorageVersionMigrationStatusParams,
      query: ApisModel.patchStoragemigrationV1StorageVersionMigrationStatusQuery,
      response: {
        200: 'IoK8sApiStoragemigrationV1StorageVersionMigration',
        201: 'IoK8sApiStoragemigrationV1StorageVersionMigration',
        401: t.Void(),
      },
      detail: {
        tags: ['storagemigration_v1'],
        description: 'partially update status of the specified StorageVersionMigration',
        operationId: 'patchStoragemigrationV1StorageVersionMigrationStatus',
      },
    },
  )
  .get('/apis/storagemigration.k8s.io/v1/watch/storageversionmigrations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchStoragemigrationV1StorageVersionMigrationListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['storagemigration_v1'],
      description:
        "watch individual changes to a list of StorageVersionMigration. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchStoragemigrationV1StorageVersionMigrationList',
    },
  })
  .get(
    '/apis/storagemigration.k8s.io/v1/watch/storageversionmigrations/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchStoragemigrationV1StorageVersionMigrationParams,
      query: ApisModel.watchStoragemigrationV1StorageVersionMigrationQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['storagemigration_v1'],
        description:
          "watch changes to an object of kind StorageVersionMigration. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
        operationId: 'watchStoragemigrationV1StorageVersionMigration',
      },
    },
  )
