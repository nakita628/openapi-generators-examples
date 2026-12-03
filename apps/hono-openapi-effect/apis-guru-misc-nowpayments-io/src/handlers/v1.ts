import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const v1Handler = new Hono()
  .get(
    '/v1/estimate',
    describeRoute({
      description:
        'This is a method for calculating the approximate price in cryptocurrency for a given value in Fiat currency. You will need to provide the initial cost in the Fiat currency (amount, currency_from) and the necessary cryptocurrency (currency_to)\nCurrently following fiat currencies are available: usd, eur, nzd, brl, gbp.',
      operationId: 'getEstimatedPrice',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '200': {
                  value: {
                    amount_from: 3999.5,
                    currency_from: 'usd',
                    currency_to: 'btc',
                    estimated_amount: 0.17061637,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    amount_from: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [3999.5] }),
                    ),
                    currency_from: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['usd'] }),
                    ),
                    currency_to: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['btc'] }),
                    ),
                    estimated_amount: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [0.17061637] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '200',
          headers: {
            'CF-Cache-Status': { schema: { example: 'DYNAMIC', type: 'string' } },
            'CF-RAY': { schema: { example: '605abb081ca11669-ARN', type: 'string' } },
            Connection: { schema: { example: 'keep-alive', type: 'string' } },
            'Content-Encoding': { schema: { example: 'br', type: 'string' } },
            Date: { schema: { example: 'Tue, 22 Dec 2020 15:03:37 GMT', type: 'string' } },
            'Expect-CT': {
              schema: {
                example:
                  'max-age=604800, report-uri="https://report-uri.cloudflare.com/cdn-cgi/beacon/expect-ct"',
                type: 'string',
              },
            },
            NEL: { schema: { example: '{"report_to":"cf-nel","max_age":604800}', type: 'string' } },
            'Report-To': {
              schema: {
                example:
                  '{"endpoints":[{"url":"https:\\/\\/a.nel.cloudflare.com\\/report?s=Be6PnrVenND3qBzQJTWszI2slyEd9pXNhEyFMkukSYUC1m3om7zFPg%2BQq%2F6xT2ridpvoQiRE5q8CWGblOvjJ7%2Bup%2B3ZwGuN7TNvHk04WYiWIlRk%3D"}],"group":"cf-nel","max_age":604800}',
                type: 'string',
              },
            },
            Server: { schema: { example: 'cloudflare', type: 'string' } },
            'Strict-Transport-Security': {
              schema: { example: 'max-age=15768000', type: 'string' },
            },
            'Transfer-Encoding': { schema: { example: 'chunked', type: 'string' } },
            Vary: { schema: { example: 'Origin', type: 'string' } },
            'X-Content-Type-Options': { schema: { example: 'nosniff', type: 'string' } },
            'X-DNS-Prefetch-Control': { schema: { example: 'off', type: 'string' } },
            'X-Download-Options': { schema: { example: 'noopen', type: 'string' } },
            'X-Frame-Options': { schema: { example: 'SAMEORIGIN', type: 'string' } },
            'X-XSS-Protection': { schema: { example: '1; mode=block', type: 'string' } },
            'cf-request-id': {
              schema: { example: '072c9339110000166928295000000001', type: 'string' },
            },
          },
        },
      },
      summary: 'Get estimated price',
      tags: ['Payments API'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          amount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3999.5000'] })),
          currency_from: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['usd'] }),
          ),
          currency_to: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['btc'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{your_api_key}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/min-amount',
    describeRoute({
      description:
        'Get the minimum payment amount for a specific pair.\n\nYou can provide both currencies in the pair or just currency\\_from, and we will calculate the minimum payment amount for currency\\_from and currency which you have specified as the outcome in the Store Settings.\n\nYou can also specify one of the fiat currencies in the currency\\_from. In this case, the minimum payment will be calculated in this fiat currency.\n\nYou can also add field fiat\\_equivalent (optional field) to get the fiat equivalent of the minimum amount.\n\nIn the case of several outcome wallets we will calculate the minimum amount in the same way we route your payment to a specific wallet.',
      operationId: 'getTheMinimumPaymentAmount',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '200': {
                  value: {
                    currency_from: 'eth',
                    currency_to: 'trx',
                    fiat_equivalent: 35.40626584,
                    min_amount: 0.0078999,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    currency_from: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['eth'] }),
                    ),
                    currency_to: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['trx'] }),
                    ),
                    fiat_equivalent: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [35.40626584] }),
                    ),
                    min_amount: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [0.0078999] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '200',
          headers: {
            'CF-Cache-Status': { schema: { example: 'DYNAMIC', type: 'string' } },
            'CF-RAY': { schema: { example: '605abd48af901669-ARN', type: 'string' } },
            Connection: { schema: { example: 'keep-alive', type: 'string' } },
            'Content-Encoding': { schema: { example: 'br', type: 'string' } },
            Date: { schema: { example: 'Tue, 22 Dec 2020 15:05:09 GMT', type: 'string' } },
            'Expect-CT': {
              schema: {
                example:
                  'max-age=604800, report-uri="https://report-uri.cloudflare.com/cdn-cgi/beacon/expect-ct"',
                type: 'string',
              },
            },
            NEL: { schema: { example: '{"report_to":"cf-nel","max_age":604800}', type: 'string' } },
            'Report-To': {
              schema: {
                example:
                  '{"endpoints":[{"url":"https:\\/\\/a.nel.cloudflare.com\\/report?s=JE3EB5TyT0ppi%2B%2FTPlGcGUDcr2ry9EL%2BhHtpB8%2BYtZMjD087RoOl6UD9284JzS7VANH4ZivF8A7jHMl42n8GLxJL1u7fyKvugNSiViphSjgmGKc%3D"}],"group":"cf-nel","max_age":604800}',
                type: 'string',
              },
            },
            Server: { schema: { example: 'cloudflare', type: 'string' } },
            'Strict-Transport-Security': {
              schema: { example: 'max-age=15768000', type: 'string' },
            },
            'Transfer-Encoding': { schema: { example: 'chunked', type: 'string' } },
            Vary: { schema: { example: 'Origin', type: 'string' } },
            'X-Content-Type-Options': { schema: { example: 'nosniff', type: 'string' } },
            'X-DNS-Prefetch-Control': { schema: { example: 'off', type: 'string' } },
            'X-Download-Options': { schema: { example: 'noopen', type: 'string' } },
            'X-Frame-Options': { schema: { example: 'SAMEORIGIN', type: 'string' } },
            'X-XSS-Protection': { schema: { example: '1; mode=block', type: 'string' } },
            'cf-request-id': {
              schema: { example: '072c94a16a0000166954256000000001', type: 'string' },
            },
          },
        },
      },
      summary: 'Get the minimum payment amount',
      tags: ['Payments API'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency_from: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['eth'] }),
          ),
          currency_to: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['trx'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{your_api_key}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment/',
    describeRoute({
      description:
        'Returns the entire list of all transactions, created with certain API key.\nThe list of optional parameters:\n- limit - number of records in one page. (possible values: from 1 to 500)\n- page - the page number you want to get (possible values: from 0 to **page count - 1**)\n- sortBy - sort the received list by a paramenter. Set to **created_at** by default (possible values: payment_id, payment_status, pay_address, price_amount, price_currency, pay_amount, actually_paid, pay_currency, order_id, order_description, purchase_id, outcome_amount, outcome_currency)\n- orderBy - display the list in ascending or descending order. Set to **asc** by default (possible values: asc, desc)\n- dateFrom - select the displayed period start date (date format: YYYY-MM-DD or yy-MM-ddTHH:mm:ss.SSSZ).\n- dateTo - select the displayed period end date (date format: YYYY-MM-DD or yy-MM-ddTHH:mm:ss.SSSZ).',
      operationId: 'getListOfPayments',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '200': {
                  value: {
                    data: [
                      {
                        actually_paid: 180,
                        order_description: 'Apple Macbook Pro 2019 x 1',
                        order_id: 'RGDBP-21314',
                        outcome_amount: 178.9005,
                        outcome_currency: 'trx',
                        pay_address: 'TNDFkiSmBQorNFacb3735q8MnT29sn8BLn',
                        pay_amount: 165.652609,
                        pay_currency: 'trx',
                        payment_id: 5524759814,
                        payment_status: 'finished',
                        price_amount: 5,
                        price_currency: 'usd',
                        purchase_id: '4944856743',
                      },
                      {
                        actually_paid: 0,
                        order_description: 'Apple Macbook Pro 2019 x 1',
                        order_id: 'RGDBP-21314',
                        outcome_amount: 164.6248468,
                        outcome_currency: 'trx',
                        pay_address: 'TVKHbLc47BnMbdE7QN4X5Q1FtyZLGGiTo8',
                        pay_amount: 165.652609,
                        pay_currency: 'trx',
                        payment_id: 5867063509,
                        payment_status: 'expired',
                        price_amount: 5,
                        price_currency: 'usd',
                        purchase_id: '5057851130',
                      },
                      {
                        actually_paid: 0,
                        order_description: 'Apple Macbook Pro 2019 x 1',
                        order_id: 'RGDBP-21314',
                        outcome_amount: 0.1687052,
                        outcome_currency: 'btc',
                        pay_address: '3EZ2uTdVDAMFXTfc6uLDDKR6o8qKBZXVkj',
                        pay_amount: 0.17070286,
                        pay_currency: 'btc',
                        payment_id: 5745459419,
                        payment_status: 'waiting',
                        price_amount: 3999.5,
                        price_currency: 'usd',
                        purchase_id: '5837122679',
                      },
                      {
                        actually_paid: 0,
                        order_description: 'Apple Macbook Pro 2019 x 1',
                        order_id: 'RGDBP-21314',
                        outcome_amount: 0.8019402,
                        outcome_currency: 'btc',
                        pay_address: '394UZCUdx3NN8VDsCZW8c6AzP7cXEXA8Xq',
                        pay_amount: 0.8102725,
                        pay_currency: 'btc',
                        payment_id: 4650948408,
                        payment_status: 'waiting',
                        price_amount: 3999.5,
                        price_currency: 'usd',
                        purchase_id: '5094859409',
                      },
                      {
                        actually_paid: 0,
                        order_description: 'Apple Macbook Pro 2019 x 1',
                        order_id: 'RGDBP-21314',
                        outcome_amount: 988.9016296,
                        outcome_currency: 'bcd',
                        pay_address: '3EWJaZBaRWbPjSBTpgFcvxpnXLJzFDCHqW',
                        pay_amount: 993.87178656,
                        pay_currency: 'bcd',
                        payment_id: 5605634688,
                        payment_status: 'expired',
                        price_amount: 500,
                        price_currency: 'usd',
                        purchase_id: '5817305007',
                      },
                      {
                        actually_paid: 0,
                        order_description: 'Apple Macbook Pro 2019 x 1',
                        order_id: 'RGDBP-21314',
                        outcome_amount: 1.8451261,
                        outcome_currency: 'bch',
                        pay_address: 'qzkshdh94vhdcyuejjf8ltcy2cl246hw0c68t36z69',
                        pay_amount: 1.85459941,
                        pay_currency: 'bch',
                        payment_id: 5241856814,
                        payment_status: 'expired',
                        price_amount: 500,
                        price_currency: 'usd',
                        purchase_id: '5941190675',
                      },
                      {
                        actually_paid: 0,
                        order_description: 'Apple Macbook Pro 2019 x 1',
                        order_id: 'RGDBP-21314',
                        outcome_amount: 56.151958,
                        outcome_currency: 'btg',
                        pay_address: 'AYyecr8WKVpj2PNonjyUpn9sCHFyFMLdN1',
                        pay_amount: 56.4344495,
                        pay_currency: 'btg',
                        payment_id: 5751462089,
                        payment_status: 'expired',
                        price_amount: 500,
                        price_currency: 'usd',
                        purchase_id: '6229667127',
                      },
                      {
                        actually_paid: 0,
                        order_description: 'Apple Macbook Pro 2019 x 1',
                        order_id: 'RGDBP-21314',
                        outcome_amount: 489.9433465,
                        outcome_currency: 'dai',
                        pay_address: '0x6C3E920D0fdAF45c75b6c00f25Aa6a58429d4efB',
                        pay_amount: 496.84604252,
                        pay_currency: 'dai',
                        payment_id: 6100223670,
                        payment_status: 'expired',
                        price_amount: 500,
                        price_currency: 'usd',
                        purchase_id: '5376931412',
                      },
                      {
                        actually_paid: 0,
                        order_description: 'Apple Macbook Pro 2019 x 1',
                        order_id: 'RGDBP-21314',
                        outcome_amount: 0.025819,
                        outcome_currency: 'btc',
                        pay_address: '3C85TUuBKEkoZZsTawiJhYZtVVLgE4GWqj',
                        pay_amount: 0.02596608,
                        pay_currency: 'btc',
                        payment_id: 4460859238,
                        payment_status: 'expired',
                        price_amount: 500,
                        price_currency: 'usd',
                        purchase_id: '5652098489',
                      },
                      {
                        actually_paid: 0,
                        order_description: 'Apple Macbook Pro 2019 x 1',
                        order_id: 'RGDBP-21314',
                        outcome_amount: 153789.0997188,
                        outcome_currency: 'doge',
                        pay_address: 'DLmK6vLURgHoWVZrQztthSqV71CBePG5k5',
                        pay_amount: 154569.92936569,
                        pay_currency: 'doge',
                        payment_id: 4948632928,
                        payment_status: 'expired',
                        price_amount: 500,
                        price_currency: 'usd',
                        purchase_id: '4811984625',
                      },
                    ],
                    limit: 10,
                    page: 0,
                    pagesCount: 6,
                    total: 59,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          actually_paid: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [180] }),
                          ),
                          order_description: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['Apple Macbook Pro 2019 x 1'],
                            }),
                          ),
                          order_id: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['RGDBP-21314'] }),
                          ),
                          outcome_amount: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [178.9005] }),
                          ),
                          outcome_currency: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['trx'] }),
                          ),
                          pay_address: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['TNDFkiSmBQorNFacb3735q8MnT29sn8BLn'],
                            }),
                          ),
                          pay_amount: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [165.652609] }),
                          ),
                          pay_currency: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['trx'] }),
                          ),
                          payment_id: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [5524759814] }),
                          ),
                          payment_status: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['finished'] }),
                          ),
                          price_amount: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [5] }),
                          ),
                          price_currency: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['usd'] }),
                          ),
                          purchase_id: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['4944856743'] }),
                          ),
                        }),
                      ).annotate({
                        jsonSchemaExamples: [
                          [
                            {
                              actually_paid: 180,
                              order_description: 'Apple Macbook Pro 2019 x 1',
                              order_id: 'RGDBP-21314',
                              outcome_amount: 178.9005,
                              outcome_currency: 'trx',
                              pay_address: 'TNDFkiSmBQorNFacb3735q8MnT29sn8BLn',
                              pay_amount: 165.652609,
                              pay_currency: 'trx',
                              payment_id: 5524759814,
                              payment_status: 'finished',
                              price_amount: 5,
                              price_currency: 'usd',
                              purchase_id: '4944856743',
                            },
                            {
                              actually_paid: 0,
                              order_description: 'Apple Macbook Pro 2019 x 1',
                              order_id: 'RGDBP-21314',
                              outcome_amount: 164.6248468,
                              outcome_currency: 'trx',
                              pay_address: 'TVKHbLc47BnMbdE7QN4X5Q1FtyZLGGiTo8',
                              pay_amount: 165.652609,
                              pay_currency: 'trx',
                              payment_id: 5867063509,
                              payment_status: 'expired',
                              price_amount: 5,
                              price_currency: 'usd',
                              purchase_id: '5057851130',
                            },
                            {
                              actually_paid: 0,
                              order_description: 'Apple Macbook Pro 2019 x 1',
                              order_id: 'RGDBP-21314',
                              outcome_amount: 0.1687052,
                              outcome_currency: 'btc',
                              pay_address: '3EZ2uTdVDAMFXTfc6uLDDKR6o8qKBZXVkj',
                              pay_amount: 0.17070286,
                              pay_currency: 'btc',
                              payment_id: 5745459419,
                              payment_status: 'waiting',
                              price_amount: 3999.5,
                              price_currency: 'usd',
                              purchase_id: '5837122679',
                            },
                            {
                              actually_paid: 0,
                              order_description: 'Apple Macbook Pro 2019 x 1',
                              order_id: 'RGDBP-21314',
                              outcome_amount: 0.8019402,
                              outcome_currency: 'btc',
                              pay_address: '394UZCUdx3NN8VDsCZW8c6AzP7cXEXA8Xq',
                              pay_amount: 0.8102725,
                              pay_currency: 'btc',
                              payment_id: 4650948408,
                              payment_status: 'waiting',
                              price_amount: 3999.5,
                              price_currency: 'usd',
                              purchase_id: '5094859409',
                            },
                            {
                              actually_paid: 0,
                              order_description: 'Apple Macbook Pro 2019 x 1',
                              order_id: 'RGDBP-21314',
                              outcome_amount: 988.9016296,
                              outcome_currency: 'bcd',
                              pay_address: '3EWJaZBaRWbPjSBTpgFcvxpnXLJzFDCHqW',
                              pay_amount: 993.87178656,
                              pay_currency: 'bcd',
                              payment_id: 5605634688,
                              payment_status: 'expired',
                              price_amount: 500,
                              price_currency: 'usd',
                              purchase_id: '5817305007',
                            },
                            {
                              actually_paid: 0,
                              order_description: 'Apple Macbook Pro 2019 x 1',
                              order_id: 'RGDBP-21314',
                              outcome_amount: 1.8451261,
                              outcome_currency: 'bch',
                              pay_address: 'qzkshdh94vhdcyuejjf8ltcy2cl246hw0c68t36z69',
                              pay_amount: 1.85459941,
                              pay_currency: 'bch',
                              payment_id: 5241856814,
                              payment_status: 'expired',
                              price_amount: 500,
                              price_currency: 'usd',
                              purchase_id: '5941190675',
                            },
                            {
                              actually_paid: 0,
                              order_description: 'Apple Macbook Pro 2019 x 1',
                              order_id: 'RGDBP-21314',
                              outcome_amount: 56.151958,
                              outcome_currency: 'btg',
                              pay_address: 'AYyecr8WKVpj2PNonjyUpn9sCHFyFMLdN1',
                              pay_amount: 56.4344495,
                              pay_currency: 'btg',
                              payment_id: 5751462089,
                              payment_status: 'expired',
                              price_amount: 500,
                              price_currency: 'usd',
                              purchase_id: '6229667127',
                            },
                            {
                              actually_paid: 0,
                              order_description: 'Apple Macbook Pro 2019 x 1',
                              order_id: 'RGDBP-21314',
                              outcome_amount: 489.9433465,
                              outcome_currency: 'dai',
                              pay_address: '0x6C3E920D0fdAF45c75b6c00f25Aa6a58429d4efB',
                              pay_amount: 496.84604252,
                              pay_currency: 'dai',
                              payment_id: 6100223670,
                              payment_status: 'expired',
                              price_amount: 500,
                              price_currency: 'usd',
                              purchase_id: '5376931412',
                            },
                            {
                              actually_paid: 0,
                              order_description: 'Apple Macbook Pro 2019 x 1',
                              order_id: 'RGDBP-21314',
                              outcome_amount: 0.025819,
                              outcome_currency: 'btc',
                              pay_address: '3C85TUuBKEkoZZsTawiJhYZtVVLgE4GWqj',
                              pay_amount: 0.02596608,
                              pay_currency: 'btc',
                              payment_id: 4460859238,
                              payment_status: 'expired',
                              price_amount: 500,
                              price_currency: 'usd',
                              purchase_id: '5652098489',
                            },
                            {
                              actually_paid: 0,
                              order_description: 'Apple Macbook Pro 2019 x 1',
                              order_id: 'RGDBP-21314',
                              outcome_amount: 153789.0997188,
                              outcome_currency: 'doge',
                              pay_address: 'DLmK6vLURgHoWVZrQztthSqV71CBePG5k5',
                              pay_amount: 154569.92936569,
                              pay_currency: 'doge',
                              payment_id: 4948632928,
                              payment_status: 'expired',
                              price_amount: 500,
                              price_currency: 'usd',
                              purchase_id: '4811984625',
                            },
                          ],
                        ],
                      }),
                    ),
                    limit: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
                    page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
                    pagesCount: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [6] }),
                    ),
                    total: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [59] })),
                  }),
                ),
              ),
            },
          },
          description: '200',
          headers: {
            'CF-Cache-Status': { schema: { example: 'DYNAMIC', type: 'string' } },
            'CF-RAY': { schema: { example: '605abddd7db41669-ARN', type: 'string' } },
            Connection: { schema: { example: 'keep-alive', type: 'string' } },
            'Content-Encoding': { schema: { example: 'br', type: 'string' } },
            Date: { schema: { example: 'Tue, 22 Dec 2020 15:05:33 GMT', type: 'string' } },
            'Expect-CT': {
              schema: {
                example:
                  'max-age=604800, report-uri="https://report-uri.cloudflare.com/cdn-cgi/beacon/expect-ct"',
                type: 'string',
              },
            },
            NEL: { schema: { example: '{"report_to":"cf-nel","max_age":604800}', type: 'string' } },
            'Report-To': {
              schema: {
                example:
                  '{"endpoints":[{"url":"https:\\/\\/a.nel.cloudflare.com\\/report?s=4Sj25uNN8wdCtby0RbHx%2FbSLll68tMBpk%2FVG%2BQxVvo3wGnCf6Zu1DPFpwjsTBVasLRcoOsZVemVR6eVlvGP3HF9uJ1VOuaj%2Be9TCiwikq16Y5Vg%3D"}],"group":"cf-nel","max_age":604800}',
                type: 'string',
              },
            },
            Server: { schema: { example: 'cloudflare', type: 'string' } },
            'Strict-Transport-Security': {
              schema: { example: 'max-age=15768000', type: 'string' },
            },
            'Transfer-Encoding': { schema: { example: 'chunked', type: 'string' } },
            Vary: { schema: { example: 'Origin', type: 'string' } },
            'X-Content-Type-Options': { schema: { example: 'nosniff', type: 'string' } },
            'X-DNS-Prefetch-Control': { schema: { example: 'off', type: 'string' } },
            'X-Download-Options': { schema: { example: 'noopen', type: 'string' } },
            'X-Frame-Options': { schema: { example: 'SAMEORIGIN', type: 'string' } },
            'X-XSS-Protection': { schema: { example: '1; mode=block', type: 'string' } },
            'cf-request-id': {
              schema: { example: '072c94fe6c00001669e783e000000001', type: 'string' },
            },
          },
        },
      },
      summary: 'Get list of payments',
      tags: ['Payments API'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
          page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
          sortBy: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['created_at'] }),
          ),
          orderBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['asc'] })),
          dateFrom: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2020-01-01'] }),
          ),
          dateTo: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2021-01-01'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{your_api_key}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payment/:id/update-merchant-estimate',
    describeRoute({
      description:
        'This endpoint is required to get the current estimate on the payment, and update the current estimate.  \nPlease note! Calling this estimate before `expiration_estimate_date` will return the current estimate, it won’t be updated.\n\n`:id` \\- payment ID, for which you want to get the estimate\n\nResponse:  \n`id` \\- payment ID  \n`token_id` - id of api key used to create this payment (please discard this parameter)  \n`pay_amount` - payment estimate, the exact amount the user will have to send to complete the payment  \n`expiration_estimate_date` - expiration date of this estimate',
      operationId: 'getUpdatePaymentEstimate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '200': {
                  value: {
                    expiration_estimate_date: '2022-08-12T13:14:28.536Z',
                    id: '4455667788',
                    pay_amount: 0.04671013,
                    token_id: '5566778899',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    expiration_estimate_date: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['2022-08-12T13:14:28.536Z'] }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['4455667788'] }),
                    ),
                    pay_amount: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [0.04671013] }),
                    ),
                    token_id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['5566778899'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '200',
          headers: {
            'CF-Cache-Status': { schema: { example: 'DYNAMIC', type: 'string' } },
            'CF-RAY': { schema: { example: '73995c778c69c2e1-VIE', type: 'string' } },
            Connection: { schema: { example: 'keep-alive', type: 'string' } },
            'Content-Encoding': { schema: { example: 'br', type: 'string' } },
            Date: { schema: { example: 'Fri, 12 Aug 2022 12:54:43 GMT', type: 'string' } },
            'Expect-CT': {
              schema: {
                example:
                  'max-age=604800, report-uri="https://report-uri.cloudflare.com/cdn-cgi/beacon/expect-ct"',
                type: 'string',
              },
            },
            NEL: {
              schema: {
                example: '{"success_fraction":0,"report_to":"cf-nel","max_age":604800}',
                type: 'string',
              },
            },
            'Report-To': {
              schema: {
                example:
                  '{"endpoints":[{"url":"https:\\/\\/a.nel.cloudflare.com\\/report\\/v3?s=UlD77RlowCWTg1qTZ2LeHmo1PgG3zxPObaiXYfhalA0YMLx%2BN07RVybi%2BZ%2BM4TkZr5jAjyQN5IMEcOW88%2FFqbuIQhrYnNXIBWUq6QwBFc4nG3FZMlvkLybT0QbYxAutJE4b1rL8%3D"}],"group":"cf-nel","max_age":604800}',
                type: 'string',
              },
            },
            Server: { schema: { example: 'cloudflare', type: 'string' } },
            'Transfer-Encoding': { schema: { example: 'chunked', type: 'string' } },
            'alt-svc': {
              schema: { example: 'h3=":443"; ma=86400, h3-29=":443"; ma=86400', type: 'string' },
            },
            'strict-transport-security': {
              schema: { example: 'max-age=15768000', type: 'string' },
            },
            vary: { schema: { example: 'Origin, Accept-Encoding', type: 'string' } },
            'x-content-type-options': { schema: { example: 'nosniff', type: 'string' } },
            'x-dns-prefetch-control': { schema: { example: 'off', type: 'string' } },
            'x-download-options': { schema: { example: 'noopen', type: 'string' } },
            'x-frame-options': { schema: { example: 'SAMEORIGIN', type: 'string' } },
            'x-xss-protection': { schema: { example: '1; mode=block', type: 'string' } },
          },
        },
      },
      summary: 'Get/Update payment estimate',
      tags: ['Payments API'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{your_api_key}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payment/:payment_id',
    describeRoute({
      description:
        "Get the actual information about the payment. You need to provide the ID of the payment in the request.\n\nNOTE! You should make the get payment status request with the same API key that you used in the create payment request.\nHere is the list of avalable statuses:\n- waiting - waiting for the customer to send the payment. The initial status of each payment.\n- confirming - the transaction is being processed on the blockchain. Appears when NOWPayments detect the funds from the user on the blockchain.\n- confirmed -  the process is confirmed by the blockchain. Customer’s funds have accumulated enough confirmations.\n- sending - the funds are being sent to your personal wallet. We are in the process of sending the funds to you.\n- partially_paid -  it shows that the customer sent the less than the actual price. Appears when the funds have arrived in your wallet.\n- finished - the funds have reached your personal address and the payment is finished.\n- failed -  the payment wasn't completed due to the error of some kind.\n- refunded -  the funds were refunded back to the user.\n- expired - the user didn't send the funds to the specified address in the 24 hour time window.\n\nAdditional info:\n- outcome_amount - this parameter shows the amount that will be (or is already) received on your Outcome Wallet once the transaction is settled.\n- outcome_currency - this parameter shows the currency in which the transaction will be settled.\n- invoice_id - this parameter shows invoice ID from which the payment was created",
      operationId: 'getPaymentStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '200': {
                  value: {
                    actually_paid: 180,
                    created_at: '2020-12-16T14:30:43.306Z',
                    order_description: 'Apple Macbook Pro 2019 x 1',
                    order_id: 'RGDBP-21314',
                    outcome_amount: 178.9005,
                    outcome_currency: 'trx',
                    pay_address: 'TNDFkiSmBQorNFacb3735q8MnT29sn8BLn',
                    pay_amount: 165.652609,
                    pay_currency: 'trx',
                    payment_id: 5524759814,
                    payment_status: 'finished',
                    price_amount: 5,
                    price_currency: 'usd',
                    purchase_id: '4944856743',
                    updated_at: '2020-12-16T14:40:46.523Z',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    actually_paid: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [180] }),
                    ),
                    created_at: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['2020-12-16T14:30:43.306Z'] }),
                    ),
                    order_description: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Apple Macbook Pro 2019 x 1'],
                      }),
                    ),
                    order_id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['RGDBP-21314'] }),
                    ),
                    outcome_amount: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [178.9005] }),
                    ),
                    outcome_currency: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['trx'] }),
                    ),
                    pay_address: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['TNDFkiSmBQorNFacb3735q8MnT29sn8BLn'],
                      }),
                    ),
                    pay_amount: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [165.652609] }),
                    ),
                    pay_currency: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['trx'] }),
                    ),
                    payment_id: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [5524759814] }),
                    ),
                    payment_status: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['finished'] }),
                    ),
                    price_amount: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [5] }),
                    ),
                    price_currency: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['usd'] }),
                    ),
                    purchase_id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['4944856743'] }),
                    ),
                    updated_at: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['2020-12-16T14:40:46.523Z'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '200',
          headers: {
            'CF-Cache-Status': { schema: { example: 'DYNAMIC', type: 'string' } },
            'CF-RAY': { schema: { example: '60294baa3828fe40-HEL', type: 'string' } },
            Connection: { schema: { example: 'keep-alive', type: 'string' } },
            'Content-Encoding': { schema: { example: 'br', type: 'string' } },
            Date: { schema: { example: 'Wed, 16 Dec 2020 15:04:13 GMT', type: 'string' } },
            'Expect-CT': {
              schema: {
                example:
                  'max-age=604800, report-uri="https://report-uri.cloudflare.com/cdn-cgi/beacon/expect-ct"',
                type: 'string',
              },
            },
            NEL: { schema: { example: '{"report_to":"cf-nel","max_age":604800}', type: 'string' } },
            'Report-To': {
              schema: {
                example:
                  '{"endpoints":[{"url":"https:\\/\\/a.nel.cloudflare.com\\/report?s=zEbhqHJbg3q36U8j53OXNXd%2Bko6cS9sMgMStn1FBVWWkPsG8UrIRJyCEhmY1qK%2FXx3U%2FGPx54%2BOtE2Btl8ZwU9i9wZ%2BJkAo8q7FqZydfMMQgcb4%3D"}],"group":"cf-nel","max_age":604800}',
                type: 'string',
              },
            },
            Server: { schema: { example: 'cloudflare', type: 'string' } },
            'Strict-Transport-Security': {
              schema: { example: 'max-age=15768000', type: 'string' },
            },
            'Transfer-Encoding': { schema: { example: 'chunked', type: 'string' } },
            Vary: { schema: { example: 'Origin', type: 'string' } },
            'X-Content-Type-Options': { schema: { example: 'nosniff', type: 'string' } },
            'X-DNS-Prefetch-Control': { schema: { example: 'off', type: 'string' } },
            'X-Download-Options': { schema: { example: 'noopen', type: 'string' } },
            'X-Frame-Options': { schema: { example: 'SAMEORIGIN', type: 'string' } },
            'X-XSS-Protection': { schema: { example: '1; mode=block', type: 'string' } },
            'cf-request-id': {
              schema: { example: '070dad9e670000fe402dae0000000001', type: 'string' },
            },
          },
        },
      },
      summary: 'Get payment status',
      tags: ['Payments API'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ payment_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{your_api_key}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/payout/:withdrawals-id/verify',
    describeRoute({
      description:
        "This method is required to verify payouts by using your 2fa code.  \nYou’ll have 10 attempts to verify the payout. If it is not verified after 10 attempts, the payout will remain in ‘creating’ status.  \nPayout will be processed only when it is verified.\n\nMake sure to have your 2fa authentication enabled in your NOWPayments Account (in Account Settings).  \nWhen 2fa is disabled, the code automatically goes to your registration email.  \nThe code sent by email is valid for one hour.\n\nNext is a description of the required request fields:\n\n- :batch-withdrawal-id - payout id you received in `2. Create payout` method\n- verification_code - 2fa code you received with your Google Auth app or via email\n    \n\nIn order to establish an automatic verification of payouts, you should switch 2FA through the application.  \nThere are several libraries for different frameworks aimed on generating a 2FA codes based on a secret key from your account settings.  \ne.g: Speakeasy for JavaScript.  \nWe do not recommend to change any default settings.  \n\n```\nconst 2faVerificationCode = speakeasy.totp({\n      your_2fa_secret_key,\n      encoding: 'base32',\n})\n```",
      operationId: 'verifyPayout',
      responses: {
        '200': {
          content: { 'text/plain': { examples: { '200': { value: 'OK' } } } },
          description: '200',
        },
      },
      summary: 'Verify payout',
      tags: ['Payouts API'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'withdrawals-id': Schema.String.annotate({ jsonSchemaExamples: ['5000000191'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{your_api_key}}'] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          verification_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123456'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sub-partner',
    describeRoute({
      description: 'This method returns the entire list of your sub-partners.',
      operationId: 'getSubPartners',
      responses: { '200': { description: '' } },
      summary: 'Get sub-partners',
      tags: ['Billing (sub-partner API)'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['111'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
          order: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['DESC'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sub-partner/balance/:id',
    describeRoute({
      description:
        'This request can be made only from a whitelisted IP.  \nIf IP whitelisting is disabled, this request can be made by any user that has an API key.',
      operationId: 'getSubPartnerBalance',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '200': {
                  value: {
                    result: {
                      balances: {
                        usddtrc20: { amount: 0.7, pendingAmount: 0 },
                        usdtbsc: { amount: 1.0001341847350678, pendingAmount: 0 },
                      },
                      subPartnerId: '111394288',
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Struct({
                        balances: Schema.optionalKey(
                          Schema.Struct({
                            usddtrc20: Schema.optionalKey(
                              Schema.Struct({
                                amount: Schema.optionalKey(
                                  Schema.Number.annotate({ jsonSchemaExamples: [0.7] }),
                                ),
                                pendingAmount: Schema.optionalKey(
                                  Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                                ),
                              }),
                            ),
                            usdtbsc: Schema.optionalKey(
                              Schema.Struct({
                                amount: Schema.optionalKey(
                                  Schema.Number.annotate({
                                    jsonSchemaExamples: [1.0001341847350678],
                                  }),
                                ),
                                pendingAmount: Schema.optionalKey(
                                  Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                                ),
                              }),
                            ),
                          }),
                        ),
                        subPartnerId: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['111394288'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '200',
        },
      },
      summary: 'Get sub-partner balance',
      tags: ['Billing (sub-partner API)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{your_api_key}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sub-partner/transfer/:id',
    describeRoute({
      description:
        'Get the actual information about the transfer. You need to provide the transfer ID in the request.',
      operationId: 'getTransfer',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '200': {
                  value: {
                    result: {
                      amount: '1',
                      created_at: '2022-10-09T22:09:02.181Z',
                      currency: 'usdtbsc',
                      from_sub_id: '111394288',
                      id: '327209161',
                      status: 'FINISHED',
                      to_sub_id: '1515573197',
                      updated_at: '2022-10-09T22:10:01.853Z',
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Struct({
                        amount: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
                        ),
                        created_at: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['2022-10-09T22:09:02.181Z'],
                          }),
                        ),
                        currency: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['usdtbsc'] }),
                        ),
                        from_sub_id: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['111394288'] }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['327209161'] }),
                        ),
                        status: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['FINISHED'] }),
                        ),
                        to_sub_id: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['1515573197'] }),
                        ),
                        updated_at: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['2022-10-09T22:10:01.853Z'],
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '200',
        },
      },
      summary: 'Get transfer',
      tags: ['Billing (sub-partner API)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sub-partner/transfers',
    describeRoute({
      description: 'Returns the entire list of transfers created by your sub-partners.',
      operationId: 'getAllTransfers',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '200': {
                  value: {
                    count: 7,
                    result: [
                      {
                        amount: '1',
                        created_at: '2022-10-09T18:53:21.975Z',
                        currency: 'usdtbsc',
                        from_sub_id: '5209391548',
                        id: '111394288',
                        status: 'FINISHED',
                        to_sub_id: '111394288',
                        updated_at: '2022-10-09T18:55:00.696Z',
                      },
                      {
                        amount: '1',
                        created_at: '2022-10-09T19:08:32.440Z',
                        currency: 'usdtbsc',
                        from_sub_id: '111394288',
                        id: '148427051',
                        status: 'FINISHED',
                        to_sub_id: '5209391548',
                        updated_at: '2022-10-09T19:10:01.209Z',
                      },
                      {
                        amount: '2',
                        created_at: '2022-10-09T21:19:51.936Z',
                        currency: 'usdtbsc',
                        from_sub_id: '5209391548',
                        id: '1631380403',
                        status: 'FINISHED',
                        to_sub_id: '111394288',
                        updated_at: '2022-10-09T21:21:00.671Z',
                      },
                      {
                        amount: '2',
                        created_at: '2022-10-09T21:22:17.125Z',
                        currency: 'usdtbsc',
                        from_sub_id: '5209391548',
                        id: '1167886259',
                        status: 'FINISHED',
                        to_sub_id: '111394288',
                        updated_at: '2022-10-09T21:24:00.662Z',
                      },
                      {
                        amount: '1',
                        created_at: '2022-10-09T21:25:29.231Z',
                        currency: 'usdtbsc',
                        from_sub_id: '111394288',
                        id: '48471014',
                        status: 'FINISHED',
                        to_sub_id: '5209391548',
                        updated_at: '2022-10-09T21:27:00.676Z',
                      },
                      {
                        amount: '1',
                        created_at: '2022-10-09T21:54:57.713Z',
                        currency: 'usdtbsc',
                        from_sub_id: '111394288',
                        id: '1304149238',
                        status: 'FINISHED',
                        to_sub_id: '5209391548',
                        updated_at: '2022-10-09T21:56:01.056Z',
                      },
                      {
                        amount: '1',
                        created_at: '2022-10-09T22:09:02.181Z',
                        currency: 'usdtbsc',
                        from_sub_id: '111394288',
                        id: '327209161',
                        status: 'FINISHED',
                        to_sub_id: '1515573197',
                        updated_at: '2022-10-09T22:10:01.853Z',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [7] })),
                    result: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          amount: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
                          ),
                          created_at: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['2022-10-09T18:53:21.975Z'],
                            }),
                          ),
                          currency: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['usdtbsc'] }),
                          ),
                          from_sub_id: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['5209391548'] }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['111394288'] }),
                          ),
                          status: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['FINISHED'] }),
                          ),
                          to_sub_id: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['111394288'] }),
                          ),
                          updated_at: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['2022-10-09T18:55:00.696Z'],
                            }),
                          ),
                        }),
                      ).annotate({
                        jsonSchemaExamples: [
                          [
                            {
                              amount: '1',
                              created_at: '2022-10-09T18:53:21.975Z',
                              currency: 'usdtbsc',
                              from_sub_id: '5209391548',
                              id: '111394288',
                              status: 'FINISHED',
                              to_sub_id: '111394288',
                              updated_at: '2022-10-09T18:55:00.696Z',
                            },
                            {
                              amount: '1',
                              created_at: '2022-10-09T19:08:32.440Z',
                              currency: 'usdtbsc',
                              from_sub_id: '111394288',
                              id: '148427051',
                              status: 'FINISHED',
                              to_sub_id: '5209391548',
                              updated_at: '2022-10-09T19:10:01.209Z',
                            },
                            {
                              amount: '2',
                              created_at: '2022-10-09T21:19:51.936Z',
                              currency: 'usdtbsc',
                              from_sub_id: '5209391548',
                              id: '1631380403',
                              status: 'FINISHED',
                              to_sub_id: '111394288',
                              updated_at: '2022-10-09T21:21:00.671Z',
                            },
                            {
                              amount: '2',
                              created_at: '2022-10-09T21:22:17.125Z',
                              currency: 'usdtbsc',
                              from_sub_id: '5209391548',
                              id: '1167886259',
                              status: 'FINISHED',
                              to_sub_id: '111394288',
                              updated_at: '2022-10-09T21:24:00.662Z',
                            },
                            {
                              amount: '1',
                              created_at: '2022-10-09T21:25:29.231Z',
                              currency: 'usdtbsc',
                              from_sub_id: '111394288',
                              id: '48471014',
                              status: 'FINISHED',
                              to_sub_id: '5209391548',
                              updated_at: '2022-10-09T21:27:00.676Z',
                            },
                            {
                              amount: '1',
                              created_at: '2022-10-09T21:54:57.713Z',
                              currency: 'usdtbsc',
                              from_sub_id: '111394288',
                              id: '1304149238',
                              status: 'FINISHED',
                              to_sub_id: '5209391548',
                              updated_at: '2022-10-09T21:56:01.056Z',
                            },
                            {
                              amount: '1',
                              created_at: '2022-10-09T22:09:02.181Z',
                              currency: 'usdtbsc',
                              from_sub_id: '111394288',
                              id: '327209161',
                              status: 'FINISHED',
                              to_sub_id: '1515573197',
                              updated_at: '2022-10-09T22:10:01.853Z',
                            },
                          ],
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '200',
        },
      },
      summary: 'Get all transfers',
      tags: ['Billing (sub-partner API)'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['111'] })),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['CREATED'] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
          order: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ASC'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions',
    describeRoute({
      description:
        'The method allows you to view the entire list of recurring payments filtered by payment status and/or payment plan id',
      operationId: 'getManyRecurringPayments',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '200': {
                  value: {
                    count: 2,
                    result: [
                      {
                        created_at: '2022-10-09T22:15:50.808Z',
                        expire_date: '2022-10-11T00:02:00.025Z',
                        id: '1515573197',
                        is_active: true,
                        status: 'PAID',
                        subscriber: { sub_partner_id: '111394288' },
                        subscription_plan_id: '111394288',
                        updated_at: '2022-10-09T22:15:50.808Z',
                      },
                      {
                        created_at: '2022-10-06T16:40:28.880Z',
                        expire_date: '2022-10-07T16:46:00.910Z',
                        id: '111394288',
                        is_active: false,
                        status: 'WAITING_PAY',
                        subscriber: { email: 'mikhail.s@changenow.io' },
                        subscription_plan_id: '111394288',
                        updated_at: '2022-10-06T16:40:28.880Z',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
                    result: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          created_at: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['2022-10-09T22:15:50.808Z'],
                            }),
                          ),
                          expire_date: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['2022-10-11T00:02:00.025Z'],
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['1515573197'] }),
                          ),
                          is_active: Schema.optionalKey(
                            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                          ),
                          status: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['PAID'] }),
                          ),
                          subscriber: Schema.optionalKey(
                            Schema.Struct({
                              email: Schema.optionalKey(
                                Schema.String.annotate({
                                  jsonSchemaExamples: ['mikhail.s@changenow.io'],
                                }),
                              ),
                              sub_partner_id: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['111394288'] }),
                              ),
                            }),
                          ),
                          subscription_plan_id: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['111394288'] }),
                          ),
                          updated_at: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['2022-10-09T22:15:50.808Z'],
                            }),
                          ),
                        }),
                      ).annotate({
                        jsonSchemaExamples: [
                          [
                            {
                              created_at: '2022-10-09T22:15:50.808Z',
                              expire_date: '2022-10-11T00:02:00.025Z',
                              id: '1515573197',
                              is_active: true,
                              status: 'PAID',
                              subscriber: { sub_partner_id: '111394288' },
                              subscription_plan_id: '111394288',
                              updated_at: '2022-10-09T22:15:50.808Z',
                            },
                            {
                              created_at: '2022-10-06T16:40:28.880Z',
                              expire_date: '2022-10-07T16:46:00.910Z',
                              id: '111394288',
                              is_active: false,
                              status: 'WAITING_PAY',
                              subscriber: { email: 'mikhail.s@changenow.io' },
                              subscription_plan_id: '111394288',
                              updated_at: '2022-10-06T16:40:28.880Z',
                            },
                          ],
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '200',
        },
      },
      summary: 'Get many recurring payments',
      tags: ['Recurring Payments API (Email Subscriptions feature)'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PARTIALLY_PAID'] }),
          ),
          subscription_plan_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['111394288'] }),
          ),
          is_active: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['false'] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{your_api_key}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/plans',
    describeRoute({
      description:
        'This method allows you to obtain information about all the payment plans you’ve created.',
      operationId: 'getManyPlans',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '200': {
                  value: {
                    count: 2,
                    result: [
                      {
                        amount: 0.1,
                        cancel_url: null,
                        created_at: '2022-10-04T16:10:06.214Z',
                        currency: 'USD',
                        id: '76215585',
                        interval_day: '3',
                        ipn_callback_url: null,
                        partially_paid_url: null,
                        success_url: null,
                        title: 'second sub plan',
                        updated_at: '2022-10-04T16:10:06.214Z',
                      },
                      {
                        amount: 0.5,
                        cancel_url: null,
                        created_at: '2022-10-04T16:28:55.423Z',
                        currency: 'USD',
                        id: '1062307590',
                        interval_day: '1',
                        ipn_callback_url: null,
                        partially_paid_url: null,
                        success_url: null,
                        title: 'second sub plan',
                        updated_at: '2022-10-04T16:28:55.423Z',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
                    result: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          amount: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [0.1] }),
                          ),
                          cancel_url: Schema.optionalKey(
                            Schema.NullOr(Schema.Unknown).annotate({ jsonSchemaExamples: [null] }),
                          ),
                          created_at: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['2022-10-04T16:10:06.214Z'],
                            }),
                          ),
                          currency: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['USD'] }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['76215585'] }),
                          ),
                          interval_day: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['3'] }),
                          ),
                          ipn_callback_url: Schema.optionalKey(
                            Schema.NullOr(Schema.Unknown).annotate({ jsonSchemaExamples: [null] }),
                          ),
                          partially_paid_url: Schema.optionalKey(
                            Schema.NullOr(Schema.Unknown).annotate({ jsonSchemaExamples: [null] }),
                          ),
                          success_url: Schema.optionalKey(
                            Schema.NullOr(Schema.Unknown).annotate({ jsonSchemaExamples: [null] }),
                          ),
                          title: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['second sub plan'] }),
                          ),
                          updated_at: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['2022-10-04T16:10:06.214Z'],
                            }),
                          ),
                        }),
                      ).annotate({
                        jsonSchemaExamples: [
                          [
                            {
                              amount: 0.1,
                              cancel_url: null,
                              created_at: '2022-10-04T16:10:06.214Z',
                              currency: 'USD',
                              id: '76215585',
                              interval_day: '3',
                              ipn_callback_url: null,
                              partially_paid_url: null,
                              success_url: null,
                              title: 'second sub plan',
                              updated_at: '2022-10-04T16:10:06.214Z',
                            },
                            {
                              amount: 0.5,
                              cancel_url: null,
                              created_at: '2022-10-04T16:28:55.423Z',
                              currency: 'USD',
                              id: '1062307590',
                              interval_day: '1',
                              ipn_callback_url: null,
                              partially_paid_url: null,
                              success_url: null,
                              title: 'second sub plan',
                              updated_at: '2022-10-04T16:28:55.423Z',
                            },
                          ],
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '200',
        },
      },
      summary: 'Get many plans',
      tags: ['Recurring Payments API (Email Subscriptions feature)'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
          offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{your_api_key}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/plans/:plan-id',
    describeRoute({
      description:
        'This method allows you to obtain information about your payment plan.  \n(you need to specify your payment plan id in the request).',
      operationId: 'getOnePlan',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '200': {
                  value: {
                    result: {
                      amount: 2,
                      cancel_url: null,
                      created_at: '2022-10-04T16:10:06.214Z',
                      currency: 'USD',
                      id: '76215585',
                      interval_day: '1',
                      ipn_callback_url: null,
                      partially_paid_url: null,
                      success_url: null,
                      title: 'test plan',
                      updated_at: '2022-10-04T16:10:06.214Z',
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Struct({
                        amount: Schema.optionalKey(
                          Schema.Number.annotate({ jsonSchemaExamples: [2] }),
                        ),
                        cancel_url: Schema.optionalKey(
                          Schema.NullOr(Schema.Unknown).annotate({ jsonSchemaExamples: [null] }),
                        ),
                        created_at: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['2022-10-04T16:10:06.214Z'],
                          }),
                        ),
                        currency: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['USD'] }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['76215585'] }),
                        ),
                        interval_day: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
                        ),
                        ipn_callback_url: Schema.optionalKey(
                          Schema.NullOr(Schema.Unknown).annotate({ jsonSchemaExamples: [null] }),
                        ),
                        partially_paid_url: Schema.optionalKey(
                          Schema.NullOr(Schema.Unknown).annotate({ jsonSchemaExamples: [null] }),
                        ),
                        success_url: Schema.optionalKey(
                          Schema.NullOr(Schema.Unknown).annotate({ jsonSchemaExamples: [null] }),
                        ),
                        title: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['test plan'] }),
                        ),
                        updated_at: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['2022-10-04T16:10:06.214Z'],
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '200',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                '404': {
                  value: {
                    code: 'NOT_FOUND',
                    message: 'subscription plan not found',
                    status: false,
                    statusCode: 404,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['NOT_FOUND'] }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['subscription plan not found'],
                      }),
                    ),
                    status: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    statusCode: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [404] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '404',
        },
      },
      summary: 'Get one plan',
      tags: ['Recurring Payments API (Email Subscriptions feature)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'plan-id': Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{your_api_key}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/subscriptions/plans/:plan-id',
    describeRoute({
      description:
        'This method allows you to add necessary changes to a created plan. They won’t affect users who have already paid; however, the changes will take effect when a new payment is to be made.',
      operationId: 'updatePlan',
      responses: { '200': { description: '' } },
      summary: 'Update plan',
      tags: ['Recurring Payments API (Email Subscriptions feature)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'plan-id': Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          amount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
          currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['usd'] })),
          interval_day: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['test plan'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/subscriptions/:sub_id',
    describeRoute({
      description:
        'Get information about a particular recurring payment via its ID.\n\nHere’s the list of available statuses:  \n\\- WAITING_PAY  \n\\- PAID  \n\\- PARTIALLY_PAID  \n\\- EXPIRED',
      operationId: 'getOneRecurringPayment',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                '200': {
                  value: {
                    result: {
                      created_at: '2022-10-09T22:15:50.808Z',
                      expire_date: '2022-10-12T00:02:00.025Z',
                      id: '1515573197',
                      is_active: true,
                      status: 'PAID',
                      subscriber: { sub_partner_id: '111394288' },
                      subscription_plan_id: '111394288',
                      updated_at: '2022-10-09T22:15:50.808Z',
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Struct({
                        created_at: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['2022-10-09T22:15:50.808Z'],
                          }),
                        ),
                        expire_date: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['2022-10-12T00:02:00.025Z'],
                          }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['1515573197'] }),
                        ),
                        is_active: Schema.optionalKey(
                          Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                        ),
                        status: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['PAID'] }),
                        ),
                        subscriber: Schema.optionalKey(
                          Schema.Struct({
                            sub_partner_id: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['111394288'] }),
                            ),
                          }),
                        ),
                        subscription_plan_id: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['111394288'] }),
                        ),
                        updated_at: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['2022-10-09T22:15:50.808Z'],
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '200',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                '404': {
                  value: {
                    code: 'NOT_FOUND',
                    message: 'subscription not found',
                    status: false,
                    statusCode: 404,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['NOT_FOUND'] }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['subscription not found'] }),
                    ),
                    status: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    statusCode: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [404] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '404',
        },
      },
      summary: 'Get one recurring payment',
      tags: ['Recurring Payments API (Email Subscriptions feature)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sub_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-api-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{your_api_key}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/subscriptions/:sub_id',
    describeRoute({
      description:
        'Completely removes a particular payment from the recurring payment plan.  \nYou need to specify the payment plan id in the request.',
      operationId: 'deleteRecurringPayment',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { '200': { value: { result: 'ok' } } },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['ok'] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '200',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                '404': {
                  value: {
                    code: 'NOT_FOUND',
                    message: 'subscription not found',
                    status: false,
                    statusCode: 404,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    code: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['NOT_FOUND'] }),
                    ),
                    message: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['subscription not found'] }),
                    ),
                    status: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    statusCode: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [404] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '404',
        },
      },
      summary: 'Delete recurring payment',
      tags: ['Recurring Payments API (Email Subscriptions feature)'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sub_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
