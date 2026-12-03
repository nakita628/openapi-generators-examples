import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PayslipLinesSchema, PayslipObjectSchema, PayslipsSchema } from '../components'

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

export const payslipHandler = new Hono()
  .get(
    '/Payslip/:PayslipID',
    describeRoute({
      security: [{ OAuth2: ['payroll.payslip', 'payroll.payslip.read'] }],
      tags: ['PayrollAu'],
      summary: 'Retrieves for a payslip by a unique payslip id',
      operationId: 'getPayslip',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PayslipObjectSchema)),
              example: {
                Id: '00000000-0000-0000-0000-000000000000',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1573692677622)/',
                Payslip: {
                  EmployeeID: 'cdfb8371-0b21-4b8a-8903-1024df6c391e',
                  PayslipID: 'c81e8bcc-56b0-4740-b46b-767753a6ee45',
                  FirstName: 'Albus',
                  LastName: 'Dumbledore',
                  Tax: 0,
                  NetPay: 1.4,
                  UpdatedDateUTC: '/Date(1573692155000+0000)/',
                  EarningsLines: [
                    {
                      EarningsRateID: 'ab874dfb-ab09-4c91-954e-43acf6fc23b4',
                      RatePerUnit: 3,
                      NumberOfUnits: 1.8,
                    },
                  ],
                  LeaveEarningsLines: [
                    {
                      EarningsRateID: 'ab874dfb-ab09-4c91-954e-43acf6fc23b4',
                      RatePerUnit: 0,
                      NumberOfUnits: 0.6,
                      PayOutType: 'DEFAULT',
                    },
                    {
                      EarningsRateID: 'ab874dfb-ab09-4c91-954e-43acf6fc23b4',
                      RatePerUnit: 3,
                      NumberOfUnits: 0.6,
                      PayOutType: 'CASHED_OUT',
                    },
                  ],
                  TimesheetEarningsLines: [],
                  DeductionLines: [
                    {
                      Amount: 4,
                      CalculationType: 'FIXEDAMOUNT',
                      DeductionTypeID: 'ed05ea82-e40a-4eb6-9c2e-4b3c03e7e938',
                    },
                  ],
                  LeaveAccrualLines: [
                    {
                      LeaveTypeID: '184ea8f7-d143-46dd-bef3-0c60e1aa6fca',
                      NumberOfUnits: 0.0769,
                      AutoCalculate: true,
                    },
                  ],
                  ReimbursementLines: [
                    {
                      ReimbursementTypeID: 'aa8cfa40-d872-4be0-8a94-bb7f00962f74',
                      Description: 'boo',
                      ExpenseAccount: '850',
                      Amount: 55,
                    },
                  ],
                  SuperannuationLines: [
                    {
                      ContributionType: 'SGC',
                      CalculationType: 'STATUTORY',
                      MinimumMonthlyEarnings: 450,
                      ExpenseAccountCode: '478',
                      LiabilityAccountCode: '826',
                      PaymentDateForThisPeriod: '/Date(1580169600000+0000)/',
                      Amount: 0,
                    },
                  ],
                  TaxLines: [
                    {
                      PayslipTaxLineID: 'c129696e-36ef-4677-a54c-96095787ca20',
                      TaxTypeName: 'PAYG Tax',
                      Description: 'No tax file number (Australian resident)',
                      Amount: 0,
                      LiabilityAccount: '825',
                    },
                  ],
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          PayslipID: Type.String({
            format: 'uuid',
            examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Payslip/:PayslipID',
    describeRoute({
      security: [{ OAuth2: ['payroll.payslip'] }],
      tags: ['PayrollAu'],
      summary: 'Updates a payslip',
      operationId: 'updatePayslip',
      description: 'Update lines on a single payslips',
      responses: {
        '200': {
          description: 'A successful request - currently returns empty array for JSON',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PayslipsSchema)),
              example: {
                Id: '00000000-0000-0000-0000-000000000000',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1589568253813)/',
                Payslips: [
                  {
                    EmployeeID: 'cdfb8371-0b21-4b8a-8903-1024df6c391e',
                    PayslipID: 'c81e8bcc-56b0-4740-b46b-767753a6ee45',
                    FirstName: 'Albus',
                    LastName: 'Dumbledore',
                    LastEdited: '/Date(1589568253735+0000)/',
                    Tax: 0,
                    NetPay: 1.4,
                    UpdatedDateUTC: '/Date(1589568253735+0000)/',
                    DeductionLines: [
                      {
                        Amount: 4,
                        CalculationType: 'FIXEDAMOUNT',
                        DeductionTypeID: 'ed05ea82-e40a-4eb6-9c2e-4b3c03e7e938',
                      },
                    ],
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          PayslipID: Type.String({
            format: 'uuid',
            examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'idempotency-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Array(PayslipLinesSchema))),
    (c) => { throw new Error('Not implemented') },
  )
