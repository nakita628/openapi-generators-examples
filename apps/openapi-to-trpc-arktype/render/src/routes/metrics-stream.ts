import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const metricsStreamRouter = t.router({
  getMetricsStreamOwnerId: t.procedure
    .input(type({ ownerId: 'string' }))
    .output(Paths1metricsStream1OwnerIdPutResponses200ContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMetricsStreamOwnerId: t.procedure
    .input(
      type({
        ownerId: 'string',
        'provider?': type(
          "'BETTER_STACK' | 'GRAFANA' | 'DATADOG' | 'NEW_RELIC' | 'HONEYCOMB' | 'SIGNOZ' | 'GROUNDCOVER' | 'LOGFIRE' | 'CUSTOM'",
        ).describe('Provider to send metrics to'),
        'url?': type('string').describe('The endpoint URL to stream metrics to'),
        'token?': type('string').describe('Authentication token for the metrics stream'),
      }),
    )
    .output(
      type({
        ownerId: type('string').describe('The ID of the owner'),
        provider:
          Paths1metricsStream1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesProvider,
        url: type('string').describe('The endpoint URL to stream metrics to'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetricsStreamOwnerId: t.procedure.input(type({ ownerId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
