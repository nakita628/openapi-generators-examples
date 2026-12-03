import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ErrorSchema,
  TemplateSchema,
  TemplateApplySchema,
  TemplateExportByIDSchema,
  TemplateExportByNameSchema,
  TemplateSummarySchema,
} from '../components'

export const templatesHandler = new Hono()
  .post(
    '/templates/apply',
    describeRoute({
      operationId: 'ApplyTemplate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemplateSummarySchema)),
            },
          },
          description:
            'Influx package dry-run successful, no new resources created. The provided diff and summary will not have IDs for resources that do not exist at the time of the dry run.\n',
        },
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemplateSummarySchema)),
            },
          },
          description:
            'Influx package applied successfully. Newly created resources created available in summary. The diff compares the state of the world before the package is applied with the changes the application will impose. This corresponds to `"dryRun": true`\n',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Apply or dry-run an InfluxDB Template',
      tags: ['InfluxDB Templates'],
    }),
    validator('json', Schema.toStandardSchemaV1(TemplateApplySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/export',
    describeRoute({
      operationId: 'ExportTemplate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TemplateSchema)) },
            'application/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(TemplateSchema)) },
          },
          description: 'InfluxDB template created',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Export a new Influx Template',
      tags: ['InfluxDB Templates'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([TemplateExportByIDSchema, TemplateExportByNameSchema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
