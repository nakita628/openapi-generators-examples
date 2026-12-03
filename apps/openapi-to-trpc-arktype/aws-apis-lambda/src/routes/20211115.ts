import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InvokeWithResponseStreamResponseSchema } from '../components'

const t = initTRPC.create()

export const _20211115Router = t.router({
  post20211115FunctionsFunctionNameResponseStreamingInvocations: t.procedure
    .input(
      type({
        FunctionName: type('string')
          .and(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 170 || ctx.mustBe('at most 170 characters')),
        'Qualifier?': type('string')
          .and(/(|[a-zA-Z0-9$_-]+)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'Payload?': type('string').describe(
          '<p>The JSON that you want to provide to your Lambda function as input.</p> <p>You can enter the JSON directly. For example, <code>--payload \'{ "key": "value" }\'</code>. You can also specify a file path. For example, <code>--payload file://payload.json</code>.</p>',
        ),
      }),
    )
    .output(InvokeWithResponseStreamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
