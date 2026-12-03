import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CustomerVaultPaymentTokensResponseSchema,
  ErrorSchema,
  PaymentTokenRequestSchema,
  PaymentTokenResponseSchema,
  SetupTokenRequestSchema,
  SetupTokenResponseSchema,
} from '../components'

export const v3Handler = new Hono()
  .get(
    '/v3/vault/payment-tokens',
    describeRoute({
      description: 'Returns all payment tokens for a customer.',
      summary: 'List all payment tokens',
      operationId: 'customer.payment-tokens.get',
      responses: {
        '200': {
          description: 'Successful execution.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerVaultPaymentTokensResponseSchema)),
              examples: {
                customer_vault_payment_tokens_response: {
                  value: {
                    customer: { id: 'customer_4029352050' },
                    payment_tokens: [
                      {
                        id: '8kk8451t',
                        customer: { id: 'customer_4029352050' },
                        payment_source: {
                          card: {
                            brand: 'VISA',
                            last_digits: '1111',
                            expiry: '2027-02',
                            name: 'John Doe',
                            billing_address: {
                              address_line_1: '2211 N First Street',
                              address_line_2: '17.3.160',
                              admin_area_2: 'San Jose',
                              admin_area_1: 'CA',
                              postal_code: '95131',
                              country_code: 'US',
                            },
                          },
                        },
                        links: [
                          {
                            rel: 'self',
                            href: 'https://api-m.paypal.com/v3/vault/payment-tokens/8kk8451t',
                            method: 'GET',
                            encType: 'application/json',
                          },
                          {
                            rel: 'delete',
                            href: 'https://api-m.paypal.com/v3/vault/payment-tokens/8kk8451t',
                            method: 'DELETE',
                            encType: 'application/json',
                          },
                        ],
                      },
                      {
                        id: 'fgh6561t',
                        customer: { id: 'customer_4029352050' },
                        payment_source: {
                          paypal: {
                            description: 'Description for PayPal to be shown to PayPal payer',
                            email_address: 'john.doe@example.com',
                            account_id: 'VYYFH3WJ4JPJQ',
                            shipping: {
                              name: { full_name: 'John Doe' },
                              address: {
                                address_line_1: '2211 N First Street',
                                address_line_2: '17.3.160',
                                admin_area_2: 'San Jose',
                                admin_area_1: 'CA',
                                postal_code: '95131',
                                country_code: 'US',
                              },
                            },
                            usage_pattern: 'IMMEDIATE',
                            usage_type: 'MERCHANT',
                            customer_type: 'CONSUMER',
                            name: { given_name: 'John', surname: 'Doe' },
                            address: {
                              address_line_1: '2211 N First Street',
                              address_line_2: '17.3.160',
                              admin_area_2: 'San Jose',
                              admin_area_1: 'CA',
                              postal_code: '95131',
                              country_code: 'US',
                            },
                          },
                        },
                        links: [
                          {
                            rel: 'self',
                            href: 'https://api-m.paypal.com/v3/vault/payment-tokens/fgh6561t',
                            method: 'GET',
                            encType: 'application/json',
                          },
                          {
                            rel: 'delete',
                            href: 'https://api-m.paypal.com/v3/vault/payment-tokens/fgh6561t',
                            method: 'DELETE',
                            encType: 'application/json',
                          },
                        ],
                      },
                      {
                        id: 'hg654s1t',
                        customer: { id: 'customer_4029352050' },
                        payment_source: {
                          venmo: {
                            description: 'Description for Venmo to be shown to Venmo payer',
                            shipping: {
                              name: { full_name: 'John Doe' },
                              address: {
                                address_line_1: '2211 N First Street',
                                address_line_2: '17.3.160',
                                admin_area_2: 'San Jose',
                                admin_area_1: 'CA',
                                postal_code: '95131',
                                country_code: 'US',
                              },
                            },
                            usage_pattern: 'IMMEDIATE',
                            usage_type: 'MERCHANT',
                            customer_type: 'CONSUMER',
                            email_address: 'john.doe@example.com',
                            user_name: 'johndoe',
                            name: { given_name: 'John', surname: 'Doe' },
                            account_id: 'VYYFH3WJ4JPJQ',
                            address: {
                              address_line_1: 'PayPal',
                              address_line_2: '2211 North 1st Street',
                              admin_area_1: 'CA',
                              admin_area_2: 'San Jose',
                              postal_code: '96112',
                              country_code: 'US',
                            },
                          },
                        },
                        links: [
                          {
                            rel: 'self',
                            href: 'https://api-m.paypal.com/v3/vault/payment-tokens/hg654s1t',
                            method: 'GET',
                            encType: 'application/json',
                          },
                          {
                            rel: 'delete',
                            href: 'https://api-m.paypal.com/v3/vault/payment-tokens/hg654s1t',
                            method: 'DELETE',
                            encType: 'application/json',
                          },
                        ],
                      },
                    ],
                    links: [
                      {
                        rel: 'self',
                        href: 'https://api-m.paypal.com/v3/vault/payment-tokens?customer_id=customer_4029352050&page=1&page_size=5&total_required=false',
                        method: 'GET',
                        encType: 'application/json',
                      },
                      {
                        rel: 'first',
                        href: 'https://api-m.paypal.com/v3/vault/payment-tokens?customer_id=customer_4029352050&page=1&page_size=5&total_required=false',
                        method: 'GET',
                        encType: 'application/json',
                      },
                      {
                        rel: 'last',
                        href: 'https://api-m.paypal.com/v3/vault/payment-tokens?customer_id=customer_4029352050&page=1&page_size=5&total_required=false',
                        method: 'GET',
                        encType: 'application/json',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/vault/payment-tokens/readwrite'] }],
      tags: ['payment-tokens'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_id: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z_-]+$/),
            Schema.makeFilter((input) => [...input].length >= 7, {
              expected: 'a string of at least 7 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(5))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(10))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          total_required: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/vault/payment-tokens',
    describeRoute({
      description:
        'Creates a Payment Token from the given payment source and adds it to the Vault of the associated customer.',
      summary: 'Create payment token for a given payment source',
      operationId: 'payment-tokens.create',
      responses: {
        '200': {
          description: 'Idempotent response for a successful creation of payment token.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentTokenResponseSchema)),
              examples: {
                payment_token_response: {
                  value: {
                    id: '8kk8451t',
                    customer: { id: 'customer_4029352050' },
                    payment_source: {
                      card: {
                        last_digits: '1111',
                        expiry: '2027-02',
                        brand: 'VISA',
                        name: 'John Doe',
                        billing_address: {
                          address_line_1: '2211 N First Street',
                          address_line_2: '17.3.160',
                          admin_area_2: 'San Jose',
                          admin_area_1: 'CA',
                          postal_code: '95131',
                          country_code: 'US',
                        },
                      },
                    },
                    links: [
                      {
                        rel: 'self',
                        href: 'https://api-m.paypal.com/v3/vault/payment-tokens/8kk8451t',
                        method: 'GET',
                        encType: 'application/json',
                      },
                      {
                        rel: 'delete',
                        href: 'https://api-m.paypal.com/v3/vault/payment-tokens/8kk8451t',
                        method: 'DELETE',
                        encType: 'application/json',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '201': {
          description: 'A successful creation of payment token.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentTokenResponseSchema)),
              examples: {
                payment_token_response: {
                  value: {
                    id: '8kk8451t',
                    customer: { id: 'customer_4029352050' },
                    payment_source: {
                      card: {
                        last_digits: '1111',
                        expiry: '2027-02',
                        brand: 'VISA',
                        name: 'John Doe',
                        billing_address: {
                          address_line_1: '2211 N First Street',
                          address_line_2: '17.3.160',
                          admin_area_2: 'San Jose',
                          admin_area_1: 'CA',
                          postal_code: '95131',
                          country_code: 'US',
                        },
                      },
                    },
                    links: [
                      {
                        rel: 'self',
                        href: 'https://api-m.paypal.com/v3/vault/payment-tokens/8kk8451t',
                        method: 'GET',
                        encType: 'application/json',
                      },
                      {
                        rel: 'delete',
                        href: 'https://api-m.paypal.com/v3/vault/payment-tokens/8kk8451t',
                        method: 'DELETE',
                        encType: 'application/json',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'Request contains reference to resources that do not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '422': {
          description:
            'The requested action could not be performed, semantically incorrect, or failed business validation.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/vault/payment-tokens/readwrite'] }],
      tags: ['payment-tokens'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'paypal-request-id': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 10000, {
                expected: 'a string of at most 10000 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PaymentTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/vault/payment-tokens/:id',
    describeRoute({
      description:
        'Returns a readable representation of vaulted payment source associated with the payment token id.',
      summary: 'Retrieve a payment token',
      operationId: 'payment-tokens.get',
      responses: {
        '200': {
          description: 'Successful execution.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentTokenResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'The specified resource does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '422': {
          description:
            'The requested action could not be performed, semantically incorrect, or failed business validation.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/vault/payment-tokens/readwrite'] }],
      tags: ['payment-tokens'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z_-]+$/),
            Schema.makeFilter((input) => [...input].length >= 7, {
              expected: 'a string of at least 7 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/vault/payment-tokens/:id',
    describeRoute({
      description: 'Delete the payment token associated with the payment token id.',
      summary: 'Delete payment token',
      operationId: 'payment-tokens.delete',
      responses: {
        '204': {
          description:
            'The server has successfully executed the method, but there is no entity body to return.',
        },
        '400': {
          description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/vault/payment-tokens/readwrite'] }],
      tags: ['payment-tokens'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z_-]+$/),
            Schema.makeFilter((input) => [...input].length >= 7, {
              expected: 'a string of at least 7 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/vault/setup-tokens',
    describeRoute({
      description:
        'Creates a Setup Token from the given payment source and adds it to the Vault of the associated customer.',
      summary: 'Create a setup token',
      operationId: 'setup-tokens.create',
      responses: {
        '200': {
          description: 'Idempotent response for a successful creation of setup token.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SetupTokenResponseSchema)),
              examples: {
                setup_token_response: {
                  value: {
                    id: '5C991763VB2781612',
                    customer: { id: 'customer_4029352050' },
                    status: 'APPROVED',
                    payment_source: {
                      card: {
                        last_digits: '1111',
                        expiry: '2027-02',
                        name: 'John Doe',
                        billing_address: {
                          address_line_1: '2211 N First Street',
                          address_line_2: '17.3.160',
                          admin_area_1: 'CA',
                          admin_area_2: 'San Jose',
                          postal_code: '95131',
                          country_code: 'US',
                        },
                      },
                    },
                    links: [
                      {
                        rel: 'self',
                        href: 'https://api-m.paypal.com/v3/vault/setup-tokens/5C991763VB2781612',
                        method: 'GET',
                        encType: 'application/json',
                      },
                      {
                        rel: 'confirm',
                        href: 'https://api-m.paypal.com/v3/vault/payment-token',
                        method: 'POST',
                        encType: 'application/json',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '201': {
          description: 'A successful creation of setup token.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SetupTokenResponseSchema)),
              examples: {
                setup_token_response: {
                  value: {
                    id: '5C991763VB2781612',
                    customer: { id: 'customer_4029352050' },
                    status: 'APPROVED',
                    payment_source: {
                      card: {
                        last_digits: '1111',
                        expiry: '2027-02',
                        name: 'John Doe',
                        billing_address: {
                          address_line_1: '2211 N First Street',
                          address_line_2: '17.3.160',
                          admin_area_1: 'CA',
                          admin_area_2: 'San Jose',
                          postal_code: '95131',
                          country_code: 'US',
                        },
                      },
                    },
                    links: [
                      {
                        rel: 'self',
                        href: 'https://api-m.paypal.com/v3/vault/setup-tokens/5C991763VB2781612',
                        method: 'GET',
                        encType: 'application/json',
                      },
                      {
                        rel: 'confirm',
                        href: 'https://api-m.paypal.com/v3/vault/payment-token',
                        method: 'POST',
                        encType: 'application/json',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '422': {
          description:
            'The requested action could not be performed, semantically incorrect, or failed business validation.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/vault/payment-tokens/read'] }],
      tags: ['setup-tokens'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'paypal-request-id': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^.*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 10000, {
                expected: 'a string of at most 10000 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SetupTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/vault/setup-tokens/:id',
    describeRoute({
      description:
        'Returns a readable representation of temporarily vaulted payment source associated with the setup token id.',
      summary: 'Retrieve a setup token',
      operationId: 'setup-tokens.get',
      responses: {
        '200': {
          description:
            'Found requested setup-token, returned a payment method associated with the token.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SetupTokenResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'The specified resource does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '422': {
          description:
            'The requested action could not be performed, semantically incorrect, or failed business validation.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/vault/payment-tokens/read'] }],
      tags: ['setup-tokens'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^[0-9a-zA-Z_-]+$/),
            Schema.makeFilter((input) => [...input].length >= 7, {
              expected: 'a string of at least 7 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
