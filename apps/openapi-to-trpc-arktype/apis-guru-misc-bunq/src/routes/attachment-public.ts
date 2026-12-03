import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AttachmentPublicContentListingSchema,
  AttachmentPublicCreateSchema,
  AttachmentPublicReadSchema,
  AttachmentPublicSchema,
} from '../components'

const t = initTRPC.create()

export const attachmentPublicRouter = t.router({
  postAttachmentPublic: t.procedure
    .input(AttachmentPublicSchema)
    .output(AttachmentPublicCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttachmentPublicAttachmentPublicUUIDContent: t.procedure
    .input(type({ 'attachment-publicUUID': 'string' }))
    .output(type(AttachmentPublicContentListingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttachmentPublicItemId: t.procedure
    .input(type({ itemId: 'number.integer' }))
    .output(AttachmentPublicReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
