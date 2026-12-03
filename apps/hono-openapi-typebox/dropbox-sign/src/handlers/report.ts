import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ReportCreateRequestSchema,
  ErrorResponseSchema,
  ReportCreateResponseSchema,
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
            schema: resolver(toStandardSchemaV1(ReportCreateResponseSchema)),
            examples: { example: { $ref: '#/components/examples/ReportCreateResponse' } },
          },
        },
      },
      '4XX': {
        description: 'failed_operation',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
  validator('json', toStandardSchemaV1(ReportCreateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
