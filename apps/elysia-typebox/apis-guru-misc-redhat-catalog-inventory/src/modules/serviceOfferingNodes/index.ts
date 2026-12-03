import { Elysia } from 'elysia'
import {
  CollectionLinksSchema,
  CollectionMetadataSchema,
  ErrorNotFoundSchema,
  IDSchema,
  ServiceOfferingNodeSchema,
  ServiceOfferingNodesCollectionSchema,
} from '../../components/schemas'
import { ServiceOfferingNodesModel } from './model'

export const serviceOfferingNodes = new Elysia()
  .model({
    CollectionLinks: CollectionLinksSchema,
    CollectionMetadata: CollectionMetadataSchema,
    ErrorNotFound: ErrorNotFoundSchema,
    ID: IDSchema,
    ServiceOfferingNode: ServiceOfferingNodeSchema,
    ServiceOfferingNodesCollection: ServiceOfferingNodesCollectionSchema,
  })
  .get('/service_offering_nodes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServiceOfferingNodesModel.listServiceOfferingNodesQuery,
    response: { 200: 'ServiceOfferingNodesCollection' },
    detail: {
      tags: ['ServiceOfferingNode'],
      summary: 'List ServiceOfferingNodes',
      description: 'Returns an array of ServiceOfferingNode objects',
      operationId: 'listServiceOfferingNodes',
    },
  })
  .get('/service_offering_nodes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServiceOfferingNodesModel.showServiceOfferingNodeParams,
    response: { 200: 'ServiceOfferingNode', 404: 'ErrorNotFound' },
    detail: {
      tags: ['ServiceOfferingNode'],
      summary: 'Show an existing ServiceOfferingNode',
      description: 'Returns a ServiceOfferingNode object',
      operationId: 'showServiceOfferingNode',
    },
  })
