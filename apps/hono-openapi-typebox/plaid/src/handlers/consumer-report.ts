import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PlaidErrorSchema,
  ConsumerReportPDFGetRequestSchema,
  ConsumerReportPDFGetResponseSchema,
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

export const consumerReportHandler = new Hono().post(
  '/consumer_report/pdf/get',
  describeRoute({
    tags: ['plaid'],
    summary: 'Retrieve PDF Reports',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/pdf': {
            schema: resolver(toStandardSchemaV1(ConsumerReportPDFGetResponseSchema)),
          },
        },
      },
      default: {
        description: 'Error response',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) } },
      },
    },
    operationId: 'consumerReportPdfGet',
    externalDocs: { url: '/none/' },
    description:
      'Retrieves all existing CRB Bank Income and Base reports for the consumer in PDF format.\n\nResponse is PDF binary data. The `request_id` is returned in the `Plaid-Request-ID` header.',
  }),
  validator('json', toStandardSchemaV1(ConsumerReportPDFGetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
