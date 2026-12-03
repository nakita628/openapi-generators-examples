import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PartnerCustomerCreateRequestSchema,
  PartnerCustomerCreateResponseSchema,
  PartnerCustomerEnableRequestSchema,
  PartnerCustomerEnableResponseSchema,
  PartnerCustomerGetRequestSchema,
  PartnerCustomerGetResponseSchema,
  PartnerCustomerOAuthInstitutionsGetRequestSchema,
  PartnerCustomerOAuthInstitutionsGetResponseSchema,
  PartnerCustomerRemoveRequestSchema,
  PartnerCustomerRemoveResponseSchema,
  PlaidErrorSchema,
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
      description:
        'The `/partner/customer/create` endpoint is used by reseller partners to create end customers.',
      externalDocs: { url: '/api/partner/#partnercustomercreate' },
      operationId: 'partnerCustomerCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    end_customer: {
                      client_id: '7f57eb3d2a9j6480121fx361',
                      company_name: 'Plaid',
                      secrets: {
                        development: '95e56a510204f293d3bebd4b9cf5c7',
                        sandbox: 'b60b5201d006ca5a7081d27c824d77',
                      },
                      status: 'ACTIVE',
                    },
                    request_id: '4zlKapIkTm8p5KM',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PartnerCustomerCreateResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Creates a new end customer for a Plaid reseller.',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(PartnerCustomerCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/partner/customer/enable',
    describeRoute({
      description:
        'The `/partner/customer/enable` endpoint is used by reseller partners to enable an end customer in the Production environment.',
      externalDocs: { url: '/api/partner/#partnercustomerenable' },
      operationId: 'partnerCustomerEnable',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    production_secret: '79g03eoofwl8240v776r2h667442119',
                    request_id: '4zlKapIkTm8p5KM',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(PartnerCustomerEnableResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: "Enables a Plaid reseller's end customer in the Production environment.",
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(PartnerCustomerEnableRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/partner/customer/get',
    describeRoute({
      description:
        'The `/partner/customer/get` endpoint is used by reseller partners to retrieve data about a single end customer.',
      externalDocs: { url: '/api/partner/#partnercustomerget' },
      operationId: 'partnerCustomerGet',
      responses: {
        '200': {
          content: {
            'application/json': {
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
              schema: resolver(toStandardSchemaV1(PartnerCustomerGetResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: "Returns a Plaid reseller's end customer.",
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(PartnerCustomerGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/partner/customer/oauth_institutions/get',
    describeRoute({
      description:
        'The `/partner/customer/oauth_institutions/get` endpoint is used by reseller partners to retrieve OAuth-institution registration information about a single end customer. To learn how to set up a webhook to listen to status update events, visit the [reseller documentation](https://plaid.com/docs/account/resellers/#enabling-end-customers).',
      externalDocs: { url: '/api/partner/#partnercustomeroauth_institutionsget' },
      operationId: 'partnerCustomerOauthInstitutionsGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    flowdown_status: 'COMPLETE',
                    institutions: [
                      {
                        classic_disablement_date: '2022-06-30',
                        environments: { development: 'PROCESSING', production: 'PROCESSING' },
                        institution_id: 'ins_56',
                        name: 'Chase',
                        production_enablement_date: null,
                      },
                      {
                        classic_disablement_date: null,
                        environments: { development: 'ENABLED', production: 'ENABLED' },
                        institution_id: 'ins_128026',
                        name: 'Capital One',
                        production_enablement_date: '2022-12-19',
                      },
                    ],
                    questionnaire_status: 'COMPLETE',
                    request_id: '4zlKapIkTm8p5KM',
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(PartnerCustomerOAuthInstitutionsGetResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: 'Returns OAuth-institution registration information for a given end customer.',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(PartnerCustomerOAuthInstitutionsGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/partner/customer/remove',
    describeRoute({
      description:
        'The `/partner/customer/remove` endpoint is used by reseller partners to remove an end customer. Removing an end customer will remove it from view in the Plaid Dashboard and deactivate its API keys. This endpoint can only be used to remove an end customer that has not yet been enabled in Production.',
      externalDocs: { url: '/api/partner/#partnercustomerremove' },
      operationId: 'partnerCustomerRemove',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'example-1': { value: { request_id: '4zlKapIkTm8p5KM' } } },
              schema: resolver(toStandardSchemaV1(PartnerCustomerRemoveResponseSchema)),
            },
          },
          description: 'OK',
        },
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) },
          },
          description: 'Error response',
        },
      },
      summary: "Removes a Plaid reseller's end customer.",
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(PartnerCustomerRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
