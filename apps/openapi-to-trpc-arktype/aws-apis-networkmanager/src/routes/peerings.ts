import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeletePeeringResponseSchema, ListPeeringsResponseSchema } from '../components'

const t = initTRPC.create()

export const peeringsRouter = t.router({
  deletePeeringsPeeringId: t.procedure
    .input(
      type({
        peeringId: type('string')
          .and(/^peering-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(DeletePeeringResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeerings: t.procedure
    .input(
      type({
        'coreNetworkId?': type('string')
          .and(/^core-network-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'peeringType?': "'TRANSIT_GATEWAY'",
        'edgeLocation?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        'state?': "'CREATING' | 'FAILED' | 'AVAILABLE' | 'DELETING'",
        'maxResults?': 'number.integer >= 1 & number.integer <= 500',
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListPeeringsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
