import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
        content: { 'application/json': { schema: resolver(AwayStatusReasonListSchema) } },
      },
      '401': UnauthorizedResponse,
    },
  }),
  validator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
