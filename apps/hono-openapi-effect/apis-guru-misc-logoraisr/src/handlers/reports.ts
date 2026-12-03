import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ReportSchema, ReportRequestSchema, ReportResponseSchema } from '../components'

export const reportsHandler = new Hono()
  .get(
    '/reports/',
    describeRoute({
      description: "This GET method lists the user's reports.",
      operationId: 'reports_list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ReportSchema)) },
          },
          description: '',
        },
        '403': { description: 'FORBIDDEN' },
        '404': { description: 'NOT FOUND' },
      },
      summary: 'Get user report list.',
      tags: ['reports'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reports/',
    describeRoute({
      description: 'This POST-Method creates a new report.',
      operationId: 'reports_create',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReportResponseSchema)),
            },
          },
          description: '',
        },
        '400': { description: 'BAD REQUEST' },
        '401': { description: 'UNAUTHORIZED' },
        '403': { description: 'FORBIDDEN' },
      },
      summary: 'Create a new report.',
      tags: ['reports'],
    }),
    validator('json', Schema.toStandardSchemaV1(ReportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reports/:report_number/',
    describeRoute({
      description: 'This GET-Method returns the details of a specific report.',
      operationId: 'reports_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ReportSchema)) },
          },
          description: '',
        },
        '403': { description: 'FORBIDDEN' },
        '404': { description: 'NOT FOUND' },
      },
      summary: 'Get report details.',
      tags: ['reports'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ report_number: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
