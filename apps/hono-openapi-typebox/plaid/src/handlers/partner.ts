import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PlaidErrorSchema,
  PartnerCustomerCreateRequestSchema,
  PartnerCustomerCreateResponseSchema,
  PartnerCustomerGetRequestSchema,
  PartnerCustomerGetResponseSchema,
  PartnerCustomerEnableRequestSchema,
  PartnerCustomerEnableResponseSchema,
  PartnerCustomerRemoveRequestSchema,
  PartnerCustomerRemoveResponseSchema,
  PartnerCustomerOAuthInstitutionsGetRequestSchema,
  PartnerCustomerOAuthInstitutionsGetResponseSchema,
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

export const partnerHandler = new Hono()
  .post(
    '/partner/customer/create',
    describeRoute({
      tags: ['plaid'],
      summary: 'Creates a new end customer for a Plaid reseller.',
      externalDocs: { url: '/api/partner/#partnercustomercreate' },
      description:
        'The `/partner/customer/create` endpoint is used by reseller partners to create end customers. To create end customers, it should be called in the Production environment only, even when creating Sandbox API keys. If called in the Sandbox environment, it will return a sample response, but no customer will be created and the API keys will not be valid.',
      operationId: 'partnerCustomerCreate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PartnerCustomerCreateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    end_customer: {
                      client_id: '7f57eb3d2a9j6480121fx361',
                      company_name: 'Plaid',
                      status: 'ACTIVE',
                      secrets: {
                        sandbox: 'b60b5201d006ca5a7081d27c824d77',
                        production: '79g03eoofwl8240v776r2h667442119',
                      },
                    },
                    request_id: '4zlKapIkTm8p5KM',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(PartnerCustomerCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/partner/customer/get',
    describeRoute({
      tags: ['plaid'],
      summary: "Returns a Plaid reseller's end customer.",
      externalDocs: { url: '/api/partner/#partnercustomerget' },
      description:
        'The `/partner/customer/get` endpoint is used by reseller partners to retrieve data about a single end customer.',
      operationId: 'partnerCustomerGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PartnerCustomerGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    end_customer: {
                      client_id: '7f57eb3d2a9j6480121fx361',
                      company_name: 'Plaid',
                      status: 'ACTIVE',
                    },
                    request_id: '4zlKapIkTm8p5KM',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(PartnerCustomerGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/partner/customer/enable',
    describeRoute({
      tags: ['plaid'],
      summary: "Enables a Plaid reseller's end customer in the Production environment.",
      externalDocs: { url: '/api/partner/#partnercustomerenable' },
      description:
        'The `/partner/customer/enable` endpoint is used by reseller partners to enable an end customer in the full Production environment.',
      operationId: 'partnerCustomerEnable',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PartnerCustomerEnableResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    production_secret: '79g03eoofwl8240v776r2h667442119',
                    request_id: '4zlKapIkTm8p5KM',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(PartnerCustomerEnableRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/partner/customer/remove',
    describeRoute({
      tags: ['plaid'],
      summary: "Removes a Plaid reseller's end customer.",
      externalDocs: { url: '/api/partner/#partnercustomerremove' },
      description:
        'The `/partner/customer/remove` endpoint is used by reseller partners to remove an end customer. Removing an end customer will remove it from view in the Plaid Dashboard and deactivate its API keys. This endpoint can only be used to remove an end customer that has not yet been enabled in full Production.',
      operationId: 'partnerCustomerRemove',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PartnerCustomerRemoveResponseSchema)),
              examples: { 'example-1': { value: { request_id: '4zlKapIkTm8p5KM' } } },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(PartnerCustomerRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/partner/customer/oauth_institutions/get',
    describeRoute({
      tags: ['plaid'],
      summary: 'Returns OAuth-institution registration information for a given end customer.',
      externalDocs: { url: '/api/partner/#partnercustomeroauth_institutionsget' },
      description:
        'The `/partner/customer/oauth_institutions/get` endpoint is used by reseller partners to retrieve OAuth-institution registration information about a single end customer. To learn how to set up a webhook to listen to status update events, visit the [reseller documentation](https://plaid.com/docs/account/resellers/#enabling-end-customers).',
      operationId: 'partnerCustomerOauthInstitutionsGet',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(PartnerCustomerOAuthInstitutionsGetResponseSchema),
              ),
              examples: {
                'example-1': {
                  value: {
                    flowdown_status: 'COMPLETE',
                    questionnaire_status: 'COMPLETE',
                    institutions: [
                      {
                        name: 'Chase',
                        institution_id: 'ins_56',
                        environments: { production: 'PROCESSING' },
                        production_enablement_date: null,
                        classic_disablement_date: '2022-06-30',
                      },
                      {
                        name: 'Capital One',
                        institution_id: 'ins_128026',
                        environments: { production: 'ENABLED' },
                        production_enablement_date: '2022-12-19',
                        classic_disablement_date: null,
                      },
                      {
                        name: 'Bank of America',
                        institution_id: 'ins_1',
                        environments: { production: 'ATTENTION_REQUIRED' },
                        production_enablement_date: null,
                        classic_disablement_date: null,
                        errors: [
                          {
                            error_type: 'PARTNER_ERROR',
                            error_code: 'OAUTH_REGISTRATION_ERROR',
                            error_message: 'Application logo is required',
                            display_message: null,
                            request_id: '4zlKapIkTm8p5KM',
                          },
                        ],
                      },
                    ],
                    request_id: '4zlKapIkTm8p5KM',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(PartnerCustomerOAuthInstitutionsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
