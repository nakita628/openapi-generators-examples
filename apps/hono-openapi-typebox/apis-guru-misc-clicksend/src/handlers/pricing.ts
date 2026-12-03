import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const pricingHandler = new Hono().get(
  '/pricing/:country?currency=:currency',
  describeRoute({
    description: '',
    operationId: 'Get Country Pricing',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  data: {
                    _currency: {
                      currency_name_long: 'Australian Dollars',
                      currency_name_short: 'AUD',
                      currency_prefix_c: 'c',
                      currency_prefix_d: '$',
                    },
                    country: 'AU',
                    email: {
                      price_rate_0: '0.0100',
                      price_rate_1: '0.0080',
                      price_rate_2: '0.0040',
                      price_rate_3: '0.0010',
                    },
                    fax: {
                      dedicated_number_monthly: '30.0000',
                      dedicated_number_setup: '40.0000',
                      price_fax: '0.2000',
                    },
                    mms: {
                      dedicated_number_monthly: '10.0000',
                      dedicated_number_setup: '20.0000',
                      price_mms: '0.4500',
                    },
                    post: {
                      direct_mail_min_quantity: 5000,
                      price_direct_mail_a5: '0.1200',
                      price_direct_mail_dl: '0.1200',
                      price_letter_black: '1.2700',
                      price_letter_colour: '1.4700',
                      price_letter_large_surcharge: '1.5000',
                      price_letter_large_surcharge_sheet: '0.0400',
                      price_letter_page_black: '0.1000',
                      price_letter_page_colour: '0.2400',
                    },
                    postcard: { price_postcard: '10.0000' },
                    sms: {
                      dedicated_number_monthly: '19.0000',
                      dedicated_number_setup: '20.0000',
                      dedicated_number_shortcode_monthly: '0.0000',
                      dedicated_number_shortcode_setup: '0.0000',
                      price_rate_0: '0.0700',
                      price_rate_1: '0.0650',
                      price_rate_2: '0.0600',
                      price_rate_3: '0.0550',
                    },
                    voice: { price_landline: '0.0530', price_mobile: '0.1730' },
                  },
                  http_code: 200,
                  response_code: 'SUCCESS',
                  response_msg: 'Price Lists.',
                },
              },
            },
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Get Country Pricing',
    tags: ['Pricing'],
  }),
  validator(
    'param',
    toStandardSchemaV1(Type.Object({ country: Type.String(), currency: Type.String() })),
  ),
  (c) => { throw new Error('Not implemented') },
)
