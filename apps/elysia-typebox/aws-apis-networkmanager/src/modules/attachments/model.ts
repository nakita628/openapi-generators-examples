import { t, type UnwrapSchema } from 'elysia'

export const AttachmentsModel = {
  AcceptAttachmentParams: t.Object({
    attachmentId: t.String({
      pattern: '^attachment-([0-9a-f]{8,17})$',
      minLength: 0,
      maxLength: 50,
    }),
  }),
  AcceptAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteAttachmentParams: t.Object({
    attachmentId: t.String({
      pattern: '^attachment-([0-9a-f]{8,17})$',
      minLength: 0,
      maxLength: 50,
    }),
  }),
  DeleteAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListAttachmentsQuery: t.Object({
    coreNetworkId: t.Optional(
      t.String({ pattern: '^core-network-([0-9a-f]{8,17})$', minLength: 0, maxLength: 50 }),
    ),
    attachmentType: t.Optional(
      t.UnionEnum(['CONNECT', 'SITE_TO_SITE_VPN', 'VPC', 'TRANSIT_GATEWAY_ROUTE_TABLE'], {
        default: undefined,
      }),
    ),
    edgeLocation: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 1, maxLength: 63 })),
    state: t.Optional(
      t.UnionEnum(
        [
          'REJECTED',
          'PENDING_ATTACHMENT_ACCEPTANCE',
          'CREATING',
          'FAILED',
          'AVAILABLE',
          'UPDATING',
          'PENDING_NETWORK_UPDATE',
          'PENDING_TAG_ACCEPTANCE',
          'DELETING',
        ],
        { default: undefined },
      ),
    ),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
    nextToken: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListAttachmentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RejectAttachmentParams: t.Object({
    attachmentId: t.String({
      pattern: '^attachment-([0-9a-f]{8,17})$',
      minLength: 0,
      maxLength: 50,
    }),
  }),
  RejectAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type AttachmentsModel = {
  [k in keyof typeof AttachmentsModel]: UnwrapSchema<(typeof AttachmentsModel)[k]>
}
