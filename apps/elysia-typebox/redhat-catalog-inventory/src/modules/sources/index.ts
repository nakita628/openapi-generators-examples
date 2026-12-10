import { Elysia, t } from 'elysia'
import {
  CollectionLinksSchema,
  CollectionMetadataSchema,
  ErrorNotFoundSchema,
  IDSchema,
  ServiceInstanceSchema,
  ServiceInstancesCollectionSchema,
  ServiceInventoriesCollectionSchema,
  ServiceInventorySchema,
  ServiceOfferingSchema,
  ServiceOfferingNodeSchema,
  ServiceOfferingNodesCollectionSchema,
  ServiceOfferingsCollectionSchema,
  ServicePlanSchema,
  ServicePlansCollectionSchema,
  SourceSchema,
  SourcesCollectionSchema,
  TaskSchema,
  TasksCollectionSchema,
  UUIDSchema,
} from '../../components/schemas'
import { SourcesModel } from './model'

export const sources = new Elysia()
  .model({
    CollectionLinks: CollectionLinksSchema,
    CollectionMetadata: CollectionMetadataSchema,
    ErrorNotFound: ErrorNotFoundSchema,
    ID: IDSchema,
    ServiceInstance: ServiceInstanceSchema,
    ServiceInstancesCollection: ServiceInstancesCollectionSchema,
    ServiceInventoriesCollection: ServiceInventoriesCollectionSchema,
    ServiceInventory: ServiceInventorySchema,
    ServiceOffering: ServiceOfferingSchema,
    ServiceOfferingNode: ServiceOfferingNodeSchema,
    ServiceOfferingNodesCollection: ServiceOfferingNodesCollectionSchema,
    ServiceOfferingsCollection: ServiceOfferingsCollectionSchema,
    ServicePlan: ServicePlanSchema,
    ServicePlansCollection: ServicePlansCollectionSchema,
    Source: SourceSchema,
    SourcesCollection: SourcesCollectionSchema,
    Task: TaskSchema,
    TasksCollection: TasksCollectionSchema,
    UUID: UUIDSchema,
  })
  .get('/sources', ({ query }) => { throw new Error('Not implemented') }, {
    query: SourcesModel.listSourcesQuery,
    response: { 200: 'SourcesCollection' },
    detail: {
      tags: ['Source'],
      summary: 'List Sources',
      description: 'Returns an array of Source objects',
      operationId: 'listSources',
    },
  })
  .get('/sources/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.showSourceParams,
    response: { 200: 'Source', 404: 'ErrorNotFound' },
    detail: {
      tags: ['Source'],
      summary: 'Show an existing Source',
      description: 'Returns a Source object',
      operationId: 'showSource',
    },
  })
  .patch('/sources/:id/refresh', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.refreshSourceParams,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Source'],
      summary: ' Refresh an existing Source',
      description: 'Refresh a source object',
      operationId: 'refreshSource',
    },
  })
  .patch('/sources/:id/incremental_refresh', ({ params }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.incrementalRefreshSourceParams,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Source'],
      summary: 'Incremental Refresh an existing Source',
      description: 'Incremental Refresh a source object',
      operationId: 'incrementalRefreshSource',
    },
  })
  .get('/sources/:id/service_instances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.listSourceServiceInstancesParams,
    query: SourcesModel.listSourceServiceInstancesQuery,
    response: { 200: 'ServiceInstancesCollection', 404: 'ErrorNotFound' },
    detail: {
      tags: ['Source'],
      summary: 'List ServiceInstances for Source',
      description: 'Returns an array of ServiceInstance objects',
      operationId: 'listSourceServiceInstances',
    },
  })
  .get('/sources/:id/service_inventories', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.listSourceServiceInventoriesParams,
    query: SourcesModel.listSourceServiceInventoriesQuery,
    response: { 200: 'ServiceInventoriesCollection', 404: 'ErrorNotFound' },
    detail: {
      tags: ['Source'],
      summary: 'List ServiceInventories for Source',
      description: 'Returns an array of ServiceInventory objects',
      operationId: 'listSourceServiceInventories',
    },
  })
  .get('/sources/:id/service_offering_nodes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.listSourceServiceOfferingNodesParams,
    query: SourcesModel.listSourceServiceOfferingNodesQuery,
    response: { 200: 'ServiceOfferingNodesCollection', 404: 'ErrorNotFound' },
    detail: {
      tags: ['Source'],
      summary: 'List ServiceOfferingNodes for Source',
      description: 'Returns an array of ServiceOfferingNode objects',
      operationId: 'listSourceServiceOfferingNodes',
    },
  })
  .get('/sources/:id/service_offerings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.listSourceServiceOfferingsParams,
    query: SourcesModel.listSourceServiceOfferingsQuery,
    response: { 200: 'ServiceOfferingsCollection', 404: 'ErrorNotFound' },
    detail: {
      tags: ['Source'],
      summary: 'List ServiceOfferings for Source',
      description: 'Returns an array of ServiceOffering objects',
      operationId: 'listSourceServiceOfferings',
    },
  })
  .get('/sources/:id/service_plans', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.listSourceServicePlansParams,
    query: SourcesModel.listSourceServicePlansQuery,
    response: { 200: 'ServicePlansCollection', 404: 'ErrorNotFound' },
    detail: {
      tags: ['Source'],
      summary: 'List ServicePlans for Source',
      description: 'Returns an array of ServicePlan objects',
      operationId: 'listSourceServicePlans',
    },
  })
  .get('/sources/:id/tasks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SourcesModel.listSourceTasksParams,
    query: SourcesModel.listSourceTasksQuery,
    response: { 200: 'TasksCollection', 404: 'ErrorNotFound' },
    detail: {
      tags: ['Source'],
      summary: 'List Tasks for Source',
      description: 'Returns an array of Task objects',
      operationId: 'listSourceTasks',
    },
  })
