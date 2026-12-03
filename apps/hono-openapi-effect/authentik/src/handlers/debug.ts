import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ServerLogRequestSchema,
  GenericErrorResponseResponse,
  ValidationErrorResponseResponse,
} from '../components'

export const debugHandler = new Hono().post(
  '/debug/log/',
  describeRoute({
    operationId: 'debug_log_create',
    description:
      "Debug-only endpoint to allow frontend to log messages, usable\nwhen browser develooper-tools aren't available.\n\nNever available in production.",
    tags: ['debug'],
    security: [{ authentik: [] }, {}],
    responses: {
      '201': { description: 'No response body' },
      '400': ValidationErrorResponseResponse,
      '403': GenericErrorResponseResponse,
    },
  }),
  validator('json', Schema.toStandardSchemaV1(ServerLogRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
