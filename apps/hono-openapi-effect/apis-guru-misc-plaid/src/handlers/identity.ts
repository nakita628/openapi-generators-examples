import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  IdentityGetRequestSchema,
  IdentityGetResponseSchema,
  IdentityMatchRequestSchema,
  IdentityMatchResponseSchema,
} from '../components'

export const identityHandler = new Hono()
  .post(
    '/identity/get',
    describeRoute({
      description:
        'The `/identity/get` endpoint allows you to retrieve various account holder information on file with the financial institution, including names, emails, phone numbers, and addresses. Only name data is guaranteed to be returned; other fields will be empty arrays if not provided by the institution.\n\nThis request may take some time to complete if identity was not specified as an initial product when creating the Item. This is because Plaid must communicate directly with the institution to retrieve the data.\n\nNote: In API versions 2018-05-22 and earlier, the `owners` object is not returned, and instead identity information is returned in the top level `identity` object. For more details, see [Plaid API versioning](https://plaid.com/docs/api/versioning/#version-2019-05-29).',
      externalDocs: { url: '/api/products/identity/#identityget' },
      operationId: 'identityGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    accounts: [
                      {
                        account_id: 'BxBXxLj1m4HMXBm9WZZmCWVbPjX16EHwv99vp',
                        balances: {
                          available: 100,
                          current: 110,
                          iso_currency_code: 'USD',
                          limit: null,
                          unofficial_currency_code: null,
                        },
                        mask: '0000',
                        name: 'Plaid Checking',
                        official_name: 'Plaid Gold Standard 0% Interest Checking',
                        owners: [
                          {
                            addresses: [
                              {
                                data: {
                                  city: 'Malakoff',
                                  country: 'US',
                                  postal_code: '14236',
                                  region: 'NY',
                                  street: '2992 Cameron Road',
                                },
                                primary: true,
                              },
                              {
                                data: {
                                  city: 'San Matias',
                                  country: 'US',
                                  postal_code: '93405-2255',
                                  region: 'CA',
                                  street: '2493 Leisure Lane',
                                },
                                primary: false,
                              },
                            ],
                            emails: [
                              {
                                data: 'accountholder0@example.com',
                                primary: true,
                                type: 'primary',
                              },
                              {
                                data: 'accountholder1@example.com',
                                primary: false,
                                type: 'secondary',
                              },
                              {
                                data: 'extraordinarily.long.email.username.123456@reallylonghostname.com',
                                primary: false,
                                type: 'other',
                              },
                            ],
                            names: ['Alberta Bobbeth Charleson'],
                            phone_numbers: [
                              { data: '1112223333', primary: false, type: 'home' },
                              { data: '1112224444', primary: false, type: 'work' },
                              { data: '1112225555', primary: false, type: 'mobile' },
                            ],
                          },
                        ],
                        subtype: 'checking',
                        type: 'depository',
                      },
                      {
                        account_id: '3gE5gnRzNyfXpBK5wEEKcymJ5albGVUqg77gr',
                        balances: {
                          available: 200,
                          current: 210,
                          iso_currency_code: 'USD',
                          limit: null,
                          unofficial_currency_code: null,
                        },
                        mask: '1111',
                        name: 'Plaid Saving',
                        official_name: 'Plaid Silver Standard 0.1% Interest Saving',
                        owners: [
                          {
                            addresses: [
                              {
                                data: {
                                  city: 'Malakoff',
                                  country: 'US',
                                  postal_code: '14236',
                                  region: 'NY',
                                  street: '2992 Cameron Road',
                                },
                                primary: true,
                              },
                              {
                                data: {
                                  city: 'San Matias',
                                  country: 'US',
                                  postal_code: '93405-2255',
                                  region: 'CA',
                                  street: '2493 Leisure Lane',
                                },
                                primary: false,
                              },
                            ],
                            emails: [
                              {
                                data: 'accountholder0@example.com',
                                primary: true,
                                type: 'primary',
                              },
                              {
                                data: 'accountholder1@example.com',
                                primary: false,
                                type: 'secondary',
                              },
                              {
                                data: 'extraordinarily.long.email.username.123456@reallylonghostname.com',
                                primary: false,
                                type: 'other',
                              },
                            ],
                            names: ['Alberta Bobbeth Charleson'],
                            phone_numbers: [
                              { data: '1112223333', primary: false, type: 'home' },
                              { data: '1112224444', primary: false, type: 'work' },
                              { data: '1112225555', primary: false, type: 'mobile' },
                            ],
                          },
                        ],
                        subtype: 'savings',
                        type: 'depository',
                      },
                    ],
                    item: {
                      available_products: ['balance', 'investments'],
                      billed_products: [
                        'assets',
                        'auth',
                        'identity',
                        'liabilities',
                        'transactions',
                      ],
                      consent_expiration_time: null,
                      error: null,
                      institution_id: 'ins_3',
                      item_id: 'eVBnVMp7zdTJLkRNr33Rs6zr7KNJqBFL9DrE6',
                      update_type: 'background',
                      webhook: 'https://www.genericwebhookurl.com/webhook',
                    },
                    request_id: '3nARps6TOYtbACO',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(IdentityGetResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve identity data',
      tags: ['plaid'],
    }),
    validator('json', Schema.toStandardSchemaV1(IdentityGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identity/match',
    describeRoute({
      description:
        "The `/identity/match` endpoint generates a match score, which indicates how well the provided identity data matches the identity information on file with the account holder's financial institution.\n\nThis request may take some time to complete if Identity was not specified as an initial product when creating the Item. This is because Plaid must communicate directly with the institution to retrieve the data.",
      externalDocs: { url: '/api/products/identity/#identitymatch' },
      operationId: 'identityMatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    accounts: [
                      {
                        account_id: 'BxBXxLj1m4HMXBm9WZZmCWVbPjX16EHwv99vp',
                        address: { is_postal_code_match: true, score: 100 },
                        balances: {
                          available: 100,
                          current: 110,
                          iso_currency_code: 'USD',
                          limit: null,
                          unofficial_currency_code: null,
                        },
                        email_address: { score: 100 },
                        legal_name: {
                          is_first_name_or_last_name_match: true,
                          is_nickname_match: true,
                          score: 90,
                        },
                        mask: '0000',
                        name: 'Plaid Checking',
                        official_name: 'Plaid Gold Standard 0% Interest Checking',
                        phone_number: { score: 100 },
                        subtype: 'checking',
                        type: 'depository',
                      },
                      {
                        account_id: '3gE5gnRzNyfXpBK5wEEKcymJ5albGVUqg77gr',
                        address: { is_postal_code_match: true, score: 100 },
                        balances: {
                          available: 200,
                          current: 210,
                          iso_currency_code: 'USD',
                          limit: null,
                          unofficial_currency_code: null,
                        },
                        email_address: null,
                        legal_name: { is_first_name_or_last_name_match: false, score: 30 },
                        mask: '1111',
                        name: 'Plaid Saving',
                        official_name: 'Plaid Silver Standard 0.1% Interest Saving',
                        phone_number: { score: 100 },
                        subtype: 'savings',
                        type: 'depository',
                      },
                    ],
                    item: {
                      available_products: ['balance', 'investments'],
                      billed_products: [
                        'assets',
                        'auth',
                        'identity',
                        'liabilities',
                        'transactions',
                      ],
                      consent_expiration_time: null,
                      error: null,
                      institution_id: 'ins_3',
                      item_id: 'eVBnVMp7zdTJLkRNr33Rs6zr7KNJqBFL9DrE6',
                      update_type: 'background',
                      webhook: 'https://www.genericwebhookurl.com/webhook',
                    },
                    request_id: '3nARps6TOYtbACO',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(IdentityMatchResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve identity match score',
      tags: ['plaid'],
    }),
    validator('json', Schema.toStandardSchemaV1(IdentityMatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
