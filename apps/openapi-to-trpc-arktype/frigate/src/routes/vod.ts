import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { VodStreamPreferenceSchema } from '../components'

const t = initTRPC.create()

export const vodRouter = t.router({
  getVodCameraNameStartStartTsEndEndTs: t.procedure
    .input(
      type({
        camera_name: 'string | null',
        start_ts: 'number',
        end_ts: 'number',
        'force_discontinuity?': 'boolean',
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVodYearMonthDayHourCameraName: t.procedure
    .input(
      type({
        year_month: 'string',
        day: 'number.integer',
        hour: 'number.integer',
        camera_name: 'string | null',
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVodYearMonthDayHourCameraNameTzName: t.procedure
    .input(
      type({
        year_month: 'string',
        day: 'number.integer',
        hour: 'number.integer',
        camera_name: 'string | null',
        tz_name: 'string',
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVodEventEventId: t.procedure
    .input(
      type({
        event_id: 'string',
        'padding?': type('number.integer >= 0').describe('Padding to apply to the vod.'),
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVodClipCameraNameStartStartTsEndEndTs: t.procedure
    .input(type({ camera_name: 'string | null', start_ts: 'number', end_ts: 'number' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVodCameraNameStreamStartStartTsEndEndTs: t.procedure
    .input(
      type({
        camera_name: 'string | null',
        stream: VodStreamPreferenceSchema,
        start_ts: 'number',
        end_ts: 'number',
        'force_discontinuity?': 'boolean',
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
