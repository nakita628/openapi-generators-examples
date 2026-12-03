import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MediaResourceSchema, PaginationMetaSchema, UploadMediaRequestSchema } from '../components'

const t = initTRPC.create()

export const mediaRouter = t.router({
  getMedia: t.procedure
    .output(type({ 'data?': type(MediaResourceSchema).array(), 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMedia: t.procedure
    .input(UploadMediaRequestSchema)
    .output(type({ 'data?': MediaResourceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaMediaName: t.procedure
    .input(type({ media_name: 'string' }))
    .output(type({ 'data?': MediaResourceSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMediaMediaName: t.procedure
    .input(
      type({
        media_name: 'string',
        'media_url?': type('string').describe(
          'The URL where the media to be stored in Telnyx network is currently hosted. The maximum allowed size is 20 MB.',
        ),
        'ttl_secs?': type('number.integer').describe(
          'The number of seconds after which the media resource will be deleted, defaults to 2 days.',
        ),
      }),
    )
    .output(type({ 'data?': MediaResourceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMediaMediaName: t.procedure.input(type({ media_name: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMediaMediaNameDownload: t.procedure.input(type({ media_name: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
