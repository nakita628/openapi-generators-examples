import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateTransitGatewayRouteTableAttachmentResponseSchema,
  GetTransitGatewayRouteTableAttachmentResponseSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const transitGatewayRouteTableAttachmentsRouter = t.router({
  postTransitGatewayRouteTableAttachments: t.procedure
    .input(
      type({
        PeeringId: type('string')
          .and(/^peering-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The ID of the peer for the '),
        TransitGatewayRouteTableArn: type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe(
            'The ARN of the transit gateway route table for the attachment request. For example, <code>"TransitGatewayRouteTableArn": "arn:aws:ec2:us-west-2:123456789012:transit-gateway-route-table/tgw-rtb-9876543210123456"</code>.',
          ),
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
    .output(CreateTransitGatewayRouteTableAttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransitGatewayRouteTableAttachmentsAttachmentId: t.procedure
    .input(
      type({
        attachmentId: type('string')
          .and(/^attachment-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(GetTransitGatewayRouteTableAttachmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
