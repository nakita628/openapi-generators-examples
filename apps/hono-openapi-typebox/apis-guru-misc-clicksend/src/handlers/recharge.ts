import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const rechargeHandler = new Hono()
  .get(
    '/recharge/credit-card',
    describeRoute({
      description: '',
      operationId: 'Get Credit Card info',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      display_number: 'XXXX-XXXX-XXXX-0000',
                      expiry_month: 5,
                      expiry_year: 2016,
                      name: 'Roland Robot',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Customer payment info.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get Credit Card info',
      tags: ['Account Recharge'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recharge/credit-card',
    describeRoute({
      description: '',
      operationId: 'Update Credit Card info',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: { token: 'cus_6Z3mHM9QvQQoJ28WsIWuLA' },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your payment info has been updated.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Update Credit Card info',
      tags: ['Account Recharge'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            bank_name: Type.String({
              description: "Your bank's name that issued the credit card.",
            }),
            cvc: Type.Number({ description: 'Your CVC digits.' }),
            expiry_month: Type.Number({ description: 'Your credit card expiry month.' }),
            expiry_year: Type.Optional(
              Type.Number({ description: 'Your credit card expiry year.' }),
            ),
            name: Type.String({ description: 'Your name.' }),
            number: Type.Optional(Type.Number({ description: 'Your credit card no.' })),
          },
          {
            examples: [
              {
                bank_name: 'Robotic Banking',
                cvc: '123',
                expiry_month: '05',
                expiry_year: '2016',
                name: 'Roland Robot',
                number: '5520000000000000',
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recharge/packages?country=:country',
    describeRoute({
      description: '',
      operationId: 'List of Packages',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      currency: {
                        currency_name_long: 'Australian Dollars',
                        currency_name_short: 'AUD',
                        currency_prefix_c: 'c',
                        currency_prefix_d: '$',
                      },
                      packages: [
                        {
                          email_price: 0.033,
                          email_quantity: 606,
                          fax_price: 0.198,
                          fax_quantity: 101,
                          package_id: 1,
                          package_price: '20.00',
                          post_direct_mail_a5_price: 0.66,
                          post_direct_mail_dl_price: 0.44,
                          post_direct_mail_min_quantity: 5000,
                          post_letter_black_price: 1.397,
                          post_letter_black_quantity: 13,
                          post_letter_colour_price: 1.617,
                          post_letter_colour_quantity: 10,
                          post_page_black_price: 0.11,
                          post_page_colour_price: 0.264,
                          postcard_price: 11,
                          postcard_quantity: 1,
                          sms_price: 0.099,
                          sms_quantity: 202,
                          voice_landline_price: 0.0583,
                          voice_landline_quantity: 343,
                          voice_mobile_price: 0.099,
                          voice_mobile_quantity: 202,
                        },
                        {
                          email_price: 0.033,
                          email_quantity: 1515,
                          fax_price: 0.198,
                          fax_quantity: 252,
                          package_id: 2,
                          package_price: '50.00',
                          post_direct_mail_a5_price: 0.66,
                          post_direct_mail_dl_price: 0.44,
                          post_direct_mail_min_quantity: 5000,
                          post_letter_black_price: 1.397,
                          post_letter_black_quantity: 33,
                          post_letter_colour_price: 1.617,
                          post_letter_colour_quantity: 26,
                          post_page_black_price: 0.11,
                          post_page_colour_price: 0.264,
                          postcard_price: 11,
                          postcard_quantity: 4,
                          sms_price: 0.099,
                          sms_quantity: 505,
                          voice_landline_price: 0.0583,
                          voice_landline_quantity: 857,
                          voice_mobile_price: 0.099,
                          voice_mobile_quantity: 505,
                        },
                        {
                          email_price: 0.033,
                          email_quantity: 3030,
                          fax_price: 0.198,
                          fax_quantity: 505,
                          package_id: 3,
                          package_price: '100.00',
                          post_direct_mail_a5_price: 0.66,
                          post_direct_mail_dl_price: 0.44,
                          post_direct_mail_min_quantity: 5000,
                          post_letter_black_price: 1.397,
                          post_letter_black_quantity: 66,
                          post_letter_colour_price: 1.617,
                          post_letter_colour_quantity: 53,
                          post_page_black_price: 0.11,
                          post_page_colour_price: 0.264,
                          postcard_price: 11,
                          postcard_quantity: 9,
                          sms_price: 0.099,
                          sms_quantity: 1010,
                          voice_landline_price: 0.0583,
                          voice_landline_quantity: 1715,
                          voice_mobile_price: 0.099,
                          voice_mobile_quantity: 1010,
                        },
                        {
                          email_price: 0.011,
                          email_quantity: 18181,
                          fax_price: 0.198,
                          fax_quantity: 1010,
                          package_id: 4,
                          package_price: '200.00',
                          post_direct_mail_a5_price: 0.66,
                          post_direct_mail_dl_price: 0.44,
                          post_direct_mail_min_quantity: 5000,
                          post_letter_black_price: 1.397,
                          post_letter_black_quantity: 132,
                          post_letter_colour_price: 1.617,
                          post_letter_colour_quantity: 106,
                          post_page_black_price: 0.11,
                          post_page_colour_price: 0.264,
                          postcard_price: 11,
                          postcard_quantity: 18,
                          sms_price: 0.088,
                          sms_quantity: 2272,
                          voice_landline_price: 0.0583,
                          voice_landline_quantity: 3430,
                          voice_mobile_price: 0.099,
                          voice_mobile_quantity: 2020,
                        },
                        {
                          email_price: 0.011,
                          email_quantity: 45454,
                          fax_price: 0.198,
                          fax_quantity: 2525,
                          package_id: 5,
                          package_price: '500.00',
                          post_direct_mail_a5_price: 0.66,
                          post_direct_mail_dl_price: 0.44,
                          post_direct_mail_min_quantity: 5000,
                          post_letter_black_price: 1.397,
                          post_letter_black_quantity: 331,
                          post_letter_colour_price: 1.617,
                          post_letter_colour_quantity: 265,
                          post_page_black_price: 0.11,
                          post_page_colour_price: 0.264,
                          postcard_price: 11,
                          postcard_quantity: 45,
                          sms_price: 0.088,
                          sms_quantity: 5681,
                          voice_landline_price: 0.0583,
                          voice_landline_quantity: 8576,
                          voice_mobile_price: 0.099,
                          voice_mobile_quantity: 5050,
                        },
                        {
                          email_price: 0.0055,
                          email_quantity: 181818,
                          fax_price: 0.198,
                          fax_quantity: 5050,
                          package_id: 6,
                          package_price: '1000.00',
                          post_direct_mail_a5_price: 0.66,
                          post_direct_mail_dl_price: 0.44,
                          post_direct_mail_min_quantity: 5000,
                          post_letter_black_price: 1.397,
                          post_letter_black_quantity: 663,
                          post_letter_colour_price: 1.617,
                          post_letter_colour_quantity: 531,
                          post_page_black_price: 0.11,
                          post_page_colour_price: 0.264,
                          postcard_price: 11,
                          postcard_quantity: 90,
                          sms_price: 0.077,
                          sms_quantity: 12987,
                          voice_landline_price: 0.0583,
                          voice_landline_quantity: 17152,
                          voice_mobile_price: 0.099,
                          voice_mobile_quantity: 10101,
                        },
                        {
                          email_price: 0.0055,
                          email_quantity: 272727,
                          fax_price: 0.198,
                          fax_quantity: 7575,
                          package_id: 7,
                          package_price: '1500.00',
                          post_direct_mail_a5_price: 0.66,
                          post_direct_mail_dl_price: 0.44,
                          post_direct_mail_min_quantity: 5000,
                          post_letter_black_price: 1.397,
                          post_letter_black_quantity: 995,
                          post_letter_colour_price: 1.617,
                          post_letter_colour_quantity: 797,
                          post_page_black_price: 0.11,
                          post_page_colour_price: 0.264,
                          postcard_price: 11,
                          postcard_quantity: 136,
                          sms_price: 0.077,
                          sms_quantity: 19480,
                          voice_landline_price: 0.0583,
                          voice_landline_quantity: 25728,
                          voice_mobile_price: 0.099,
                          voice_mobile_quantity: 15151,
                        },
                        {
                          email_price: 0.0055,
                          email_quantity: 363636,
                          fax_price: 0.198,
                          fax_quantity: 10101,
                          package_id: 8,
                          package_price: '2000.00',
                          post_direct_mail_a5_price: 0.66,
                          post_direct_mail_dl_price: 0.44,
                          post_direct_mail_min_quantity: 5000,
                          post_letter_black_price: 1.397,
                          post_letter_black_quantity: 1327,
                          post_letter_colour_price: 1.617,
                          post_letter_colour_quantity: 1063,
                          post_page_black_price: 0.11,
                          post_page_colour_price: 0.264,
                          postcard_price: 11,
                          postcard_quantity: 181,
                          sms_price: 0.077,
                          sms_quantity: 25974,
                          voice_landline_price: 0.0583,
                          voice_landline_quantity: 34305,
                          voice_mobile_price: 0.099,
                          voice_mobile_quantity: 20202,
                        },
                        {
                          email_price: 0.0055,
                          email_quantity: 545454,
                          fax_price: 0.198,
                          fax_quantity: 15151,
                          package_id: 9,
                          package_price: '3000.00',
                          post_direct_mail_a5_price: 0.66,
                          post_direct_mail_dl_price: 0.44,
                          post_direct_mail_min_quantity: 5000,
                          post_letter_black_price: 1.397,
                          post_letter_black_quantity: 1990,
                          post_letter_colour_price: 1.617,
                          post_letter_colour_quantity: 1594,
                          post_page_black_price: 0.11,
                          post_page_colour_price: 0.264,
                          postcard_price: 11,
                          postcard_quantity: 272,
                          sms_price: 0.077,
                          sms_quantity: 38961,
                          voice_landline_price: 0.0583,
                          voice_landline_quantity: 51457,
                          voice_mobile_price: 0.099,
                          voice_mobile_quantity: 30303,
                        },
                        {
                          email_price: 0.0044,
                          email_quantity: 1250000,
                          fax_price: 0.198,
                          fax_quantity: 27777,
                          package_id: 10,
                          package_price: '5500.00',
                          post_direct_mail_a5_price: 0.66,
                          post_direct_mail_dl_price: 0.44,
                          post_direct_mail_min_quantity: 5000,
                          post_letter_black_price: 1.397,
                          post_letter_black_quantity: 3649,
                          post_letter_colour_price: 1.617,
                          post_letter_colour_quantity: 2923,
                          post_page_black_price: 0.11,
                          post_page_colour_price: 0.264,
                          postcard_price: 11,
                          postcard_quantity: 500,
                          sms_price: 0.066,
                          sms_quantity: 83333,
                          voice_landline_price: 0.0583,
                          voice_landline_quantity: 94339,
                          voice_mobile_price: 0.099,
                          voice_mobile_quantity: 55555,
                        },
                      ],
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'List of Packages.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List of Packages',
      tags: ['Account Recharge'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ country: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recharge/purchase/:package_id',
    describeRoute({
      description: '',
      operationId: 'Purchase a Package',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      amount: '50.00',
                      amount_aud: '61.86',
                      currency: 'USD',
                      date: 1442216451,
                      user_id: 1,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Successfully purchased a package #1',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Purchase a Package',
      tags: ['Account Recharge'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          package_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recharge/transactions',
    describeRoute({
      description: '',
      operationId: 'Get Transactions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      current_page: 1,
                      data: [
                        {
                          amount: '20.00',
                          currency: 'AUD',
                          date: 1443420196,
                          invoice_number: 'cb726c65-1c65-47fa-aea2-3ded9ed57557',
                        },
                        {
                          amount: '20.00',
                          currency: 'AUD',
                          date: 1443420094,
                          invoice_number: '13d35606-5f10-4d31-9de4-065b025aa5b8',
                        },
                        {
                          amount: '20.00',
                          currency: 'AUD',
                          date: 1443418982,
                          invoice_number: '4e9fc8af-f514-45b1-86c2-fc85630bb14d',
                        },
                        {
                          amount: '20.00',
                          currency: 'AUD',
                          date: 1443403590,
                          invoice_number: '65c0bfe0-168c-4b46-9dbd-6120a18b5efa',
                        },
                        {
                          amount: '20.00',
                          currency: 'AUD',
                          date: 1443149774,
                          invoice_number: '902e78dc-9a70-417b-8426-6967f0efc6eb',
                        },
                        {
                          amount: '20.00',
                          currency: 'AUD',
                          date: 1443148806,
                          invoice_number: '21571831-ae8f-4605-ac3e-3efe424a2a39',
                        },
                        {
                          amount: '20.00',
                          currency: 'AUD',
                          date: 1443147864,
                          invoice_number: 'b978f05b-3de0-4d17-9796-a852eb82d820',
                        },
                        {
                          amount: '20.00',
                          currency: 'AUD',
                          date: 1443146363,
                          invoice_number: '180999f7-1928-4137-a7c3-754420fc1235',
                        },
                        {
                          amount: '20.00',
                          currency: 'AUD',
                          date: 1442907133,
                          invoice_number: '3d527e8f-03e1-460b-9f7d-5fce9fc2997e',
                        },
                        {
                          amount: '20.00',
                          currency: 'AUD',
                          date: 1442902821,
                          invoice_number: 'cdee6647-7b82-49b5-b26e-033eadb2a485',
                        },
                        {
                          amount: '20.00',
                          currency: 'AUD',
                          date: 1442902477,
                          invoice_number: '0b6c4073-e214-439d-9821-8f0b69ea61f8',
                        },
                        {
                          amount: '20.00',
                          currency: 'AUD',
                          date: 1442902394,
                          invoice_number: 'e9d48b44-fad1-4d47-94bb-5d11d88f01f4',
                        },
                        {
                          amount: '20.00',
                          currency: 'AUD',
                          date: 1442902192,
                          invoice_number: '1ea56734-a540-4ab6-8b10-fc364065c046',
                        },
                        {
                          amount: '20.00',
                          currency: 'AUD',
                          date: 1442896724,
                          invoice_number: 'b5031e92-0ca3-47a1-9f66-b14a7eaac9b1',
                        },
                        {
                          amount: '50.00',
                          currency: 'USD',
                          date: 1442216451,
                          invoice_number: 'aeb4bff3-ea08-40ba-9f84-3ff000aa9283',
                        },
                      ],
                      from: 1,
                      last_page: 2,
                      next_page_url: 'https://rest.clicksend.com/v3/recharge/transactions/?page=2',
                      per_page: 15,
                      prev_page_url: null,
                      to: 15,
                      total: 16,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here are your transactions.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get Transactions',
      tags: ['Account Recharge'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recharge/transactions/:transaction_id',
    describeRoute({
      description: '',
      operationId: 'Get a specific transaction',
      responses: {
        '200': {
          content: { 'application/pdf': { examples: { response: { value: '{\n}\n' } } } },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get a specific transaction',
      tags: ['Account Recharge'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ transaction_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
