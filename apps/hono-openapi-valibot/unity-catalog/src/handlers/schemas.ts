import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        catalog_name: v.string(),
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
        page_token: v.optional(v.string()),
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
    validator('param', v.object({ full_name: v.string() })),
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
    validator('param', v.object({ full_name: v.string() })),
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
    validator('param', v.object({ full_name: v.string() })),
    validator('json', UpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
