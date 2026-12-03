import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string').narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  ),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by transformation IDs'),
        'name?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                type('string')
                  .and(/^[A-z0-9-_]+$/)
                  .narrow(
                    (data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
                  ),
              ).or('null'),
              type({
                'gt?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'gte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'le?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'lte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                '+': 'reject',
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by transformation name'),
        'order_by?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type("'created_at'"),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type("'created_at'[]").and(type('unknown[] == 2')),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Sort key(s)'),
        'dir?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type("'asc' | 'desc'"),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type("'asc' | 'desc'").array()).and(type('unknown[] == 2')),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Sort direction(s)'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 255')
          .describe('Result set size'),
        'next?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID to provide in the query to get the next set of results'),
        'prev?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID to provide in the query to get the previous set of results'),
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
      type({
        name: type('string')
          .and(/^[A-z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
          .describe('A unique, human-friendly name for the transformation'),
        code: type('string').describe('JavaScript code to be executed as string'),
        'env?': type({})
          .narrow((data) => Object.values(data).every((value) => type('string').allows(value)))
          .describe('Key-value environment variables to be passed to the transformation'),
        '+': 'reject',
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
      type({
        name: type('string')
          .and(/^[A-z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
          .describe('A unique, human-friendly name for the transformation'),
        code: type('string').describe('JavaScript code to be executed as string'),
        'env?': type({})
          .narrow((data) => Object.values(data).every((value) => type('string').allows(value)))
          .describe('Key-value environment variables to be passed to the transformation'),
        '+': 'reject',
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
    validator('param', type({ id: type('string').describe('Transformation ID') })),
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
    validator('param', type({ id: type('string').describe('Transformation ID') })),
    validator(
      'json',
      type({
        'name?': type('string')
          .and(/^[A-z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
          .describe('A unique, human-friendly name for the transformation'),
        'code?': type('string').describe('JavaScript code to be executed'),
        'env?': type({})
          .narrow((data) => Object.values(data).every((value) => type('string').allows(value)))
          .describe('Key-value environment variables to be passed to the transformation'),
        '+': 'reject',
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
                type({ id: type('string').describe('ID of the Transformation'), '+': 'reject' }),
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
    validator('param', type({ id: type('string').describe('Transformation ID') })),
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
      type({
        'env?': type({})
          .narrow((data) => Object.values(data).every((value) => type('string').allows(value)))
          .describe('Key-value environment variables to be passed to the transformation'),
        'webhook_id?': type('string').describe(
          'ID of the connection to use for the execution `context`',
        ),
        'code?': type('string').describe('JavaScript code to be executed'),
        'transformation_id?': type('string').describe('Transformation ID'),
        'request?': type({
          headers: type({})
            .narrow((data) => Object.values(data).every((value) => type('string').allows(value)))
            .describe('Headers of the request'),
          'body?': type(type({ '+': 'reject' }))
            .or('string')
            .describe('Body of the request'),
          'path?': type('string | null').describe('Path of the request'),
          'query?': type('string | null').describe(
            'String representation of the query params of the request',
          ),
          'parsed_query?': type({ '+': 'reject' }).describe(
            'JSON representation of the query params',
          ),
          '+': 'reject',
        }).describe('Request input to use for the transformation execution'),
        'event_id?': 'string',
        '+': 'reject',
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
    validator('param', type({ id: type('string').describe('Transformation ID') })),
    validator(
      'query',
      type({
        'log_level?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type("'debug' | 'info' | 'warn' | 'error' | 'fatal' | null"),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type("'debug' | 'info' | 'warn' | 'error' | 'fatal' | null").array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Log level of the execution'),
        'webhook_id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string').narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  ),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('ID of the connection the execution was run for'),
        'issue_id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string').narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  ),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('ID of the associated issue'),
        'created_at?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              type({
                'gt?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'gte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'le?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'lte?': type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).or('null'),
                'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                '+': 'reject',
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe("ISO date of the transformation's execution"),
        'order_by?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type("'created_at'"),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type("'created_at'[]").and(type('unknown[] == 2')),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Sort key(s)'),
        'dir?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type("'asc' | 'desc'"),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type("'asc' | 'desc'").array()).and(type('unknown[] == 2')),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Sort direction(s)'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 255')
          .describe('Result set size'),
        'next?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID to provide in the query to get the next set of results'),
        'prev?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID to provide in the query to get the previous set of results'),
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
      type({
        id: type('string').describe('Transformation ID'),
        execution_id: type('string').describe('Execution ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
