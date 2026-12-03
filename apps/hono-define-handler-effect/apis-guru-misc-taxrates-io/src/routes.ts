import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getV1TaxCountrycodeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['api.taxrates.io'] }),
      ),
      country_code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
      filter: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
      zip: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['71642'] })),
      'product_codes[]': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['C010'] }),
      ),
      'province ': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
      date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2020-09-02'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      country_name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['<string>'] }),
      ),
      taxes: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            Country: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<string>'] }),
            ),
            Type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['<string>'] })),
            data_name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<string>'] }),
            ),
            data_value: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<string>'] }),
            ),
          }),
        ).annotate({
          jsonSchemaExamples: [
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['api.taxrates.io'] }),
      ),
      ip: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['86.139.70.49'] })),
      filter: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
      zip: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
      product_code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['C010'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        country_name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['<string>'] }),
        ),
        taxes: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              Country: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['<string>'] }),
              ),
              Type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['<string>'] }),
              ),
              data_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['<string>'] }),
              ),
              data_value: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['<string>'] }),
              ),
            }),
          ).annotate({
            jsonSchemaExamples: [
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
    ).annotate({
      jsonSchemaExamples: [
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['<string>'] })),
      filter: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
      cursor: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
      Product_code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['C012'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['<integer>'] })),
        name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['<string>'] })),
        rates: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              data_name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['<string>'] }),
              ),
              data_value: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['<string>'] }),
              ),
              product_code: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['<string>'] }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['<string>'] }),
              ),
            }),
          ).annotate({
            jsonSchemaExamples: [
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
        state: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['<string>'] })),
        zip: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['<string>'] })),
      }),
    ).annotate({
      jsonSchemaExamples: [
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
