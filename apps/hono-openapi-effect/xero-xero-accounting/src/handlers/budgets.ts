import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { BudgetsSchema } from '../components'

export const budgetsHandler = new Hono()
  .get(
    '/Budgets',
    describeRoute({
      security: [{ OAuth2: ['accounting.budgets.read'] }],
      tags: ['Accounting'],
      operationId: 'getBudgets',
      summary: 'Retrieve a list of budgets',
      responses: {
        '200': {
          description: 'Success - return response of type Budgets array with 0 to N Budgets',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BudgetsSchema)),
              example: {
                Id: '04e93d48-e72f-4775-b7dd-15a041fab972',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1551399323399)/',
                Budgets: [
                  {
                    BudgetID: '847da917-9565-466c-a9cd-3ecf7eb9d094',
                    CreatedIn: 'BUDGETS_MANAGER',
                    Status: 'APPROVED',
                    Description: 'FY2021 budget',
                    Type: 'TRACKING',
                    UpdatedDateUTC: '/Date(1622138002077+0000)/',
                    BudgetLines: [],
                    Tracking: [],
                  },
                  {
                    BudgetID: '93a4bab1-0021-4320-a2ec-c250528b4bc5',
                    CreatedIn: 'XERO_ANALYTICS',
                    Status: 'APPROVED',
                    Description: 'Overall Budget',
                    Type: 'OVERALL',
                    UpdatedDateUTC: '/Date(1622137786913+0000)/',
                    BudgetLines: [],
                    Tracking: [],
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          IDs: Schema.optionalKey(Schema.String),
          DateTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          DateFrom: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Budgets/:BudgetID',
    describeRoute({
      security: [{ OAuth2: ['accounting.budgets.read'] }],
      tags: ['Accounting'],
      operationId: 'getBudget',
      summary: 'Retrieves a specific budget, which includes budget lines',
      responses: {
        '200': {
          description: 'Success - return response of type Invoices array with specified Invoices',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BudgetsSchema)),
              example: {
                Id: '04e93d48-e72f-4775-b7dd-15a041fab972',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1551399323399)/',
                Budgets: {
                  BudgetID: 'c1d195d4-92aa-4abd-867a-7ac2f9d60500',
                  CreatedIn: 'BUDGETS_MANAGER',
                  Type: 'TRACKING',
                  Description: 'Daniels Northern Budget',
                  UpdatedDateUTC: '2017-08-14T01:18:26.74',
                  Tracking: [
                    {
                      TrackingCategoryID: 'e94ba240-3edf-4ef3-8317-10147b968f94',
                      Name: 'Region',
                      TrackingOptionID: 'e94ba240-3edf-4ef3-8317-10147b968f94',
                      Option: 'North',
                    },
                    {
                      TrackingCategoryID: 'd8580491-4167-4a81-9624-ad3bdd8e46ce',
                      Name: 'Salesperson',
                      TrackingOptionID: '9c24de87-a2b7-439d-a216-35d1af7bdec3',
                      Option: 'Daniel',
                    },
                  ],
                  BudgetLines: [
                    {
                      AccountID: '9c24de87-a2b7-439d-a216-35d1af7bdec3',
                      AccountCode: '200',
                      BudgetBalances: [
                        { Period: '2019-08', Amount: '1000' },
                        { Period: '2019-09', Amount: '1050' },
                        { Period: '2019-10', Amount: '1102' },
                      ],
                    },
                    {
                      AccountID: '385f90ae-e798-4990-9b1c-db8eb8b735c2',
                      AccountCode: '420',
                      BudgetBalances: [
                        { Period: '2019-08', Amount: '500' },
                        { Period: '2019-09', Amount: '505' },
                        { Period: '2019-10', Amount: '510' },
                      ],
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
      Schema.toStandardSchemaV1(Schema.Struct({ BudgetID: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DateTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          DateFrom: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
