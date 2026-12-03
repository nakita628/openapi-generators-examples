import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ListAllSettingsResponseSchema,
  SettingsBatchRequestSchema,
  SettingsBatchResponseSchema,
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

export const settingsHandler = new Hono()
  .post(
    '/settings/batch-requests',
    describeRoute({
      description:
        'Submit a batch of settings requests by this single API operation.\n\nBy default, one batch settings request can contain a maximum of 100 single operation requests, including: \n* All the single requests in the process batch settings request.\n* All the children requests of the single requests.\n\nThis maximum value is configurable.\n',
      operationId: 'POST_ProcessSettingsBatchRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    responses: [
                      {
                        children: [],
                        id: '1',
                        method: 'GET',
                        response: {
                          body: {
                            allowAutoPostBillRun: true,
                            autoPostBillRunDefaultValue: true,
                            availableToCreditValidationLevel: 'HeaderLevel',
                            billToTermEndWhenAutoRenew: true,
                            daysInMonth: 'UseActualDays',
                            includeChildUsage: true,
                            includeNegativeInvoice: true,
                            invoicePastEndOfTerm: false,
                            legalDocumentGeneratingRule: 'GroupByOriginalSRPC',
                            notSendZeroItemsForTax: false,
                            oneTimeCreditBack: false,
                            preGenerateInvoicePdf: false,
                            proratePeriodOfRecurringCharge: true,
                            prorateRecurringMonthlyCharges: true,
                            prorateRecurringWeeklyCharges: true,
                            prorateUsageMonthlyCharges: true,
                            prorateUsageWeeklyCharges: true,
                            prorationUnit: 'ProrateByDay',
                            rateUsageIndividually: true,
                            recurringChargeStyle: 'Advanced',
                            takeContactSnapshot: true,
                            taxAddressOwner: 'SubscriptionOwner',
                            taxInclusiveRoundingRule: 'RoundingNetAmount',
                            taxRateChangeOption: 'OneTaxItem',
                            timeOfDailyInvoice: 0,
                            transactionOnSubscription: true,
                            zuoraTaxRoundingDiffDispersion: false,
                          },
                          status: '200 OK',
                        },
                        url: '/billing-rules',
                      },
                      {
                        children: [],
                        id: '2',
                        method: 'GET',
                        response: {
                          body: {
                            allowBlankAccountingCodes: true,
                            allowCreationInClosedPeriod: true,
                            allowRevenueScheduleNegativeAmounts: true,
                            allowUsageInClosedPeriod: true,
                            differentCurrencies: false,
                          },
                          status: '200 OK',
                        },
                        url: '/accounting-rules',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(SettingsBatchResponseSchema)),
            },
          },
          description: 'OK',
          headers: {
            'RateLimit-Limit': {
              description:
                'The request limit quota for the time window closest to exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'string' },
            },
            'RateLimit-Remaining': {
              description:
                'The number of requests remaining in the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'RateLimit-Reset': {
              description:
                'The number of seconds until the quota resets for the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'Zuora-Request-Id': {
              description:
                'The Zuora internal identifier of the API call. You cannot control the value of this header.\n',
              schema: { maxLength: 36, minLength: 36, type: 'string' },
            },
            'Zuora-Track-Id': {
              description:
                'A custom identifier for tracing the API call. If you specified a tracing identifier in the request headers, Zuora returns the same tracing identifier. Otherwise, Zuora does not set this header.\n',
              schema: { maxLength: 64, type: 'string' },
            },
          },
        },
      },
      summary: 'Submit settings requests',
      tags: ['Settings'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.String(),
          'zuora-entity-ids': Type.Optional(Type.String()),
          'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SettingsBatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/listing',
    describeRoute({
      description:
        'Get a list of all available settings in your tenant. \n\nThe response message is by default in JSON format. If you want to receive all the availabe settings in csv format, include `Accept` in the header parameters and set it to `application/csv`.\n            \nSee a [200 response sample in JSON format](https://assets.zuora.com/zuora-documentation/ListAllSettingsResponseSample.json).\n\nSee a [200 response sample in CSV format](https://assets.zuora.com/zuora-documentation/ListAllSettingsResponseSample.csv).\n\nYou can find a specific operate of an available setting item in your tenant from the 200 response body of this call. See the following tutorials of Settings API for how to operate on a specifc setting item.\n\n * Billing Rules:\n   * [Get a specific setting - Billing Rules](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/AA_Get_a_specific_setting_-_Billing_Rules)\n   * [Update a specific setting - Billing Rules](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/AB_Update_a_specific_setting_-_Billing_Rules)\n * Age Buckets:\n   * [Get Age Buckets](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/Get_Age_Buckets)\n   * [Update Age Buckets](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/Update_Age_Buckets)\n * Invoice Templates:\n   * [Get a specific Invoice Template](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/Get_a_specific_Invoice_Template)\n   * [Get all Invoice Templates](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/Get_all_Invoice_Templates)\n   * [Create a new Invoice Template](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/Create_a_new_Invoice_Template)\n * Communications Profiles:\n   * [Get all Communication Profiles](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/Get_all_Communication_Profiles)\n   * [Create a new Communication Profile](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/Create_a_new_Communication_Profile)\n   * [Modify a Communication Profile](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/Modify_a_Communication_Profile)\n   * [Get all Notifications under a particular Communication Profile](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/Get_all_Notifications_under_a_particular_Communication_Profile)\n * Chart of Accounts:\n   * [Get Chart of Accounts](https://knowledgecenter.zuora.com/DC_Developers/BB_C_Settings_API/Settings_API_tutorials/Get_Chart_of_Accounts)\n   * [Add a new Chart of Account](https://knowledgecenter.zuora.com/Central_Platform/API/BB_C_Settings_API/Settings_API_tutorials/Add_a_new_Chart_of_Account)\n * Quote Templates:\n   * [Get all Quote Templates](https://knowledgecenter.zuora.com/Central_Platform/API/BB_C_Settings_API/Settings_API_tutorials/Get_all_Quote_Templates)\n   * [Get a specific Quote Template](https://knowledgecenter.zuora.com/Central_Platform/API/BB_C_Settings_API/Settings_API_tutorials/Get_a_specific_Quote_Template)\n   * [Create a new Quote Template](https://knowledgecenter.zuora.com/Central_Platform/API/BB_C_Settings_API/Settings_API_tutorials/Create_a_new_Quote_Template)\n * Custom Fields:\n   * [View all custom fields](https://knowledgecenter.zuora.com/Central_Platform/API/BB_C_Settings_API/Settings_API_tutorials/View_all_custom_fields)\n   * [View custom fields of a specific object](https://knowledgecenter.zuora.com/Central_Platform/API/BB_C_Settings_API/Settings_API_tutorials/View_custom_fields_of_a_specific_object)\n   * [Update custom fields of a specific object](https://knowledgecenter.zuora.com/Central_Platform/API/BB_C_Settings_API/Settings_API_tutorials/Update_custom_fields_of_a_specific_object)\n',
      operationId: 'GET_ListAllSettings',
      responses: {
        '200': {
          content: {
            'application/csv': {
              schema: resolver(toStandardSchemaV1(ListAllSettingsResponseSchema)),
            },
            'application/json': {
              examples: {
                response: {
                  value: {
                    settings: [
                      {
                        context: 'Entity',
                        description: 'Accounting Rules settings',
                        httpOperations: [
                          {
                            method: 'GET',
                            parameters: [],
                            responseType: {},
                            url: '/settings/accounting-rules',
                          },
                          {
                            method: 'PUT',
                            parameters: [],
                            requestType: {},
                            responseType: {},
                            url: '/settings/accounting-rules',
                          },
                        ],
                        key: 'AccountingRules',
                        pathPattern: '/accounting-rules',
                      },
                    ],
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(ListAllSettingsResponseSchema)),
            },
          },
          description: 'OK',
          headers: {
            'RateLimit-Limit': {
              description:
                'The request limit quota for the time window closest to exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'string' },
            },
            'RateLimit-Remaining': {
              description:
                'The number of requests remaining in the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'RateLimit-Reset': {
              description:
                'The number of seconds until the quota resets for the time window closest to quota exhaustion. See [rate limits](https://knowledgecenter.zuora.com/BB_Introducing_Z_Business/Policies/Concurrent_Request_Limits#Rate_limits) for more information.\n',
              schema: { type: 'number' },
            },
            'Zuora-Request-Id': {
              description:
                'The Zuora internal identifier of the API call. You cannot control the value of this header.\n',
              schema: { maxLength: 36, minLength: 36, type: 'string' },
            },
            'Zuora-Track-Id': {
              description:
                'A custom identifier for tracing the API call. If you specified a tracing identifier in the request headers, Zuora returns the same tracing identifier. Otherwise, Zuora does not set this header.\n',
              schema: { maxLength: 64, type: 'string' },
            },
          },
        },
      },
      summary: 'List all settings',
      tags: ['Settings'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.String(),
          'zuora-entity-ids': Type.Optional(Type.String()),
          'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
          accept: Type.Optional(Type.String({ maxLength: 64 })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
