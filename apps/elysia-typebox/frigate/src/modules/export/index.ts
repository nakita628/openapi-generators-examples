import { Elysia } from 'elysia'
import {
  ChaptersEnumSchema,
  ExportRecordingsBodySchema,
  ExportRecordingsCustomBodySchema,
  ExportRenameBodySchema,
  ExportStreamEnumSchema,
  GenericResponseSchema,
  HTTPValidationErrorSchema,
  PlaybackSourceEnumSchema,
  StartExportResponseSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { ExportModel } from './model'

export const exportModule = new Elysia()
  .model({
    ChaptersEnum: ChaptersEnumSchema,
    ExportRecordingsBody: ExportRecordingsBodySchema,
    ExportRecordingsCustomBody: ExportRecordingsCustomBodySchema,
    ExportRenameBody: ExportRenameBodySchema,
    ExportStreamEnum: ExportStreamEnumSchema,
    GenericResponse: GenericResponseSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    PlaybackSourceEnum: PlaybackSourceEnumSchema,
    StartExportResponse: StartExportResponseSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/export/:camera_name/start/:start_time/end/:end_time', ({ params, body }) => { throw new Error('Not implemented') }, {
    params:
      ExportModel.export_recording_export__camera_name__start__start_time__end__end_time__postParams,
    body: 'ExportRecordingsBody',
    response: { 200: 'StartExportResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Export'],
      summary: 'Start recording export',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nStarts an export of a recording for the specified time range.\n    The export can be from recordings or preview footage. Returns the export ID if\n    successful, or an error message if the camera is invalid or no recordings/previews\n    are found for the time range.',
      operationId: 'export_recording_export__camera_name__start__start_time__end__end_time__post',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .patch('/export/:camera_name/rename', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ExportModel.export_rename_export__event_id__rename_patchParams,
    body: 'ExportRenameBody',
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Export'],
      summary: 'Rename export',
      description:
        '**Access:** Admin role required.\n\nRenames an export.\n    NOTE: This changes the friendly name of the export, not the filename.',
      operationId: 'export_rename_export__event_id__rename_patch',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .post('/export/custom/:camera_name/start/:start_time/end/:end_time', ({ params, body }) => { throw new Error('Not implemented') }, {
    params:
      ExportModel.export_recording_custom_export_custom__camera_name__start__start_time__end__end_time__postParams,
    body: 'ExportRecordingsCustomBody',
    response: { 200: 'StartExportResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Export'],
      summary: 'Start custom recording export',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nStarts an export of a recording for the specified time range using custom FFmpeg arguments.\n    The export can be from recordings or preview footage. Returns the export ID if\n    successful, or an error message if the camera is invalid or no recordings/previews\n    are found for the time range. If ffmpeg_input_args and ffmpeg_output_args are not provided,\n    defaults to timelapse export settings.',
      operationId:
        'export_recording_custom_export_custom__camera_name__start__start_time__end__end_time__post',
      security: [{ frigateUserAuth: [] }],
    },
  })
