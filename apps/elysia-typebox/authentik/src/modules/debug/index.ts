import { Elysia, t } from 'elysia'
import {
  GenericErrorSchema,
  ServerLogRequestSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { DebugModel } from './model'

export const debug = new Elysia()
  .model({
    GenericError: GenericErrorSchema,
    ServerLogRequest: ServerLogRequestSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/debug/log', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ServerLogRequest',
    response: { 201: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['debug'],
      description:
        "Debug-only endpoint to allow frontend to log messages, usable\nwhen browser develooper-tools aren't available.\n\nNever available in production.",
      operationId: 'debug_log_create',
      security: [{ authentik: [] }, {}],
    },
  })
