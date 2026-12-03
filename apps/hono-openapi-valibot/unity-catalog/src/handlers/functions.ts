import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        catalog_name: v.string(),
        schema_name: v.string(),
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
    validator('param', v.object({ name: v.string() })),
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
    validator('param', v.object({ name: v.string() })),
    validator('json', UpdateFunctionSchema),
    (c) => { throw new Error('Not implemented') },
  )
