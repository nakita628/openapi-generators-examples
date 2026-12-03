import { Elysia, t } from 'elysia'
import {
  DebugReplayStartBodySchema,
  DebugReplayStartFromExportBodySchema,
  DebugReplayStartResponseSchema,
  DebugReplayStatusResponseSchema,
  DebugReplayStopResponseSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { DebugReplayModel } from './model'

export const debugReplay = new Elysia()
  .model({
    DebugReplayStartBody: DebugReplayStartBodySchema,
    DebugReplayStartFromExportBody: DebugReplayStartFromExportBodySchema,
    DebugReplayStartResponse: DebugReplayStartResponseSchema,
    DebugReplayStatusResponse: DebugReplayStatusResponseSchema,
    DebugReplayStopResponse: DebugReplayStopResponseSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/debug_replay/start', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DebugReplayStartBody',
    response: {
      202: 'DebugReplayStartResponse',
      400: t.Void(),
      404: t.Void(),
      409: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['App'],
      summary: 'Start debug replay',
      description:
        "**Access:** Admin role required.\n\nStart a debug replay session from camera recordings. Returns immediately while clip generation runs as a background job; subscribe to the 'debug_replay' job_state WS topic to track progress.",
      operationId: 'start_debug_replay_debug_replay_start_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .post('/debug_replay/start_from_export', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DebugReplayStartFromExportBody',
    response: {
      202: 'DebugReplayStartResponse',
      400: t.Void(),
      404: t.Void(),
      409: t.Void(),
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['App'],
      summary: 'Start debug replay from an export',
      description:
        "**Access:** Admin role required.\n\nStart a debug replay session covering an existing export's time range. The end time is derived from the export's video duration.",
      operationId: 'start_debug_replay_from_export_debug_replay_start_from_export_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .get('/debug_replay/status', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DebugReplayStatusResponse' },
    detail: {
      tags: ['App'],
      summary: 'Get debug replay status',
      description:
        '**Access:** Admin role required.\n\nGet the status of the current debug replay session.',
      operationId: 'get_debug_replay_status_debug_replay_status_get',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .post('/debug_replay/stop', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DebugReplayStopResponse' },
    detail: {
      tags: ['App'],
      summary: 'Stop debug replay',
      description:
        '**Access:** Admin role required.\n\nStop the active debug replay session and clean up all artifacts.',
      operationId: 'stop_debug_replay_debug_replay_stop_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
