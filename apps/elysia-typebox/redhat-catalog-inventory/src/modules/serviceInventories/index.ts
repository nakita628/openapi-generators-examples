import { Elysia, t } from 'elysia'
import {
  CollectionLinksSchema,
  CollectionMetadataSchema,
  ErrorNotFoundSchema,
  IDSchema,
  ServiceInventoriesCollectionSchema,
  ServiceInventorySchema,
  TagSchema,
  TagsCollectionSchema,
} from '../../components/schemas'
import { ServiceInventoriesModel } from './model'

export const serviceInventories = new Elysia()
  .model({
    CollectionLinks: CollectionLinksSchema,
    CollectionMetadata: CollectionMetadataSchema,
    ErrorNotFound: ErrorNotFoundSchema,
    ID: IDSchema,
    ServiceInventoriesCollection: ServiceInventoriesCollectionSchema,
    ServiceInventory: ServiceInventorySchema,
    Tag: TagSchema,
    TagsCollection: TagsCollectionSchema,
  })
  .get('/service_inventories', ({ query }) => { throw new Error('Not implemented') }, {
    query: ServiceInventoriesModel.listServiceInventoriesQuery,
    response: { 200: 'ServiceInventoriesCollection' },
    detail: {
      tags: ['ServiceInventory'],
      summary: 'List ServiceInventories',
      description: 'Returns an array of ServiceInventory objects',
      operationId: 'listServiceInventories',
    },
  })
  .get('/service_inventories/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServiceInventoriesModel.showServiceInventoryParams,
    response: { 200: 'ServiceInventory', 404: 'ErrorNotFound' },
    detail: {
      tags: ['ServiceInventory'],
      summary: 'Show an existing ServiceInventory',
      description: 'Returns a ServiceInventory object',
      operationId: 'showServiceInventory',
    },
  })
  .post('/service_inventories/:id/tag', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ServiceInventoriesModel.tagServiceInventoryParams,
    body: ServiceInventoriesModel.tagServiceInventoryBody,
    response: { 201: ServiceInventoriesModel.tagServiceInventoryResponse201, 304: t.Void() },
    detail: {
      tags: ['ServiceInventory'],
      summary: 'Tag a ServiceInventory',
      description: 'Tags a ServiceInventory object',
      operationId: 'tagServiceInventory',
    },
  })
  .get('/service_inventories/:id/tags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServiceInventoriesModel.listServiceInventoryTagsParams,
    query: ServiceInventoriesModel.listServiceInventoryTagsQuery,
    response: { 200: 'TagsCollection', 404: 'ErrorNotFound' },
    detail: {
      tags: ['ServiceInventory'],
      summary: 'List Tags for ServiceInventory',
      description: 'Returns an array of Tag objects',
      operationId: 'listServiceInventoryTags',
    },
  })
  .post('/service_inventories/:id/untag', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ServiceInventoriesModel.untagServiceInventoryParams,
    body: ServiceInventoriesModel.untagServiceInventoryBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['ServiceInventory'],
      summary: 'Untag a ServiceInventory',
      description: 'Untags a ServiceInventory object',
      operationId: 'untagServiceInventory',
    },
  })
