import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MediaSchema, MediaUploadCreateRequestSchema, MediaUploadSchema } from '../components'

const t = initTRPC.create()

export const mediaRouter = t.router({
  getMedia: t.procedure
    .input(
      type({ 'bookmark?': 'string', 'page_size?': 'number.integer >= 1 & number.integer <= 250' }),
    )
    .output(type({ 'bookmark?': 'string | null', items: type(MediaSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMedia: t.procedure
    .input(MediaUploadCreateRequestSchema)
    .output(MediaUploadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaMediaId: t.procedure
    .input(type({ media_id: type('string').and(/^\d+$/) }))
    .output(MediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
