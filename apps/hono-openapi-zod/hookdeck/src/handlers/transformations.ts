import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  APIErrorResponseSchema,
  TransformationExecutionSchema,
  TransformationSchema,
  TransformationPaginatedResultSchema,
  TransformationExecutorOutputSchema,
  TransformationExecutionPaginatedResultSchema,
} from '../components'

export const transformationsHandler = new Hono()
  .get(
    '/transformations',
    describeRoute({
      operationId: 'getTransformations',
      summary: 'Get transformations',
      description: '',
      tags: ['Transformations'],
      responses: {
        '200': {
          description: 'List of transformations',
          content: {
            'application/json': { schema: resolver(TransformationPaginatedResultSchema) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        id: z
          .union([
            z.string().max(255),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255)),
            ),
          ])
          .meta({ description: 'Filter by transformation IDs' })
          .exactOptional(),
        name: z
          .union([
            z
              .string()
              .regex(/^[A-z0-9-_]+$/)
              .max(155)
              .nullable(),
            z.strictObject({
              gt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              gte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              le: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              lte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              any: z.stringbool().exactOptional(),
            }),
          ])
          .meta({ description: 'Filter by transformation name' })
          .exactOptional(),
        order_by: z
          .union([
            z.literal('created_at'),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('created_at')).length(2),
            ),
          ])
          .meta({ description: 'Sort key(s)' })
          .exactOptional(),
        dir: z
          .union([
            z.enum(['asc', 'desc']),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['asc', 'desc'])).length(2),
            ),
          ])
          .meta({ description: 'Sort direction(s)' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(255),
          )
          .meta({ description: 'Result set size' })
          .exactOptional(),
        next: z
          .string()
          .max(255)
          .meta({ description: 'The ID to provide in the query to get the next set of results' })
          .exactOptional(),
        prev: z
          .string()
          .max(255)
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/transformations',
    describeRoute({
      operationId: 'upsertTransformation',
      summary: 'Update or create a transformation',
      description: '',
      tags: ['Transformations'],
      responses: {
        '200': {
          description: 'A single transformation',
          content: { 'application/json': { schema: resolver(TransformationSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'json',
      z.strictObject({
        name: z
          .string()
          .regex(/^[A-z0-9-_]+$/)
          .max(155)
          .meta({ description: 'A unique, human-friendly name for the transformation' }),
        code: z.string().meta({ description: 'JavaScript code to be executed as string' }),
        env: z
          .looseObject({})
          .refine((val) => Object.values(val).every((value) => z.string().safeParse(value).success))
          .meta({
            description: 'Key-value environment variables to be passed to the transformation',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transformations',
    describeRoute({
      operationId: 'createTransformation',
      summary: 'Create a transformation',
      description: '',
      tags: ['Transformations'],
      responses: {
        '200': {
          description: 'A single transformation',
          content: { 'application/json': { schema: resolver(TransformationSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'json',
      z.strictObject({
        name: z
          .string()
          .regex(/^[A-z0-9-_]+$/)
          .max(155)
          .meta({ description: 'A unique, human-friendly name for the transformation' }),
        code: z.string().meta({ description: 'JavaScript code to be executed as string' }),
        env: z
          .looseObject({})
          .refine((val) => Object.values(val).every((value) => z.string().safeParse(value).success))
          .meta({
            description: 'Key-value environment variables to be passed to the transformation',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transformations/:id',
    describeRoute({
      operationId: 'getTransformation',
      summary: 'Get a transformation',
      description: '',
      tags: ['Transformations'],
      responses: {
        '200': {
          description: 'A single transformation',
          content: { 'application/json': { schema: resolver(TransformationSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Transformation ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/transformations/:id',
    describeRoute({
      operationId: 'updateTransformation',
      summary: 'Update a transformation',
      description: '',
      tags: ['Transformations'],
      responses: {
        '200': {
          description: 'A single transformation',
          content: { 'application/json': { schema: resolver(TransformationSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Transformation ID' }) })),
    validator(
      'json',
      z.strictObject({
        name: z
          .string()
          .regex(/^[A-z0-9-_]+$/)
          .max(155)
          .meta({ description: 'A unique, human-friendly name for the transformation' })
          .exactOptional(),
        code: z.string().meta({ description: 'JavaScript code to be executed' }).exactOptional(),
        env: z
          .looseObject({})
          .refine((val) => Object.values(val).every((value) => z.string().safeParse(value).success))
          .meta({
            description: 'Key-value environment variables to be passed to the transformation',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transformations/:id',
    describeRoute({
      operationId: 'deleteTransformation',
      summary: 'Delete a transformation',
      description: '',
      tags: ['Transformations'],
      responses: {
        '200': {
          description: 'An object with deleted transformation id',
          content: {
            'application/json': {
              schema: resolver(
                z.strictObject({
                  id: z.string().meta({ description: 'ID of the Transformation' }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Transformation ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/transformations/run',
    describeRoute({
      operationId: 'testTransformation',
      summary: 'Test a transformation code',
      description: '',
      tags: ['Transformations'],
      responses: {
        '200': {
          description: 'Transformation run output',
          content: { 'application/json': { schema: resolver(TransformationExecutorOutputSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'json',
      z.strictObject({
        env: z
          .looseObject({})
          .refine((val) => Object.values(val).every((value) => z.string().safeParse(value).success))
          .meta({
            description: 'Key-value environment variables to be passed to the transformation',
          })
          .exactOptional(),
        webhook_id: z
          .string()
          .meta({ description: 'ID of the connection to use for the execution `context`' })
          .exactOptional(),
        code: z.string().meta({ description: 'JavaScript code to be executed' }).exactOptional(),
        transformation_id: z.string().meta({ description: 'Transformation ID' }).exactOptional(),
        request: z
          .strictObject({
            headers: z
              .looseObject({})
              .refine((val) =>
                Object.values(val).every((value) => z.string().safeParse(value).success),
              )
              .meta({ description: 'Headers of the request' }),
            body: z
              .union([z.strictObject({}), z.string()])
              .meta({ description: 'Body of the request' })
              .exactOptional(),
            path: z
              .string()
              .nullable()
              .meta({ description: 'Path of the request' })
              .exactOptional(),
            query: z
              .string()
              .nullable()
              .meta({ description: 'String representation of the query params of the request' })
              .exactOptional(),
            parsed_query: z
              .strictObject({})
              .meta({ description: 'JSON representation of the query params' })
              .exactOptional(),
          })
          .meta({ description: 'Request input to use for the transformation execution' })
          .exactOptional(),
        event_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transformations/:id/executions',
    describeRoute({
      operationId: 'getTransformationExecutions',
      summary: 'Get transformation executions',
      description: '',
      tags: ['Transformations'],
      responses: {
        '200': {
          description: 'List of transformation executions',
          content: {
            'application/json': { schema: resolver(TransformationExecutionPaginatedResultSchema) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().meta({ description: 'Transformation ID' }) })),
    validator(
      'query',
      z.object({
        log_level: z
          .union([
            z.enum(['debug', 'info', 'warn', 'error', 'fatal']).nullable(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['debug', 'info', 'warn', 'error', 'fatal']).nullable()),
            ),
          ])
          .meta({ description: 'Log level of the execution' })
          .exactOptional(),
        webhook_id: z
          .union([
            z.string().max(255),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255)),
            ),
          ])
          .meta({ description: 'ID of the connection the execution was run for' })
          .exactOptional(),
        issue_id: z
          .union([
            z.string().max(255),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255)),
            ),
          ])
          .meta({ description: 'ID of the associated issue' })
          .exactOptional(),
        created_at: z
          .union([
            z.iso.datetime({ offset: true }),
            z.strictObject({
              gt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              gte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              le: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              lte: z.iso.datetime({ offset: true }).nullable().exactOptional(),
              any: z.stringbool().exactOptional(),
            }),
          ])
          .meta({ description: "ISO date of the transformation's execution" })
          .exactOptional(),
        order_by: z
          .union([
            z.literal('created_at'),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.literal('created_at')).length(2),
            ),
          ])
          .meta({ description: 'Sort key(s)' })
          .exactOptional(),
        dir: z
          .union([
            z.enum(['asc', 'desc']),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['asc', 'desc'])).length(2),
            ),
          ])
          .meta({ description: 'Sort direction(s)' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(255),
          )
          .meta({ description: 'Result set size' })
          .exactOptional(),
        next: z
          .string()
          .max(255)
          .meta({ description: 'The ID to provide in the query to get the next set of results' })
          .exactOptional(),
        prev: z
          .string()
          .max(255)
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transformations/:id/executions/:execution_id',
    describeRoute({
      operationId: 'getTransformationExecution',
      summary: 'Get a transformation execution',
      description: '',
      tags: ['Transformations'],
      responses: {
        '200': {
          description: 'A single transformation execution',
          content: { 'application/json': { schema: resolver(TransformationExecutionSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ description: 'Transformation ID' }),
        execution_id: z.string().meta({ description: 'Execution ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
