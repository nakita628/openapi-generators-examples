import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ErrorSchema,
  CommPrefsInputSchema,
  ServerErrorResponse,
  BadRequestResponse,
} from '../components'

export const setupCommPrefsHandler = new Hono().post(
  '/setup_comm_prefs',
  describeRoute({
    tags: ['internal'],
    operationId: 'setupCommPrefs',
    summary: 'setup communications preferences',
    security: [],
    responses: {
      '200': { description: 'communication preferences saved successfully' },
      '400': BadRequestResponse,
      '409': {
        description: 'setup was already completed',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
      },
      '412': {
        description: 'wrong setup state for this operation',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
      },
      '429': { description: 'too many requests' },
      default: ServerErrorResponse,
    },
  }),
  validator('json', Schema.toStandardSchemaV1(CommPrefsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
