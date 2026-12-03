import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateFunctionRequestSchema,
  UpdateFunctionSchema,
  FunctionInfoSchema,
  ListFunctionsResponseSchema,
} from '../components'

export const functionsHandler = new Hono()
  .get(
    '/functions',
    describeRoute({
      tags: ['Functions'],
      operationId: 'listFunctions',
      summary: 'List functions',
      description:
        'List functions within the specified parent catalog and schema.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
      responses: {
        '200': {
          description: 'The function list was successfully retrieved.',
          content: { 'application/json': { schema: resolver(ListFunctionsResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        catalog_name: 'string',
        schema_name: 'string',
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
    '/functions',
    describeRoute({
      tags: ['Functions'],
      operationId: 'createFunction',
      summary:
        'Create a function.\nWARNING: This API is experimental and will change in future versions.\n',
      description:
        'Creates a new function instance.\nWARNING: This API is experimental and will change in future versions.\n',
      responses: {
        '200': {
          description: 'The new function was successfully created.',
          content: { 'application/json': { schema: resolver(FunctionInfoSchema) } },
        },
      },
    }),
    validator('json', CreateFunctionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/:name',
    describeRoute({
      tags: ['Functions'],
      operationId: 'getFunction',
      summary: 'Get a function',
      description: 'Gets a function from within a parent catalog and schema.',
      responses: {
        '200': {
          description: 'The function was successfully retrieved.',
          content: { 'application/json': { schema: resolver(FunctionInfoSchema) } },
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
    '/functions/:name',
    describeRoute({
      tags: ['Functions'],
      operationId: 'deleteFunction',
      summary: 'Delete a function',
      description: 'Deletes the function that matches the supplied name.',
      responses: {
        '200': {
          description: 'The function was successfully deleted.',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/functions/:name',
    describeRoute({
      tags: ['Functions'],
      operationId: 'updateFunction',
      summary: 'Update a function owner',
      description: 'Transfers ownership of a function to an existing user.',
      responses: {
        '200': {
          description: 'The function owner was successfully updated.',
          content: { 'application/json': { schema: resolver(FunctionInfoSchema) } },
        },
      },
    }),
    validator('param', type({ name: 'string' })),
    validator('json', UpdateFunctionSchema),
    (c) => { throw new Error('Not implemented') },
  )
