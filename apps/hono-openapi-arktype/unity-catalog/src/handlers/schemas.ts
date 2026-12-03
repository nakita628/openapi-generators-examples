import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        catalog_name: 'string',
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 1000',
          ),
        'page_token?': 'string',
        'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    validator('param', type({ full_name: 'string' })),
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
    validator('param', type({ full_name: 'string' })),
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
    validator('param', type({ full_name: 'string' })),
    validator('json', UpdateSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
