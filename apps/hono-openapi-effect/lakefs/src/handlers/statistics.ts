import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  StatsEventsListSchema,
  UnauthorizedResponse,
  ServerErrorResponse,
  BadRequestResponse,
} from '../components'

export const statisticsHandler = new Hono().post(
  '/statistics',
  describeRoute({
    tags: ['internal'],
    operationId: 'postStatsEvents',
    summary: 'post stats events, this endpoint is meant for internal use only',
    responses: {
      '204': { description: 'reported successfully' },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '429': { description: 'too many requests' },
      default: ServerErrorResponse,
    },
  }),
  validator('json', Schema.toStandardSchemaV1(StatsEventsListSchema)),
  (c) => { throw new Error('Not implemented') },
)
