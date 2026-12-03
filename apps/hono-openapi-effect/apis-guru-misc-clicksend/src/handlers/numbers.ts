import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const numbersHandler = new Hono()
  .get(
    '/numbers',
    describeRoute({
      description: '',
      operationId: 'Get all Dedicated Numbers',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      _currency: {
                        currency_name_long: 'US Dollars',
                        currency_name_short: 'USD',
                        currency_prefix_c: '¢',
                        currency_prefix_d: '$',
                      },
                      current_page: 1,
                      data: [
                        {
                          _country_name: 'Australia',
                          country: 'AU',
                          dedicated_number: '+61481070206',
                          price: '18.59',
                        },
                        {
                          _country_name: 'Australia',
                          country: 'AU',
                          dedicated_number: '+61437887639',
                          price: '18.59',
                        },
                        {
                          _country_name: 'Australia',
                          country: 'AU',
                          dedicated_number: '+61481070206',
                          price: '18.59',
                        },
                        {
                          _country_name: 'Australia',
                          country: 'AU',
                          dedicated_number: '+61287265298',
                          price: '18.59',
                        },
                        {
                          _country_name: 'United States of America',
                          country: 'US',
                          dedicated_number: '+19403944918',
                          price: '26.94',
                        },
                        {
                          _country_name: 'Australia',
                          country: 'AU',
                          dedicated_number: '+61287265842',
                          price: '26.94',
                        },
                        {
                          _country_name: 'Australia',
                          country: 'AU',
                          dedicated_number: '+61287265371',
                          price: '26.94',
                        },
                        {
                          _country_name: 'Australia',
                          country: 'AU',
                          dedicated_number: '+61287265372',
                          price: '26.94',
                        },
                        {
                          _country_name: 'United States of America',
                          country: 'US',
                          dedicated_number: '+16062191029',
                          price: '26.94',
                        },
                        {
                          _country_name: 'United States of America',
                          country: 'US',
                          dedicated_number: '+12282060588',
                          price: '26.94',
                        },
                        {
                          _country_name: 'United States of America',
                          country: 'US',
                          dedicated_number: '+12282060587',
                          price: '26.94',
                        },
                        {
                          _country_name: 'United States of America',
                          country: 'US',
                          dedicated_number: '+12282060586',
                          price: '26.94',
                        },
                        {
                          _country_name: 'United States of America',
                          country: 'US',
                          dedicated_number: '+12282060585',
                          price: '26.94',
                        },
                        {
                          _country_name: 'United States of America',
                          country: 'US',
                          dedicated_number: '+12282060584',
                          price: '26.94',
                        },
                        {
                          _country_name: 'United States of America',
                          country: 'US',
                          dedicated_number: '+12282060583',
                          price: '26.94',
                        },
                      ],
                      from: 1,
                      last_page: 2,
                      next_page_url: 'https://rest.clicksend.com/v3/numbers/?page=2',
                      per_page: 15,
                      prev_page_url: null,
                      to: 15,
                      total: 22,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here are you dedicated numbers.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get all Dedicated Numbers',
      tags: ['Numbers'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/numbers/buy/:dedicated_number',
    describeRoute({
      description: '',
      operationId: 'Buy dedicated number',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      _currency: {
                        currency_name_long: 'US Dollars',
                        currency_name_short: 'USD',
                        currency_prefix_c: '¢',
                        currency_prefix_d: '$',
                      },
                      _price_monthly: '11.11',
                      _price_setup: '22.22',
                      country: 'US',
                      dedicated_number: '+12282060576',
                      price_total: '8.98',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here is your new number.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Buy dedicated number',
      tags: ['Numbers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ dedicated_number: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/numbers/search/:country?:search=1&:search_type=2',
    describeRoute({
      description: '',
      operationId: 'Search Dedicated Numbers by Country',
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
                          country: 'US',
                          country_name: 'United States of America',
                          currency: 'USD',
                          dedicated_number: '+12132633745',
                          price: '26.94',
                        },
                        {
                          country: 'US',
                          country_name: 'United States of America',
                          currency: 'USD',
                          dedicated_number: '+12134657532',
                          price: '26.94',
                        },
                        {
                          country: 'US',
                          country_name: 'United States of America',
                          currency: 'USD',
                          dedicated_number: '+12134657538',
                          price: '26.94',
                        },
                        {
                          country: 'US',
                          country_name: 'United States of America',
                          currency: 'USD',
                          dedicated_number: '+13235777962',
                          price: '26.94',
                        },
                        {
                          country: 'US',
                          country_name: 'United States of America',
                          currency: 'USD',
                          dedicated_number: '+13235777963',
                          price: '26.94',
                        },
                        {
                          country: 'US',
                          country_name: 'United States of America',
                          currency: 'USD',
                          dedicated_number: '+13235777965',
                          price: '26.94',
                        },
                        {
                          country: 'US',
                          country_name: 'United States of America',
                          currency: 'USD',
                          dedicated_number: '+13235777967',
                          price: '26.94',
                        },
                        {
                          country: 'US',
                          country_name: 'United States of America',
                          currency: 'USD',
                          dedicated_number: '+13235777968',
                          price: '26.94',
                        },
                        {
                          country: 'US',
                          country_name: 'United States of America',
                          currency: 'USD',
                          dedicated_number: '+13235777971',
                          price: '26.94',
                        },
                        {
                          country: 'US',
                          country_name: 'United States of America',
                          currency: 'USD',
                          dedicated_number: '+13235777973',
                          price: '26.94',
                        },
                        {
                          country: 'US',
                          country_name: 'United States of America',
                          currency: 'USD',
                          dedicated_number: '+13235777974',
                          price: '26.94',
                        },
                        {
                          country: 'US',
                          country_name: 'United States of America',
                          currency: 'USD',
                          dedicated_number: '+13235777975',
                          price: '26.94',
                        },
                        {
                          country: 'US',
                          country_name: 'United States of America',
                          currency: 'USD',
                          dedicated_number: '+13235777976',
                          price: '26.94',
                        },
                        {
                          country: 'US',
                          country_name: 'United States of America',
                          currency: 'USD',
                          dedicated_number: '+13235777978',
                          price: '26.94',
                        },
                        {
                          country: 'US',
                          country_name: 'United States of America',
                          currency: 'USD',
                          dedicated_number: '+13235777979',
                          price: '26.94',
                        },
                      ],
                      from: 1,
                      last_page: 1490,
                      next_page_url: '/?page=2',
                      per_page: 15,
                      prev_page_url: null,
                      to: 15,
                      total: 22346,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here are your data.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Search Dedicated Numbers by Country',
      tags: ['Numbers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.String,
          search: Schema.String,
          search_type: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
