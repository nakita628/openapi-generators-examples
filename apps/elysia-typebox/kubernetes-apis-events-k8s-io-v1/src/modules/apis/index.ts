import { Elysia, t } from 'elysia'
import {
  IoK8sApiCoreV1EventSourceSchema,
  IoK8sApiCoreV1ObjectReferenceSchema,
  IoK8sApiEventsV1EventSchema,
  IoK8sApiEventsV1EventListSchema,
  IoK8sApiEventsV1EventSeriesSchema,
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
    IoK8sApiCoreV1EventSource: IoK8sApiCoreV1EventSourceSchema,
    IoK8sApiCoreV1ObjectReference: IoK8sApiCoreV1ObjectReferenceSchema,
    IoK8sApiEventsV1Event: IoK8sApiEventsV1EventSchema,
    IoK8sApiEventsV1EventList: IoK8sApiEventsV1EventListSchema,
    IoK8sApiEventsV1EventSeries: IoK8sApiEventsV1EventSeriesSchema,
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
  .get('/apis/events.k8s.io/v1', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1APIResourceList', 401: t.Void() },
    detail: {
      tags: ['events_v1'],
      description: 'get available resources',
      operationId: 'getEventsV1APIResources',
    },
  })
  .get('/apis/events.k8s.io/v1/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listEventsV1EventForAllNamespacesQuery,
    response: { 200: 'IoK8sApiEventsV1EventList', 401: t.Void() },
    detail: {
      tags: ['events_v1'],
      description: 'list or watch objects of kind Event',
      operationId: 'listEventsV1EventForAllNamespaces',
    },
  })
  .get('/apis/events.k8s.io/v1/namespaces/:namespace/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.listEventsV1NamespacedEventParams,
    query: ApisModel.listEventsV1NamespacedEventQuery,
    response: { 200: 'IoK8sApiEventsV1EventList', 401: t.Void() },
    detail: {
      tags: ['events_v1'],
      description: 'list or watch objects of kind Event',
      operationId: 'listEventsV1NamespacedEvent',
    },
  })
  .post('/apis/events.k8s.io/v1/namespaces/:namespace/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.createEventsV1NamespacedEventParams,
    query: ApisModel.createEventsV1NamespacedEventQuery,
    response: {
      200: 'IoK8sApiEventsV1Event',
      201: 'IoK8sApiEventsV1Event',
      202: 'IoK8sApiEventsV1Event',
      401: t.Void(),
    },
    detail: {
      tags: ['events_v1'],
      description: 'create an Event',
      operationId: 'createEventsV1NamespacedEvent',
    },
  })
  .delete('/apis/events.k8s.io/v1/namespaces/:namespace/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteEventsV1CollectionNamespacedEventParams,
    query: ApisModel.deleteEventsV1CollectionNamespacedEventQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['events_v1'],
      description: 'delete collection of Event',
      operationId: 'deleteEventsV1CollectionNamespacedEvent',
    },
  })
  .get('/apis/events.k8s.io/v1/namespaces/:namespace/events/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readEventsV1NamespacedEventParams,
    query: ApisModel.readEventsV1NamespacedEventQuery,
    response: { 200: 'IoK8sApiEventsV1Event', 401: t.Void() },
    detail: {
      tags: ['events_v1'],
      description: 'read the specified Event',
      operationId: 'readEventsV1NamespacedEvent',
    },
  })
  .put('/apis/events.k8s.io/v1/namespaces/:namespace/events/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceEventsV1NamespacedEventParams,
    query: ApisModel.replaceEventsV1NamespacedEventQuery,
    response: { 200: 'IoK8sApiEventsV1Event', 201: 'IoK8sApiEventsV1Event', 401: t.Void() },
    detail: {
      tags: ['events_v1'],
      description: 'replace the specified Event',
      operationId: 'replaceEventsV1NamespacedEvent',
    },
  })
  .delete('/apis/events.k8s.io/v1/namespaces/:namespace/events/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteEventsV1NamespacedEventParams,
    query: ApisModel.deleteEventsV1NamespacedEventQuery,
    response: {
      200: 'IoK8sApimachineryPkgApisMetaV1Status',
      202: 'IoK8sApimachineryPkgApisMetaV1Status',
      401: t.Void(),
    },
    detail: {
      tags: ['events_v1'],
      description: 'delete an Event',
      operationId: 'deleteEventsV1NamespacedEvent',
    },
  })
  .patch('/apis/events.k8s.io/v1/namespaces/:namespace/events/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.patchEventsV1NamespacedEventParams,
    query: ApisModel.patchEventsV1NamespacedEventQuery,
    response: { 200: 'IoK8sApiEventsV1Event', 201: 'IoK8sApiEventsV1Event', 401: t.Void() },
    detail: {
      tags: ['events_v1'],
      description: 'partially update the specified Event',
      operationId: 'patchEventsV1NamespacedEvent',
    },
  })
  .get('/apis/events.k8s.io/v1/watch/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchEventsV1EventListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['events_v1'],
      description:
        "watch individual changes to a list of Event. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchEventsV1EventListForAllNamespaces',
    },
  })
  .get('/apis/events.k8s.io/v1/watch/namespaces/:namespace/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.watchEventsV1NamespacedEventListParams,
    query: ApisModel.watchEventsV1NamespacedEventListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['events_v1'],
      description:
        "watch individual changes to a list of Event. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchEventsV1NamespacedEventList',
    },
  })
  .get(
    '/apis/events.k8s.io/v1/watch/namespaces/:namespace/events/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchEventsV1NamespacedEventParams,
      query: ApisModel.watchEventsV1NamespacedEventQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['events_v1'],
        description:
          "watch changes to an object of kind Event. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
        operationId: 'watchEventsV1NamespacedEvent',
      },
    },
  )
