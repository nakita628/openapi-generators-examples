import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'page_token?': 'string',
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 1000',
          ),
        'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
    validator('param', type({ name: 'string' })),
    validator('json', UpdateCatalogSchema),
    (c) => { throw new Error('Not implemented') },
  )
