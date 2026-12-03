import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DbaasEndpointExternalPrometheusOutputSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const dbaasExternalEndpointPrometheusRouter = t.router({
  getDbaasExternalEndpointPrometheusEndpointId: t.procedure
    .input(type({ 'endpoint-id': 'string.uuid' }))
    .output(DbaasEndpointExternalPrometheusOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasExternalEndpointPrometheusEndpointId: t.procedure
    .input(
      type({
        'endpoint-id': 'string.uuid',
        'settings?': type({
          'basic-auth-password?': type('string')
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
            .describe('Prometheus basic authentication password'),
          'basic-auth-username?': type('string')
            .and(/^[a-z0-9\-@_]{5,32}$/)
            .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
            .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
            .describe('Prometheus basic authentication username'),
        }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasExternalEndpointPrometheusEndpointId: t.procedure
    .input(type({ 'endpoint-id': 'string.uuid' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasExternalEndpointPrometheusName: t.procedure
    .input(
      type({
        name: 'string',
        'settings?': type({
          'basic-auth-password?': type('string')
            .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
            .describe('Prometheus basic authentication password'),
          'basic-auth-username?': type('string')
            .and(/^[a-z0-9\-@_]{5,32}$/)
            .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
            .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
            .describe('Prometheus basic authentication username'),
        }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
