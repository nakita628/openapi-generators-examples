import { Elysia } from 'elysia'
import {
  CollectionLinksSchema,
  CollectionMetadataSchema,
  ErrorNotFoundSchema,
  IDSchema,
  ServiceInstanceSchema,
  ServiceInstancesCollectionSchema,
} from '../../components/schemas'
import { ServiceInstancesModel } from './model'

export const serviceInstances = new Elysia()
  .model({
    CollectionLinks: CollectionLinksSchema,
    CollectionMetadata: CollectionMetadataSchema,
    ErrorNotFound: ErrorNotFoundSchema,
    ID: IDSchema,
    ServiceInstance: ServiceInstanceSchema,
    ServiceInstancesCollection: ServiceInstancesCollectionSchema,
  })
  .get('/service_instances', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServiceInstancesModel.listServiceInstancesQuery,
    response: { 200: 'ServiceInstancesCollection' },
    detail: {
      tags: ['ServiceInstance'],
      summary: 'List ServiceInstances',
      description: 'Returns an array of ServiceInstance objects',
      operationId: 'listServiceInstances',
    },
  })
  .get('/service_instances/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServiceInstancesModel.showServiceInstanceParams,
    response: { 200: 'ServiceInstance', 404: 'ErrorNotFound' },
    detail: {
      tags: ['ServiceInstance'],
      summary: 'Show an existing ServiceInstance',
      description: 'Returns a ServiceInstance object',
      operationId: 'showServiceInstance',
    },
  })
