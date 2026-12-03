import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  MultipleComponentsListSchema,
  IntlVerificationsPayloadSchema,
  UsVerificationsErrorResponse,
  BulkUsVerificationsResponse,
  IntlVerificationsErrorResponse,
  BulkIntlVerificationsResponse,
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

export const bulkHandler = new Hono()
  .post(
    '/bulk/us_verifications',
    describeRoute({
      operationId: 'bulk_us_verifications',
      summary: 'Bulk Verify',
      description:
        'Verify a list of US or US territory addresses _with a live API key_. Requests to this endpoint with a test API key will return a dummy response based on the primary line you input.',
      tags: ['US Verifications'],
      responses: { '200': BulkUsVerificationsResponse, default: UsVerificationsErrorResponse },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          case: Type.Optional(
            Type.Union([Type.Literal('upper'), Type.Literal('proper')], { default: 'upper' }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(MultipleComponentsListSchema)),
    validator('form', toStandardSchemaV1(MultipleComponentsListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bulk/intl_verifications',
    describeRoute({
      operationId: 'bulk_intl_verifications',
      summary: 'Bulk Verify',
      description:
        'Verify a list of international (except US or US territories) address _with a live API key_. Requests to this endpoint with a test API key will return a dummy response based on the primary line you input.',
      tags: ['Intl Verifications'],
      responses: { '200': BulkIntlVerificationsResponse, default: IntlVerificationsErrorResponse },
    }),
    validator('json', toStandardSchemaV1(IntlVerificationsPayloadSchema)),
    validator('form', toStandardSchemaV1(IntlVerificationsPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
