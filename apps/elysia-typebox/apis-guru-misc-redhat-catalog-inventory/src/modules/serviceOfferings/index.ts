import { Elysia, t } from 'elysia'
import {
  AppliedInventoriesParametersServicePlanSchema,
  CollectionLinksSchema,
  CollectionMetadataSchema,
  ErrorNotFoundSchema,
  IDSchema,
  OrderParametersServiceOfferingSchema,
  ServiceInstanceSchema,
  ServiceInstancesCollectionSchema,
  ServiceOfferingSchema,
  ServiceOfferingNodeSchema,
  ServiceOfferingNodesCollectionSchema,
  ServiceOfferingsCollectionSchema,
  ServicePlanSchema,
  ServicePlansCollectionSchema,
  TagSchema,
} from '../../components/schemas'
import { ServiceOfferingsModel } from './model'

export const serviceOfferings = new Elysia()
  .model({
    AppliedInventoriesParametersServicePlan: AppliedInventoriesParametersServicePlanSchema,
    CollectionLinks: CollectionLinksSchema,
    CollectionMetadata: CollectionMetadataSchema,
    ErrorNotFound: ErrorNotFoundSchema,
    ID: IDSchema,
    OrderParametersServiceOffering: OrderParametersServiceOfferingSchema,
    ServiceInstance: ServiceInstanceSchema,
    ServiceInstancesCollection: ServiceInstancesCollectionSchema,
    ServiceOffering: ServiceOfferingSchema,
    ServiceOfferingNode: ServiceOfferingNodeSchema,
    ServiceOfferingNodesCollection: ServiceOfferingNodesCollectionSchema,
    ServiceOfferingsCollection: ServiceOfferingsCollectionSchema,
    ServicePlan: ServicePlanSchema,
    ServicePlansCollection: ServicePlansCollectionSchema,
    Tag: TagSchema,
  })
  .get('/service_offerings', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServiceOfferingsModel.listServiceOfferingsQuery,
    response: { 200: 'ServiceOfferingsCollection' },
    detail: {
      tags: ['ServiceOffering'],
      summary: 'List ServiceOfferings',
      description: 'Returns an array of ServiceOffering objects',
      operationId: 'listServiceOfferings',
    },
  })
  .get('/service_offerings/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServiceOfferingsModel.showServiceOfferingParams,
    response: { 200: 'ServiceOffering', 404: 'ErrorNotFound' },
    detail: {
      tags: ['ServiceOffering'],
      summary: 'Show an existing ServiceOffering',
      description: 'Returns a ServiceOffering object',
      operationId: 'showServiceOffering',
    },
  })
  .post('/service_offerings/:id/applied_inventories_tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ServiceOfferingsModel.appliedInventoriesTagsForServiceOfferingParams,
    body: 'AppliedInventoriesParametersServicePlan',
    response: {
      200: ServiceOfferingsModel.appliedInventoriesTagsForServiceOfferingResponse200,
      400: t.Void(),
    },
    detail: {
      tags: ['ServiceOffering'],
      summary: 'Invokes computing of ServiceInventories tags for given ServiceOffering',
      description: 'Returns an array of inventories tags',
      operationId: 'appliedInventoriesTagsForServiceOffering',
    },
  })
  .post('/service_offerings/:id/order', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ServiceOfferingsModel.orderServiceOfferingParams,
    body: 'OrderParametersServiceOffering',
    response: { 200: ServiceOfferingsModel.orderServiceOfferingResponse200, 400: t.Void() },
    detail: {
      tags: ['ServiceOffering'],
      summary: 'Order an existing ServiceOffering',
      description: 'Returns a Task id',
      operationId: 'orderServiceOffering',
    },
  })
  .get('/service_offerings/:id/service_instances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServiceOfferingsModel.listServiceOfferingServiceInstancesParams,
    query: ServiceOfferingsModel.listServiceOfferingServiceInstancesQuery,
    response: { 200: 'ServiceInstancesCollection', 404: 'ErrorNotFound' },
    detail: {
      tags: ['ServiceOffering'],
      summary: 'List ServiceInstances for ServiceOffering',
      description: 'Returns an array of ServiceInstance objects',
      operationId: 'listServiceOfferingServiceInstances',
    },
  })
  .get('/service_offerings/:id/service_offering_nodes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServiceOfferingsModel.listServiceOfferingServiceOfferingNodesParams,
    query: ServiceOfferingsModel.listServiceOfferingServiceOfferingNodesQuery,
    response: { 200: 'ServiceOfferingNodesCollection', 404: 'ErrorNotFound' },
    detail: {
      tags: ['ServiceOffering'],
      summary: 'List ServiceOfferingNodes for ServiceOffering',
      description: 'Returns an array of ServiceOfferingNode objects',
      operationId: 'listServiceOfferingServiceOfferingNodes',
    },
  })
  .get('/service_offerings/:id/service_plans', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServiceOfferingsModel.listServiceOfferingServicePlansParams,
    query: ServiceOfferingsModel.listServiceOfferingServicePlansQuery,
    response: { 200: 'ServicePlansCollection', 404: 'ErrorNotFound' },
    detail: {
      tags: ['ServiceOffering'],
      summary: 'List ServicePlans for ServiceOffering',
      description: 'Returns an array of ServicePlan objects',
      operationId: 'listServiceOfferingServicePlans',
    },
  })
