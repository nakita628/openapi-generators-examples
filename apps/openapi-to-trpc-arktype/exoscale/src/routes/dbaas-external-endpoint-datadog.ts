import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DbaasDatadogTagSchema,
  DbaasExternalEndpointDatadogOutputSchema,
  EnumDatadogSiteSchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const dbaasExternalEndpointDatadogRouter = t.router({
  postDbaasExternalEndpointDatadogName: t.procedure
    .input(
      type({
        name: 'string',
        'settings?': type({
          'datadog-api-key': type('string')
            .and(/^[A-Za-z0-9]{1,256}$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
            .describe('Datadog API key'),
          site: EnumDatadogSiteSchema.describe('Datadog intake site. Defaults to datadoghq.com'),
          'datadog-tags?': type(DbaasDatadogTagSchema)
            .array()
            .describe('Custom tags provided by user'),
          'disable-consumer-stats?': type('boolean').describe(
            'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
          ),
          'kafka-consumer-check-instances?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100'))
            .describe(
              'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
            ),
          'kafka-consumer-stats-timeout?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 2n || ctx.mustBe('at least 2'))
            .narrow((data, ctx) => data <= 300n || ctx.mustBe('at most 300'))
            .describe(
              'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
            ),
          'max-partition-contexts?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 200n || ctx.mustBe('at least 200'))
            .narrow((data, ctx) => data <= 200000n || ctx.mustBe('at most 200000'))
            .describe(
              'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
            ),
        }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasExternalEndpointDatadogEndpointId: t.procedure
    .input(type({ 'endpoint-id': 'string.uuid' }))
    .output(DbaasExternalEndpointDatadogOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasExternalEndpointDatadogEndpointId: t.procedure
    .input(
      type({
        'endpoint-id': 'string.uuid',
        'settings?': type({
          'datadog-api-key': type('string')
            .and(/^[A-Za-z0-9]{1,256}$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
            .describe('Datadog API key'),
          'site?': EnumDatadogSiteSchema.describe('Datadog intake site. Defaults to datadoghq.com'),
          'datadog-tags?': type(DbaasDatadogTagSchema)
            .array()
            .describe('Custom tags provided by user'),
          'disable-consumer-stats?': type('boolean').describe(
            'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
          ),
          'kafka-consumer-check-instances?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100'))
            .describe(
              'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
            ),
          'kafka-consumer-stats-timeout?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 2n || ctx.mustBe('at least 2'))
            .narrow((data, ctx) => data <= 300n || ctx.mustBe('at most 300'))
            .describe(
              'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
            ),
          'max-partition-contexts?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 200n || ctx.mustBe('at least 200'))
            .narrow((data, ctx) => data <= 200000n || ctx.mustBe('at most 200000'))
            .describe(
              'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
            ),
        }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasExternalEndpointDatadogEndpointId: t.procedure
    .input(type({ 'endpoint-id': 'string.uuid' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
