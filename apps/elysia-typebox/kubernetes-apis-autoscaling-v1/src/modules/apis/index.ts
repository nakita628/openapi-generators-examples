import { Elysia, t } from 'elysia'
import {
  IoK8sApiAutoscalingV1CrossVersionObjectReferenceSchema,
  IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema,
  IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema,
  IoK8sApiAutoscalingV1HorizontalPodAutoscalerSpecSchema,
  IoK8sApiAutoscalingV1HorizontalPodAutoscalerStatusSchema,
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
    IoK8sApiAutoscalingV1CrossVersionObjectReference:
      IoK8sApiAutoscalingV1CrossVersionObjectReferenceSchema,
    IoK8sApiAutoscalingV1HorizontalPodAutoscaler:
      IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema,
    IoK8sApiAutoscalingV1HorizontalPodAutoscalerList:
      IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema,
    IoK8sApiAutoscalingV1HorizontalPodAutoscalerSpec:
      IoK8sApiAutoscalingV1HorizontalPodAutoscalerSpecSchema,
    IoK8sApiAutoscalingV1HorizontalPodAutoscalerStatus:
      IoK8sApiAutoscalingV1HorizontalPodAutoscalerStatusSchema,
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
  .get('/apis/autoscaling/v1', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1APIResourceList', 401: t.Void() },
    detail: {
      tags: ['autoscaling_v1'],
      description: 'get available resources',
      operationId: 'getAutoscalingV1APIResources',
    },
  })
  .get('/apis/autoscaling/v1/horizontalpodautoscalers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listAutoscalingV1HorizontalPodAutoscalerForAllNamespacesQuery,
    response: { 200: 'IoK8sApiAutoscalingV1HorizontalPodAutoscalerList', 401: t.Void() },
    detail: {
      tags: ['autoscaling_v1'],
      description: 'list or watch objects of kind HorizontalPodAutoscaler',
      operationId: 'listAutoscalingV1HorizontalPodAutoscalerForAllNamespaces',
    },
  })
  .get(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.listAutoscalingV1NamespacedHorizontalPodAutoscalerParams,
      query: ApisModel.listAutoscalingV1NamespacedHorizontalPodAutoscalerQuery,
      response: { 200: 'IoK8sApiAutoscalingV1HorizontalPodAutoscalerList', 401: t.Void() },
      detail: {
        tags: ['autoscaling_v1'],
        description: 'list or watch objects of kind HorizontalPodAutoscaler',
        operationId: 'listAutoscalingV1NamespacedHorizontalPodAutoscaler',
      },
    },
  )
  .post(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.createAutoscalingV1NamespacedHorizontalPodAutoscalerParams,
      query: ApisModel.createAutoscalingV1NamespacedHorizontalPodAutoscalerQuery,
      response: {
        200: 'IoK8sApiAutoscalingV1HorizontalPodAutoscaler',
        201: 'IoK8sApiAutoscalingV1HorizontalPodAutoscaler',
        202: 'IoK8sApiAutoscalingV1HorizontalPodAutoscaler',
        401: t.Void(),
      },
      detail: {
        tags: ['autoscaling_v1'],
        description: 'create a HorizontalPodAutoscaler',
        operationId: 'createAutoscalingV1NamespacedHorizontalPodAutoscaler',
      },
    },
  )
  .delete(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteAutoscalingV1CollectionNamespacedHorizontalPodAutoscalerParams,
      query: ApisModel.deleteAutoscalingV1CollectionNamespacedHorizontalPodAutoscalerQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
      detail: {
        tags: ['autoscaling_v1'],
        description: 'delete collection of HorizontalPodAutoscaler',
        operationId: 'deleteAutoscalingV1CollectionNamespacedHorizontalPodAutoscaler',
      },
    },
  )
  .get(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readAutoscalingV1NamespacedHorizontalPodAutoscalerParams,
      query: ApisModel.readAutoscalingV1NamespacedHorizontalPodAutoscalerQuery,
      response: { 200: 'IoK8sApiAutoscalingV1HorizontalPodAutoscaler', 401: t.Void() },
      detail: {
        tags: ['autoscaling_v1'],
        description: 'read the specified HorizontalPodAutoscaler',
        operationId: 'readAutoscalingV1NamespacedHorizontalPodAutoscaler',
      },
    },
  )
  .put(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceAutoscalingV1NamespacedHorizontalPodAutoscalerParams,
      query: ApisModel.replaceAutoscalingV1NamespacedHorizontalPodAutoscalerQuery,
      response: {
        200: 'IoK8sApiAutoscalingV1HorizontalPodAutoscaler',
        201: 'IoK8sApiAutoscalingV1HorizontalPodAutoscaler',
        401: t.Void(),
      },
      detail: {
        tags: ['autoscaling_v1'],
        description: 'replace the specified HorizontalPodAutoscaler',
        operationId: 'replaceAutoscalingV1NamespacedHorizontalPodAutoscaler',
      },
    },
  )
  .delete(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteAutoscalingV1NamespacedHorizontalPodAutoscalerParams,
      query: ApisModel.deleteAutoscalingV1NamespacedHorizontalPodAutoscalerQuery,
      response: {
        200: 'IoK8sApimachineryPkgApisMetaV1Status',
        202: 'IoK8sApimachineryPkgApisMetaV1Status',
        401: t.Void(),
      },
      detail: {
        tags: ['autoscaling_v1'],
        description: 'delete a HorizontalPodAutoscaler',
        operationId: 'deleteAutoscalingV1NamespacedHorizontalPodAutoscaler',
      },
    },
  )
  .patch(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchAutoscalingV1NamespacedHorizontalPodAutoscalerParams,
      query: ApisModel.patchAutoscalingV1NamespacedHorizontalPodAutoscalerQuery,
      response: {
        200: 'IoK8sApiAutoscalingV1HorizontalPodAutoscaler',
        201: 'IoK8sApiAutoscalingV1HorizontalPodAutoscaler',
        401: t.Void(),
      },
      detail: {
        tags: ['autoscaling_v1'],
        description: 'partially update the specified HorizontalPodAutoscaler',
        operationId: 'patchAutoscalingV1NamespacedHorizontalPodAutoscaler',
      },
    },
  )
  .get(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readAutoscalingV1NamespacedHorizontalPodAutoscalerStatusParams,
      query: ApisModel.readAutoscalingV1NamespacedHorizontalPodAutoscalerStatusQuery,
      response: { 200: 'IoK8sApiAutoscalingV1HorizontalPodAutoscaler', 401: t.Void() },
      detail: {
        tags: ['autoscaling_v1'],
        description: 'read status of the specified HorizontalPodAutoscaler',
        operationId: 'readAutoscalingV1NamespacedHorizontalPodAutoscalerStatus',
      },
    },
  )
  .put(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceAutoscalingV1NamespacedHorizontalPodAutoscalerStatusParams,
      query: ApisModel.replaceAutoscalingV1NamespacedHorizontalPodAutoscalerStatusQuery,
      response: {
        200: 'IoK8sApiAutoscalingV1HorizontalPodAutoscaler',
        201: 'IoK8sApiAutoscalingV1HorizontalPodAutoscaler',
        401: t.Void(),
      },
      detail: {
        tags: ['autoscaling_v1'],
        description: 'replace status of the specified HorizontalPodAutoscaler',
        operationId: 'replaceAutoscalingV1NamespacedHorizontalPodAutoscalerStatus',
      },
    },
  )
  .patch(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchAutoscalingV1NamespacedHorizontalPodAutoscalerStatusParams,
      query: ApisModel.patchAutoscalingV1NamespacedHorizontalPodAutoscalerStatusQuery,
      response: {
        200: 'IoK8sApiAutoscalingV1HorizontalPodAutoscaler',
        201: 'IoK8sApiAutoscalingV1HorizontalPodAutoscaler',
        401: t.Void(),
      },
      detail: {
        tags: ['autoscaling_v1'],
        description: 'partially update status of the specified HorizontalPodAutoscaler',
        operationId: 'patchAutoscalingV1NamespacedHorizontalPodAutoscalerStatus',
      },
    },
  )
  .get('/apis/autoscaling/v1/watch/horizontalpodautoscalers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchAutoscalingV1HorizontalPodAutoscalerListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['autoscaling_v1'],
      description:
        "watch individual changes to a list of HorizontalPodAutoscaler. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAutoscalingV1HorizontalPodAutoscalerListForAllNamespaces',
    },
  })
  .get(
    '/apis/autoscaling/v1/watch/namespaces/:namespace/horizontalpodautoscalers',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchAutoscalingV1NamespacedHorizontalPodAutoscalerListParams,
      query: ApisModel.watchAutoscalingV1NamespacedHorizontalPodAutoscalerListQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['autoscaling_v1'],
        description:
          "watch individual changes to a list of HorizontalPodAutoscaler. deprecated: use the 'watch' parameter with a list operation instead.",
        operationId: 'watchAutoscalingV1NamespacedHorizontalPodAutoscalerList',
      },
    },
  )
  .get(
    '/apis/autoscaling/v1/watch/namespaces/:namespace/horizontalpodautoscalers/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchAutoscalingV1NamespacedHorizontalPodAutoscalerParams,
      query: ApisModel.watchAutoscalingV1NamespacedHorizontalPodAutoscalerQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['autoscaling_v1'],
        description:
          "watch changes to an object of kind HorizontalPodAutoscaler. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
        operationId: 'watchAutoscalingV1NamespacedHorizontalPodAutoscaler',
      },
    },
  )
