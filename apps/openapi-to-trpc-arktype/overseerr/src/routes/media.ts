import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MediaInfoSchema, PageInfoSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const mediaRouter = t.router({
  getMedia: t.procedure
    .input(
      type({
        'take?': 'number | null',
        'skip?': 'number | null',
        'filter?':
          "'all' | 'available' | 'partial' | 'allavailable' | 'processing' | 'pending' | 'deleted' | null",
        'sort?': "'added' | 'modified' | 'mediaAdded'",
      }),
    )
    .output(type({ 'pageInfo?': PageInfoSchema, 'results?': type(MediaInfoSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMediaMediaId: t.procedure.input(type({ mediaId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMediaMediaIdStatus: t.procedure
    .input(
      type({
        mediaId: 'string',
        status: "'available' | 'partial' | 'processing' | 'pending' | 'unknown' | 'deleted'",
        'is4k?': 'boolean',
      }),
    )
    .output(MediaInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaMediaIdWatchData: t.procedure
    .input(type({ mediaId: 'string' }))
    .output(
      type({
        'data?': type({
          'playCount7Days?': 'number',
          'playCount30Days?': 'number',
          'playCount?': 'number',
          'users?': type(UserSchema).array(),
        }),
        'data4k?': type({
          'playCount7Days?': 'number',
          'playCount30Days?': 'number',
          'playCount?': 'number',
          'users?': type(UserSchema).array(),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
