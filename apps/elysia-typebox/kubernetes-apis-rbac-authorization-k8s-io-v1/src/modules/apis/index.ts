import { Elysia, t } from 'elysia'
import {
  IoK8sApiRbacV1AggregationRuleSchema,
  IoK8sApiRbacV1ClusterRoleSchema,
  IoK8sApiRbacV1ClusterRoleBindingSchema,
  IoK8sApiRbacV1ClusterRoleBindingListSchema,
  IoK8sApiRbacV1ClusterRoleListSchema,
  IoK8sApiRbacV1PolicyRuleSchema,
  IoK8sApiRbacV1RoleSchema,
  IoK8sApiRbacV1RoleBindingSchema,
  IoK8sApiRbacV1RoleBindingListSchema,
  IoK8sApiRbacV1RoleListSchema,
  IoK8sApiRbacV1RoleRefSchema,
  IoK8sApiRbacV1SubjectSchema,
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
    IoK8sApiRbacV1AggregationRule: IoK8sApiRbacV1AggregationRuleSchema,
    IoK8sApiRbacV1ClusterRole: IoK8sApiRbacV1ClusterRoleSchema,
    IoK8sApiRbacV1ClusterRoleBinding: IoK8sApiRbacV1ClusterRoleBindingSchema,
    IoK8sApiRbacV1ClusterRoleBindingList: IoK8sApiRbacV1ClusterRoleBindingListSchema,
    IoK8sApiRbacV1ClusterRoleList: IoK8sApiRbacV1ClusterRoleListSchema,
    IoK8sApiRbacV1PolicyRule: IoK8sApiRbacV1PolicyRuleSchema,
    IoK8sApiRbacV1Role: IoK8sApiRbacV1RoleSchema,
    IoK8sApiRbacV1RoleBinding: IoK8sApiRbacV1RoleBindingSchema,
    IoK8sApiRbacV1RoleBindingList: IoK8sApiRbacV1RoleBindingListSchema,
    IoK8sApiRbacV1RoleList: IoK8sApiRbacV1RoleListSchema,
    IoK8sApiRbacV1RoleRef: IoK8sApiRbacV1RoleRefSchema,
    IoK8sApiRbacV1Subject: IoK8sApiRbacV1SubjectSchema,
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
  .get('/apis/rbac.authorization.k8s.io/v1', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1APIResourceList', 401: t.Void() },
    detail: {
      tags: ['rbacAuthorization_v1'],
      description: 'get available resources',
      operationId: 'getRbacAuthorizationV1APIResources',
    },
  })
  .get('/apis/rbac.authorization.k8s.io/v1/clusterrolebindings', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listRbacAuthorizationV1ClusterRoleBindingQuery,
    response: { 200: 'IoK8sApiRbacV1ClusterRoleBindingList', 401: t.Void() },
    detail: {
      tags: ['rbacAuthorization_v1'],
      description: 'list or watch objects of kind ClusterRoleBinding',
      operationId: 'listRbacAuthorizationV1ClusterRoleBinding',
    },
  })
  .post('/apis/rbac.authorization.k8s.io/v1/clusterrolebindings', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createRbacAuthorizationV1ClusterRoleBindingQuery,
    response: {
      200: 'IoK8sApiRbacV1ClusterRoleBinding',
      201: 'IoK8sApiRbacV1ClusterRoleBinding',
      202: 'IoK8sApiRbacV1ClusterRoleBinding',
      401: t.Void(),
    },
    detail: {
      tags: ['rbacAuthorization_v1'],
      description: 'create a ClusterRoleBinding',
      operationId: 'createRbacAuthorizationV1ClusterRoleBinding',
    },
  })
  .delete('/apis/rbac.authorization.k8s.io/v1/clusterrolebindings', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.deleteRbacAuthorizationV1CollectionClusterRoleBindingQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['rbacAuthorization_v1'],
      description: 'delete collection of ClusterRoleBinding',
      operationId: 'deleteRbacAuthorizationV1CollectionClusterRoleBinding',
    },
  })
  .get('/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readRbacAuthorizationV1ClusterRoleBindingParams,
    query: ApisModel.readRbacAuthorizationV1ClusterRoleBindingQuery,
    response: { 200: 'IoK8sApiRbacV1ClusterRoleBinding', 401: t.Void() },
    detail: {
      tags: ['rbacAuthorization_v1'],
      description: 'read the specified ClusterRoleBinding',
      operationId: 'readRbacAuthorizationV1ClusterRoleBinding',
    },
  })
  .put('/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceRbacAuthorizationV1ClusterRoleBindingParams,
    query: ApisModel.replaceRbacAuthorizationV1ClusterRoleBindingQuery,
    response: {
      200: 'IoK8sApiRbacV1ClusterRoleBinding',
      201: 'IoK8sApiRbacV1ClusterRoleBinding',
      401: t.Void(),
    },
    detail: {
      tags: ['rbacAuthorization_v1'],
      description: 'replace the specified ClusterRoleBinding',
      operationId: 'replaceRbacAuthorizationV1ClusterRoleBinding',
    },
  })
  .delete(
    '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteRbacAuthorizationV1ClusterRoleBindingParams,
      query: ApisModel.deleteRbacAuthorizationV1ClusterRoleBindingQuery,
      response: {
        200: 'IoK8sApimachineryPkgApisMetaV1Status',
        202: 'IoK8sApimachineryPkgApisMetaV1Status',
        401: t.Void(),
      },
      detail: {
        tags: ['rbacAuthorization_v1'],
        description: 'delete a ClusterRoleBinding',
        operationId: 'deleteRbacAuthorizationV1ClusterRoleBinding',
      },
    },
  )
  .patch(
    '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchRbacAuthorizationV1ClusterRoleBindingParams,
      query: ApisModel.patchRbacAuthorizationV1ClusterRoleBindingQuery,
      response: {
        200: 'IoK8sApiRbacV1ClusterRoleBinding',
        201: 'IoK8sApiRbacV1ClusterRoleBinding',
        401: t.Void(),
      },
      detail: {
        tags: ['rbacAuthorization_v1'],
        description: 'partially update the specified ClusterRoleBinding',
        operationId: 'patchRbacAuthorizationV1ClusterRoleBinding',
      },
    },
  )
  .get('/apis/rbac.authorization.k8s.io/v1/clusterroles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listRbacAuthorizationV1ClusterRoleQuery,
    response: { 200: 'IoK8sApiRbacV1ClusterRoleList', 401: t.Void() },
    detail: {
      tags: ['rbacAuthorization_v1'],
      description: 'list or watch objects of kind ClusterRole',
      operationId: 'listRbacAuthorizationV1ClusterRole',
    },
  })
  .post('/apis/rbac.authorization.k8s.io/v1/clusterroles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createRbacAuthorizationV1ClusterRoleQuery,
    response: {
      200: 'IoK8sApiRbacV1ClusterRole',
      201: 'IoK8sApiRbacV1ClusterRole',
      202: 'IoK8sApiRbacV1ClusterRole',
      401: t.Void(),
    },
    detail: {
      tags: ['rbacAuthorization_v1'],
      description: 'create a ClusterRole',
      operationId: 'createRbacAuthorizationV1ClusterRole',
    },
  })
  .delete('/apis/rbac.authorization.k8s.io/v1/clusterroles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.deleteRbacAuthorizationV1CollectionClusterRoleQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['rbacAuthorization_v1'],
      description: 'delete collection of ClusterRole',
      operationId: 'deleteRbacAuthorizationV1CollectionClusterRole',
    },
  })
  .get('/apis/rbac.authorization.k8s.io/v1/clusterroles/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readRbacAuthorizationV1ClusterRoleParams,
    query: ApisModel.readRbacAuthorizationV1ClusterRoleQuery,
    response: { 200: 'IoK8sApiRbacV1ClusterRole', 401: t.Void() },
    detail: {
      tags: ['rbacAuthorization_v1'],
      description: 'read the specified ClusterRole',
      operationId: 'readRbacAuthorizationV1ClusterRole',
    },
  })
  .put('/apis/rbac.authorization.k8s.io/v1/clusterroles/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceRbacAuthorizationV1ClusterRoleParams,
    query: ApisModel.replaceRbacAuthorizationV1ClusterRoleQuery,
    response: { 200: 'IoK8sApiRbacV1ClusterRole', 201: 'IoK8sApiRbacV1ClusterRole', 401: t.Void() },
    detail: {
      tags: ['rbacAuthorization_v1'],
      description: 'replace the specified ClusterRole',
      operationId: 'replaceRbacAuthorizationV1ClusterRole',
    },
  })
  .delete('/apis/rbac.authorization.k8s.io/v1/clusterroles/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteRbacAuthorizationV1ClusterRoleParams,
    query: ApisModel.deleteRbacAuthorizationV1ClusterRoleQuery,
    response: {
      200: 'IoK8sApimachineryPkgApisMetaV1Status',
      202: 'IoK8sApimachineryPkgApisMetaV1Status',
      401: t.Void(),
    },
    detail: {
      tags: ['rbacAuthorization_v1'],
      description: 'delete a ClusterRole',
      operationId: 'deleteRbacAuthorizationV1ClusterRole',
    },
  })
  .patch('/apis/rbac.authorization.k8s.io/v1/clusterroles/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.patchRbacAuthorizationV1ClusterRoleParams,
    query: ApisModel.patchRbacAuthorizationV1ClusterRoleQuery,
    response: { 200: 'IoK8sApiRbacV1ClusterRole', 201: 'IoK8sApiRbacV1ClusterRole', 401: t.Void() },
    detail: {
      tags: ['rbacAuthorization_v1'],
      description: 'partially update the specified ClusterRole',
      operationId: 'patchRbacAuthorizationV1ClusterRole',
    },
  })
  .get(
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/rolebindings',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.listRbacAuthorizationV1NamespacedRoleBindingParams,
      query: ApisModel.listRbacAuthorizationV1NamespacedRoleBindingQuery,
      response: { 200: 'IoK8sApiRbacV1RoleBindingList', 401: t.Void() },
      detail: {
        tags: ['rbacAuthorization_v1'],
        description: 'list or watch objects of kind RoleBinding',
        operationId: 'listRbacAuthorizationV1NamespacedRoleBinding',
      },
    },
  )
  .post(
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/rolebindings',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.createRbacAuthorizationV1NamespacedRoleBindingParams,
      query: ApisModel.createRbacAuthorizationV1NamespacedRoleBindingQuery,
      response: {
        200: 'IoK8sApiRbacV1RoleBinding',
        201: 'IoK8sApiRbacV1RoleBinding',
        202: 'IoK8sApiRbacV1RoleBinding',
        401: t.Void(),
      },
      detail: {
        tags: ['rbacAuthorization_v1'],
        description: 'create a RoleBinding',
        operationId: 'createRbacAuthorizationV1NamespacedRoleBinding',
      },
    },
  )
  .delete(
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/rolebindings',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteRbacAuthorizationV1CollectionNamespacedRoleBindingParams,
      query: ApisModel.deleteRbacAuthorizationV1CollectionNamespacedRoleBindingQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
      detail: {
        tags: ['rbacAuthorization_v1'],
        description: 'delete collection of RoleBinding',
        operationId: 'deleteRbacAuthorizationV1CollectionNamespacedRoleBinding',
      },
    },
  )
  .get(
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/rolebindings/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readRbacAuthorizationV1NamespacedRoleBindingParams,
      query: ApisModel.readRbacAuthorizationV1NamespacedRoleBindingQuery,
      response: { 200: 'IoK8sApiRbacV1RoleBinding', 401: t.Void() },
      detail: {
        tags: ['rbacAuthorization_v1'],
        description: 'read the specified RoleBinding',
        operationId: 'readRbacAuthorizationV1NamespacedRoleBinding',
      },
    },
  )
  .put(
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/rolebindings/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceRbacAuthorizationV1NamespacedRoleBindingParams,
      query: ApisModel.replaceRbacAuthorizationV1NamespacedRoleBindingQuery,
      response: {
        200: 'IoK8sApiRbacV1RoleBinding',
        201: 'IoK8sApiRbacV1RoleBinding',
        401: t.Void(),
      },
      detail: {
        tags: ['rbacAuthorization_v1'],
        description: 'replace the specified RoleBinding',
        operationId: 'replaceRbacAuthorizationV1NamespacedRoleBinding',
      },
    },
  )
  .delete(
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/rolebindings/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteRbacAuthorizationV1NamespacedRoleBindingParams,
      query: ApisModel.deleteRbacAuthorizationV1NamespacedRoleBindingQuery,
      response: {
        200: 'IoK8sApimachineryPkgApisMetaV1Status',
        202: 'IoK8sApimachineryPkgApisMetaV1Status',
        401: t.Void(),
      },
      detail: {
        tags: ['rbacAuthorization_v1'],
        description: 'delete a RoleBinding',
        operationId: 'deleteRbacAuthorizationV1NamespacedRoleBinding',
      },
    },
  )
  .patch(
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/rolebindings/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchRbacAuthorizationV1NamespacedRoleBindingParams,
      query: ApisModel.patchRbacAuthorizationV1NamespacedRoleBindingQuery,
      response: {
        200: 'IoK8sApiRbacV1RoleBinding',
        201: 'IoK8sApiRbacV1RoleBinding',
        401: t.Void(),
      },
      detail: {
        tags: ['rbacAuthorization_v1'],
        description: 'partially update the specified RoleBinding',
        operationId: 'patchRbacAuthorizationV1NamespacedRoleBinding',
      },
    },
  )
  .get(
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/roles',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.listRbacAuthorizationV1NamespacedRoleParams,
      query: ApisModel.listRbacAuthorizationV1NamespacedRoleQuery,
      response: { 200: 'IoK8sApiRbacV1RoleList', 401: t.Void() },
      detail: {
        tags: ['rbacAuthorization_v1'],
        description: 'list or watch objects of kind Role',
        operationId: 'listRbacAuthorizationV1NamespacedRole',
      },
    },
  )
  .post(
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/roles',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.createRbacAuthorizationV1NamespacedRoleParams,
      query: ApisModel.createRbacAuthorizationV1NamespacedRoleQuery,
      response: {
        200: 'IoK8sApiRbacV1Role',
        201: 'IoK8sApiRbacV1Role',
        202: 'IoK8sApiRbacV1Role',
        401: t.Void(),
      },
      detail: {
        tags: ['rbacAuthorization_v1'],
        description: 'create a Role',
        operationId: 'createRbacAuthorizationV1NamespacedRole',
      },
    },
  )
  .delete(
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/roles',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteRbacAuthorizationV1CollectionNamespacedRoleParams,
      query: ApisModel.deleteRbacAuthorizationV1CollectionNamespacedRoleQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
      detail: {
        tags: ['rbacAuthorization_v1'],
        description: 'delete collection of Role',
        operationId: 'deleteRbacAuthorizationV1CollectionNamespacedRole',
      },
    },
  )
  .get(
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/roles/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readRbacAuthorizationV1NamespacedRoleParams,
      query: ApisModel.readRbacAuthorizationV1NamespacedRoleQuery,
      response: { 200: 'IoK8sApiRbacV1Role', 401: t.Void() },
      detail: {
        tags: ['rbacAuthorization_v1'],
        description: 'read the specified Role',
        operationId: 'readRbacAuthorizationV1NamespacedRole',
      },
    },
  )
  .put(
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/roles/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceRbacAuthorizationV1NamespacedRoleParams,
      query: ApisModel.replaceRbacAuthorizationV1NamespacedRoleQuery,
      response: { 200: 'IoK8sApiRbacV1Role', 201: 'IoK8sApiRbacV1Role', 401: t.Void() },
      detail: {
        tags: ['rbacAuthorization_v1'],
        description: 'replace the specified Role',
        operationId: 'replaceRbacAuthorizationV1NamespacedRole',
      },
    },
  )
  .delete(
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/roles/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteRbacAuthorizationV1NamespacedRoleParams,
      query: ApisModel.deleteRbacAuthorizationV1NamespacedRoleQuery,
      response: {
        200: 'IoK8sApimachineryPkgApisMetaV1Status',
        202: 'IoK8sApimachineryPkgApisMetaV1Status',
        401: t.Void(),
      },
      detail: {
        tags: ['rbacAuthorization_v1'],
        description: 'delete a Role',
        operationId: 'deleteRbacAuthorizationV1NamespacedRole',
      },
    },
  )
  .patch(
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/roles/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchRbacAuthorizationV1NamespacedRoleParams,
      query: ApisModel.patchRbacAuthorizationV1NamespacedRoleQuery,
      response: { 200: 'IoK8sApiRbacV1Role', 201: 'IoK8sApiRbacV1Role', 401: t.Void() },
      detail: {
        tags: ['rbacAuthorization_v1'],
        description: 'partially update the specified Role',
        operationId: 'patchRbacAuthorizationV1NamespacedRole',
      },
    },
  )
  .get('/apis/rbac.authorization.k8s.io/v1/rolebindings', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listRbacAuthorizationV1RoleBindingForAllNamespacesQuery,
    response: { 200: 'IoK8sApiRbacV1RoleBindingList', 401: t.Void() },
    detail: {
      tags: ['rbacAuthorization_v1'],
      description: 'list or watch objects of kind RoleBinding',
      operationId: 'listRbacAuthorizationV1RoleBindingForAllNamespaces',
    },
  })
  .get('/apis/rbac.authorization.k8s.io/v1/roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listRbacAuthorizationV1RoleForAllNamespacesQuery,
    response: { 200: 'IoK8sApiRbacV1RoleList', 401: t.Void() },
    detail: {
      tags: ['rbacAuthorization_v1'],
      description: 'list or watch objects of kind Role',
      operationId: 'listRbacAuthorizationV1RoleForAllNamespaces',
    },
  })
  .get('/apis/rbac.authorization.k8s.io/v1/watch/clusterrolebindings', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchRbacAuthorizationV1ClusterRoleBindingListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['rbacAuthorization_v1'],
      description:
        "watch individual changes to a list of ClusterRoleBinding. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchRbacAuthorizationV1ClusterRoleBindingList',
    },
  })
  .get(
    '/apis/rbac.authorization.k8s.io/v1/watch/clusterrolebindings/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchRbacAuthorizationV1ClusterRoleBindingParams,
      query: ApisModel.watchRbacAuthorizationV1ClusterRoleBindingQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['rbacAuthorization_v1'],
        description:
          "watch changes to an object of kind ClusterRoleBinding. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
        operationId: 'watchRbacAuthorizationV1ClusterRoleBinding',
      },
    },
  )
  .get('/apis/rbac.authorization.k8s.io/v1/watch/clusterroles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchRbacAuthorizationV1ClusterRoleListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['rbacAuthorization_v1'],
      description:
        "watch individual changes to a list of ClusterRole. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchRbacAuthorizationV1ClusterRoleList',
    },
  })
  .get('/apis/rbac.authorization.k8s.io/v1/watch/clusterroles/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.watchRbacAuthorizationV1ClusterRoleParams,
    query: ApisModel.watchRbacAuthorizationV1ClusterRoleQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['rbacAuthorization_v1'],
      description:
        "watch changes to an object of kind ClusterRole. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchRbacAuthorizationV1ClusterRole',
    },
  })
  .get(
    '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/:namespace/rolebindings',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchRbacAuthorizationV1NamespacedRoleBindingListParams,
      query: ApisModel.watchRbacAuthorizationV1NamespacedRoleBindingListQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['rbacAuthorization_v1'],
        description:
          "watch individual changes to a list of RoleBinding. deprecated: use the 'watch' parameter with a list operation instead.",
        operationId: 'watchRbacAuthorizationV1NamespacedRoleBindingList',
      },
    },
  )
  .get(
    '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/:namespace/rolebindings/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchRbacAuthorizationV1NamespacedRoleBindingParams,
      query: ApisModel.watchRbacAuthorizationV1NamespacedRoleBindingQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['rbacAuthorization_v1'],
        description:
          "watch changes to an object of kind RoleBinding. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
        operationId: 'watchRbacAuthorizationV1NamespacedRoleBinding',
      },
    },
  )
  .get(
    '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/:namespace/roles',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchRbacAuthorizationV1NamespacedRoleListParams,
      query: ApisModel.watchRbacAuthorizationV1NamespacedRoleListQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['rbacAuthorization_v1'],
        description:
          "watch individual changes to a list of Role. deprecated: use the 'watch' parameter with a list operation instead.",
        operationId: 'watchRbacAuthorizationV1NamespacedRoleList',
      },
    },
  )
  .get(
    '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/:namespace/roles/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchRbacAuthorizationV1NamespacedRoleParams,
      query: ApisModel.watchRbacAuthorizationV1NamespacedRoleQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['rbacAuthorization_v1'],
        description:
          "watch changes to an object of kind Role. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
        operationId: 'watchRbacAuthorizationV1NamespacedRole',
      },
    },
  )
  .get('/apis/rbac.authorization.k8s.io/v1/watch/rolebindings', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchRbacAuthorizationV1RoleBindingListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['rbacAuthorization_v1'],
      description:
        "watch individual changes to a list of RoleBinding. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchRbacAuthorizationV1RoleBindingListForAllNamespaces',
    },
  })
  .get('/apis/rbac.authorization.k8s.io/v1/watch/roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchRbacAuthorizationV1RoleListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['rbacAuthorization_v1'],
      description:
        "watch individual changes to a list of Role. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchRbacAuthorizationV1RoleListForAllNamespaces',
    },
  })
