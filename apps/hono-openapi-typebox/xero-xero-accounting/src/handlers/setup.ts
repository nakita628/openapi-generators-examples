import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SetupSchema, ImportSummaryObjectSchema } from '../components'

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

export const setupHandler = new Hono().post(
  '/Setup',
  describeRoute({
    security: [{ OAuth2: ['accounting.settings'] }],
    tags: ['Accounting'],
    operationId: 'postSetup',
    summary: 'Sets the chart of accounts, the conversion date and conversion balances',
    responses: {
      '200': {
        description: 'Success - returns a summary of the chart of accounts updates',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ImportSummaryObjectSchema)),
            example: {
              Id: '80dcb65b-4d14-4350-84e6-1438a809244a',
              Status: 'OK',
              ProviderName: 'Java Public Example',
              DateTimeUTC: '/Date(1604457589645)/',
              ImportSummary: {
                Accounts: {
                  Total: 17,
                  New: 0,
                  Updated: 8,
                  Deleted: 0,
                  Locked: 0,
                  System: 9,
                  Errored: 0,
                  Present: true,
                  NewOrUpdated: 8,
                },
                Organisation: { Present: false },
              },
            },
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(SetupSchema)),
  (c) => { throw new Error('Not implemented') },
)
