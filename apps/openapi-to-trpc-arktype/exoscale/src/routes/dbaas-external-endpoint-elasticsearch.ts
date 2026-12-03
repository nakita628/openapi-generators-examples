import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DbaasEndpointElasticsearchOutputSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const dbaasExternalEndpointElasticsearchRouter = t.router({
  getDbaasExternalEndpointElasticsearchEndpointId: t.procedure
    .input(type({ 'endpoint-id': 'string.uuid' }))
    .output(DbaasEndpointElasticsearchOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasExternalEndpointElasticsearchEndpointId: t.procedure
    .input(
      type({
        'endpoint-id': 'string.uuid',
        'settings?': type({
          'ca?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
            )
            .describe('PEM encoded CA certificate'),
          'url?': type('string')
            .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
            )
            .describe('Elasticsearch connection URL'),
          'index-prefix?': type('string')
            .and(/^[a-z0-9][a-z0-9-_.]+$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('Elasticsearch index prefix'),
          'index-days-max?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 10000n || ctx.mustBe('at most 10000'))
            .describe('Maximum number of days of logs to keep'),
          'timeout?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
            .narrow((data, ctx) => data <= 120n || ctx.mustBe('at most 120'))
            .describe('Elasticsearch request timeout limit'),
        }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasExternalEndpointElasticsearchEndpointId: t.procedure
    .input(type({ 'endpoint-id': 'string.uuid' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasExternalEndpointElasticsearchName: t.procedure
    .input(
      type({
        name: 'string',
        'settings?': type({
          'ca?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
            )
            .describe('PEM encoded CA certificate'),
          url: type('string')
            .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
            )
            .describe('Elasticsearch connection URL'),
          'index-prefix': type('string')
            .and(/^[a-z0-9][a-z0-9-_.]+$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('Elasticsearch index prefix'),
          'index-days-max?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 10000n || ctx.mustBe('at most 10000'))
            .describe('Maximum number of days of logs to keep'),
          'timeout?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
            .narrow((data, ctx) => data <= 120n || ctx.mustBe('at most 120'))
            .describe('Elasticsearch request timeout limit'),
        }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
