import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
    Schema.toStandardSchemaV1(Schema.Struct({ country: Schema.String, currency: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
