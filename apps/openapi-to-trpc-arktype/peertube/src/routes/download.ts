import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IdSchema, ShortUUIDSchema, UUIDv4Schema } from '../components'

const t = initTRPC.create()

export const downloadRouter = t.router({
  getDownloadVideosGenerateVideoIdOrUUID: t.procedure
    .input(
      type({
        videoIdOrUUID: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        videoFileIds: 'number.integer[]',
        'videoFileToken?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
