import { t, type UnwrapSchema } from 'elysia'

export const PeeringsModel = {
  DeletePeeringParams: t.Object({
    peeringId: t.String({ pattern: '^peering-([0-9a-f]{8,17})$', minLength: 0, maxLength: 50 }),
  }),
  DeletePeeringHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListPeeringsQuery: t.Object({
    coreNetworkId: t.Optional(
      t.String({ pattern: '^core-network-([0-9a-f]{8,17})$', minLength: 0, maxLength: 50 }),
    ),
    peeringType: t.Optional(t.Literal('TRANSIT_GATEWAY')),
    edgeLocation: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 1, maxLength: 63 })),
    state: t.Optional(
      t.UnionEnum(['CREATING', 'FAILED', 'AVAILABLE', 'DELETING'], { default: undefined }),
    ),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
    nextToken: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListPeeringsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type PeeringsModel = {
  [k in keyof typeof PeeringsModel]: UnwrapSchema<(typeof PeeringsModel)[k]>
}
