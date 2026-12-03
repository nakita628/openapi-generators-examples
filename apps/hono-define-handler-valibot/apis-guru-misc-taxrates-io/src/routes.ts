import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getV1TaxCountrycodeHandler = defineHandler({
  query: v.partial(
    v.object({
      domain: v.pipe(v.string(), v.metadata({ examples: ['api.taxrates.io'] })),
      country_code: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
      filter: v.pipe(v.string(), v.metadata({ examples: [''] })),
      zip: v.pipe(v.string(), v.metadata({ examples: ['71642'] })),
      'product_codes[]': v.pipe(v.string(), v.metadata({ examples: ['C010'] })),
      'province ': v.pipe(v.string(), v.metadata({ examples: [''] })),
      date: v.pipe(v.string(), v.metadata({ examples: ['2020-09-02'] })),
    }),
  ),
  response: v.partial(
    v.object({
      country_name: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
      taxes: v.pipe(
        v.array(
          v.partial(
            v.object({
              Country: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
              Type: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
              data_name: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
              data_value: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
            }),
          ),
        ),
        v.metadata({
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
        }),
      ),
    }),
  ),
})

export const getV1TaxIpHandler = defineHandler({
  query: v.partial(
    v.object({
      domain: v.pipe(v.string(), v.metadata({ examples: ['api.taxrates.io'] })),
      ip: v.pipe(v.string(), v.metadata({ examples: ['86.139.70.49'] })),
      filter: v.pipe(v.string(), v.metadata({ examples: [''] })),
      zip: v.pipe(v.string(), v.metadata({ examples: [''] })),
      product_code: v.pipe(v.string(), v.metadata({ examples: ['C010'] })),
    }),
  ),
  response: v.pipe(
    v.array(
      v.partial(
        v.object({
          country_name: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
          taxes: v.pipe(
            v.array(
              v.partial(
                v.object({
                  Country: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
                  Type: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
                  data_name: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
                  data_value: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
                }),
              ),
            ),
            v.metadata({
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
            }),
          ),
        }),
      ),
    ),
    v.metadata({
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
  ),
})

export const getV3TaxRatesHandler = defineHandler({
  query: v.partial(
    v.object({
      domain: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
      filter: v.pipe(v.string(), v.metadata({ examples: [''] })),
      cursor: v.pipe(v.string(), v.metadata({ examples: [''] })),
      Product_code: v.pipe(v.string(), v.metadata({ examples: ['C012'] })),
    }),
  ),
  response: v.pipe(
    v.array(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.metadata({ examples: ['<integer>'] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
          rates: v.pipe(
            v.array(
              v.partial(
                v.object({
                  data_name: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
                  data_value: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
                  product_code: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
                  type: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
                }),
              ),
            ),
            v.metadata({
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
            }),
          ),
          state: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
          zip: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
        }),
      ),
    ),
    v.metadata({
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
  ),
})
