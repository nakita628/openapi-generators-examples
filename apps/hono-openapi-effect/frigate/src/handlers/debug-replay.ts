import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DebugReplayStartBodySchema,
  DebugReplayStartFromExportBodySchema,
  DebugReplayStartResponseSchema,
  DebugReplayStatusResponseSchema,
  DebugReplayStopResponseSchema,
  HTTPValidationErrorSchema,
} from '../components'

export const debugReplayHandler = new Hono()
  .post(
    '/debug_replay/start',
    describeRoute({
      tags: ['App'],
      summary: 'Start debug replay',
      description:
        "**Access:** Admin role required.\n\nStart a debug replay session from camera recordings. Returns immediately while clip generation runs as a background job; subscribe to the 'debug_replay' job_state WS topic to track progress.",
      operationId: 'start_debug_replay_debug_replay_start_post',
      responses: {
        '202': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DebugReplayStartResponseSchema)),
            },
          },
        },
        '400': { description: 'Invalid camera or time range' },
        '404': { description: 'No recordings in the requested time range' },
        '409': { description: 'A replay session is already active' },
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
    validator('json', Schema.toStandardSchemaV1(DebugReplayStartBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/debug_replay/start_from_export',
    describeRoute({
      tags: ['App'],
      summary: 'Start debug replay from an export',
      description:
        "**Access:** Admin role required.\n\nStart a debug replay session covering an existing export's time range. The end time is derived from the export's video duration.",
      operationId: 'start_debug_replay_from_export_debug_replay_start_from_export_post',
      responses: {
        '202': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DebugReplayStartResponseSchema)),
            },
          },
        },
        '400': { description: 'Invalid export, time range, or no recordings' },
        '404': { description: 'Export not found' },
        '409': { description: 'A replay session is already active' },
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
    validator('json', Schema.toStandardSchemaV1(DebugReplayStartFromExportBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/debug_replay/status',
    describeRoute({
      tags: ['App'],
      summary: 'Get debug replay status',
      description:
        '**Access:** Admin role required.\n\nGet the status of the current debug replay session.',
      operationId: 'get_debug_replay_status_debug_replay_status_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DebugReplayStatusResponseSchema)),
            },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/debug_replay/stop',
    describeRoute({
      tags: ['App'],
      summary: 'Stop debug replay',
      description:
        '**Access:** Admin role required.\n\nStop the active debug replay session and clean up all artifacts.',
      operationId: 'stop_debug_replay_debug_replay_stop_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DebugReplayStopResponseSchema)),
            },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
