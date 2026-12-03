import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PayslipObjectSchema, PayslipsSchema } from '../components'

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

export const payslipsHandler = new Hono()
  .get(
    '/Payslips',
    describeRoute({
      security: [{ OAuth2: ['payroll.payslip', 'payroll.payslip.read'] }],
      tags: ['PayrollUk'],
      operationId: 'getPaySlips',
      summary: 'Retrieves payslips',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PayslipsSchema)),
              example: {
                id: 'c07aa280-478b-48b5-a778-499cf95c9781',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-10T21:50:46.3775117',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 1 },
                problem: null,
                paySlips: [
                  {
                    paySlipID: 'ed3fb9b3-e9a1-44fa-a224-8be49facbbe8',
                    employeeID: 'aad6b292-7b94-408b-93f6-e489867e3fb0',
                    payRunID: 'e0a59d82-6229-4be4-9d66-49891b4d933e',
                    lastEdited: null,
                    firstName: 'Mike',
                    lastName: 'Johnpitragibigson',
                    totalEarnings: 480.77,
                    grossEarnings: 480.77,
                    totalPay: 386.54,
                    totalEmployerTaxes: 0,
                    totalEmployeeTaxes: 94.23,
                    totalDeductions: 9.62,
                    totalReimbursements: 0,
                    totalCourtOrders: 0,
                    totalBenefits: 9.62,
                    bacsHash: null,
                    paymentMethod: null,
                    earningsLines: [
                      {
                        earningsLineID: '87f5b43a-cf51-4b74-92de-94c819e82d27',
                        earningsRateID: '87f5b43a-cf51-4b74-92de-94c819e82d27',
                        displayName: 'Regular Hours',
                        ratePerUnit: 12.019231,
                        numberOfUnits: 40,
                        fixedAmount: null,
                        amount: 480.77,
                        isLinkedToTimesheet: false,
                        isAverageDailyPayRate: null,
                      },
                    ],
                    leaveEarningsLines: [],
                    timesheetEarningsLines: [],
                    deductionLines: [],
                    reimbursementLines: [],
                    leaveAccrualLines: [
                      { leaveTypeID: 'ed08dffe-788e-4b24-9630-f0fa2f4d164c', numberOfUnits: 0 },
                    ],
                    benefitLines: [],
                    paymentLines: [
                      {
                        paymentLineID: '08ceb312-07af-4ce0-ae9a-176532f07009',
                        amount: 384.3,
                        accountNumber: null,
                        sortCode: null,
                        accountName: null,
                      },
                    ],
                    employeeTaxLines: [
                      {
                        taxLineID: 'e7dc717a-4399-4702-9e15-adb87e568dc9',
                        description: 'PAYE',
                        amount: 48.6,
                        globalTaxTypeID: 1,
                        manualAdjustment: false,
                      },
                      {
                        taxLineID: 'c774af0b-4776-4c81-9c96-ad18e4b35f40',
                        description: 'Employee National Insurance Contribution',
                        amount: 38.25,
                        globalTaxTypeID: 2,
                        manualAdjustment: false,
                      },
                    ],
                    employerTaxLines: [
                      {
                        taxLineID: '8de7a488-57ed-4d58-b76a-d9f9460ebded',
                        description: 'Employer National Insurance Contribution',
                        amount: 43.99,
                        globalTaxTypeID: 3,
                        manualAdjustment: false,
                      },
                    ],
                    courtOrderLines: [],
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          PayRunID: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Payslips/:PayslipID',
    describeRoute({
      security: [{ OAuth2: ['payroll.payslip', 'payroll.payslip.read'] }],
      tags: ['PayrollUk'],
      operationId: 'getPaySlip',
      summary: 'Retrieves a specific payslip by using a unique payslip ID',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PayslipObjectSchema)),
              example: {
                id: '80c558c3-bc7a-48d0-91b2-20b8ec784f0d',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-10T22:04:35.1798025',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                paySlip: {
                  paySlipID: 'ed3fb9b3-e9a1-44fa-a224-8be49facbbe8',
                  employeeID: 'aad6b292-7b94-408b-93f6-e489867e3fb0',
                  payRunID: 'e0a59d82-6229-4be4-9d66-49891b4d933e',
                  lastEdited: null,
                  firstName: 'Mike',
                  lastName: 'Johnpitragibigson',
                  totalEarnings: 480.77,
                  grossEarnings: 480.77,
                  totalPay: 386.54,
                  totalEmployerTaxes: 0,
                  totalEmployeeTaxes: 94.23,
                  totalDeductions: 9.62,
                  totalReimbursements: 0,
                  totalCourtOrders: 0,
                  totalBenefits: 9.62,
                  bacsHash: null,
                  paymentMethod: null,
                  earningsLines: [
                    {
                      earningsLineID: '87f5b43a-cf51-4b74-92de-94c819e82d27',
                      earningsRateID: '87f5b43a-cf51-4b74-92de-94c819e82d27',
                      displayName: 'Regular Hours',
                      ratePerUnit: 12.019231,
                      numberOfUnits: 40,
                      fixedAmount: null,
                      amount: 480.77,
                      isLinkedToTimesheet: false,
                      isAverageDailyPayRate: null,
                    },
                  ],
                  leaveEarningsLines: [],
                  timesheetEarningsLines: [],
                  deductionLines: [],
                  reimbursementLines: [],
                  leaveAccrualLines: [
                    { leaveTypeID: 'ed08dffe-788e-4b24-9630-f0fa2f4d164c', numberOfUnits: 0 },
                  ],
                  benefitLines: [],
                  paymentLines: [
                    {
                      paymentLineID: '08ceb312-07af-4ce0-ae9a-176532f07009',
                      amount: 384.3,
                      accountNumber: null,
                      sortCode: null,
                      accountName: null,
                    },
                  ],
                  employeeTaxLines: [
                    {
                      taxLineID: 'e7dc717a-4399-4702-9e15-adb87e568dc9',
                      description: 'PAYE',
                      amount: 48.6,
                      globalTaxTypeID: 1,
                      manualAdjustment: false,
                    },
                    {
                      taxLineID: 'c774af0b-4776-4c81-9c96-ad18e4b35f40',
                      description: 'Employee National Insurance Contribution',
                      amount: 38.25,
                      globalTaxTypeID: 2,
                      manualAdjustment: false,
                    },
                  ],
                  employerTaxLines: [
                    {
                      taxLineID: '8de7a488-57ed-4d58-b76a-d9f9460ebded',
                      description: 'Employer National Insurance Contribution',
                      amount: 43.99,
                      globalTaxTypeID: 3,
                      manualAdjustment: false,
                    },
                  ],
                  courtOrderLines: [],
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ PayslipID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
