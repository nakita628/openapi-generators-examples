import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  taxRatesByCountryCodeQuery: t.Object({
    domain: t.Optional(t.String({ example: 'api.taxrates.io' })),
    country_code: t.Optional(t.String({ example: 'US' })),
    filter: t.Optional(t.String({ example: '' })),
    zip: t.Optional(t.String({ example: '71642' })),
    'product_codes[]': t.Optional(t.String({ example: 'C010' })),
    'province ': t.Optional(t.String({ example: '' })),
    date: t.Optional(t.String({ example: '2020-09-02' })),
  }),
  taxRatesByCountryCodeResponse200: t.Object({
    country_name: t.Optional(t.String({ example: '<string>' })),
    taxes: t.Optional(
      t.Array(
        t.Object({
          Country: t.Optional(t.String({ example: '<string>' })),
          Type: t.Optional(t.String({ example: '<string>' })),
          data_name: t.Optional(t.String({ example: '<string>' })),
          data_value: t.Optional(t.String({ example: '<string>' })),
        }),
        {
          example: [
            {
              Country: '<string>',
              Type: '<string>',
              data_name: '<string>',
              data_value: '<string>',
            },
            {
              Country: '<string>',
              Type: '<string>',
              data_name: '<string>',
              data_value: '<string>',
            },
          ],
        },
      ),
    ),
  }),
  taxRatesByCountryCodeResponse500: t.Object({
    code: t.Optional(t.String({ example: '<integer>' })),
    fields: t.Optional(t.String({ example: '<string>' })),
    message: t.Optional(t.String({ example: '<string>' })),
  }),
  taxRatesByIpAddressQuery: t.Object({
    domain: t.Optional(t.String({ example: 'api.taxrates.io' })),
    ip: t.Optional(t.String({ example: '86.139.70.49' })),
    filter: t.Optional(t.String({ example: '' })),
    zip: t.Optional(t.String({ example: '' })),
    product_code: t.Optional(t.String({ example: 'C010' })),
  }),
  taxRatesByIpAddressResponse200: t.Array(
    t.Object({
      country_name: t.Optional(t.String({ example: '<string>' })),
      taxes: t.Optional(
        t.Array(
          t.Object({
            Country: t.Optional(t.String({ example: '<string>' })),
            Type: t.Optional(t.String({ example: '<string>' })),
            data_name: t.Optional(t.String({ example: '<string>' })),
            data_value: t.Optional(t.String({ example: '<string>' })),
          }),
          {
            example: [
              {
                Country: '<string>',
                Type: '<string>',
                data_name: '<string>',
                data_value: '<string>',
              },
              {
                Country: '<string>',
                Type: '<string>',
                data_name: '<string>',
                data_value: '<string>',
              },
            ],
          },
        ),
      ),
    }),
    {
      example: [
        {
          country_name: '<string>',
          taxes: [
            {
              Country: '<string>',
              Type: '<string>',
              data_name: '<string>',
              data_value: '<string>',
            },
            {
              Country: '<string>',
              Type: '<string>',
              data_name: '<string>',
              data_value: '<string>',
            },
          ],
        },
        {
          country_name: '<string>',
          taxes: [
            {
              Country: '<string>',
              Type: '<string>',
              data_name: '<string>',
              data_value: '<string>',
            },
            {
              Country: '<string>',
              Type: '<string>',
              data_name: '<string>',
              data_value: '<string>',
            },
          ],
        },
      ],
    },
  ),
  taxRatesByIpAddressResponse500: t.Object({
    code: t.Optional(t.String({ example: '<integer>' })),
    fields: t.Optional(t.String({ example: '<string>' })),
    message: t.Optional(t.String({ example: '<string>' })),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
