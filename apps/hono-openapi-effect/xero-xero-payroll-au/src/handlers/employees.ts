import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { EmployeesSchema, EmployeeSchema, APIExceptionSchema } from '../components'

export const employeesHandler = new Hono()
  .get(
    '/Employees',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
      tags: ['PayrollAu'],
      operationId: 'getEmployees',
      summary: 'Searches payroll employees',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmployeesSchema)),
              example: {
                Id: '00000000-0000-0000-0000-000000000000',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1573621523465)/',
                Employees: [
                  {
                    EmployeeID: 'b34e89ff-770d-4099-b7e5-f968767118bc',
                    FirstName: 'Jack',
                    MiddleNames: 'Johnson',
                    LastName: 'Sparrow',
                    Status: 'ACTIVE',
                    Email: 'jack.sparrow@xero.com',
                    DateOfBirth: '/Date(572313600000+0000)/',
                    Gender: 'M',
                    Phone: '4153332323',
                    Mobile: '415-1234567',
                    StartDate: '/Date(1547164800000+0000)/',
                    OrdinaryEarningsRateID: 'ab874dfb-ab09-4c91-954e-43acf6fc23b4',
                    PayrollCalendarID: '22a05fc5-386d-4950-9842-3e7a6c812135',
                    UpdatedDateUTC: '/Date(1572915814000+0000)/',
                    IsSTP2Qualified: false,
                  },
                  {
                    EmployeeID: '7aa04979-ded5-44d9-b09a-793749425844',
                    FirstName: 'John',
                    LastName: 'Smith',
                    Status: 'ACTIVE',
                    Email: 'john.smith@xero.com',
                    DateOfBirth: '/Date(315619200000+0000)/',
                    Gender: 'M',
                    StartDate: '/Date(1572566400000+0000)/',
                    OrdinaryEarningsRateID: 'ab874dfb-ab09-4c91-954e-43acf6fc23b4',
                    PayrollCalendarID: '78bb86b9-e1ea-47ac-b75d-f087a81931de',
                    UpdatedDateUTC: '/Date(1572916028000+0000)/',
                    IsSTP2Qualified: false,
                  },
                ],
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'if-modified-since': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollAu'],
      summary: 'Creates a payroll employee',
      operationId: 'createEmployee',
      responses: {
        '200': {
          description: 'A successful request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmployeesSchema)),
              example: {
                Id: '00000000-0000-0000-0000-000000000000',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1573621524489)/',
                Employees: [
                  {
                    EmployeeID: 'cdfb8371-0b21-4b8a-8903-1024df6c391e',
                    FirstName: 'Albus',
                    MiddleNames: 'Percival',
                    LastName: 'Dumbledore',
                    Status: 'ACTIVE',
                    Email: 'albus39608@hogwarts.edu',
                    DateOfBirth: '/Date(321523200000+0000)/',
                    JobTitle: 'Regional Manager',
                    Gender: 'M',
                    HomeAddress: {
                      AddressLine1: '101 Green St',
                      City: 'Island Bay',
                      Region: 'NSW',
                      PostalCode: '6023',
                      Country: 'AUSTRALIA',
                    },
                    Phone: '444-2323',
                    Mobile: '555-1212',
                    StartDate: '/Date(321523200000+0000)/',
                    Classification: 'corporate',
                    OrdinaryEarningsRateID: 'ab874dfb-ab09-4c91-954e-43acf6fc23b4',
                    UpdatedDateUTC: '/Date(1573621524458+0000)/',
                    IsAuthorisedToApproveLeave: true,
                    IsAuthorisedToApproveTimesheets: true,
                  },
                ],
              },
            },
          },
        },
        '400': { description: 'invalid input, object invalid - TODO' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(EmployeeSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
      tags: ['PayrollAu'],
      summary: "Retrieves an employee's detail by unique employee id",
      operationId: 'getEmployee',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmployeesSchema)),
              example: {
                Id: '00000000-0000-0000-0000-000000000000',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1573623316150)/',
                Employees: [
                  {
                    EmployeeID: 'cdfb8371-0b21-4b8a-8903-1024df6c391e',
                    Title: 'Mr.',
                    FirstName: 'Albus',
                    MiddleNames: 'Frank',
                    LastName: 'Dumbledore',
                    Status: 'ACTIVE',
                    Email: 'albus39608@hogwarts.edu',
                    DateOfBirth: '/Date(321494400000+0000)/',
                    JobTitle: 'Regional Manager',
                    Gender: 'M',
                    HomeAddress: {
                      AddressLine1: '101 Green St',
                      City: 'Island Bay',
                      Region: 'NSW',
                      PostalCode: '6023',
                      Country: 'AUSTRALIA',
                    },
                    Phone: '444-2323',
                    Mobile: '555-1212',
                    StartDate: '/Date(321494400000+0000)/',
                    Classification: 'corporate',
                    OrdinaryEarningsRateID: 'ab874dfb-ab09-4c91-954e-43acf6fc23b4',
                    PayrollCalendarID: '78bb86b9-e1ea-47ac-b75d-f087a81931de',
                    UpdatedDateUTC: '/Date(1573623306000+0000)/',
                    EmployeeGroupName: 'foo',
                    IsAuthorisedToApproveLeave: true,
                    IsAuthorisedToApproveTimesheets: true,
                    TaxDeclaration: {
                      AustralianResidentForTaxPurposes: true,
                      TaxFreeThresholdClaimed: true,
                      HasHELPDebt: false,
                      HasSFSSDebt: false,
                      EligibleToReceiveLeaveLoading: false,
                      UpdatedDateUTC: '/Date(1573623306000+0000)/',
                      HasStudentStartupLoan: false,
                      ResidencyStatus: 'AUSTRALIANRESIDENT',
                      IncludeLeaveLoadingInQualifyingEarnings: false,
                    },
                    BankAccounts: [],
                    OpeningBalances: {
                      OpeningBalanceDate: '/Date(1573603200000+0000)/',
                      EarningsLines: [],
                      DeductionLines: [],
                      SuperLines: [],
                      ReimbursementLines: [],
                      LeaveLines: [
                        { LeaveTypeID: '184ea8f7-d143-46dd-bef3-0c60e1aa6fca', NumberOfUnits: 10 },
                      ],
                      PaidLeaveEarningsLines: [],
                    },
                    PayTemplate: {
                      EarningsLines: [
                        {
                          EarningsRateID: 'ab874dfb-ab09-4c91-954e-43acf6fc23b4',
                          CalculationType: 'USEEARNINGSRATE',
                          NormalNumberOfUnits: 3,
                        },
                      ],
                      DeductionLines: [
                        {
                          DeductionTypeID: 'ed05ea82-e40a-4eb6-9c2e-4b3c03e7e938',
                          CalculationType: 'FIXEDAMOUNT',
                          Amount: 4,
                        },
                      ],
                      SuperLines: [
                        {
                          ContributionType: 'SGC',
                          CalculationType: 'STATUTORY',
                          MinimumMonthlyEarnings: 450,
                          ExpenseAccountCode: '478',
                          LiabilityAccountCode: '826',
                        },
                      ],
                      ReimbursementLines: [
                        {
                          ReimbursementTypeID: 'aa8cfa40-d872-4be0-8a94-bb7f00962f74',
                          Description: 'boo',
                          Amount: 55,
                        },
                      ],
                      LeaveLines: [
                        {
                          LeaveTypeID: '184ea8f7-d143-46dd-bef3-0c60e1aa6fca',
                          CalculationType: 'FIXEDAMOUNTEACHPERIOD',
                          AnnualNumberOfUnits: 4,
                          EntitlementFinalPayPayoutType: 'NOTPAIDOUT',
                          IsQualifyingEarnings: false,
                        },
                      ],
                    },
                    SuperMemberships: [],
                    LeaveBalances: [
                      {
                        LeaveName: 'Carer Leave (unpaid)',
                        LeaveTypeID: '184ea8f7-d143-46dd-bef3-0c60e1aa6fca',
                        NumberOfUnits: 10,
                        TypeOfUnits: 'Hours',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollAu'],
      summary: "Updates an employee's detail",
      operationId: 'updateEmployee',
      description: 'Update properties on a single employee',
      responses: {
        '200': {
          description: 'A successful request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EmployeesSchema)),
              example: {
                Id: '00000000-0000-0000-0000-000000000000',
                Status: 'OK',
                ProviderName: '3f93110a-df13-49c7-b82f-a069813df188',
                DateTimeUTC: '/Date(1573621524786)/',
                Employees: [
                  {
                    EmployeeID: 'cdfb8371-0b21-4b8a-8903-1024df6c391e',
                    FirstName: 'Albus',
                    MiddleNames: 'Frank',
                    LastName: 'Dumbledore',
                    Status: 'ACTIVE',
                    Email: 'albus39608@hogwarts.edu',
                    DateOfBirth: '/Date(321523200000+0000)/',
                    JobTitle: 'Regional Manager',
                    Gender: 'M',
                    HomeAddress: {
                      AddressLine1: '101 Green St',
                      City: 'Island Bay',
                      Region: 'NSW',
                      PostalCode: '6023',
                      Country: 'AUSTRALIA',
                    },
                    Phone: '444-2323',
                    Mobile: '555-1212',
                    StartDate: '/Date(321523200000+0000)/',
                    Classification: 'corporate',
                    OrdinaryEarningsRateID: 'ab874dfb-ab09-4c91-954e-43acf6fc23b4',
                    UpdatedDateUTC: '/Date(1573621524755+0000)/',
                    IsAuthorisedToApproveLeave: true,
                    IsAuthorisedToApproveTimesheets: true,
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(EmployeeSchema))),
    (c) => { throw new Error('Not implemented') },
  )
