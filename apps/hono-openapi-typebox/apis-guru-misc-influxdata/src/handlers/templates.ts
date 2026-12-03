import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  TemplateSchema,
  TemplateApplySchema,
  TemplateExportByIDSchema,
  TemplateExportByNameSchema,
  TemplateSummarySchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const templatesHandler = new Hono()
  .post(
    '/templates/apply',
    describeRoute({
      operationId: 'ApplyTemplate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TemplateSummarySchema)) },
          },
          description:
            'Influx package dry-run successful, no new resources created. The provided diff and summary will not have IDs for resources that do not exist at the time of the dry run.\n',
        },
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TemplateSummarySchema)) },
          },
          description:
            'Influx package applied successfully. Newly created resources created available in summary. The diff compares the state of the world before the package is applied with the changes the application will impose. This corresponds to `"dryRun": true`\n',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Apply or dry-run an InfluxDB Template',
      tags: ['InfluxDB Templates'],
    }),
    validator('json', toStandardSchemaV1(TemplateApplySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/export',
    describeRoute({
      operationId: 'ExportTemplate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TemplateSchema)) },
            'application/x-yaml': { schema: resolver(toStandardSchemaV1(TemplateSchema)) },
          },
          description: 'InfluxDB template created',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Export a new Influx Template',
      tags: ['InfluxDB Templates'],
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Union([TemplateExportByIDSchema, TemplateExportByNameSchema])),
    ),
    (c) => { throw new Error('Not implemented') },
  )
