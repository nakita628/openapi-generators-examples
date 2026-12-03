import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const SiteToSiteVpnAttachmentsModel = {
  CreateSiteToSiteVpnAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateSiteToSiteVpnAttachmentBody: t.Object({
    CoreNetworkId: t.String({
      pattern: '^core-network-([0-9a-f]{8,17})$',
      minLength: 0,
      maxLength: 50,
      description: "The ID of a core network where you're creating a site-to-site VPN attachment.",
    }),
    VpnConnectionArn: t.String({
      pattern: '^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpn-connection\\/vpn-[0-9a-f]{8,17}$',
      minLength: 0,
      maxLength: 500,
      description: 'The ARN identifying the VPN attachment.',
    }),
    Tags: t.Optional(t.Array(TagSchema, { description: 'The tags associated with the request.' })),
    ClientToken: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description: 'The client token associated with the request.',
      }),
    ),
  }),
  GetSiteToSiteVpnAttachmentParams: t.Object({
    attachmentId: t.String({
      pattern: '^attachment-([0-9a-f]{8,17})$',
      minLength: 0,
      maxLength: 50,
    }),
  }),
  GetSiteToSiteVpnAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type SiteToSiteVpnAttachmentsModel = {
  [k in keyof typeof SiteToSiteVpnAttachmentsModel]: UnwrapSchema<
    (typeof SiteToSiteVpnAttachmentsModel)[k]
  >
}
