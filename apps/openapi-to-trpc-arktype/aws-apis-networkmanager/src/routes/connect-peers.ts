import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ConstrainedStringSchema,
  CreateConnectPeerResponseSchema,
  DeleteConnectPeerResponseSchema,
  GetConnectPeerResponseSchema,
  ListConnectPeersResponseSchema,
  LongSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const connectPeersRouter = t.router({
  getConnectPeers: t.procedure
    .input(
      type({
        'coreNetworkId?': type('string')
          .and(/^core-network-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'connectAttachmentId?': type('string')
          .and(/^attachment-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 500',
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListConnectPeersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectPeers: t.procedure
    .input(
      type({
        ConnectAttachmentId: type('string')
          .and(/^attachment-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the connection attachment.'),
        'CoreNetworkAddress?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('A Connect peer core network address.'),
        PeerAddress: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The Connect peer address.'),
        'BgpOptions?': type({
          'PeerAsn?': type(LongSchema).and(type('unknown').describe('The Peer ASN of the BGP.')),
        }).describe('Describes the BGP options.'),
        InsideCidrBlocks: type(ConstrainedStringSchema)
          .array()
          .describe('The inside IP addresses used for BGP peering.'),
        'Tags?': type(TagSchema).array().describe('The tags associated with the peer request.'),
        'ClientToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The client token associated with the request.'),
      }),
    )
    .output(CreateConnectPeerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectPeersConnectPeerId: t.procedure
    .input(
      type({
        connectPeerId: type('string')
          .and(/^connect-peer-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(GetConnectPeerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectPeersConnectPeerId: t.procedure
    .input(
      type({
        connectPeerId: type('string')
          .and(/^connect-peer-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(DeleteConnectPeerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
