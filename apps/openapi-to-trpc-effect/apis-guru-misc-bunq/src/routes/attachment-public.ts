import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AttachmentPublicContentListingSchema,
  AttachmentPublicCreateSchema,
  AttachmentPublicReadSchema,
  AttachmentPublicSchema,
} from '../components'

const t = initTRPC.create()

export const attachmentPublicRouter = t.router({
  postAttachmentPublic: t.procedure
    .input(Schema.toStandardSchemaV1(AttachmentPublicSchema))
    .output(Schema.toStandardSchemaV1(AttachmentPublicCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttachmentPublicAttachmentPublicUUIDContent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'attachment-publicUUID': Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AttachmentPublicContentListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttachmentPublicItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(AttachmentPublicReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
