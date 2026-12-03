import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  OperatorsSchema,
  TransformationExecutionPaginatedResultSchema,
  TransformationExecutionSchema,
  TransformationExecutorOutputSchema,
  TransformationPaginatedResultSchema,
  TransformationSchema,
} from '../components'

const t = initTRPC.create()

export const transformationsRouter = t.router({
  getTransformations: t.procedure
    .input(
      type({
        'id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).array(),
          )
          .describe('Filter by transformation IDs'),
        'name?': type(
          type(
            type('string')
              .and(/^[A-z0-9-_]+$/)
              .narrow(
                (data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
              ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by transformation name'),
        'order_by?': type("'created_at'")
          .or(type("'created_at'[]").and(type('unknown[] == 2')))
          .describe('Sort key(s)'),
        'dir?': type("'asc' | 'desc'")
          .or(type(type("'asc' | 'desc'").array()).and(type('unknown[] == 2')))
          .describe('Sort direction(s)'),
        'limit?': type('number.integer >= 0 & number.integer <= 255').describe('Result set size'),
        'next?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID to provide in the query to get the next set of results'),
        'prev?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID to provide in the query to get the previous set of results'),
      }),
    )
    .output(TransformationPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransformations: t.procedure
    .input(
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
    )
    .output(TransformationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformations: t.procedure
    .input(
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
    )
    .output(TransformationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransformationsId: t.procedure
    .input(type({ id: type('string').describe('Transformation ID') }))
    .output(TransformationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransformationsId: t.procedure
    .input(
      type({
        id: type('string').describe('Transformation ID'),
        'name?': type('string')
          .and(/^[A-z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
          .describe('A unique, human-friendly name for the transformation'),
        'code?': type('string').describe('JavaScript code to be executed'),
        'env?': type({})
          .narrow((data) => Object.values(data).every((value) => type('string').allows(value)))
          .describe('Key-value environment variables to be passed to the transformation'),
      }),
    )
    .output(TransformationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransformationsId: t.procedure
    .input(type({ id: type('string').describe('Transformation ID') }))
    .output(type({ id: type('string').describe('ID of the Transformation'), '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransformationsRun: t.procedure
    .input(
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
    )
    .output(TransformationExecutorOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransformationsIdExecutions: t.procedure
    .input(
      type({
        'log_level?': type("'debug' | 'info' | 'warn' | 'error' | 'fatal' | null")
          .or(type("'debug' | 'info' | 'warn' | 'error' | 'fatal' | null").array())
          .describe('Log level of the execution'),
        'webhook_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).array(),
          )
          .describe('ID of the connection the execution was run for'),
        'issue_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).array(),
          )
          .describe('ID of the associated issue'),
        'created_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or(OperatorsSchema)
          .describe("ISO date of the transformation's execution"),
        'order_by?': type("'created_at'")
          .or(type("'created_at'[]").and(type('unknown[] == 2')))
          .describe('Sort key(s)'),
        'dir?': type("'asc' | 'desc'")
          .or(type(type("'asc' | 'desc'").array()).and(type('unknown[] == 2')))
          .describe('Sort direction(s)'),
        'limit?': type('number.integer >= 0 & number.integer <= 255').describe('Result set size'),
        'next?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID to provide in the query to get the next set of results'),
        'prev?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The ID to provide in the query to get the previous set of results'),
        id: type('string').describe('Transformation ID'),
      }),
    )
    .output(TransformationExecutionPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransformationsIdExecutionsExecutionId: t.procedure
    .input(
      type({
        id: type('string').describe('Transformation ID'),
        execution_id: type('string').describe('Execution ID'),
      }),
    )
    .output(TransformationExecutionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
