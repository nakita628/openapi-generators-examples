import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateSiteToSiteVpnAttachmentResponseSchema,
  GetSiteToSiteVpnAttachmentResponseSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const siteToSiteVpnAttachmentsRouter = t.router({
  postSiteToSiteVpnAttachments: t.procedure
    .input(
      type({
        CoreNetworkId: type('string')
          .and(/^core-network-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            "The ID of a core network where you're creating a site-to-site VPN attachment.",
          ),
        VpnConnectionArn: type('string')
          .and(/^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpn-connection\/vpn-[0-9a-f]{8,17}$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('The ARN identifying the VPN attachment.'),
        'Tags?': type(TagSchema).array().describe('The tags associated with the request.'),
        'ClientToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The client token associated with the request.'),
      }),
    )
    .output(CreateSiteToSiteVpnAttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSiteToSiteVpnAttachmentsAttachmentId: t.procedure
    .input(
      type({
        attachmentId: type('string')
          .and(/^attachment-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(GetSiteToSiteVpnAttachmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
