import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getV1TaxCountrycodeHandler = defineHandler({
  query: z.object({
    domain: z
      .string()
      .meta({ examples: ['api.taxrates.io'] })
      .exactOptional(),
    country_code: z
      .string()
      .meta({ examples: ['US'] })
      .exactOptional(),
    filter: z
      .string()
      .meta({ examples: [''] })
      .exactOptional(),
    zip: z
      .string()
      .meta({ examples: ['71642'] })
      .exactOptional(),
    'product_codes[]': z
      .string()
      .meta({ examples: ['C010'] })
      .exactOptional(),
    'province ': z
      .string()
      .meta({ examples: [''] })
      .exactOptional(),
    date: z
      .string()
      .meta({ examples: ['2020-09-02'] })
      .exactOptional(),
  }),
  response: z.object({
    country_name: z
      .string()
      .meta({ examples: ['<string>'] })
      .exactOptional(),
    taxes: z
      .array(
        z.object({
          Country: z
            .string()
            .meta({ examples: ['<string>'] })
            .exactOptional(),
          Type: z
            .string()
            .meta({ examples: ['<string>'] })
            .exactOptional(),
          data_name: z
            .string()
            .meta({ examples: ['<string>'] })
            .exactOptional(),
          data_value: z
            .string()
            .meta({ examples: ['<string>'] })
            .exactOptional(),
        }),
      )
      .meta({
        examples: [
          [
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
        ],
      })
      .exactOptional(),
  }),
})

export const getV1TaxIpHandler = defineHandler({
  query: z.object({
    domain: z
      .string()
      .meta({ examples: ['api.taxrates.io'] })
      .exactOptional(),
    ip: z
      .string()
      .meta({ examples: ['86.139.70.49'] })
      .exactOptional(),
    filter: z
      .string()
      .meta({ examples: [''] })
      .exactOptional(),
    zip: z
      .string()
      .meta({ examples: [''] })
      .exactOptional(),
    product_code: z
      .string()
      .meta({ examples: ['C010'] })
      .exactOptional(),
  }),
  response: z
    .array(
      z.object({
        country_name: z
          .string()
          .meta({ examples: ['<string>'] })
          .exactOptional(),
        taxes: z
          .array(
            z.object({
              Country: z
                .string()
                .meta({ examples: ['<string>'] })
                .exactOptional(),
              Type: z
                .string()
                .meta({ examples: ['<string>'] })
                .exactOptional(),
              data_name: z
                .string()
                .meta({ examples: ['<string>'] })
                .exactOptional(),
              data_value: z
                .string()
                .meta({ examples: ['<string>'] })
                .exactOptional(),
            }),
          )
          .meta({
            examples: [
              [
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
            ],
          })
          .exactOptional(),
      }),
    )
    .meta({
      examples: [
        [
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
      ],
    }),
})

export const getV3TaxRatesHandler = defineHandler({
  query: z.object({
    domain: z
      .string()
      .meta({ examples: ['<string>'] })
      .exactOptional(),
    filter: z
      .string()
      .meta({ examples: [''] })
      .exactOptional(),
    cursor: z
      .string()
      .meta({ examples: [''] })
      .exactOptional(),
    Product_code: z
      .string()
      .meta({ examples: ['C012'] })
      .exactOptional(),
  }),
  response: z
    .array(
      z.object({
        id: z
          .string()
          .meta({ examples: ['<integer>'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['<string>'] })
          .exactOptional(),
        rates: z
          .array(
            z.object({
              data_name: z
                .string()
                .meta({ examples: ['<string>'] })
                .exactOptional(),
              data_value: z
                .string()
                .meta({ examples: ['<string>'] })
                .exactOptional(),
              product_code: z
                .string()
                .meta({ examples: ['<string>'] })
                .exactOptional(),
              type: z
                .string()
                .meta({ examples: ['<string>'] })
                .exactOptional(),
            }),
          )
          .meta({
            examples: [
              [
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
            ],
          })
          .exactOptional(),
        state: z
          .string()
          .meta({ examples: ['<string>'] })
          .exactOptional(),
        zip: z
          .string()
          .meta({ examples: ['<string>'] })
          .exactOptional(),
      }),
    )
    .meta({
      examples: [
        [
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
      ],
    }),
})
