import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CatalogInfoSchema,
  CreateCatalogSchema,
  UpdateCatalogSchema,
  ListCatalogsResponseSchema,
} from '../components'

export const catalogsHandler = new Hono()
  .get(
    '/catalogs',
    describeRoute({
      tags: ['Catalogs'],
      operationId: 'listCatalogs',
      summary: 'List catalogs',
      description:
        'Lists the available catalogs. There is no guarantee of a specific ordering of the elements in the list.\n',
      responses: {
        '200': {
          description: 'The catalog list was successfully retrieved.',
          content: { 'application/json': { schema: resolver(ListCatalogsResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        page_token: z.string().exactOptional(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().max(1000),
          )
          .exactOptional(),
        include_browse: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/catalogs',
    describeRoute({
      tags: ['Catalogs'],
      operationId: 'createCatalog',
      summary: 'Create a catalog',
      description: 'Creates a new catalog instance.\n',
      responses: {
        '200': {
          description: 'The new catalog was successfully created.',
          content: { 'application/json': { schema: resolver(CatalogInfoSchema) } },
        },
      },
    }),
    validator('json', CreateCatalogSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:name',
    describeRoute({
      tags: ['Catalogs'],
      operationId: 'getCatalog',
      summary: 'Get a catalog',
      description: 'Gets the specified catalog.\n',
      responses: {
        '200': {
          description: 'The catalog was successfully retrieved.',
          content: { 'application/json': { schema: resolver(CatalogInfoSchema) } },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
    validator('query', z.object({ include_browse: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/catalogs/:name',
    describeRoute({
      tags: ['Catalogs'],
      operationId: 'deleteCatalog',
      summary: 'Delete a catalog',
      description: 'Deletes the catalog that matches the supplied name.\n',
      responses: {
        '200': {
          description: 'The catalog was successfully deleted.',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
    validator('query', z.object({ force: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/catalogs/:name',
    describeRoute({
      tags: ['Catalogs'],
      operationId: 'updateCatalog',
      summary: 'Update a catalog',
      description: 'Updates the catalog that matches the supplied name.\n',
      responses: {
        '200': {
          description: 'The catalog was successfully updated.',
          content: { 'application/json': { schema: resolver(CatalogInfoSchema) } },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
    validator('json', UpdateCatalogSchema),
    (c) => { throw new Error('Not implemented') },
  )
