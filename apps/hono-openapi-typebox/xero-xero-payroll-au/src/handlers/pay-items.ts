import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PayItemsSchema, PayItemSchema, APIExceptionSchema } from '../components'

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

export const payItemsHandler = new Hono()
  .get(
    '/PayItems',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollAu'],
      operationId: 'getPayItems',
      summary: 'Retrieves pay items',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PayItemsSchema)),
              example: {
                Id: '00000000-0000-0000-0000-000000000000',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1573620869531)/',
                PayItems: {
                  EarningsRates: [
                    {
                      EarningsRateID: 'ab874dfb-ab09-4c91-954e-43acf6fc23b4',
                      Name: 'Ordinary Hours',
                      EarningsType: 'ORDINARYTIMEEARNINGS',
                      RateType: 'RATEPERUNIT',
                      AccountCode: '477',
                      TypeOfUnits: 'Hours',
                      RatePerUnit: 3,
                      IsExemptFromTax: false,
                      IsExemptFromSuper: false,
                      IsReportableAsW1: false,
                      IsQualifyingEarnings: true,
                      AllowanceContributesToAnnualLeaveRate: true,
                      AllowanceContributesToOvertimeRate: false,
                      UpdatedDateUTC: '/Date(1573620821000+0000)/',
                      CurrentRecord: true,
                    },
                    {
                      EarningsRateID: 'dc3ff92e-0e49-4967-aa4b-0bb21c0594ce',
                      Name: 'Overtime Hours (exempt from super)',
                      EarningsType: 'OVERTIMEEARNINGS',
                      RateType: 'RATEPERUNIT',
                      AccountCode: '477',
                      TypeOfUnits: 'Hours',
                      IsExemptFromTax: false,
                      IsExemptFromSuper: true,
                      IsReportableAsW1: false,
                      IsQualifyingEarnings: false,
                      AllowanceContributesToAnnualLeaveRate: false,
                      AllowanceContributesToOvertimeRate: false,
                      UpdatedDateUTC: '/Date(1547500330000+0000)/',
                      CurrentRecord: true,
                    },
                    {
                      EarningsRateID: 'f59999ca-cd5c-4a54-a381-2d0c817f0c3e',
                      Name: 'Redundancy',
                      EarningsType: 'LUMPSUMD',
                      RateType: 'FIXEDAMOUNT',
                      AccountCode: '477',
                      IsExemptFromTax: true,
                      IsExemptFromSuper: true,
                      IsReportableAsW1: true,
                      IsQualifyingEarnings: false,
                      AllowanceContributesToAnnualLeaveRate: false,
                      AllowanceContributesToOvertimeRate: false,
                      UpdatedDateUTC: '/Date(1547500330000+0000)/',
                      CurrentRecord: true,
                    },
                    {
                      EarningsRateID: 'c97dafac-9d99-406f-9f6c-abfaf81c527d',
                      Name: 'ETP Leave Earning',
                      EarningsType: 'EMPLOYMENTTERMINATIONPAYMENT',
                      RateType: 'RATEPERUNIT',
                      AccountCode: '477',
                      TypeOfUnits: 'Hours',
                      IsExemptFromTax: false,
                      IsExemptFromSuper: true,
                      IsReportableAsW1: true,
                      IsQualifyingEarnings: false,
                      AllowanceContributesToAnnualLeaveRate: false,
                      AllowanceContributesToOvertimeRate: false,
                      UpdatedDateUTC: '/Date(1573620791000+0000)/',
                      EmploymentTerminationPaymentType: 'O',
                      CurrentRecord: true,
                    },
                  ],
                  DeductionTypes: [
                    {
                      DeductionTypeID: '727af5e8-b347-4ae7-85fc-9b82266d0aec',
                      DeductionCategory: 'UNIONFEES',
                      Name: 'Union Fees/Subscriptions',
                      AccountCode: '850',
                      ReducesTax: false,
                      ReducesSuper: false,
                      IsExemptFromW1: false,
                      UpdatedDateUTC: '/Date(1547500330000+0000)/',
                      CurrentRecord: true,
                    },
                    {
                      DeductionTypeID: '04191cd3-7952-4a87-9911-9d8575280f6a',
                      DeductionCategory: 'NONE',
                      Name: 'Lease Payments',
                      AccountCode: '850',
                      ReducesTax: true,
                      ReducesSuper: true,
                      IsExemptFromW1: false,
                      UpdatedDateUTC: '/Date(1547500330000+0000)/',
                      CurrentRecord: true,
                    },
                  ],
                  ReimbursementTypes: [
                    {
                      ReimbursementTypeID: '98ba33b2-db5b-4204-bcac-5ddd98d63524',
                      Name: 'Travel Costs',
                      AccountCode: '850',
                      UpdatedDateUTC: '/Date(1547500330000+0000)/',
                      CurrentRecord: true,
                    },
                    {
                      ReimbursementTypeID: 'aa8cfa40-d872-4be0-8a94-bb7f00962f74',
                      Name: 'Other Reimbursable Costs',
                      AccountCode: '850',
                      UpdatedDateUTC: '/Date(1547500330000+0000)/',
                      CurrentRecord: true,
                    },
                  ],
                  LeaveTypes: [
                    {
                      LeaveTypeID: 'fbcc9dab-6238-43d9-a3f4-d768423fdcfa',
                      Name: 'Annual Leave',
                      TypeOfUnits: 'Hours',
                      NormalEntitlement: 152,
                      LeaveLoadingRate: 1,
                      IsPaidLeave: true,
                      ShowOnPayslip: true,
                      UpdatedDateUTC: '/Date(1573620853000+0000)/',
                      CurrentRecord: true,
                      SGCExempt: false,
                      IsQualifyingEarnings: true,
                    },
                    {
                      LeaveTypeID: '74195ab2-1f2b-4136-8ddc-20387a0b1027',
                      Name: 'Long Service Leave',
                      TypeOfUnits: 'Hours',
                      IsPaidLeave: true,
                      ShowOnPayslip: false,
                      UpdatedDateUTC: '/Date(1547500330000+0000)/',
                      CurrentRecord: true,
                      SGCExempt: false,
                      IsQualifyingEarnings: true,
                    },
                    {
                      LeaveTypeID: 'ff4d16da-ae8a-4f57-acb3-9ee593996bce',
                      Name: 'Parental Leave (unpaid)',
                      TypeOfUnits: 'Hours',
                      IsPaidLeave: false,
                      ShowOnPayslip: false,
                      UpdatedDateUTC: '/Date(1547500330000+0000)/',
                      CurrentRecord: true,
                      SGCExempt: false,
                      IsQualifyingEarnings: false,
                    },
                  ],
                },
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          where: Type.Optional(Type.String()),
          order: Type.Optional(Type.String()),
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
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'if-modified-since': Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/PayItems',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings'] }],
      tags: ['PayrollAu'],
      summary: 'Creates a pay item',
      operationId: 'createPayItem',
      responses: {
        '200': {
          description: 'A successful request - currently returns empty array for JSON',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PayItemsSchema)),
              example: {
                Id: '00000000-0000-0000-0000-000000000000',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1593448963288)/',
                PayItems: {
                  EarningsRates: [
                    {
                      EarningsRateID: '1fa4e226-b711-46ba-a8a7-4344c9c5fb87',
                      Name: 'MyRate',
                      EarningsType: 'ORDINARYTIMEEARNINGS',
                      RateType: 'MULTIPLE',
                      AccountCode: '400',
                      Multiplier: 1.5,
                      IsExemptFromTax: true,
                      IsExemptFromSuper: true,
                      AccrueLeave: false,
                      IsReportableAsW1: false,
                      IsQualifyingEarnings: false,
                      AllowanceContributesToAnnualLeaveRate: false,
                      AllowanceContributesToOvertimeRate: false,
                      UpdatedDateUTC: '/Date(1593448963210+0000)/',
                      CurrentRecord: true,
                    },
                    {
                      EarningsRateID: 'c6905c26-0716-4746-9098-608545e04dd2',
                      Name: 'Redundancy',
                      EarningsType: 'LUMPSUMD',
                      RateType: 'FIXEDAMOUNT',
                      AccountCode: '477',
                      IsExemptFromTax: true,
                      IsExemptFromSuper: true,
                      IsReportableAsW1: true,
                      IsQualifyingEarnings: false,
                      AllowanceContributesToAnnualLeaveRate: false,
                      AllowanceContributesToOvertimeRate: false,
                      UpdatedDateUTC: '/Date(1476729649000+0000)/',
                      CurrentRecord: true,
                    },
                    {
                      EarningsRateID: '33820094-656e-4db3-b04b-8bd3e2db0a9b',
                      Name: 'ETP Leave Earning',
                      EarningsType: 'EMPLOYMENTTERMINATIONPAYMENT',
                      RateType: 'RATEPERUNIT',
                      AccountCode: '477',
                      TypeOfUnits: 'Hours',
                      IsExemptFromTax: false,
                      IsExemptFromSuper: true,
                      IsReportableAsW1: true,
                      IsQualifyingEarnings: false,
                      AllowanceContributesToAnnualLeaveRate: false,
                      AllowanceContributesToOvertimeRate: false,
                      UpdatedDateUTC: '/Date(1520900705000+0000)/',
                      EmploymentTerminationPaymentType: 'O',
                      CurrentRecord: true,
                    },
                  ],
                },
              },
            },
          },
        },
        '400': {
          description:
            'invalid input, object invalid - IsQualifyingEarnings is required. IsQualifyingEarnings cannot be true when IsExemptFromSuper is true.',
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
    validator('json', toStandardSchemaV1(PayItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
