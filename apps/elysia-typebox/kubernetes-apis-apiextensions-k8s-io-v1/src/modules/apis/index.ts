import { Elysia, t } from 'elysia'
import {
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceColumnDefinitionSchema,
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceConversionSchema,
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionConditionSchema,
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionListSchema,
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionNamesSchema,
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSpecSchema,
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionStatusSchema,
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionVersionSchema,
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceSubresourceScaleSchema,
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceSubresourceStatusSchema,
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceSubresourcesSchema,
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceValidationSchema,
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1ExternalDocumentationSchema,
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchema,
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsSchema,
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsOrArraySchema,
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsOrBoolSchema,
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsOrStringArraySchema,
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1SelectableFieldSchema,
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1ServiceReferenceSchema,
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1ValidationRuleSchema,
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1WebhookClientConfigSchema,
  IoK8sApiextensionsApiserverPkgApisApiextensionsV1WebhookConversionSchema,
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
    IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceColumnDefinition:
      IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceColumnDefinitionSchema,
    IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceConversion:
      IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceConversionSchema,
    IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinition:
      IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
    IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionCondition:
      IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionConditionSchema,
    IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionList:
      IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionListSchema,
    IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionNames:
      IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionNamesSchema,
    IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSpec:
      IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSpecSchema,
    IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionStatus:
      IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionStatusSchema,
    IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionVersion:
      IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionVersionSchema,
    IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceSubresourceScale:
      IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceSubresourceScaleSchema,
    IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceSubresourceStatus:
      IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceSubresourceStatusSchema,
    IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceSubresources:
      IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceSubresourcesSchema,
    IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceValidation:
      IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceValidationSchema,
    IoK8sApiextensionsApiserverPkgApisApiextensionsV1ExternalDocumentation:
      IoK8sApiextensionsApiserverPkgApisApiextensionsV1ExternalDocumentationSchema,
    IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSON:
      IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchema,
    IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaProps:
      IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsSchema,
    IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsOrArray:
      IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsOrArraySchema,
    IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsOrBool:
      IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsOrBoolSchema,
    IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsOrStringArray:
      IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsOrStringArraySchema,
    IoK8sApiextensionsApiserverPkgApisApiextensionsV1SelectableField:
      IoK8sApiextensionsApiserverPkgApisApiextensionsV1SelectableFieldSchema,
    IoK8sApiextensionsApiserverPkgApisApiextensionsV1ServiceReference:
      IoK8sApiextensionsApiserverPkgApisApiextensionsV1ServiceReferenceSchema,
    IoK8sApiextensionsApiserverPkgApisApiextensionsV1ValidationRule:
      IoK8sApiextensionsApiserverPkgApisApiextensionsV1ValidationRuleSchema,
    IoK8sApiextensionsApiserverPkgApisApiextensionsV1WebhookClientConfig:
      IoK8sApiextensionsApiserverPkgApisApiextensionsV1WebhookClientConfigSchema,
    IoK8sApiextensionsApiserverPkgApisApiextensionsV1WebhookConversion:
      IoK8sApiextensionsApiserverPkgApisApiextensionsV1WebhookConversionSchema,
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
  .get('/apis/apiextensions.k8s.io/v1', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1APIResourceList', 401: t.Void() },
    detail: {
      tags: ['apiextensions_v1'],
      description: 'get available resources',
      operationId: 'getApiextensionsV1APIResources',
    },
  })
  .get('/apis/apiextensions.k8s.io/v1/customresourcedefinitions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listApiextensionsV1CustomResourceDefinitionQuery,
    response: {
      200: 'IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionList',
      401: t.Void(),
    },
    detail: {
      tags: ['apiextensions_v1'],
      description: 'list or watch objects of kind CustomResourceDefinition',
      operationId: 'listApiextensionsV1CustomResourceDefinition',
    },
  })
  .post('/apis/apiextensions.k8s.io/v1/customresourcedefinitions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createApiextensionsV1CustomResourceDefinitionQuery,
    response: {
      200: 'IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinition',
      201: 'IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinition',
      202: 'IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinition',
      401: t.Void(),
    },
    detail: {
      tags: ['apiextensions_v1'],
      description: 'create a CustomResourceDefinition',
      operationId: 'createApiextensionsV1CustomResourceDefinition',
    },
  })
  .delete('/apis/apiextensions.k8s.io/v1/customresourcedefinitions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.deleteApiextensionsV1CollectionCustomResourceDefinitionQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['apiextensions_v1'],
      description: 'delete collection of CustomResourceDefinition',
      operationId: 'deleteApiextensionsV1CollectionCustomResourceDefinition',
    },
  })
  .get('/apis/apiextensions.k8s.io/v1/customresourcedefinitions/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readApiextensionsV1CustomResourceDefinitionParams,
    query: ApisModel.readApiextensionsV1CustomResourceDefinitionQuery,
    response: {
      200: 'IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinition',
      401: t.Void(),
    },
    detail: {
      tags: ['apiextensions_v1'],
      description: 'read the specified CustomResourceDefinition',
      operationId: 'readApiextensionsV1CustomResourceDefinition',
    },
  })
  .put('/apis/apiextensions.k8s.io/v1/customresourcedefinitions/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceApiextensionsV1CustomResourceDefinitionParams,
    query: ApisModel.replaceApiextensionsV1CustomResourceDefinitionQuery,
    response: {
      200: 'IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinition',
      201: 'IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinition',
      401: t.Void(),
    },
    detail: {
      tags: ['apiextensions_v1'],
      description: 'replace the specified CustomResourceDefinition',
      operationId: 'replaceApiextensionsV1CustomResourceDefinition',
    },
  })
  .delete(
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteApiextensionsV1CustomResourceDefinitionParams,
      query: ApisModel.deleteApiextensionsV1CustomResourceDefinitionQuery,
      response: {
        200: 'IoK8sApimachineryPkgApisMetaV1Status',
        202: 'IoK8sApimachineryPkgApisMetaV1Status',
        401: t.Void(),
      },
      detail: {
        tags: ['apiextensions_v1'],
        description: 'delete a CustomResourceDefinition',
        operationId: 'deleteApiextensionsV1CustomResourceDefinition',
      },
    },
  )
  .patch(
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchApiextensionsV1CustomResourceDefinitionParams,
      query: ApisModel.patchApiextensionsV1CustomResourceDefinitionQuery,
      response: {
        200: 'IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinition',
        201: 'IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinition',
        401: t.Void(),
      },
      detail: {
        tags: ['apiextensions_v1'],
        description: 'partially update the specified CustomResourceDefinition',
        operationId: 'patchApiextensionsV1CustomResourceDefinition',
      },
    },
  )
  .get(
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readApiextensionsV1CustomResourceDefinitionStatusParams,
      query: ApisModel.readApiextensionsV1CustomResourceDefinitionStatusQuery,
      response: {
        200: 'IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinition',
        401: t.Void(),
      },
      detail: {
        tags: ['apiextensions_v1'],
        description: 'read status of the specified CustomResourceDefinition',
        operationId: 'readApiextensionsV1CustomResourceDefinitionStatus',
      },
    },
  )
  .put(
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceApiextensionsV1CustomResourceDefinitionStatusParams,
      query: ApisModel.replaceApiextensionsV1CustomResourceDefinitionStatusQuery,
      response: {
        200: 'IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinition',
        201: 'IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinition',
        401: t.Void(),
      },
      detail: {
        tags: ['apiextensions_v1'],
        description: 'replace status of the specified CustomResourceDefinition',
        operationId: 'replaceApiextensionsV1CustomResourceDefinitionStatus',
      },
    },
  )
  .patch(
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchApiextensionsV1CustomResourceDefinitionStatusParams,
      query: ApisModel.patchApiextensionsV1CustomResourceDefinitionStatusQuery,
      response: {
        200: 'IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinition',
        201: 'IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinition',
        401: t.Void(),
      },
      detail: {
        tags: ['apiextensions_v1'],
        description: 'partially update status of the specified CustomResourceDefinition',
        operationId: 'patchApiextensionsV1CustomResourceDefinitionStatus',
      },
    },
  )
  .get('/apis/apiextensions.k8s.io/v1/watch/customresourcedefinitions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchApiextensionsV1CustomResourceDefinitionListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['apiextensions_v1'],
      description:
        "watch individual changes to a list of CustomResourceDefinition. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchApiextensionsV1CustomResourceDefinitionList',
    },
  })
  .get(
    '/apis/apiextensions.k8s.io/v1/watch/customresourcedefinitions/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchApiextensionsV1CustomResourceDefinitionParams,
      query: ApisModel.watchApiextensionsV1CustomResourceDefinitionQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['apiextensions_v1'],
        description:
          "watch changes to an object of kind CustomResourceDefinition. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
        operationId: 'watchApiextensionsV1CustomResourceDefinition',
      },
    },
  )
