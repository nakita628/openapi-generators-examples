import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const TransitGatewayPeeringsModel = {
  CreateTransitGatewayPeeringHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateTransitGatewayPeeringBody: t.Object({
    CoreNetworkId: t.String({
      pattern: '^core-network-([0-9a-f]{8,17})$',
      minLength: 0,
      maxLength: 50,
      description: 'The ID of a core network.',
    }),
    TransitGatewayArn: t.String({
      pattern: '[\\s\\S]*',
      minLength: 0,
      maxLength: 500,
      description: 'The ARN of the transit gateway for the peering request.',
    }),
    Tags: t.Optional(
      t.Array(TagSchema, {
        description: 'The list of key-value tags associated with the request.',
      }),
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
  GetTransitGatewayPeeringParams: t.Object({
    peeringId: t.String({ pattern: '^peering-([0-9a-f]{8,17})$', minLength: 0, maxLength: 50 }),
  }),
  GetTransitGatewayPeeringHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type TransitGatewayPeeringsModel = {
  [k in keyof typeof TransitGatewayPeeringsModel]: UnwrapSchema<
    (typeof TransitGatewayPeeringsModel)[k]
  >
}
