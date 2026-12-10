import { Elysia } from 'elysia'
import {
  CollectionLinksSchema,
  CollectionMetadataSchema,
  ErrorNotFoundSchema,
  IDSchema,
  ServicePlanSchema,
  ServicePlansCollectionSchema,
} from '../../components/schemas'
import { ServicePlansModel } from './model'

export const servicePlans = new Elysia()
  .model({
    CollectionLinks: CollectionLinksSchema,
    CollectionMetadata: CollectionMetadataSchema,
    ErrorNotFound: ErrorNotFoundSchema,
    ID: IDSchema,
    ServicePlan: ServicePlanSchema,
    ServicePlansCollection: ServicePlansCollectionSchema,
  })
  .get('/service_plans', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServicePlansModel.listServicePlansQuery,
    response: { 200: 'ServicePlansCollection' },
    detail: {
      tags: ['ServicePlan'],
      summary: 'List ServicePlans',
      description: 'Returns an array of ServicePlan objects',
      operationId: 'listServicePlans',
    },
  })
  .get('/service_plans/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServicePlansModel.showServicePlanParams,
    response: { 200: 'ServicePlan', 404: 'ErrorNotFound' },
    detail: {
      tags: ['ServicePlan'],
      summary: 'Show an existing ServicePlan',
      description: 'Returns a ServicePlan object',
      operationId: 'showServicePlan',
    },
  })
