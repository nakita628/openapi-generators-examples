import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ProblemSchema, PaySlipObjectSchema, PaySlipsSchema, PaySlipSchema } from '../components'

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

export const paySlipsHandler = new Hono()
  .get(
    '/PaySlips',
    describeRoute({
      security: [{ OAuth2: ['payroll.payslip', 'payroll.payslip.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getPaySlips',
      summary: 'Retrieves payslips',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaySlipsSchema)),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-28T22:55:58.6809685',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 6 },
                problem: null,
                paySlips: [
                  {
                    paySlipID: '17d88883-686a-400f-9551-34fa366effc4',
                    employeeID: '68342973-c405-4b86-b5d3-d7b877c27995',
                    payRunID: 'be103bd8-321b-419f-8177-48280560771a',
                    lastEdited: '2019-09-23T02:13:29',
                    firstName: 'Tony',
                    lastName: 'Starkmzamlagmdison',
                    totalEarnings: 162,
                    grossEarnings: 162,
                    totalPay: 137.88,
                    totalEmployerTaxes: 0.7,
                    totalEmployeeTaxes: 19.26,
                    totalDeductions: 0,
                    totalReimbursements: 0,
                    totalStatutoryDeductions: 4.86,
                    totalSuperannuation: 4.86,
                    bacsHash: null,
                    paymentMethod: 'Electronically',
                    earningsLines: [
                      {
                        earningsLineID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                        earningsRateID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                        displayName: 'Ordinary Time',
                        ratePerUnit: 25,
                        numberOfUnits: 6,
                        fixedAmount: null,
                        amount: 150,
                        isLinkedToTimesheet: false,
                        isAverageDailyPayRate: null,
                        isSystemGenerated: true,
                      },
                    ],
                    leaveEarningsLines: [
                      {
                        earningsLineID: '0441497f-5dc7-4cd3-a90d-f2e07e21b2a6',
                        earningsRateID: '39b3560a-5d2f-4538-924a-4349dc86396e',
                        displayName: 'Holiday Pay',
                        ratePerUnit: null,
                        numberOfUnits: null,
                        fixedAmount: 12,
                        amount: 12,
                        isLinkedToTimesheet: false,
                        isAverageDailyPayRate: null,
                        isSystemGenerated: true,
                      },
                    ],
                    timesheetEarningsLines: [],
                    deductionLines: [],
                    reimbursementLines: [],
                    leaveAccrualLines: [
                      { leaveTypeID: '0441497f-5dc7-4cd3-a90d-f2e07e21b2a6', numberOfUnits: 12 },
                      { leaveTypeID: 'b0b1b79e-2a25-46c2-ad08-ca25ef48d7e4', numberOfUnits: 0 },
                      { leaveTypeID: 'f2f994cf-1899-46f3-ad4f-5d92d78c3719', numberOfUnits: 0 },
                      { leaveTypeID: '34129765-11cb-4d8c-b568-84a2219beda3', numberOfUnits: 0 },
                    ],
                    superannuationLines: [
                      {
                        superannuationTypeID: '563273ea-0dae-4f82-86a4-e0db77c008ea',
                        displayName: 'KiwiSaver',
                        amount: 4.86,
                        fixedAmount: null,
                        percentage: 3,
                        manualAdjustment: false,
                      },
                    ],
                    paymentLines: [
                      {
                        paymentLineID: 'a300f7c3-e934-4e67-84c5-d8687cf4a2b4',
                        amount: 137.88,
                        accountNumber: '0607050201419000',
                        sortCode: null,
                        accountName: 'Casual Worker',
                      },
                    ],
                    employeeTaxLines: [
                      {
                        taxLineID: '1d7c6670-c227-4de9-a7fc-fbf7ec16a804',
                        description: null,
                        amount: 19.26,
                        globalTaxTypeID: 11,
                        manualAdjustment: false,
                      },
                    ],
                    employerTaxLines: [
                      {
                        taxLineID: 'b790f489-9bbf-4979-a987-53dddf8b648f',
                        description: null,
                        amount: 0.7,
                        globalTaxTypeID: 10,
                        manualAdjustment: false,
                      },
                    ],
                    statutoryDeductionLines: [
                      {
                        statutoryDeductionTypeID: 'b5efd8d1-0c93-4a14-a314-b5cba4a4e6b3',
                        amount: 4.86,
                        fixedAmount: null,
                        manualAdjustment: null,
                      },
                    ],
                    taxSettings: {
                      periodUnits: 1,
                      periodType: 'weeks',
                      taxCode: 'M',
                      specialTaxRate: null,
                      lumpSumTaxCode: 'SB',
                      lumpSumAmount: null,
                    },
                    grossEarningsHistory: { daysPaid: 1, unpaidWeeks: 0 },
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
    '/PaySlips/:PaySlipID',
    describeRoute({
      security: [{ OAuth2: ['payroll.payslip', 'payroll.payslip.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getPaySlip',
      summary: 'Retrieves a specific payslip by a unique pay slip ID',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaySlipObjectSchema)),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-28T22:55:59.3854985',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                paySlip: {
                  paySlipID: '17d88883-686a-400f-9551-34fa366effc4',
                  employeeID: '68342973-c405-4b86-b5d3-d7b877c27995',
                  payRunID: 'be103bd8-321b-419f-8177-48280560771a',
                  lastEdited: '2019-09-23T02:13:29',
                  firstName: 'Tony',
                  lastName: 'Starkmzamlagmdison',
                  totalEarnings: 162,
                  grossEarnings: 162,
                  totalPay: 137.88,
                  totalEmployerTaxes: 0.7,
                  totalEmployeeTaxes: 19.26,
                  totalDeductions: 0,
                  totalReimbursements: 0,
                  totalStatutoryDeductions: 4.86,
                  totalSuperannuation: 4.86,
                  bacsHash: null,
                  paymentMethod: 'Electronically',
                  earningsLines: [
                    {
                      earningsLineID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                      earningsRateID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                      displayName: 'Ordinary Time',
                      ratePerUnit: 25,
                      numberOfUnits: 6,
                      fixedAmount: null,
                      amount: 150,
                      isLinkedToTimesheet: false,
                      isAverageDailyPayRate: null,
                      isSystemGenerated: true,
                    },
                  ],
                  leaveEarningsLines: [
                    {
                      earningsLineID: '0441497f-5dc7-4cd3-a90d-f2e07e21b2a6',
                      earningsRateID: '39b3560a-5d2f-4538-924a-4349dc86396e',
                      displayName: 'Holiday Pay',
                      ratePerUnit: null,
                      numberOfUnits: null,
                      fixedAmount: 12,
                      amount: 12,
                      isLinkedToTimesheet: false,
                      isAverageDailyPayRate: null,
                      isSystemGenerated: true,
                    },
                  ],
                  timesheetEarningsLines: [],
                  deductionLines: [],
                  reimbursementLines: [],
                  leaveAccrualLines: [
                    { leaveTypeID: '0441497f-5dc7-4cd3-a90d-f2e07e21b2a6', numberOfUnits: 12 },
                    { leaveTypeID: 'b0b1b79e-2a25-46c2-ad08-ca25ef48d7e4', numberOfUnits: 0 },
                    { leaveTypeID: 'f2f994cf-1899-46f3-ad4f-5d92d78c3719', numberOfUnits: 0 },
                    { leaveTypeID: '34129765-11cb-4d8c-b568-84a2219beda3', numberOfUnits: 0 },
                  ],
                  superannuationLines: [
                    {
                      superannuationTypeID: '563273ea-0dae-4f82-86a4-e0db77c008ea',
                      displayName: 'KiwiSaver',
                      amount: 4.86,
                      fixedAmount: null,
                      percentage: 3,
                      manualAdjustment: false,
                    },
                  ],
                  paymentLines: [
                    {
                      paymentLineID: 'a300f7c3-e934-4e67-84c5-d8687cf4a2b4',
                      amount: 137.88,
                      accountNumber: '0607050201419000',
                      sortCode: null,
                      accountName: 'Casual Worker',
                    },
                  ],
                  employeeTaxLines: [
                    {
                      taxLineID: '1d7c6670-c227-4de9-a7fc-fbf7ec16a804',
                      description: null,
                      amount: 19.26,
                      globalTaxTypeID: 11,
                      manualAdjustment: false,
                    },
                  ],
                  employerTaxLines: [
                    {
                      taxLineID: 'b790f489-9bbf-4979-a987-53dddf8b648f',
                      description: null,
                      amount: 0.7,
                      globalTaxTypeID: 10,
                      manualAdjustment: false,
                    },
                  ],
                  statutoryDeductionLines: [
                    {
                      statutoryDeductionTypeID: 'b5efd8d1-0c93-4a14-a314-b5cba4a4e6b3',
                      amount: 4.86,
                      fixedAmount: null,
                      manualAdjustment: null,
                    },
                  ],
                  taxSettings: {
                    periodUnits: 1,
                    periodType: 'weeks',
                    taxCode: 'M',
                    specialTaxRate: null,
                    lumpSumTaxCode: 'SB',
                    lumpSumAmount: null,
                  },
                  grossEarningsHistory: { daysPaid: 1, unpaidWeeks: 0 },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ PaySlipID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/PaySlips/:PaySlipID',
    describeRoute({
      security: [{ OAuth2: ['payroll.payslip'] }],
      tags: ['PayrollNz'],
      operationId: 'updatePaySlipLineItems',
      summary: 'Creates an employee pay slip',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaySlipObjectSchema)),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-09-10T17:20:24.2970169',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                paySlip: {
                  paySlipID: '51a01760-cf9d-4ba1-bf3a-2065d4f8e073',
                  employeeID: '68342973-c405-4b86-b5d3-d7b877c27995',
                  payRunID: '8ba9831d-38e4-43d4-808e-472a5d195bce',
                  lastEdited: '2020-09-10T17:20:23.7335017',
                  firstName: 'Tony',
                  lastName: 'Starkwpjgdjxdvwson',
                  totalEarnings: 3628.8,
                  grossEarnings: 3628.8,
                  totalPay: 2362.72,
                  totalEmployerTaxes: 18.9,
                  totalEmployeeTaxes: 1057.22,
                  totalDeductions: 100,
                  totalReimbursements: 0,
                  totalStatutoryDeductions: 108.86,
                  totalSuperannuation: 108.86,
                  bacsHash: null,
                  paymentMethod: 'Electronically',
                  earningsLines: [
                    {
                      earningsLineID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                      earningsRateID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                      displayName: 'Ordinary Time',
                      ratePerUnit: 25,
                      numberOfUnits: 0,
                      fixedAmount: null,
                      amount: 0,
                      isLinkedToTimesheet: false,
                      isAverageDailyPayRate: null,
                      isSystemGenerated: true,
                    },
                    {
                      earningsLineID: '65b83d94-f20f-45e1-85ae-387fcf460c26',
                      earningsRateID: '65b83d94-f20f-45e1-85ae-387fcf460c26',
                      displayName: 'Salary',
                      ratePerUnit: 0,
                      numberOfUnits: 8,
                      fixedAmount: null,
                      amount: 0,
                      isLinkedToTimesheet: false,
                      isAverageDailyPayRate: null,
                      isSystemGenerated: false,
                    },
                  ],
                  leaveEarningsLines: [
                    {
                      earningsLineID: '0441497f-5dc7-4cd3-a90d-f2e07e21b2a6',
                      earningsRateID: '39b3560a-5d2f-4538-924a-4349dc86396e',
                      displayName: 'Holiday Pay',
                      ratePerUnit: null,
                      numberOfUnits: null,
                      fixedAmount: 268.8,
                      amount: 268.8,
                      isLinkedToTimesheet: false,
                      isAverageDailyPayRate: null,
                      isSystemGenerated: true,
                    },
                  ],
                  timesheetEarningsLines: [],
                  deductionLines: [
                    {
                      deductionTypeID: 'a3760fe4-68a4-4e38-8326-fe616af7dc74',
                      displayName: 'KiwiSaver Voluntary Contributions',
                      amount: 100,
                      subjectToTax: null,
                      percentage: null,
                    },
                  ],
                  reimbursementLines: [],
                  leaveAccrualLines: [
                    { leaveTypeID: '0441497f-5dc7-4cd3-a90d-f2e07e21b2a6', numberOfUnits: 268.8 },
                    { leaveTypeID: 'b0b1b79e-2a25-46c2-ad08-ca25ef48d7e4', numberOfUnits: 0 },
                    { leaveTypeID: 'f2f994cf-1899-46f3-ad4f-5d92d78c3719', numberOfUnits: 0 },
                    { leaveTypeID: '34129765-11cb-4d8c-b568-84a2219beda3', numberOfUnits: 0 },
                  ],
                  superannuationLines: [
                    {
                      superannuationTypeID: '563273ea-0dae-4f82-86a4-e0db77c008ea',
                      displayName: 'KiwiSaver',
                      amount: 108.86,
                      fixedAmount: 3,
                      percentage: 3,
                      manualAdjustment: false,
                    },
                  ],
                  paymentLines: [
                    {
                      paymentLineID: '6dc42925-2a11-4041-ac9a-4098e77791d5',
                      amount: 2262.72,
                      accountNumber: '0607050201419000',
                      sortCode: null,
                      accountName: 'Casual Worker',
                    },
                    {
                      paymentLineID: '30d6d414-426b-417d-8d0d-d05ca0e5bc88',
                      amount: 100,
                      accountNumber: '1234448494848373',
                      sortCode: null,
                      accountName: 'test',
                    },
                  ],
                  employeeTaxLines: [
                    {
                      taxLineID: '2faf8f5d-6446-4bea-a2cd-d5cd7e8b9384',
                      description: null,
                      amount: 1057.22,
                      globalTaxTypeID: 11,
                      manualAdjustment: false,
                    },
                  ],
                  employerTaxLines: [
                    {
                      taxLineID: 'caa8d4fa-0949-460d-90f5-f43ec9f3db12',
                      description: null,
                      amount: 18.9,
                      globalTaxTypeID: 10,
                      manualAdjustment: false,
                    },
                  ],
                  statutoryDeductionLines: [
                    {
                      statutoryDeductionTypeID: 'b5efd8d1-0c93-4a14-a314-b5cba4a4e6b3',
                      amount: 108.86,
                      fixedAmount: null,
                      manualAdjustment: null,
                    },
                  ],
                  taxSettings: {
                    periodUnits: 1,
                    periodType: 'weeks',
                    taxCode: 'M',
                    specialTaxRate: null,
                    lumpSumTaxCode: 'SB',
                    lumpSumAmount: null,
                  },
                  grossEarningsHistory: { daysPaid: 3, unpaidWeeks: 0 },
                },
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ PaySlipID: Type.String({ format: 'uuid' }) })),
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
    validator('json', toStandardSchemaV1(PaySlipSchema)),
    (c) => { throw new Error('Not implemented') },
  )
