import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InstallationUsageReportSchema,
  UnauthorizedResponse,
  ServerErrorResponse,
  NotFoundResponse,
} from '../components'

export const usageReportHandler = new Hono().get(
  '/usage-report/summary',
  describeRoute({
    tags: ['internal'],
    operationId: 'getUsageReportSummary',
    summary: 'get usage report summary',
    responses: {
      '200': {
        description: 'Usage report',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InstallationUsageReportSchema)),
          },
          'application/text': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
        },
      },
      '401': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': { description: 'too many requests' },
      default: ServerErrorResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
