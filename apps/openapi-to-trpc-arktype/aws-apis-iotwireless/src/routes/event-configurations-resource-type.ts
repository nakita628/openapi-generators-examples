import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListEventConfigurationsResponseSchema } from '../components'

const t = initTRPC.create()

export const eventConfigurationsResourceTypeRouter = t.router({
  getEventConfigurationsResourceType: t.procedure
    .input(
      type({
        resourceType: "'SidewalkAccount' | 'WirelessDevice' | 'WirelessGateway'",
        'maxResults?': type('number.integer >= 0 & number.integer <= 250').describe(
          'The maximum number of results to return in this operation.',
        ),
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      }),
    )
    .output(ListEventConfigurationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
