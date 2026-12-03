import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        order_by: v.optional(v.string()),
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
    validator('param', v.object({ variable_key: v.string() })),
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
    validator('param', v.object({ variable_key: v.string() })),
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
    validator('param', v.object({ variable_key: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          update_mask: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator('json', VariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
