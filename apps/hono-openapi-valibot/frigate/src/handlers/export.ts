import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ExportRecordingsBodySchema,
  ExportRecordingsCustomBodySchema,
  ExportRenameBodySchema,
  GenericResponseSchema,
  HTTPValidationErrorSchema,
  StartExportResponseSchema,
} from '../components'

export const exportHandler = new Hono()
  .post(
    '/export/:camera_name/start/:start_time/end/:end_time',
    describeRoute({
      tags: ['Export'],
      summary: 'Start recording export',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nStarts an export of a recording for the specified time range.\n    The export can be from recordings or preview footage. Returns the export ID if\n    successful, or an error message if the camera is invalid or no recordings/previews\n    are found for the time range.',
      operationId: 'export_recording_export__camera_name__start__start_time__end__end_time__post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: resolver(StartExportResponseSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator(
      'param',
      v.object({
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        start_time: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        end_time: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    validator('json', ExportRecordingsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/export/:event_id/rename',
    describeRoute({
      tags: ['Export'],
      summary: 'Rename export',
      description:
        '**Access:** Admin role required.\n\nRenames an export.\n    NOTE: This changes the friendly name of the export, not the filename.',
      operationId: 'export_rename_export__event_id__rename_patch',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: resolver(GenericResponseSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', v.object({ event_id: v.string() })),
    validator('json', ExportRenameBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/export/custom/:camera_name/start/:start_time/end/:end_time',
    describeRoute({
      tags: ['Export'],
      summary: 'Start custom recording export',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nStarts an export of a recording for the specified time range using custom FFmpeg arguments.\n    The export can be from recordings or preview footage. Returns the export ID if\n    successful, or an error message if the camera is invalid or no recordings/previews\n    are found for the time range. If ffmpeg_input_args and ffmpeg_output_args are not provided,\n    defaults to timelapse export settings.',
      operationId:
        'export_recording_custom_export_custom__camera_name__start__start_time__end__end_time__post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: resolver(StartExportResponseSchema) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator(
      'param',
      v.object({
        camera_name: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
        start_time: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        end_time: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    validator('json', ExportRecordingsCustomBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
