import { t, type UnwrapSchema } from 'elysia'
import { ConstrainedStringSchema, LongSchema, TagSchema } from '../../components/schemas'

export const ConnectPeersModel = {
  ListConnectPeersQuery: t.Object({
    coreNetworkId: t.Optional(
      t.String({ pattern: '^core-network-([0-9a-f]{8,17})$', minLength: 0, maxLength: 50 }),
    ),
    connectAttachmentId: t.Optional(
      t.String({ pattern: '^attachment-([0-9a-f]{8,17})$', minLength: 0, maxLength: 50 }),
    ),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
    nextToken: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListConnectPeersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateConnectPeerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateConnectPeerBody: t.Object({
    ConnectAttachmentId: t.String({
      pattern: '^attachment-([0-9a-f]{8,17})$',
      minLength: 0,
      maxLength: 50,
      description: 'The ID of the connection attachment.',
    }),
    CoreNetworkAddress: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 1,
        maxLength: 50,
        description: 'A Connect peer core network address.',
      }),
    ),
    PeerAddress: t.String({
      pattern: '[\\s\\S]*',
      minLength: 1,
      maxLength: 50,
      description: 'The Connect peer address.',
    }),
    BgpOptions: t.Optional(
      t.Object(
        { PeerAsn: t.Optional(t.Intersect([LongSchema, t.Unknown()])) },
        { description: 'Describes the BGP options.' },
      ),
    ),
    InsideCidrBlocks: t.Array(ConstrainedStringSchema, {
      description: 'The inside IP addresses used for BGP peering.',
    }),
    Tags: t.Optional(
      t.Array(TagSchema, { description: 'The tags associated with the peer request.' }),
    ),
    ClientToken: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description: 'The client token associated with the request.',
      }),
    ),
  }),
  GetConnectPeerParams: t.Object({
    connectPeerId: t.String({
      pattern: '^connect-peer-([0-9a-f]{8,17})$',
      minLength: 0,
      maxLength: 50,
    }),
  }),
  GetConnectPeerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteConnectPeerParams: t.Object({
    connectPeerId: t.String({
      pattern: '^connect-peer-([0-9a-f]{8,17})$',
      minLength: 0,
      maxLength: 50,
    }),
  }),
  DeleteConnectPeerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ConnectPeersModel = {
  [k in keyof typeof ConnectPeersModel]: UnwrapSchema<(typeof ConnectPeersModel)[k]>
}
