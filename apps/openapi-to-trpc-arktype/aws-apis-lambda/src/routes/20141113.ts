import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InvokeAsyncResponseSchema } from '../components'

const t = initTRPC.create()

export const _20141113Router = t.router({
  post20141113FunctionsFunctionNameInvokeAsync: t.procedure
    .input(
      type({
        FunctionName: type('string')
          .and(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 170 || ctx.mustBe('at most 170 characters')),
        InvokeArgs: type('string').describe(
          'The JSON that you want to provide to your Lambda function as input.',
        ),
      }),
    )
    .output(InvokeAsyncResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
