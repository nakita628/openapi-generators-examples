import { Elysia, t } from 'elysia'
import {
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
  IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema,
  IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceConditionSchema,
  IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceListSchema,
  IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSpecSchema,
  IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceStatusSchema,
  IoK8sKubeAggregatorPkgApisApiregistrationV1ServiceReferenceSchema,
} from '../../components/schemas'
import { ApisModel } from './model'

export const apis = new Elysia()
  .model({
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
    IoK8sKubeAggregatorPkgApisApiregistrationV1APIService:
      IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSchema,
    IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceCondition:
      IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceConditionSchema,
    IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceList:
      IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceListSchema,
    IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSpec:
      IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceSpecSchema,
    IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceStatus:
      IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceStatusSchema,
    IoK8sKubeAggregatorPkgApisApiregistrationV1ServiceReference:
      IoK8sKubeAggregatorPkgApisApiregistrationV1ServiceReferenceSchema,
  })
  .get('/apis/apiregistration.k8s.io/v1', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1APIResourceList', 401: t.Void() },
    detail: {
      tags: ['apiregistration_v1'],
      description: 'get available resources',
      operationId: 'getApiregistrationV1APIResources',
    },
  })
  .get('/apis/apiregistration.k8s.io/v1/apiservices', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listApiregistrationV1APIServiceQuery,
    response: { 200: 'IoK8sKubeAggregatorPkgApisApiregistrationV1APIServiceList', 401: t.Void() },
    detail: {
      tags: ['apiregistration_v1'],
      description: 'list or watch objects of kind APIService',
      operationId: 'listApiregistrationV1APIService',
    },
  })
  .post('/apis/apiregistration.k8s.io/v1/apiservices', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createApiregistrationV1APIServiceQuery,
    response: {
      200: 'IoK8sKubeAggregatorPkgApisApiregistrationV1APIService',
      201: 'IoK8sKubeAggregatorPkgApisApiregistrationV1APIService',
      202: 'IoK8sKubeAggregatorPkgApisApiregistrationV1APIService',
      401: t.Void(),
    },
    detail: {
      tags: ['apiregistration_v1'],
      description: 'create an APIService',
      operationId: 'createApiregistrationV1APIService',
    },
  })
  .delete('/apis/apiregistration.k8s.io/v1/apiservices', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.deleteApiregistrationV1CollectionAPIServiceQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['apiregistration_v1'],
      description: 'delete collection of APIService',
      operationId: 'deleteApiregistrationV1CollectionAPIService',
    },
  })
  .get('/apis/apiregistration.k8s.io/v1/apiservices/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readApiregistrationV1APIServiceParams,
    query: ApisModel.readApiregistrationV1APIServiceQuery,
    response: { 200: 'IoK8sKubeAggregatorPkgApisApiregistrationV1APIService', 401: t.Void() },
    detail: {
      tags: ['apiregistration_v1'],
      description: 'read the specified APIService',
      operationId: 'readApiregistrationV1APIService',
    },
  })
  .put('/apis/apiregistration.k8s.io/v1/apiservices/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceApiregistrationV1APIServiceParams,
    query: ApisModel.replaceApiregistrationV1APIServiceQuery,
    response: {
      200: 'IoK8sKubeAggregatorPkgApisApiregistrationV1APIService',
      201: 'IoK8sKubeAggregatorPkgApisApiregistrationV1APIService',
      401: t.Void(),
    },
    detail: {
      tags: ['apiregistration_v1'],
      description: 'replace the specified APIService',
      operationId: 'replaceApiregistrationV1APIService',
    },
  })
  .delete('/apis/apiregistration.k8s.io/v1/apiservices/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteApiregistrationV1APIServiceParams,
    query: ApisModel.deleteApiregistrationV1APIServiceQuery,
    response: {
      200: 'IoK8sApimachineryPkgApisMetaV1Status',
      202: 'IoK8sApimachineryPkgApisMetaV1Status',
      401: t.Void(),
    },
    detail: {
      tags: ['apiregistration_v1'],
      description: 'delete an APIService',
      operationId: 'deleteApiregistrationV1APIService',
    },
  })
  .patch('/apis/apiregistration.k8s.io/v1/apiservices/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.patchApiregistrationV1APIServiceParams,
    query: ApisModel.patchApiregistrationV1APIServiceQuery,
    response: {
      200: 'IoK8sKubeAggregatorPkgApisApiregistrationV1APIService',
      201: 'IoK8sKubeAggregatorPkgApisApiregistrationV1APIService',
      401: t.Void(),
    },
    detail: {
      tags: ['apiregistration_v1'],
      description: 'partially update the specified APIService',
      operationId: 'patchApiregistrationV1APIService',
    },
  })
  .get('/apis/apiregistration.k8s.io/v1/apiservices/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readApiregistrationV1APIServiceStatusParams,
    query: ApisModel.readApiregistrationV1APIServiceStatusQuery,
    response: { 200: 'IoK8sKubeAggregatorPkgApisApiregistrationV1APIService', 401: t.Void() },
    detail: {
      tags: ['apiregistration_v1'],
      description: 'read status of the specified APIService',
      operationId: 'readApiregistrationV1APIServiceStatus',
    },
  })
  .put('/apis/apiregistration.k8s.io/v1/apiservices/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceApiregistrationV1APIServiceStatusParams,
    query: ApisModel.replaceApiregistrationV1APIServiceStatusQuery,
    response: {
      200: 'IoK8sKubeAggregatorPkgApisApiregistrationV1APIService',
      201: 'IoK8sKubeAggregatorPkgApisApiregistrationV1APIService',
      401: t.Void(),
    },
    detail: {
      tags: ['apiregistration_v1'],
      description: 'replace status of the specified APIService',
      operationId: 'replaceApiregistrationV1APIServiceStatus',
    },
  })
  .patch('/apis/apiregistration.k8s.io/v1/apiservices/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.patchApiregistrationV1APIServiceStatusParams,
    query: ApisModel.patchApiregistrationV1APIServiceStatusQuery,
    response: {
      200: 'IoK8sKubeAggregatorPkgApisApiregistrationV1APIService',
      201: 'IoK8sKubeAggregatorPkgApisApiregistrationV1APIService',
      401: t.Void(),
    },
    detail: {
      tags: ['apiregistration_v1'],
      description: 'partially update status of the specified APIService',
      operationId: 'patchApiregistrationV1APIServiceStatus',
    },
  })
  .get('/apis/apiregistration.k8s.io/v1/watch/apiservices', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchApiregistrationV1APIServiceListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['apiregistration_v1'],
      description:
        "watch individual changes to a list of APIService. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchApiregistrationV1APIServiceList',
    },
  })
  .get('/apis/apiregistration.k8s.io/v1/watch/apiservices/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.watchApiregistrationV1APIServiceParams,
    query: ApisModel.watchApiregistrationV1APIServiceQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['apiregistration_v1'],
      description:
        "watch changes to an object of kind APIService. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchApiregistrationV1APIService',
    },
  })
