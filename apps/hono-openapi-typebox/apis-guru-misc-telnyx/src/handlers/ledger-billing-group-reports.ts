import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NewLedgerBillingGroupReportSchema,
  CreateLedgerBillingGroupReportResponseResponse,
  GenericErrorResponseResponse,
  RetrieveLedgerBillingGroupReportResponseResponse,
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

export const ledgerBillingGroupReportsHandler = new Hono()
  .post(
    '/ledger_billing_group_reports',
    describeRoute({
      operationId: 'createLedgerBillingGroupReport',
      responses: {
        '200': CreateLedgerBillingGroupReportResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Create a ledger billing group report',
      tags: ['Reports'],
    }),
    validator('json', toStandardSchemaV1(NewLedgerBillingGroupReportSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ledger_billing_group_reports/:id',
    describeRoute({
      operationId: 'retrieveLedgerBillingGroupReport',
      responses: {
        '200': RetrieveLedgerBillingGroupReportResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve a ledger billing group report',
      tags: ['Reports'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
