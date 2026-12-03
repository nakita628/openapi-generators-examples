import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AttachmentResourceLinkSchema,
  AttachmentSchema,
  FileEmbedSchema,
  FileLinkSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
} from '../components'

const t = initTRPC.create()

export const attachmentsRouter = t.router({
  getAttachments: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 0 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'filter?': 'string',
        'q?': 'string',
        'expand?': 'string',
        'fields?': 'string',
        'sort?': 'string[]',
      }),
    )
    .output(type(AttachmentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttachments: t.procedure
    .input(AttachmentSchema)
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttachmentsId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(AttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAttachmentsId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        '_embedded?': type(type(FileEmbedSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'Any embedded objects available that are requested by the `expand` querystring parameter.',
          ),
        '_links?': type(
          type(
            type(type(SelfLinkSchema).or(FileLinkSchema)).or(AttachmentResourceLinkSchema),
          ).array(),
        )
          .and(type('unknown[] >= 3'))
          .describe('The links related to resource.'),
        'createdTime?': ServerTimestampSchema.describe('Creation date/time.'),
        'description?': type('string').describe('The Attachment description.'),
        fileId: type('string').describe('Linked File object id.'),
        'name?': type('string').describe('The Original Attachment name.'),
        relatedId: type('string').describe('Linked object Id.'),
        relatedType: type(
          "'customer' | 'dispute' | 'gateway-timeline-comment' | 'invoice' | 'organization' | 'payment' | 'plan' | 'product' | 'subscription' | 'transaction' | 'customer-timeline-comment' | 'transaction-timeline-comment' | 'order-timeline-comment'",
        ).describe('Linked object type.'),
        'updatedTime?': ServerTimestampSchema.describe('Latest update date/time.'),
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAttachmentsId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
