import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _422Schema,
  CreateReferralDataResponseSchema,
  Error400Schema,
  Error401Schema,
  Error403Schema,
  Error422Schema,
  Error500Schema,
  ReferralDataSchema,
  ReferralDataResponseSchema,
  DefaultResponse,
} from '../components'

export const v2Handler = new Hono()
  .post(
    '/v2/customer/partner-referrals',
    describeRoute({
      summary: 'Create partner referral',
      description:
        "Creates a partner referral that is shared by the partner or API caller. The partner referral is used to onboard the seller, and contains the seller's personal, business, financial and operations.",
      operationId: 'partner-referrals.create',
      responses: {
        '201': {
          description:
            'A successful request returns the HTTP `201 Created` status code and a JSON response body that contains a [HATEOAS link](/docs/api/overview/#hateoas-links) to show the referral data and an `action_url` to which you redirect the customer in a browser to complete the signup process. The `partner_referral_id` token is appended to the URL.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateReferralDataResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Error400Schema
                    const M1 = _400Schema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'The API call is not authorized.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Error401Schema
                    const M1 = _401Schema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'Authorization failed due to insufficient permissions or missing scopes on the caller account.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Error403Schema
                    const M1 = _403Schema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            },
          },
        },
        '422': {
          description: 'The caller is not a business account or the account is closed or locked.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Error422Schema
                    const M1 = _422Schema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
        },
        default: DefaultResponse,
      },
      security: [
        { Oauth2: ['https://uri.paypal.com/services/customer/partner-referrals/readwrite'] },
      ],
      tags: ['partner-referrals'],
    }),
    validator('json', Schema.toStandardSchemaV1(ReferralDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customer/partner-referrals/:partner_referral_id',
    describeRoute({
      summary: 'Show referral data',
      description:
        'Shows details by ID for referral data that was shared by the partner or API caller.',
      operationId: 'partner-referrals.read',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows referral data.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReferralDataResponseSchema)),
              examples: {
                referral_data: {
                  value: {
                    individual_owners: [
                      {
                        names: [
                          {
                            prefix: 'Mr.',
                            given_name: 'John',
                            surname: 'Doe',
                            middle_name: 'Middle',
                            suffix: 'Jr.',
                            full_name: 'John Middle Doe Jr.',
                            type: 'LEGAL',
                          },
                        ],
                        citizenship: 'US',
                        addresses: [
                          {
                            address_line_1: 'One Washington Square',
                            address_line_2: 'Apt 123',
                            admin_area_2: 'San Jose',
                            admin_area_1: 'CA',
                            postal_code: '95112',
                            country_code: 'US',
                            type: 'HOME',
                          },
                        ],
                        phones: [
                          {
                            country_code: '1',
                            national_number: '6692468839',
                            extension_number: '1234',
                            type: 'MOBILE',
                          },
                        ],
                        birth_details: { date_of_birth: '1955-12-29' },
                        type: 'PRIMARY',
                      },
                    ],
                    business_entity: {
                      business_type: { type: 'INDIVIDUAL', subtype: 'ASSO_TYPE_INCORPORATED' },
                      business_industry: {
                        category: '1004',
                        mcc_code: '8931',
                        subcategory: '2025',
                      },
                      business_incorporation: {
                        incorporation_country_code: 'US',
                        incorporation_date: '1986-12-29',
                      },
                      names: [{ business_name: 'Test Enterprise', type: 'LEGAL_NAME' }],
                      emails: [{ type: 'CUSTOMER_SERVICE', email: 'customerservice@example.com' }],
                      website: 'https://mystore.testenterprises.com',
                      addresses: [
                        {
                          address_line_1: 'One Washington Square',
                          address_line_2: 'Apt 123',
                          admin_area_2: 'San Jose',
                          admin_area_1: 'CA',
                          postal_code: '95112',
                          country_code: 'US',
                          type: 'WORK',
                        },
                      ],
                      phones: [
                        {
                          country_code: '1',
                          national_number: '6692478833',
                          extension_number: '1234',
                          type: 'CUSTOMER_SERVICE',
                        },
                      ],
                      beneficial_owners: {
                        individual_beneficial_owners: [
                          {
                            names: [
                              {
                                prefix: 'Mr.',
                                given_name: 'John',
                                surname: 'Doe',
                                middle_name: 'Middle',
                                suffix: 'Jr.',
                                full_name: 'John Middle Doe Jr.',
                                type: 'LEGAL',
                              },
                            ],
                            citizenship: 'US',
                            addresses: [
                              {
                                address_line_1: 'One Washington Square',
                                address_line_2: 'Apt 123',
                                admin_area_2: 'San Jose',
                                admin_area_1: 'CA',
                                postal_code: '95112',
                                country_code: 'US',
                                type: 'HOME',
                              },
                            ],
                            phones: [
                              {
                                country_code: '1',
                                national_number: '6692468839',
                                extension_number: '1234',
                                type: 'MOBILE',
                              },
                            ],
                            birth_details: { date_of_birth: '1955-12-29' },
                            percentage_of_ownership: '50',
                          },
                        ],
                        business_beneficial_owners: [
                          {
                            business_type: {
                              type: 'INDIVIDUAL',
                              subtype: 'ASSO_TYPE_INCORPORATED',
                            },
                            business_industry: {
                              category: '1004',
                              mcc_code: '8931',
                              subcategory: '2025',
                            },
                            business_incorporation: {
                              incorporation_country_code: 'US',
                              incorporation_date: '1986-12-29',
                            },
                            names: [{ business_name: 'Test Enterprise', type: 'LEGAL_NAME' }],
                            emails: [
                              { type: 'CUSTOMER_SERVICE', email: 'customerservice@example.com' },
                            ],
                            website: 'https://mystore.testenterprises.com',
                            addresses: [
                              {
                                address_line_1: 'One Washington Square',
                                address_line_2: 'Apt 123',
                                admin_area_2: 'San Jose',
                                admin_area_1: 'CA',
                                postal_code: '95112',
                                country_code: 'US',
                                type: 'WORK',
                              },
                            ],
                            phones: [
                              {
                                country_code: '1',
                                national_number: '6692478833',
                                extension_number: '1234',
                                type: 'CUSTOMER_SERVICE',
                              },
                            ],
                            percentage_of_ownership: '50',
                          },
                        ],
                      },
                      office_bearers: [
                        {
                          names: [
                            {
                              prefix: 'Mr.',
                              given_name: 'John',
                              surname: 'Doe',
                              middle_name: 'Middle',
                              suffix: 'Jr.',
                              full_name: 'John Middle Doe Jr.',
                              type: 'LEGAL',
                            },
                          ],
                          citizenship: 'US',
                          addresses: [
                            {
                              address_line_1: 'One Washington Square',
                              address_line_2: 'Apt 123',
                              admin_area_2: 'San Jose',
                              admin_area_1: 'CA',
                              postal_code: '95112',
                              country_code: 'US',
                              type: 'HOME',
                            },
                          ],
                          phones: [
                            {
                              country_code: '1',
                              national_number: '6692468839',
                              extension_number: '1234',
                              type: 'MOBILE',
                            },
                          ],
                          birth_details: { date_of_birth: '1955-12-29' },
                          role: 'DIRECTOR',
                        },
                      ],
                      annual_sales_volume_range: {
                        minimum_amount: { currency_code: 'USD', value: '10000' },
                        maximum_amount: { currency_code: 'USD', value: '50000' },
                      },
                      average_monthly_volume_range: {
                        minimum_amount: { currency_code: 'USD', value: '1000' },
                        maximum_amount: { currency_code: 'USD', value: '50000' },
                      },
                      purpose_code: 'P0104',
                    },
                    email: 'accountemail@example.com',
                    preferred_language_code: 'en-US',
                    tracking_id: 'testenterprices123122',
                    partner_config_override: {
                      partner_logo_url:
                        'https://www.paypalobjects.com/webstatic/mktg/logo/pp_cc_mark_111x69.jpg',
                      return_url: 'https://testenterprises.com/merchantonboarded',
                      return_url_description:
                        'the url to return the merchant after the paypal onboarding process.',
                      action_renewal_url: 'https://testenterprises.com/renew-exprired-url',
                      show_add_credit_card: true,
                    },
                    operations: [{ operation: 'BANK_ADDITION' }],
                    financial_instruments: {
                      banks: [
                        {
                          nick_name: 'Bank of America',
                          account_number: '123405668293',
                          account_type: 'CHECKING',
                          currency_code: 'USD',
                          identifiers: [{ type: 'ROUTING_NUMBER_1', value: '123456789' }],
                        },
                      ],
                    },
                    legal_consents: [{ type: 'SHARE_DATA_CONSENT', granted: true }],
                    products: ['EXPRESS_CHECKOUT'],
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'The API call is not authorized.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Error401Schema
                    const M1 = _401Schema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'Authorization failed due to insufficient permissions or missing scopes on the caller Account.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Error403Schema
                    const M1 = _403Schema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
          },
        },
        default: DefaultResponse,
      },
      security: [
        { Oauth2: ['https://uri.paypal.com/services/customer/partner-referrals/readwrite'] },
        { Oauth2: ['https://uri.paypal.com/services/customer/partner-referrals'] },
      ],
      tags: ['partner-referrals'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ partner_referral_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
