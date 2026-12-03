import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const reportHandler = new Hono()
  .get(
    '/report/country/all',
    describeRoute({
      description:
        'Get daily report for all countries. Date is mandatory parametar. Date format is by ISO 8601 standard, but you can provide different format with date-format parameter.',
      operationId: 'getDailyReportAllCountries',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'country?': 'string',
                    'date?': 'string',
                    'latitude?': type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38),
                    'longitude?': type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38),
                    'province?': type(
                      type({
                        'active?': 'number.integer',
                        'confirmed?': 'number.integer',
                        'deaths?': 'number.integer',
                        'recovered?': 'number.integer',
                      }),
                    ).array(),
                  }),
                ).array(),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(
                  type({
                    'country?': 'string',
                    'date?': 'string',
                    'latitude?': type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38),
                    'longitude?': type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38),
                    'province?': type(
                      type({
                        'active?': 'number.integer',
                        'confirmed?': 'number.integer',
                        'deaths?': 'number.integer',
                        'recovered?': 'number.integer',
                      }),
                    ).array(),
                  }),
                ).array(),
              ),
            },
          },
          description: 'Daily report for COVID-19 for selected country.',
        },
      },
      summary: 'getDailyReportAllCountries',
      tags: ['Country'],
    }),
    validator(
      'query',
      type({
        date: 'string',
        'date-format?': "'YYYY-MM-DD' | 'YYYY-DD-MM' | 'DD-MM-YYYY' | 'MM-DD-YYYY'",
        'format?': "'json' | 'xml'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/country/code',
    describeRoute({
      description:
        'Get daily report for specific country. Country code and date are mandatory in parametars. Country code is in ISO 3166-1 standard. It can be 2 chars (Alpha-2) or 3 chars (Alpha-3) type. Date format is by ISO 8601 standard, but you can provide different format with date-format parameter',
      operationId: 'getDailyReportByCountryCode',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'country?': 'string',
                    'date?': 'string',
                    'latitude?': type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38),
                    'longitude?': type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38),
                    'province?': type(
                      type({
                        'active?': 'number.integer',
                        'confirmed?': 'number.integer',
                        'deaths?': 'number.integer',
                        'recovered?': 'number.integer',
                      }),
                    ).array(),
                  }),
                ).array(),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(
                  type({
                    'country?': 'string',
                    'date?': 'string',
                    'latitude?': type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38),
                    'longitude?': type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38),
                    'province?': type(
                      type({
                        'active?': 'number.integer',
                        'confirmed?': 'number.integer',
                        'deaths?': 'number.integer',
                        'recovered?': 'number.integer',
                      }),
                    ).array(),
                  }),
                ).array(),
              ),
            },
          },
          description: 'Daily report for COVID-19 for selected country.',
        },
      },
      summary: 'getDailyReportByCountryCode',
      tags: ['Country'],
    }),
    validator(
      'query',
      type({
        code: 'string',
        date: 'string',
        'date-format?': "'YYYY-MM-DD' | 'YYYY-DD-MM' | 'DD-MM-YYYY' | 'MM-DD-YYYY'",
        'format?': "'json' | 'xml'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/country/name',
    describeRoute({
      description:
        'Get daily report for specific country. Country name and date are mandatory in parametars. Date format is by ISO 8601 standard, but you can provide different format with date-format parameter',
      operationId: 'getDailyReportByCountryName',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'country?': 'string',
                    'date?': 'string',
                    'latitude?': type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38),
                    'longitude?': type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38),
                    'province?': type(
                      type({
                        'active?': 'number.integer',
                        'confirmed?': 'number.integer',
                        'deaths?': 'number.integer',
                        'recovered?': 'number.integer',
                      }),
                    ).array(),
                  }),
                ).array(),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(
                  type({
                    'country?': 'string',
                    'date?': 'string',
                    'latitude?': type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38),
                    'longitude?': type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38),
                    'province?': type(
                      type({
                        'active?': 'number.integer',
                        'confirmed?': 'number.integer',
                        'deaths?': 'number.integer',
                        'recovered?': 'number.integer',
                      }),
                    ).array(),
                  }),
                ).array(),
              ),
            },
          },
          description: 'Daily report for COVID-19 for selected country.',
        },
      },
      summary: 'getDailyReportByCountryName',
      tags: ['Country'],
    }),
    validator(
      'query',
      type({
        name: 'string',
        date: 'string',
        'date-format?': "'YYYY-MM-DD' | 'YYYY-DD-MM' | 'DD-MM-YYYY' | 'MM-DD-YYYY'",
        'format?': "'json' | 'xml'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/totals',
    describeRoute({
      description: 'Get daily report data for whole world.',
      operationId: 'getDailyReportTotals',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'active?': 'number.integer',
                    'confirmed?': 'number.integer',
                    'critical?': 'number.integer',
                    'date?': 'string',
                    'deaths?': 'number.integer',
                    'recovered?': 'number.integer',
                  }),
                ).array(),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(
                  type({
                    'active?': 'number.integer',
                    'confirmed?': 'number.integer',
                    'critical?': 'number.integer',
                    'date?': 'string',
                    'deaths?': 'number.integer',
                    'recovered?': 'number.integer',
                  }),
                ).array(),
              ),
            },
          },
          description: 'Data about COVID-19 for whole world',
        },
      },
      summary: 'getDailyReportTotals',
      tags: ['Totals'],
    }),
    validator(
      'query',
      type({
        'date?': 'string',
        'date-format?': "'YYYY-MM-DD' | 'YYYY-DD-MM' | 'DD-MM-YYYY' | 'MM-DD-YYYY'",
        'format?': "'json' | 'xml'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
