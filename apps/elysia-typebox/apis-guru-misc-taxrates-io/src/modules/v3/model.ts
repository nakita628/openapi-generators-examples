import { t, type UnwrapSchema } from 'elysia'

export const V3Model = {
  allTaxRatesQuery: t.Object({
    domain: t.Optional(t.String({ example: '<string>' })),
    filter: t.Optional(t.String({ example: '' })),
    cursor: t.Optional(t.String({ example: '' })),
    Product_code: t.Optional(t.String({ example: 'C012' })),
  }),
  allTaxRatesResponse200: t.Array(
    t.Object({
      id: t.Optional(t.String({ example: '<integer>' })),
      name: t.Optional(t.String({ example: '<string>' })),
      rates: t.Optional(
        t.Array(
          t.Object({
            data_name: t.Optional(t.String({ example: '<string>' })),
            data_value: t.Optional(t.String({ example: '<string>' })),
            product_code: t.Optional(t.String({ example: '<string>' })),
            type: t.Optional(t.String({ example: '<string>' })),
          }),
          {
            example: [
              {
                data_name: '<string>',
                data_value: '<string>',
                product_code: '<string>',
                type: '<string>',
              },
              {
                data_name: '<string>',
                data_value: '<string>',
                product_code: '<string>',
                type: '<string>',
              },
            ],
          },
        ),
      ),
      state: t.Optional(t.String({ example: '<string>' })),
      zip: t.Optional(t.String({ example: '<string>' })),
    }),
    {
      example: [
        {
          id: '<integer>',
          name: '<string>',
          rates: [
            {
              data_name: '<string>',
              data_value: '<string>',
              product_code: '<string>',
              type: '<string>',
            },
            {
              data_name: '<string>',
              data_value: '<string>',
              product_code: '<string>',
              type: '<string>',
            },
          ],
          state: '<string>',
          zip: '<string>',
        },
        {
          id: '<integer>',
          name: '<string>',
          rates: [
            {
              data_name: '<string>',
              data_value: '<string>',
              product_code: '<string>',
              type: '<string>',
            },
            {
              data_name: '<string>',
              data_value: '<string>',
              product_code: '<string>',
              type: '<string>',
            },
          ],
          state: '<string>',
          zip: '<string>',
        },
      ],
    },
  ),
  allTaxRatesResponse500: t.Object({
    code: t.Optional(t.String({ example: '<integer>' })),
    fields: t.Optional(t.String({ example: '<string>' })),
    message: t.Optional(t.String({ example: '<string>' })),
  }),
} as const

export type V3Model = { [k in keyof typeof V3Model]: UnwrapSchema<(typeof V3Model)[k]> }
