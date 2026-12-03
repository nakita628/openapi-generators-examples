import { t, type UnwrapSchema } from 'elysia'
import { TagSchema, TunnelProtocolSchema } from '../../components/schemas'

export const ConnectAttachmentsModel = {
  CreateConnectAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateConnectAttachmentBody: t.Object({
    CoreNetworkId: t.String({
      pattern: '^core-network-([0-9a-f]{8,17})$',
      minLength: 0,
      maxLength: 50,
      description: 'The ID of a core network where you want to create the attachment. ',
    }),
    EdgeLocation: t.String({
      pattern: '[\\s\\S]*',
      minLength: 1,
      maxLength: 63,
      description: 'The Region where the edge is located.',
    }),
    TransportAttachmentId: t.String({
      pattern: '^attachment-([0-9a-f]{8,17})$',
      minLength: 0,
      maxLength: 50,
      description: 'The ID of the attachment between the two connections.',
    }),
    Options: t.Object(
      { Protocol: t.Optional(t.Intersect([TunnelProtocolSchema, t.Unknown()])) },
      { description: 'Describes a core network Connect attachment options.' },
    ),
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
  GetConnectAttachmentParams: t.Object({
    attachmentId: t.String({
      pattern: '^attachment-([0-9a-f]{8,17})$',
      minLength: 0,
      maxLength: 50,
    }),
  }),
  GetConnectAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ConnectAttachmentsModel = {
  [k in keyof typeof ConnectAttachmentsModel]: UnwrapSchema<(typeof ConnectAttachmentsModel)[k]>
}
