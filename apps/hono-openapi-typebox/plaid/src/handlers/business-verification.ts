import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BusinessVerificationCreateRequestSchema,
  BusinessVerificationCreateResponseSchema,
  BusinessVerificationGetRequestSchema,
  BusinessVerificationGetResponseSchema,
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

export const businessVerificationHandler = new Hono()
  .post(
    '/business_verification/get',
    describeRoute({
      summary: 'Get a Business Verification',
      operationId: 'businessVerificationGet',
      externalDocs: { url: '/api/products/business-verification/#businessverificationget' },
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BusinessVerificationGetResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    id: 'busver_52xR9LKo77r1Np',
                    client_user_id: 'acme-widgets-sandbox-enriched-001',
                    created_at: '2026-01-15T15:00:00Z',
                    completed_at: '2026-01-15T15:00:10Z',
                    redacted_at: null,
                    status: 'success',
                    requested_checks: {
                      include_website_analysis: true,
                      include_industry_classification: true,
                    },
                    search_terms: {
                      name: 'ACME WIDGETS, LLC',
                      alternative_names: [],
                      address: {
                        street: '123 Main St',
                        street2: null,
                        city: 'Anytown',
                        region: 'CA',
                        postal_code: '90210',
                        country: 'US',
                      },
                      website: 'https://acme.example.com',
                      phone_number: null,
                      email_address: null,
                      tin: '123456789',
                      officers: [{ name: 'John Smith' }, { name: 'Jane Doe' }],
                    },
                    business_verification: {
                      status: 'success',
                      score: 95,
                      name: { summary: 'match' },
                      address: {
                        summary: 'match',
                        validation: {
                          level: 'full',
                          standardized_address: {
                            street: '123 Main St',
                            street2: null,
                            city: 'Anytown',
                            region: 'CA',
                            postal_code: '90210',
                            country: 'US',
                            lat: 34.09031,
                            lon: -118.40606,
                          },
                          deliverability: {
                            is_deliverable: true,
                            is_cmra: false,
                            residential_indicator: 'commercial',
                            delivery_type: 'street',
                          },
                        },
                      },
                      website: { summary: 'no_data' },
                      tin: { summary: 'match', tin_type: 'ein' },
                      officers: { summary: 'match' },
                      registered_agent: { summary: 'no_data' },
                      business_details: {
                        name: 'ACME WIDGETS, LLC',
                        alternative_names: ['ACME WIDGETS, INC'],
                        entity_type: 'llc',
                        incorporation_date: '2010-01-01',
                        incorporation_jurisdiction: 'CA',
                        addresses: [
                          {
                            is_primary: false,
                            street: '456 Oak Ave',
                            street2: null,
                            city: 'Anytown',
                            region: 'CA',
                            postal_code: '90211',
                            country: 'US',
                            lat: 34.08031,
                            lon: -118.41606,
                            deliverability: {
                              is_deliverable: true,
                              is_cmra: false,
                              residential_indicator: 'commercial',
                              delivery_type: 'street',
                            },
                            sources: ['secretary_of_state'],
                          },
                          {
                            is_primary: true,
                            street: '123 Main St',
                            street2: null,
                            city: 'Anytown',
                            region: 'CA',
                            postal_code: '90210',
                            country: 'US',
                            lat: 34.07031,
                            lon: -118.42606,
                            deliverability: {
                              is_deliverable: true,
                              is_cmra: false,
                              residential_indicator: 'commercial',
                              delivery_type: 'street',
                            },
                            sources: ['secretary_of_state'],
                          },
                          {
                            is_primary: false,
                            street: '789 Pine St',
                            street2: null,
                            city: 'Anytown',
                            region: 'CA',
                            postal_code: '90210',
                            country: 'US',
                            lat: 34.10031,
                            lon: -118.39606,
                            deliverability: {
                              is_deliverable: false,
                              is_cmra: false,
                              residential_indicator: 'residential',
                              delivery_type: 'street',
                            },
                            sources: ['secretary_of_state'],
                          },
                        ],
                        phone_numbers: [{ number: '+13105550123' }],
                        email_addresses: [{ email_address: 'contact@acme.example.com' }],
                        websites: [{ url: 'https://acme.example.com/' }],
                        officers: [
                          {
                            name: 'John Smith',
                            titles: ['MANAGER'],
                            jurisdictions: ['CA'],
                            sources: ['secretary_of_state'],
                          },
                          {
                            name: 'Jane Doe',
                            titles: ['MANAGER'],
                            jurisdictions: ['CA'],
                            sources: ['secretary_of_state'],
                          },
                        ],
                        registrations: [
                          {
                            name: 'ACME WIDGETS, LLC',
                            file_number: '12345678',
                            jurisdiction: 'CA',
                            type: 'domestic',
                            status: 'active',
                            standing: 'Good',
                            issue_date: '2010-01-01',
                            inactive_date: null,
                            dissolution_date: null,
                            address: {
                              street: '123 Main St',
                              street2: null,
                              city: 'Anytown',
                              region: 'CA',
                              postal_code: '90210',
                              country: 'US',
                              lat: 34.09031,
                              lon: -118.40606,
                              deliverability: {
                                is_deliverable: true,
                                is_cmra: false,
                                residential_indicator: 'commercial',
                                delivery_type: 'street',
                              },
                            },
                            registered_agent: {
                              name: 'REGISTERED AGENT SERVICES, INC',
                              address: {
                                street: '456 Oak Ave',
                                street2: null,
                                city: 'Anytown',
                                region: 'CA',
                                postal_code: '90211',
                                country: 'US',
                                lat: 34.08031,
                                lon: -118.41606,
                                deliverability: {
                                  is_deliverable: true,
                                  is_cmra: false,
                                  residential_indicator: 'commercial',
                                  delivery_type: 'street',
                                },
                              },
                            },
                            officers: [
                              { name: 'JOHN SMITH', titles: ['MANAGER'] },
                              { name: 'JANE DOE', titles: ['MANAGER'] },
                            ],
                          },
                        ],
                        industry: {
                          classification: {
                            code: '332119',
                            description: 'Metal Manufacturing',
                            confidence: 'high',
                            mcc_codes: [
                              { code: '5251', description: 'Hardware Stores' },
                              { code: '5072', description: 'Hardware Equipment and Supplies' },
                            ],
                            sic_codes: [
                              { code: '3469', description: 'Metal Stampings, Nec' },
                              { code: '5072', description: 'Hardware' },
                            ],
                          },
                        },
                        sec_registrations: [],
                      },
                    },
                    risk_check: { status: 'success', score: 84 },
                    digital_presence_check: {
                      status: 'success',
                      score: 85,
                      address: { summary: 'match' },
                      phone_number: { summary: 'no_input' },
                      email_address: { summary: 'no_input' },
                      website: { summary: 'match' },
                      website_analysis: {
                        is_parked: 'no',
                        email_is_deliverable: 'yes',
                        website_build_status: 'active',
                        whois_record: {
                          domain_created_at: '2000-01-15T00:00:00Z',
                          domain_updated_at: '2025-06-10T00:00:00Z',
                          domain_expires_at: '2026-06-15T00:00:00Z',
                          registrar: 'Example Registrar Inc',
                        },
                        ssl: { is_valid: 'yes' },
                      },
                    },
                    shareable_url:
                      'https://verify.plaid.com/verify/busver_52xR9LKo77r1Np?key=e004115db797f7cc3083bff3167cba30644ef630fb46f5b086cde6cc3b86a36f',
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
            },
          },
        },
      },
      description: 'Retrieve the current state of a specific business verification.',
    }),
    validator('json', toStandardSchemaV1(BusinessVerificationGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_verification/create',
    describeRoute({
      summary: 'Create a Business Verification',
      operationId: 'businessVerificationCreate',
      externalDocs: { url: '/api/products/business-verification/#businessverificationcreate' },
      tags: ['plaid'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BusinessVerificationCreateResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    id: 'busver_52xR9LKo77r1Np',
                    client_user_id: 'acme-widgets-sandbox-enriched-001',
                    created_at: '2026-01-15T15:00:00Z',
                    completed_at: null,
                    redacted_at: null,
                    status: 'active',
                    requested_checks: {
                      include_website_analysis: true,
                      include_industry_classification: true,
                    },
                    search_terms: {
                      name: 'ACME WIDGETS, LLC',
                      alternative_names: [],
                      address: {
                        street: '123 Main St',
                        street2: null,
                        city: 'Anytown',
                        region: 'CA',
                        postal_code: '90210',
                        country: 'US',
                      },
                      website: 'https://acme.example.com',
                      phone_number: null,
                      email_address: null,
                      tin: '123456789',
                      officers: [{ name: 'John Smith' }, { name: 'Jane Doe' }],
                    },
                    business_verification: null,
                    risk_check: null,
                    digital_presence_check: null,
                    shareable_url:
                      'https://verify.plaid.com/verify/busver_52xR9LKo77r1Np?key=e004115db797f7cc3083bff3167cba30644ef630fb46f5b086cde6cc3b86a36f',
                    request_id: 'IhYw3R9KsL2f8Pq',
                  },
                },
              },
            },
          },
        },
      },
      description:
        "Create a new business verification to check a business's identity and risk profile.",
    }),
    validator('json', toStandardSchemaV1(BusinessVerificationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
