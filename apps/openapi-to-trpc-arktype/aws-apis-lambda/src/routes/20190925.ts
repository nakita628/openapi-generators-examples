import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FunctionEventInvokeConfigSchema,
  ListFunctionEventInvokeConfigsResponseSchema,
  OnFailureSchema,
  OnSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const _20190925Router = t.router({
  get20190925FunctionsFunctionNameEventInvokeConfig: t.procedure
    .input(
      type({
        FunctionName: type('string')
          .and(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
        'Qualifier?': type('string')
          .and(/(|[a-zA-Z0-9$_-]+)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(FunctionEventInvokeConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20190925FunctionsFunctionNameEventInvokeConfig: t.procedure
    .input(
      type({
        FunctionName: type('string')
          .and(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
        'Qualifier?': type('string')
          .and(/(|[a-zA-Z0-9$_-]+)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'MaximumRetryAttempts?': type('number.integer >= 0 & number.integer <= 2').describe(
          'The maximum number of times to retry when the function returns an error.',
        ),
        'MaximumEventAgeInSeconds?': type(
          'number.integer >= 60 & number.integer <= 21600',
        ).describe('The maximum age of a request that Lambda sends to a function for processing.'),
        'DestinationConfig?': type({
          'OnSuccess?': type(OnSuccessSchema).and(
            type('unknown').describe('The destination configuration for successful invocations.'),
          ),
          'OnFailure?': type(OnFailureSchema).and(
            type('unknown').describe('The destination configuration for failed invocations.'),
          ),
        }).describe(
          'A configuration object that specifies the destination of an event after Lambda processes it.',
        ),
      }),
    )
    .output(FunctionEventInvokeConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20190925FunctionsFunctionNameEventInvokeConfig: t.procedure
    .input(
      type({
        FunctionName: type('string')
          .and(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
        'Qualifier?': type('string')
          .and(/(|[a-zA-Z0-9$_-]+)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'MaximumRetryAttempts?': type('number.integer >= 0 & number.integer <= 2').describe(
          'The maximum number of times to retry when the function returns an error.',
        ),
        'MaximumEventAgeInSeconds?': type(
          'number.integer >= 60 & number.integer <= 21600',
        ).describe('The maximum age of a request that Lambda sends to a function for processing.'),
        'DestinationConfig?': type({
          'OnSuccess?': type(OnSuccessSchema).and(
            type('unknown').describe('The destination configuration for successful invocations.'),
          ),
          'OnFailure?': type(OnFailureSchema).and(
            type('unknown').describe('The destination configuration for failed invocations.'),
          ),
        }).describe(
          'A configuration object that specifies the destination of an event after Lambda processes it.',
        ),
      }),
    )
    .output(FunctionEventInvokeConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20190925FunctionsFunctionNameEventInvokeConfig: t.procedure
    .input(
      type({
        FunctionName: type('string')
          .and(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
        'Qualifier?': type('string')
          .and(/(|[a-zA-Z0-9$_-]+)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20190925FunctionsFunctionNameEventInvokeConfigList: t.procedure
    .input(
      type({
        FunctionName: type('string')
          .and(
            /(arn:(aws[a-zA-Z-]*)?:lambda:)?([a-z]{2}(-gov)?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_]+)(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
        'Marker?': 'string',
        'MaxItems?': 'number.integer >= 1 & number.integer <= 50',
      }),
    )
    .output(ListFunctionEventInvokeConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
