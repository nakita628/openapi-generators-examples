import { Elysia } from 'elysia'
import {
  CatalogInfoSchema,
  CreateCatalogSchema,
  ListCatalogsResponseSchema,
  SecurablePropertiesMapSchema,
  UpdateCatalogSchema,
} from '../../components/schemas'
import { CatalogsModel } from './model'

export const catalogs = new Elysia()
  .model({
    CatalogInfo: CatalogInfoSchema,
    CreateCatalog: CreateCatalogSchema,
    ListCatalogsResponse: ListCatalogsResponseSchema,
    SecurablePropertiesMap: SecurablePropertiesMapSchema,
    UpdateCatalog: UpdateCatalogSchema,
  })
  .get('/catalogs', ({ query }) => { throw new Error('Not implemented') }, {
    query: CatalogsModel.listCatalogsQuery,
    response: { 200: 'ListCatalogsResponse' },
    detail: {
      tags: ['Catalogs'],
      summary: 'List catalogs',
      description:
        'Lists the available catalogs. There is no guarantee of a specific ordering of the elements in the list.\n',
      operationId: 'listCatalogs',
    },
  })
  .post('/catalogs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateCatalog',
    response: { 200: 'CatalogInfo' },
    detail: {
      tags: ['Catalogs'],
      summary: 'Create a catalog',
      description: 'Creates a new catalog instance.\n',
      operationId: 'createCatalog',
    },
  })
  .get('/catalogs/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatalogsModel.getCatalogParams,
    query: CatalogsModel.getCatalogQuery,
    response: { 200: 'CatalogInfo' },
    detail: {
      tags: ['Catalogs'],
      summary: 'Get a catalog',
      description: 'Gets the specified catalog.\n',
      operationId: 'getCatalog',
    },
  })
  .delete('/catalogs/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CatalogsModel.deleteCatalogParams,
    query: CatalogsModel.deleteCatalogQuery,
    response: { 200: CatalogsModel.deleteCatalogResponse200 },
    detail: {
      tags: ['Catalogs'],
      summary: 'Delete a catalog',
      description: 'Deletes the catalog that matches the supplied name.\n',
      operationId: 'deleteCatalog',
    },
  })
  .patch('/catalogs/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CatalogsModel.updateCatalogParams,
    body: 'UpdateCatalog',
    response: { 200: 'CatalogInfo' },
    detail: {
      tags: ['Catalogs'],
      summary: 'Update a catalog',
      description: 'Updates the catalog that matches the supplied name.\n',
      operationId: 'updateCatalog',
    },
  })
