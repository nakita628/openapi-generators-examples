import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StartExportResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.Union([
            Schema.String,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ]),
          start_time: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          end_time: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ExportRecordingsBodySchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GenericResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ExportRenameBodySchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StartExportResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.Union([
            Schema.String,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ]),
          start_time: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          end_time: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ExportRecordingsCustomBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
