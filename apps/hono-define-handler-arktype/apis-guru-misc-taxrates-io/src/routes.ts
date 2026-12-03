import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getV1TaxCountrycodeHandler = defineHandler({
  query: {
    '~standard': type({
      'domain?': 'string',
      'country_code?': 'string',
      'filter?': 'string',
      'zip?': 'string',
      'product_codes[]?': 'string',
      'province ?': 'string',
      'date?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'country_name?': 'string',
      'taxes?': type(
        type({
          'Country?': 'string',
          'Type?': 'string',
          'data_name?': 'string',
          'data_value?': 'string',
        }),
      ).array(),
    })['~standard'],
  },
})

export const getV1TaxIpHandler = defineHandler({
  query: {
    '~standard': type({
      'domain?': 'string',
      'ip?': 'string',
      'filter?': 'string',
      'zip?': 'string',
      'product_code?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'country_name?': 'string',
        'taxes?': type(
          type({
            'Country?': 'string',
            'Type?': 'string',
            'data_name?': 'string',
            'data_value?': 'string',
          }),
        ).array(),
      }),
    ).array()['~standard'],
  },
})

export const getV3TaxRatesHandler = defineHandler({
  query: {
    '~standard': type({
      'domain?': 'string',
      'filter?': 'string',
      'cursor?': 'string',
      'Product_code?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'id?': 'string',
        'name?': 'string',
        'rates?': type(
          type({
            'data_name?': 'string',
            'data_value?': 'string',
            'product_code?': 'string',
            'type?': 'string',
          }),
        ).array(),
        'state?': 'string',
        'zip?': 'string',
      }),
    ).array()['~standard'],
  },
})
