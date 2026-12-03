import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateConnectAttachmentResponseSchema,
  GetConnectAttachmentResponseSchema,
  TagSchema,
  TunnelProtocolSchema,
} from '../components'

const t = initTRPC.create()

export const connectAttachmentsRouter = t.router({
  postConnectAttachments: t.procedure
    .input(
      type({
        CoreNetworkId: type('string')
          .and(/^core-network-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of a core network where you want to create the attachment. '),
        EdgeLocation: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('The Region where the edge is located.'),
        TransportAttachmentId: type('string')
          .and(/^attachment-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the attachment between the two connections.'),
        Options: type({
          'Protocol?': type(TunnelProtocolSchema).and(
            type('unknown').describe('The protocol used for the attachment connection.'),
          ),
        }).describe('Describes a core network Connect attachment options.'),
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
    .output(CreateConnectAttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectAttachmentsAttachmentId: t.procedure
    .input(
      type({
        attachmentId: type('string')
          .and(/^attachment-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(GetConnectAttachmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
