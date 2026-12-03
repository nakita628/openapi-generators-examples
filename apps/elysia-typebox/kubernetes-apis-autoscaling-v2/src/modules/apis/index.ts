import { Elysia, t } from 'elysia'
import {
  IoK8sApiAutoscalingV2ContainerResourceMetricSourceSchema,
  IoK8sApiAutoscalingV2ContainerResourceMetricStatusSchema,
  IoK8sApiAutoscalingV2CrossVersionObjectReferenceSchema,
  IoK8sApiAutoscalingV2ExternalMetricSourceSchema,
  IoK8sApiAutoscalingV2ExternalMetricStatusSchema,
  IoK8sApiAutoscalingV2HPAScalingPolicySchema,
  IoK8sApiAutoscalingV2HPAScalingRulesSchema,
  IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema,
  IoK8sApiAutoscalingV2HorizontalPodAutoscalerBehaviorSchema,
  IoK8sApiAutoscalingV2HorizontalPodAutoscalerConditionSchema,
  IoK8sApiAutoscalingV2HorizontalPodAutoscalerListSchema,
  IoK8sApiAutoscalingV2HorizontalPodAutoscalerSpecSchema,
  IoK8sApiAutoscalingV2HorizontalPodAutoscalerStatusSchema,
  IoK8sApiAutoscalingV2MetricIdentifierSchema,
  IoK8sApiAutoscalingV2MetricSpecSchema,
  IoK8sApiAutoscalingV2MetricStatusSchema,
  IoK8sApiAutoscalingV2MetricTargetSchema,
  IoK8sApiAutoscalingV2MetricValueStatusSchema,
  IoK8sApiAutoscalingV2ObjectMetricSourceSchema,
  IoK8sApiAutoscalingV2ObjectMetricStatusSchema,
  IoK8sApiAutoscalingV2PodsMetricSourceSchema,
  IoK8sApiAutoscalingV2PodsMetricStatusSchema,
  IoK8sApiAutoscalingV2ResourceMetricSourceSchema,
  IoK8sApiAutoscalingV2ResourceMetricStatusSchema,
  IoK8sApimachineryPkgApiResourceQuantitySchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1FieldsV1Schema,
  IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema,
  IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema,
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
    IoK8sApiAutoscalingV2ContainerResourceMetricSource:
      IoK8sApiAutoscalingV2ContainerResourceMetricSourceSchema,
    IoK8sApiAutoscalingV2ContainerResourceMetricStatus:
      IoK8sApiAutoscalingV2ContainerResourceMetricStatusSchema,
    IoK8sApiAutoscalingV2CrossVersionObjectReference:
      IoK8sApiAutoscalingV2CrossVersionObjectReferenceSchema,
    IoK8sApiAutoscalingV2ExternalMetricSource: IoK8sApiAutoscalingV2ExternalMetricSourceSchema,
    IoK8sApiAutoscalingV2ExternalMetricStatus: IoK8sApiAutoscalingV2ExternalMetricStatusSchema,
    IoK8sApiAutoscalingV2HPAScalingPolicy: IoK8sApiAutoscalingV2HPAScalingPolicySchema,
    IoK8sApiAutoscalingV2HPAScalingRules: IoK8sApiAutoscalingV2HPAScalingRulesSchema,
    IoK8sApiAutoscalingV2HorizontalPodAutoscaler:
      IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema,
    IoK8sApiAutoscalingV2HorizontalPodAutoscalerBehavior:
      IoK8sApiAutoscalingV2HorizontalPodAutoscalerBehaviorSchema,
    IoK8sApiAutoscalingV2HorizontalPodAutoscalerCondition:
      IoK8sApiAutoscalingV2HorizontalPodAutoscalerConditionSchema,
    IoK8sApiAutoscalingV2HorizontalPodAutoscalerList:
      IoK8sApiAutoscalingV2HorizontalPodAutoscalerListSchema,
    IoK8sApiAutoscalingV2HorizontalPodAutoscalerSpec:
      IoK8sApiAutoscalingV2HorizontalPodAutoscalerSpecSchema,
    IoK8sApiAutoscalingV2HorizontalPodAutoscalerStatus:
      IoK8sApiAutoscalingV2HorizontalPodAutoscalerStatusSchema,
    IoK8sApiAutoscalingV2MetricIdentifier: IoK8sApiAutoscalingV2MetricIdentifierSchema,
    IoK8sApiAutoscalingV2MetricSpec: IoK8sApiAutoscalingV2MetricSpecSchema,
    IoK8sApiAutoscalingV2MetricStatus: IoK8sApiAutoscalingV2MetricStatusSchema,
    IoK8sApiAutoscalingV2MetricTarget: IoK8sApiAutoscalingV2MetricTargetSchema,
    IoK8sApiAutoscalingV2MetricValueStatus: IoK8sApiAutoscalingV2MetricValueStatusSchema,
    IoK8sApiAutoscalingV2ObjectMetricSource: IoK8sApiAutoscalingV2ObjectMetricSourceSchema,
    IoK8sApiAutoscalingV2ObjectMetricStatus: IoK8sApiAutoscalingV2ObjectMetricStatusSchema,
    IoK8sApiAutoscalingV2PodsMetricSource: IoK8sApiAutoscalingV2PodsMetricSourceSchema,
    IoK8sApiAutoscalingV2PodsMetricStatus: IoK8sApiAutoscalingV2PodsMetricStatusSchema,
    IoK8sApiAutoscalingV2ResourceMetricSource: IoK8sApiAutoscalingV2ResourceMetricSourceSchema,
    IoK8sApiAutoscalingV2ResourceMetricStatus: IoK8sApiAutoscalingV2ResourceMetricStatusSchema,
    IoK8sApimachineryPkgApiResourceQuantity: IoK8sApimachineryPkgApiResourceQuantitySchema,
    IoK8sApimachineryPkgApisMetaV1APIResource: IoK8sApimachineryPkgApisMetaV1APIResourceSchema,
    IoK8sApimachineryPkgApisMetaV1APIResourceList:
      IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
    IoK8sApimachineryPkgApisMetaV1FieldsV1: IoK8sApimachineryPkgApisMetaV1FieldsV1Schema,
    IoK8sApimachineryPkgApisMetaV1LabelSelector: IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema,
    IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirement:
      IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema,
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
  .get('/apis/autoscaling/v2', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1APIResourceList', 401: t.Void() },
    detail: {
      tags: ['autoscaling_v2'],
      description: 'get available resources',
      operationId: 'getAutoscalingV2APIResources',
    },
  })
  .get('/apis/autoscaling/v2/horizontalpodautoscalers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listAutoscalingV2HorizontalPodAutoscalerForAllNamespacesQuery,
    response: { 200: 'IoK8sApiAutoscalingV2HorizontalPodAutoscalerList', 401: t.Void() },
    detail: {
      tags: ['autoscaling_v2'],
      description: 'list or watch objects of kind HorizontalPodAutoscaler',
      operationId: 'listAutoscalingV2HorizontalPodAutoscalerForAllNamespaces',
    },
  })
  .get(
    '/apis/autoscaling/v2/namespaces/:namespace/horizontalpodautoscalers',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.listAutoscalingV2NamespacedHorizontalPodAutoscalerParams,
      query: ApisModel.listAutoscalingV2NamespacedHorizontalPodAutoscalerQuery,
      response: { 200: 'IoK8sApiAutoscalingV2HorizontalPodAutoscalerList', 401: t.Void() },
      detail: {
        tags: ['autoscaling_v2'],
        description: 'list or watch objects of kind HorizontalPodAutoscaler',
        operationId: 'listAutoscalingV2NamespacedHorizontalPodAutoscaler',
      },
    },
  )
  .post(
    '/apis/autoscaling/v2/namespaces/:namespace/horizontalpodautoscalers',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.createAutoscalingV2NamespacedHorizontalPodAutoscalerParams,
      query: ApisModel.createAutoscalingV2NamespacedHorizontalPodAutoscalerQuery,
      response: {
        200: 'IoK8sApiAutoscalingV2HorizontalPodAutoscaler',
        201: 'IoK8sApiAutoscalingV2HorizontalPodAutoscaler',
        202: 'IoK8sApiAutoscalingV2HorizontalPodAutoscaler',
        401: t.Void(),
      },
      detail: {
        tags: ['autoscaling_v2'],
        description: 'create a HorizontalPodAutoscaler',
        operationId: 'createAutoscalingV2NamespacedHorizontalPodAutoscaler',
      },
    },
  )
  .delete(
    '/apis/autoscaling/v2/namespaces/:namespace/horizontalpodautoscalers',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteAutoscalingV2CollectionNamespacedHorizontalPodAutoscalerParams,
      query: ApisModel.deleteAutoscalingV2CollectionNamespacedHorizontalPodAutoscalerQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
      detail: {
        tags: ['autoscaling_v2'],
        description: 'delete collection of HorizontalPodAutoscaler',
        operationId: 'deleteAutoscalingV2CollectionNamespacedHorizontalPodAutoscaler',
      },
    },
  )
  .get(
    '/apis/autoscaling/v2/namespaces/:namespace/horizontalpodautoscalers/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readAutoscalingV2NamespacedHorizontalPodAutoscalerParams,
      query: ApisModel.readAutoscalingV2NamespacedHorizontalPodAutoscalerQuery,
      response: { 200: 'IoK8sApiAutoscalingV2HorizontalPodAutoscaler', 401: t.Void() },
      detail: {
        tags: ['autoscaling_v2'],
        description: 'read the specified HorizontalPodAutoscaler',
        operationId: 'readAutoscalingV2NamespacedHorizontalPodAutoscaler',
      },
    },
  )
  .put(
    '/apis/autoscaling/v2/namespaces/:namespace/horizontalpodautoscalers/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceAutoscalingV2NamespacedHorizontalPodAutoscalerParams,
      query: ApisModel.replaceAutoscalingV2NamespacedHorizontalPodAutoscalerQuery,
      response: {
        200: 'IoK8sApiAutoscalingV2HorizontalPodAutoscaler',
        201: 'IoK8sApiAutoscalingV2HorizontalPodAutoscaler',
        401: t.Void(),
      },
      detail: {
        tags: ['autoscaling_v2'],
        description: 'replace the specified HorizontalPodAutoscaler',
        operationId: 'replaceAutoscalingV2NamespacedHorizontalPodAutoscaler',
      },
    },
  )
  .delete(
    '/apis/autoscaling/v2/namespaces/:namespace/horizontalpodautoscalers/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteAutoscalingV2NamespacedHorizontalPodAutoscalerParams,
      query: ApisModel.deleteAutoscalingV2NamespacedHorizontalPodAutoscalerQuery,
      response: {
        200: 'IoK8sApimachineryPkgApisMetaV1Status',
        202: 'IoK8sApimachineryPkgApisMetaV1Status',
        401: t.Void(),
      },
      detail: {
        tags: ['autoscaling_v2'],
        description: 'delete a HorizontalPodAutoscaler',
        operationId: 'deleteAutoscalingV2NamespacedHorizontalPodAutoscaler',
      },
    },
  )
  .patch(
    '/apis/autoscaling/v2/namespaces/:namespace/horizontalpodautoscalers/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchAutoscalingV2NamespacedHorizontalPodAutoscalerParams,
      query: ApisModel.patchAutoscalingV2NamespacedHorizontalPodAutoscalerQuery,
      response: {
        200: 'IoK8sApiAutoscalingV2HorizontalPodAutoscaler',
        201: 'IoK8sApiAutoscalingV2HorizontalPodAutoscaler',
        401: t.Void(),
      },
      detail: {
        tags: ['autoscaling_v2'],
        description: 'partially update the specified HorizontalPodAutoscaler',
        operationId: 'patchAutoscalingV2NamespacedHorizontalPodAutoscaler',
      },
    },
  )
  .get(
    '/apis/autoscaling/v2/namespaces/:namespace/horizontalpodautoscalers/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readAutoscalingV2NamespacedHorizontalPodAutoscalerStatusParams,
      query: ApisModel.readAutoscalingV2NamespacedHorizontalPodAutoscalerStatusQuery,
      response: { 200: 'IoK8sApiAutoscalingV2HorizontalPodAutoscaler', 401: t.Void() },
      detail: {
        tags: ['autoscaling_v2'],
        description: 'read status of the specified HorizontalPodAutoscaler',
        operationId: 'readAutoscalingV2NamespacedHorizontalPodAutoscalerStatus',
      },
    },
  )
  .put(
    '/apis/autoscaling/v2/namespaces/:namespace/horizontalpodautoscalers/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceAutoscalingV2NamespacedHorizontalPodAutoscalerStatusParams,
      query: ApisModel.replaceAutoscalingV2NamespacedHorizontalPodAutoscalerStatusQuery,
      response: {
        200: 'IoK8sApiAutoscalingV2HorizontalPodAutoscaler',
        201: 'IoK8sApiAutoscalingV2HorizontalPodAutoscaler',
        401: t.Void(),
      },
      detail: {
        tags: ['autoscaling_v2'],
        description: 'replace status of the specified HorizontalPodAutoscaler',
        operationId: 'replaceAutoscalingV2NamespacedHorizontalPodAutoscalerStatus',
      },
    },
  )
  .patch(
    '/apis/autoscaling/v2/namespaces/:namespace/horizontalpodautoscalers/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchAutoscalingV2NamespacedHorizontalPodAutoscalerStatusParams,
      query: ApisModel.patchAutoscalingV2NamespacedHorizontalPodAutoscalerStatusQuery,
      response: {
        200: 'IoK8sApiAutoscalingV2HorizontalPodAutoscaler',
        201: 'IoK8sApiAutoscalingV2HorizontalPodAutoscaler',
        401: t.Void(),
      },
      detail: {
        tags: ['autoscaling_v2'],
        description: 'partially update status of the specified HorizontalPodAutoscaler',
        operationId: 'patchAutoscalingV2NamespacedHorizontalPodAutoscalerStatus',
      },
    },
  )
  .get('/apis/autoscaling/v2/watch/horizontalpodautoscalers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchAutoscalingV2HorizontalPodAutoscalerListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['autoscaling_v2'],
      description:
        "watch individual changes to a list of HorizontalPodAutoscaler. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAutoscalingV2HorizontalPodAutoscalerListForAllNamespaces',
    },
  })
  .get(
    '/apis/autoscaling/v2/watch/namespaces/:namespace/horizontalpodautoscalers',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchAutoscalingV2NamespacedHorizontalPodAutoscalerListParams,
      query: ApisModel.watchAutoscalingV2NamespacedHorizontalPodAutoscalerListQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['autoscaling_v2'],
        description:
          "watch individual changes to a list of HorizontalPodAutoscaler. deprecated: use the 'watch' parameter with a list operation instead.",
        operationId: 'watchAutoscalingV2NamespacedHorizontalPodAutoscalerList',
      },
    },
  )
  .get(
    '/apis/autoscaling/v2/watch/namespaces/:namespace/horizontalpodautoscalers/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchAutoscalingV2NamespacedHorizontalPodAutoscalerParams,
      query: ApisModel.watchAutoscalingV2NamespacedHorizontalPodAutoscalerQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['autoscaling_v2'],
        description:
          "watch changes to an object of kind HorizontalPodAutoscaler. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
        operationId: 'watchAutoscalingV2NamespacedHorizontalPodAutoscaler',
      },
    },
  )
