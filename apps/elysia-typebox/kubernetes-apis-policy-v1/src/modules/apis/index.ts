import { Elysia, t } from 'elysia'
import {
  IoK8sApiPolicyV1PodDisruptionBudgetSchema,
  IoK8sApiPolicyV1PodDisruptionBudgetListSchema,
  IoK8sApiPolicyV1PodDisruptionBudgetSpecSchema,
  IoK8sApiPolicyV1PodDisruptionBudgetStatusSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1ConditionSchema,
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
  IoK8sApimachineryPkgUtilIntstrIntOrStringSchema,
} from '../../components/schemas'
import { ApisModel } from './model'

export const apis = new Elysia()
  .model({
    IoK8sApiPolicyV1PodDisruptionBudget: IoK8sApiPolicyV1PodDisruptionBudgetSchema,
    IoK8sApiPolicyV1PodDisruptionBudgetList: IoK8sApiPolicyV1PodDisruptionBudgetListSchema,
    IoK8sApiPolicyV1PodDisruptionBudgetSpec: IoK8sApiPolicyV1PodDisruptionBudgetSpecSchema,
    IoK8sApiPolicyV1PodDisruptionBudgetStatus: IoK8sApiPolicyV1PodDisruptionBudgetStatusSchema,
    IoK8sApimachineryPkgApisMetaV1APIResource: IoK8sApimachineryPkgApisMetaV1APIResourceSchema,
    IoK8sApimachineryPkgApisMetaV1APIResourceList:
      IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
    IoK8sApimachineryPkgApisMetaV1Condition: IoK8sApimachineryPkgApisMetaV1ConditionSchema,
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
    IoK8sApimachineryPkgUtilIntstrIntOrString: IoK8sApimachineryPkgUtilIntstrIntOrStringSchema,
  })
  .get('/apis/policy/v1', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1APIResourceList', 401: t.Void() },
    detail: {
      tags: ['policy_v1'],
      description: 'get available resources',
      operationId: 'getPolicyV1APIResources',
    },
  })
  .get('/apis/policy/v1/namespaces/:namespace/poddisruptionbudgets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.listPolicyV1NamespacedPodDisruptionBudgetParams,
    query: ApisModel.listPolicyV1NamespacedPodDisruptionBudgetQuery,
    response: { 200: 'IoK8sApiPolicyV1PodDisruptionBudgetList', 401: t.Void() },
    detail: {
      tags: ['policy_v1'],
      description: 'list or watch objects of kind PodDisruptionBudget',
      operationId: 'listPolicyV1NamespacedPodDisruptionBudget',
    },
  })
  .post('/apis/policy/v1/namespaces/:namespace/poddisruptionbudgets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.createPolicyV1NamespacedPodDisruptionBudgetParams,
    query: ApisModel.createPolicyV1NamespacedPodDisruptionBudgetQuery,
    response: {
      200: 'IoK8sApiPolicyV1PodDisruptionBudget',
      201: 'IoK8sApiPolicyV1PodDisruptionBudget',
      202: 'IoK8sApiPolicyV1PodDisruptionBudget',
      401: t.Void(),
    },
    detail: {
      tags: ['policy_v1'],
      description: 'create a PodDisruptionBudget',
      operationId: 'createPolicyV1NamespacedPodDisruptionBudget',
    },
  })
  .delete('/apis/policy/v1/namespaces/:namespace/poddisruptionbudgets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deletePolicyV1CollectionNamespacedPodDisruptionBudgetParams,
    query: ApisModel.deletePolicyV1CollectionNamespacedPodDisruptionBudgetQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['policy_v1'],
      description: 'delete collection of PodDisruptionBudget',
      operationId: 'deletePolicyV1CollectionNamespacedPodDisruptionBudget',
    },
  })
  .get(
    '/apis/policy/v1/namespaces/:namespace/poddisruptionbudgets/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readPolicyV1NamespacedPodDisruptionBudgetParams,
      query: ApisModel.readPolicyV1NamespacedPodDisruptionBudgetQuery,
      response: { 200: 'IoK8sApiPolicyV1PodDisruptionBudget', 401: t.Void() },
      detail: {
        tags: ['policy_v1'],
        description: 'read the specified PodDisruptionBudget',
        operationId: 'readPolicyV1NamespacedPodDisruptionBudget',
      },
    },
  )
  .put(
    '/apis/policy/v1/namespaces/:namespace/poddisruptionbudgets/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replacePolicyV1NamespacedPodDisruptionBudgetParams,
      query: ApisModel.replacePolicyV1NamespacedPodDisruptionBudgetQuery,
      response: {
        200: 'IoK8sApiPolicyV1PodDisruptionBudget',
        201: 'IoK8sApiPolicyV1PodDisruptionBudget',
        401: t.Void(),
      },
      detail: {
        tags: ['policy_v1'],
        description: 'replace the specified PodDisruptionBudget',
        operationId: 'replacePolicyV1NamespacedPodDisruptionBudget',
      },
    },
  )
  .delete(
    '/apis/policy/v1/namespaces/:namespace/poddisruptionbudgets/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deletePolicyV1NamespacedPodDisruptionBudgetParams,
      query: ApisModel.deletePolicyV1NamespacedPodDisruptionBudgetQuery,
      response: {
        200: 'IoK8sApimachineryPkgApisMetaV1Status',
        202: 'IoK8sApimachineryPkgApisMetaV1Status',
        401: t.Void(),
      },
      detail: {
        tags: ['policy_v1'],
        description: 'delete a PodDisruptionBudget',
        operationId: 'deletePolicyV1NamespacedPodDisruptionBudget',
      },
    },
  )
  .patch(
    '/apis/policy/v1/namespaces/:namespace/poddisruptionbudgets/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchPolicyV1NamespacedPodDisruptionBudgetParams,
      query: ApisModel.patchPolicyV1NamespacedPodDisruptionBudgetQuery,
      response: {
        200: 'IoK8sApiPolicyV1PodDisruptionBudget',
        201: 'IoK8sApiPolicyV1PodDisruptionBudget',
        401: t.Void(),
      },
      detail: {
        tags: ['policy_v1'],
        description: 'partially update the specified PodDisruptionBudget',
        operationId: 'patchPolicyV1NamespacedPodDisruptionBudget',
      },
    },
  )
  .get(
    '/apis/policy/v1/namespaces/:namespace/poddisruptionbudgets/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readPolicyV1NamespacedPodDisruptionBudgetStatusParams,
      query: ApisModel.readPolicyV1NamespacedPodDisruptionBudgetStatusQuery,
      response: { 200: 'IoK8sApiPolicyV1PodDisruptionBudget', 401: t.Void() },
      detail: {
        tags: ['policy_v1'],
        description: 'read status of the specified PodDisruptionBudget',
        operationId: 'readPolicyV1NamespacedPodDisruptionBudgetStatus',
      },
    },
  )
  .put(
    '/apis/policy/v1/namespaces/:namespace/poddisruptionbudgets/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replacePolicyV1NamespacedPodDisruptionBudgetStatusParams,
      query: ApisModel.replacePolicyV1NamespacedPodDisruptionBudgetStatusQuery,
      response: {
        200: 'IoK8sApiPolicyV1PodDisruptionBudget',
        201: 'IoK8sApiPolicyV1PodDisruptionBudget',
        401: t.Void(),
      },
      detail: {
        tags: ['policy_v1'],
        description: 'replace status of the specified PodDisruptionBudget',
        operationId: 'replacePolicyV1NamespacedPodDisruptionBudgetStatus',
      },
    },
  )
  .patch(
    '/apis/policy/v1/namespaces/:namespace/poddisruptionbudgets/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchPolicyV1NamespacedPodDisruptionBudgetStatusParams,
      query: ApisModel.patchPolicyV1NamespacedPodDisruptionBudgetStatusQuery,
      response: {
        200: 'IoK8sApiPolicyV1PodDisruptionBudget',
        201: 'IoK8sApiPolicyV1PodDisruptionBudget',
        401: t.Void(),
      },
      detail: {
        tags: ['policy_v1'],
        description: 'partially update status of the specified PodDisruptionBudget',
        operationId: 'patchPolicyV1NamespacedPodDisruptionBudgetStatus',
      },
    },
  )
  .get('/apis/policy/v1/poddisruptionbudgets', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listPolicyV1PodDisruptionBudgetForAllNamespacesQuery,
    response: { 200: 'IoK8sApiPolicyV1PodDisruptionBudgetList', 401: t.Void() },
    detail: {
      tags: ['policy_v1'],
      description: 'list or watch objects of kind PodDisruptionBudget',
      operationId: 'listPolicyV1PodDisruptionBudgetForAllNamespaces',
    },
  })
  .get(
    '/apis/policy/v1/watch/namespaces/:namespace/poddisruptionbudgets',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchPolicyV1NamespacedPodDisruptionBudgetListParams,
      query: ApisModel.watchPolicyV1NamespacedPodDisruptionBudgetListQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['policy_v1'],
        description:
          "watch individual changes to a list of PodDisruptionBudget. deprecated: use the 'watch' parameter with a list operation instead.",
        operationId: 'watchPolicyV1NamespacedPodDisruptionBudgetList',
      },
    },
  )
  .get(
    '/apis/policy/v1/watch/namespaces/:namespace/poddisruptionbudgets/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchPolicyV1NamespacedPodDisruptionBudgetParams,
      query: ApisModel.watchPolicyV1NamespacedPodDisruptionBudgetQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['policy_v1'],
        description:
          "watch changes to an object of kind PodDisruptionBudget. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
        operationId: 'watchPolicyV1NamespacedPodDisruptionBudget',
      },
    },
  )
  .get('/apis/policy/v1/watch/poddisruptionbudgets', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchPolicyV1PodDisruptionBudgetListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['policy_v1'],
      description:
        "watch individual changes to a list of PodDisruptionBudget. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchPolicyV1PodDisruptionBudgetListForAllNamespaces',
    },
  })
