import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateTransitGatewayPeeringResponseSchema,
  GetTransitGatewayPeeringResponseSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const transitGatewayPeeringsRouter = t.router({
  postTransitGatewayPeerings: t.procedure
    .input(
      type({
        CoreNetworkId: type('string')
          .and(/^core-network-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of a core network.'),
        TransitGatewayArn: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('The ARN of the transit gateway for the peering request.'),
        'Tags?': type(TagSchema)
          .array()
          .describe('The list of key-value tags associated with the request.'),
        'ClientToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The client token associated with the request.'),
      }),
    )
    .output(CreateTransitGatewayPeeringResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransitGatewayPeeringsPeeringId: t.procedure
    .input(
      type({
        peeringId: type('string')
          .and(/^peering-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(GetTransitGatewayPeeringResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
