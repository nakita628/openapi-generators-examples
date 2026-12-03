import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  VariableSchema,
  VariableCollectionSchema,
  BadRequestResponse,
  NotFoundResponse,
  PermissionDeniedResponse,
  UnauthenticatedResponse,
} from '../components'

export const variablesHandler = new Hono()
  .get(
    '/variables',
    describeRoute({
      description:
        'The collection does not contain data. To get data, you must get a single entity.',
      operationId: 'get_variables',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VariableCollectionSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
      },
      summary: 'List variables',
      tags: ['Variable'],
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        order_by: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/variables',
    describeRoute({
      operationId: 'post_variables',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VariableSchema) } },
          description: 'Success.',
        },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
      },
      summary: 'Create a variable',
      tags: ['Variable'],
    }),
    validator('json', VariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/variables/:variable_key',
    describeRoute({
      description: 'Get a variable by key.',
      operationId: 'get_variable',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VariableSchema) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get a variable',
      tags: ['Variable'],
    }),
    validator('param', z.object({ variable_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/variables/:variable_key',
    describeRoute({
      operationId: 'delete_variable',
      responses: {
        '204': { description: 'Success.' },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Delete a variable',
      tags: ['Variable'],
    }),
    validator('param', z.object({ variable_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/variables/:variable_key',
    describeRoute({
      description: 'Update a variable by key.',
      operationId: 'patch_variable',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VariableSchema) } },
          description: 'Success.',
        },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Update a variable',
      tags: ['Variable'],
    }),
    validator('param', z.object({ variable_key: z.string() })),
    validator(
      'query',
      z.object({
        update_mask: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator('json', VariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
