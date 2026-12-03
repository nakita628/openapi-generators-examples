import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateCustomMetricResponseSchema,
  DeleteCustomMetricResponseSchema,
  DescribeCustomMetricResponseSchema,
  TagSchema,
  UpdateCustomMetricResponseSchema,
} from '../components'

const t = initTRPC.create()

export const customMetricRouter = t.router({
  getCustomMetricMetricName: t.procedure
    .input(
      type({
        metricName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DescribeCustomMetricResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomMetricMetricName: t.procedure
    .input(
      type({
        metricName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'displayName?': type('string')
          .and(/[\p{Graph}\x20]*/u)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            " The friendly name in the console for the custom metric. This name doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. You can update the friendly name after you define it.",
          ),
        metricType: type("'string-list' | 'ip-address-list' | 'number-list' | 'number'").describe(
          '<p> The type of the custom metric. </p> <important> <p>The type <code>number</code> only takes a single metric value as an input, but when you submit the metrics value in the DeviceMetrics report, you must pass it as an array with a single value.</p> </important>',
        ),
        'tags?': type(TagSchema)
          .array()
          .describe(' Metadata that can be used to manage the custom metric. '),
        clientRequestToken: type('string')
          .and(/^[a-zA-Z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Each custom metric must have a unique client request token. If you try to create a new custom metric that already exists with a different token, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request. ',
          ),
      }),
    )
    .output(CreateCustomMetricResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomMetricMetricName: t.procedure
    .input(
      type({
        metricName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      }),
    )
    .output(DeleteCustomMetricResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCustomMetricMetricName: t.procedure
    .input(
      type({
        metricName: type('string')
          .and(/[a-zA-Z0-9:_-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        displayName: type('string')
          .and(/[\p{Graph}\x20]*/u)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            " Field represents a friendly name in the console for the custom metric, it doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. Can be updated. ",
          ),
      }),
    )
    .output(UpdateCustomMetricResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
