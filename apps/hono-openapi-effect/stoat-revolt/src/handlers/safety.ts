import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, DataReportContentSchema } from '../components'

export const safetyHandler = new Hono().post(
  '/safety/report',
  describeRoute({
    tags: ['User Safety'],
    summary: 'Report Content',
    description: 'Report a piece of content to the moderation team.',
    operationId: 'report_content_report_content',
    responses: {
      '204': { description: 'Success' },
      default: {
        description: 'An error occurred.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
      },
    },
    security: [{ 'Session Token': [] }],
  }),
  validator('json', Schema.toStandardSchemaV1(DataReportContentSchema)),
  (c) => { throw new Error('Not implemented') },
)
