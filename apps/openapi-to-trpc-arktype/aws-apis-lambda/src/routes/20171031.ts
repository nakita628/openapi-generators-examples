import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConcurrencySchema } from '../components'

const t = initTRPC.create()

export const _20171031Router = t.router({
  put20171031FunctionsFunctionNameConcurrency: t.procedure
    .input(
      type({
        FunctionName: type('string')
          .and(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
        ReservedConcurrentExecutions: type('number.integer >= 0').describe(
          'The number of simultaneous executions to reserve for the function.',
        ),
      }),
    )
    .output(ConcurrencySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20171031FunctionsFunctionNameConcurrency: t.procedure
    .input(
      type({
        FunctionName: type('string')
          .and(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
