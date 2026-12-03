import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AwayStatusReasonListSchema,
  IntercomVersionSchema,
  UnauthorizedResponse,
} from '../components'

export const awayStatusReasonsHandler = new Hono().get(
  '/away_status_reasons',
  describeRoute({
    summary: 'List all away status reasons',
    tags: ['Away Status Reasons'],
    operationId: 'listAwayStatusReasons',
    description:
      'Returns a list of all away status reasons configured for the workspace, including deleted ones.',
    responses: {
      '200': {
        description: 'Successful response',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AwayStatusReasonListSchema)),
          },
        },
      },
      '401': UnauthorizedResponse,
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
