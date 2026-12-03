import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LongSchema, StringSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTransitGatewayConnectPeerRouter = t.router({
  getActionCreateTransitGatewayConnectPeer: t.procedure
    .input(
      type({
        TransitGatewayAttachmentId: 'string',
        'TransitGatewayAddress?': 'string',
        PeerAddress: 'string',
        'BgpOptions?': type({
          'PeerAsn?': type(LongSchema).and(
            type('unknown').describe('The peer Autonomous System Number (ASN).'),
          ),
        }).describe('The BGP options for the Connect attachment.'),
        InsideCidrBlocks: type(type(StringSchema).and('unknown')).array(),
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'CreateTransitGatewayConnectPeer'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTransitGatewayConnectPeer: t.procedure
    .input(type({ Action: "'CreateTransitGatewayConnectPeer'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
