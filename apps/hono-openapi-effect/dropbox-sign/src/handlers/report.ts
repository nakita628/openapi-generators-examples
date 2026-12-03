import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ReportCreateRequestSchema,
  ErrorResponseSchema,
  ReportCreateResponseSchema,
} from '../components'

export const reportHandler = new Hono().post(
  '/report/create',
  describeRoute({
    tags: ['Report'],
    summary: 'Create Report',
    description:
      'Request the creation of one or more report(s).\n\nWhen the report(s) have been generated, you will receive an email (one per requested report type) containing a link to download the report as a CSV file. The requested date range may be up to 12 months in duration, and `start_date` must not be more than 10 years in the past.',
    operationId: 'reportCreate',
    responses: {
      '200': {
        description: 'successful operation',
        headers: {
          'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
          'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
          'X-Ratelimit-Reset': { $ref: '#/components/headers/X-Ratelimit-Reset' },
        },
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ReportCreateResponseSchema)),
            examples: { example: { $ref: '#/components/examples/ReportCreateResponse' } },
          },
        },
      },
      '4XX': {
        description: 'failed_operation',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            examples: {
              '400_example': { $ref: '#/components/examples/Error400Response' },
              '401_example': { $ref: '#/components/examples/Error401Response' },
              '402_example': { $ref: '#/components/examples/Error402Response' },
              '403_example': { $ref: '#/components/examples/Error403Response' },
              '429_example': { $ref: '#/components/examples/Error429Response' },
              '4XX_example': { $ref: '#/components/examples/Error4XXResponse' },
            },
          },
        },
      },
    },
    security: [{ api_key: [] }],
  }),
  validator('json', Schema.toStandardSchemaV1(ReportCreateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
