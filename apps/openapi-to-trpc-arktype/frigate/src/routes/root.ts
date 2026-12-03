import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ExtensionSchema,
  MotionSearchStartResponseSchema,
  MotionSearchStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCameraName: t.procedure
    .input(
      type({
        camera_name: 'string | null',
        'fps?': 'number.integer',
        'height?': 'number.integer',
        'bbox?': 'number.integer | null',
        'timestamp?': 'number.integer | null',
        'zones?': 'number.integer | null',
        'mask?': 'number.integer | null',
        'motion?': 'number.integer | null',
        'regions?': 'number.integer | null',
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNamePtzInfo: t.procedure
    .input(type({ camera_name: 'string | null' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameLatestExtension: t.procedure
    .input(
      type({
        camera_name: 'string | null',
        extension: ExtensionSchema,
        'bbox?': 'number.integer | null',
        'timestamp?': 'number.integer | null',
        'zones?': 'number.integer | null',
        'mask?': 'number.integer | null',
        'motion?': 'number.integer | null',
        'paths?': 'number.integer | null',
        'regions?': 'number.integer | null',
        'quality?': 'number.integer | null',
        'height?': 'number.integer | null',
        'store?': 'number.integer | null',
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameRecordingsFrameTimeSnapshotFormat: t.procedure
    .input(
      type({
        camera_name: 'string | null',
        frame_time: 'number',
        format: "'png' | 'jpg'",
        'height?': 'number.integer',
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCameraNamePlusFrameTime: t.procedure
    .input(type({ camera_name: 'string', frame_time: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameStartStartTsEndEndTsClipMp4: t.procedure
    .input(type({ camera_name: 'string | null', start_ts: 'number', end_ts: 'number' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameGridJpg: t.procedure
    .input(type({ camera_name: 'string | null', 'color?': 'string', 'font_scale?': 'number' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCameraNameRegionGrid: t.procedure
    .input(type({ camera_name: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameStartStartTsEndEndTsPreviewGif: t.procedure
    .input(
      type({
        camera_name: 'string | null',
        start_ts: 'number',
        end_ts: 'number',
        'max_cache_age?': type('number.integer').describe(
          'Max cache age in seconds. Default 30 days in seconds.',
        ),
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameStartStartTsEndEndTsPreviewMp4: t.procedure
    .input(
      type({
        camera_name: 'string | null',
        start_ts: 'number',
        end_ts: 'number',
        'max_cache_age?': type('number.integer').describe(
          'Max cache age in seconds. Default 7 days in seconds.',
        ),
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameLabelThumbnailJpg: t.procedure
    .input(type({ camera_name: 'string | null', label: 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameLabelBestJpg: t.procedure
    .input(type({ camera_name: 'string | null', label: 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameLabelClipMp4: t.procedure
    .input(type({ camera_name: 'string | null', label: 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameLabelSnapshotJpg: t.procedure
    .input(type({ camera_name: 'string | null', label: 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCameraNameSearchMotion: t.procedure
    .input(
      type({
        camera_name: 'string | null',
        start_time: type('number').describe('Start timestamp for the search range'),
        end_time: type('number').describe('End timestamp for the search range'),
        polygon_points: type('number[][]').describe(
          'List of [x, y] normalized coordinates (0-1) defining the ROI polygon',
        ),
        'threshold?': type('number.integer >= 1 & number.integer <= 255').describe(
          'Pixel difference threshold (1-255)',
        ),
        'min_area?': type('number >= 0.1 & number <= 100').describe(
          'Minimum change area as a percentage of the ROI',
        ),
        'parallel?': type('boolean').describe('Enable parallel scanning across segments'),
        'max_results?': type('number.integer >= 1 & number.integer <= 200').describe(
          'Maximum number of search results to return',
        ),
      }),
    )
    .output(MotionSearchStartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameSearchMotionJobId: t.procedure
    .input(type({ camera_name: 'string | null', job_id: 'string' }))
    .output(MotionSearchStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCameraNameSearchMotionJobIdCancel: t.procedure
    .input(type({ camera_name: 'string | null', job_id: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameRecordingsSummary: t.procedure
    .input(type({ camera_name: 'string | null', 'timezone?': 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameRecordingsCoverage: t.procedure
    .input(
      type({
        camera_name: 'string | null',
        after: 'number',
        before: 'number',
        'timelines?': 'boolean',
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCameraNameRecordings: t.procedure
    .input(
      type({ camera_name: 'string | null', 'after?': 'number | null', 'before?': 'number | null' }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
