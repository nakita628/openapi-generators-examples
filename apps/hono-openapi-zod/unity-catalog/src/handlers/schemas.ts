import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  SchemaInfoSchema,
  CreateSchemaSchema,
  UpdateSchemaSchema,
  ListSchemasResponseSchema,
} from '../components'

export const schemasHandler = new Hono()
  .get(
    '/schemas',
    describeRoute({
      tags: ['Schemas'],
      operationId: 'listSchemas',
      summary: 'List schemas',
      description:
        'Gets an array of schemas for a catalog.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
      responses: {
        '200': {
          description: 'The schemas list was successfully retrieved.',
          content: { 'application/json': { schema: resolver(ListSchemasResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        catalog_name: z.string(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().max(1000),
          )
          .exactOptional(),
        page_token: z.string().exactOptional(),
        include_browse: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/schemas',
    describeRoute({
      tags: ['Schemas'],
      operationId: 'createSchema',
      summary: 'Create a schema',
      description: 'Creates a new schema in the specified catalog.\n',
      responses: {
        '200': {
          description: 'The new schema was successfully created.',
          content: { 'application/json': { schema: resolver(SchemaInfoSchema) } },
        },
      },
    }),
    validator('json', CreateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schemas/:full_name',
    describeRoute({
      tags: ['Schemas'],
      operationId: 'getSchema',
      summary: 'Get a schema',
      description: 'Gets the specified schema for a catalog.\n',
      responses: {
        '200': {
          description: 'The schema was successfully retrieved.',
          content: { 'application/json': { schema: resolver(SchemaInfoSchema) } },
        },
      },
    }),
    validator('param', z.object({ full_name: z.string() })),
    validator('query', z.object({ include_browse: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/schemas/:full_name',
    describeRoute({
      tags: ['Schemas'],
      operationId: 'deleteSchema',
      summary: 'Delete a schema',
      description: 'Deletes the specified schema from the parent catalog.\n',
      responses: {
        '200': {
          description: 'The schema was successfully deleted.',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator('param', z.object({ full_name: z.string() })),
    validator('query', z.object({ force: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/schemas/:full_name',
    describeRoute({
      tags: ['Schemas'],
      operationId: 'updateSchema',
      summary: 'Update a schema',
      description: 'Updates the specified schema.\n',
      responses: {
        '200': {
          description: 'The schema was successfully updated.',
          content: { 'application/json': { schema: resolver(SchemaInfoSchema) } },
        },
      },
    }),
    validator('param', z.object({ full_name: z.string() })),
    validator('json', UpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
