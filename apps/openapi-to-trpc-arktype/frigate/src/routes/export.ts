import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChaptersEnumSchema,
  ExportStreamEnumSchema,
  GenericResponseSchema,
  PlaybackSourceEnumSchema,
  StartExportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const exportRouter = t.router({
  postExportCameraNameStartStartTimeEndEndTime: t.procedure
    .input(
      type({
        camera_name: 'string | null',
        start_time: 'number',
        end_time: 'number',
        'source?': PlaybackSourceEnumSchema,
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        ).or('null'),
        'image_path?': 'string',
        'export_case_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
          ),
        )
          .or('null')
          .describe('ID of the export case to assign this export to'),
        'chapters?': type(ChaptersEnumSchema)
          .or('null')
          .describe(
            "Optional chapter metadata to embed in the export. When omitted, the camera's configured export chapter mode is used.",
          ),
        'stream?': ExportStreamEnumSchema.describe(
          "Which recorded stream to export. 'auto' uses the merged timeline, preferring the main stream and falling back to the sub stream where main has aged out. 'main' or 'sub' pins the export to that stream alone.",
        ),
      }),
    )
    .output(StartExportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExportEventIdRename: t.procedure
    .input(
      type({
        event_id: 'string',
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    )
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportCustomCameraNameStartStartTimeEndEndTime: t.procedure
    .input(
      type({
        camera_name: 'string | null',
        start_time: 'number',
        end_time: 'number',
        'source?': PlaybackSourceEnumSchema,
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        'image_path?': 'string',
        'export_case_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
          ),
        )
          .or('null')
          .describe('ID of the export case to assign this export to'),
        'ffmpeg_input_args?': type('string | null').describe(
          'Custom FFmpeg input arguments. If not provided, defaults to timelapse input args.',
        ),
        'ffmpeg_output_args?': type('string | null').describe(
          'Custom FFmpeg output arguments. If not provided, defaults to timelapse output args.',
        ),
        'cpu_fallback?': type('boolean').describe(
          'If true, retry export without hardware acceleration if the initial export fails.',
        ),
      }),
    )
    .output(StartExportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
