import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PreviewModelSchema } from '../components'

const t = initTRPC.create()

export const previewRouter = t.router({
  getPreviewCameraNameStartStartTsEndEndTs: t.procedure
    .input(type({ camera_name: 'string', start_ts: 'number', end_ts: 'number' }))
    .output(type(PreviewModelSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreviewYearMonthDayHourCameraNameTzName: t.procedure
    .input(
      type({
        year_month: 'string',
        day: 'number.integer',
        hour: 'number.integer',
        camera_name: 'string',
        tz_name: 'string',
      }),
    )
    .output(type(PreviewModelSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreviewCameraNameStartStartTsEndEndTsFrames: t.procedure
    .input(type({ camera_name: 'string | null', start_ts: 'number', end_ts: 'number' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreviewFileNameThumbnailWebp: t.procedure
    .input(type({ file_name: 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreviewFileNameThumbnailJpg: t.procedure
    .input(type({ file_name: 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
