import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ReportSchema, ReportRequestSchema, ReportResponseSchema } from '../components'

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

export const reportsHandler = new Hono()
  .get(
    '/reports/',
    describeRoute({
      description: "This GET method lists the user's reports.",
      operationId: 'reports_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ReportSchema)) } },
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
            'application/json': { schema: resolver(toStandardSchemaV1(ReportResponseSchema)) },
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
    validator('json', toStandardSchemaV1(ReportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reports/:report_number/',
    describeRoute({
      description: 'This GET-Method returns the details of a specific report.',
      operationId: 'reports_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ReportSchema)) } },
          description: '',
        },
        '403': { description: 'FORBIDDEN' },
        '404': { description: 'NOT FOUND' },
      },
      summary: 'Get report details.',
      tags: ['reports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ report_number: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
