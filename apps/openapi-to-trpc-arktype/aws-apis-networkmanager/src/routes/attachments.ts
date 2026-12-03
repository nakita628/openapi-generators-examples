import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AcceptAttachmentResponseSchema,
  DeleteAttachmentResponseSchema,
  ListAttachmentsResponseSchema,
  RejectAttachmentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const attachmentsRouter = t.router({
  postAttachmentsAttachmentIdAccept: t.procedure
    .input(
      type({
        attachmentId: type('string')
          .and(/^attachment-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(AcceptAttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAttachmentsAttachmentId: t.procedure
    .input(
      type({
        attachmentId: type('string')
          .and(/^attachment-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(DeleteAttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttachments: t.procedure
    .input(
      type({
        'coreNetworkId?': type('string')
          .and(/^core-network-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'attachmentType?': "'CONNECT' | 'SITE_TO_SITE_VPN' | 'VPC' | 'TRANSIT_GATEWAY_ROUTE_TABLE'",
        'edgeLocation?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        'state?':
          "'REJECTED' | 'PENDING_ATTACHMENT_ACCEPTANCE' | 'CREATING' | 'FAILED' | 'AVAILABLE' | 'UPDATING' | 'PENDING_NETWORK_UPDATE' | 'PENDING_TAG_ACCEPTANCE' | 'DELETING'",
        'maxResults?': 'number.integer >= 1 & number.integer <= 500',
        'nextToken?': type('string')
          .and(/[\s\S]*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListAttachmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttachmentsAttachmentIdReject: t.procedure
    .input(
      type({
        attachmentId: type('string')
          .and(/^attachment-([0-9a-f]{8,17})$/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(RejectAttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
