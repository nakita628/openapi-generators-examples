import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        page_token: v.optional(v.string()),
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(1000),
          ),
        ),
        include_browse: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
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
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.object({
        include_browse: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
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
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
    validator('param', v.object({ name: v.string() })),
    validator('json', UpdateCatalogSchema),
    (c) => { throw new Error('Not implemented') },
  )
