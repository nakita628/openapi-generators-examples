import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProtocolValueSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTransitGatewayConnectRouter = t.router({
  getActionCreateTransitGatewayConnect: t.procedure
    .input(
      type({
        TransportTransitGatewayAttachmentId: 'string',
        Options: type({
          Protocol: type(ProtocolValueSchema).and(type('unknown').describe('The tunnel protocol.')),
        }).describe('The options for a Connect attachment.'),
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'CreateTransitGatewayConnect'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTransitGatewayConnect: t.procedure
    .input(type({ Action: "'CreateTransitGatewayConnect'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
