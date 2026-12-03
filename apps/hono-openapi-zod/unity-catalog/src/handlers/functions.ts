import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        catalog_name: z.string(),
        schema_name: z.string(),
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
    validator('param', z.object({ name: z.string() })),
    validator('query', z.object({ include_browse: z.stringbool().default(false).exactOptional() })),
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
    validator('param', z.object({ name: z.string() })),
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
    validator('param', z.object({ name: z.string() })),
    validator('json', UpdateFunctionSchema),
    (c) => { throw new Error('Not implemented') },
  )
