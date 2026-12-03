import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const countryHandler = new Hono()
  .get(
    '/country',
    describeRoute({
      description:
        'Get latest data for specific country. Country name and format are in parametars.',
      operationId: 'getLatestCountryDataByName',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'confirmed?': 'number.integer',
                    'country?': 'string',
                    'critical?': 'number.integer',
                    'deaths?': 'number.integer',
                    'lastChange?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    'lastUpdate?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    'latitude?': type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38),
                    'longitude?': type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38),
                    'recovered?': 'number.integer',
                  }),
                ).array(),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(
                  type({
                    'confirmed?': 'number.integer',
                    'country?': 'string',
                    'critical?': 'number.integer',
                    'deaths?': 'number.integer',
                    'lastChange?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    'lastUpdate?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    'latitude?': type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38),
                    'longitude?': type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38),
                    'recovered?': 'number.integer',
                  }),
                ).array(),
              ),
            },
          },
          description: 'Latest data about COVID-19 for selected country',
        },
      },
      summary: 'getLatestCountryDataByName',
      tags: ['Country'],
    }),
    validator('query', type({ name: 'string', 'format?': "'json' | 'xml'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/country/all',
    describeRoute({
      description: 'Get latest data from all countries.',
      operationId: 'getLatestAllCountries',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'confirmed?': 'number.integer',
                    'country?': 'string',
                    'critical?': 'number.integer',
                    'deaths?': 'number.integer',
                    'lastChange?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    'lastUpdate?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    'latitude?': type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38),
                    'longitude?': type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38),
                    'recovered?': 'number.integer',
                  }),
                ).array(),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(
                  type({
                    'confirmed?': 'number.integer',
                    'country?': 'string',
                    'critical?': 'number.integer',
                    'deaths?': 'number.integer',
                    'lastChange?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    'lastUpdate?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    'latitude?': type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38),
                    'longitude?': type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38),
                    'recovered?': 'number.integer',
                  }),
                ).array(),
              ),
            },
          },
          description: 'Returns all countries with latest data about COVID-19',
        },
      },
      summary: 'getLatestAllCountries',
      tags: ['Country'],
    }),
    validator('query', type({ 'format?': "'json' | 'xml'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/country/code',
    describeRoute({
      description:
        'Get latest data for specific country. Country code and format are in parametars. Country code is in ISO 3166-1 standard. It can be 2 chars (Alpha-2) or 3 chars (Alpha-3) type.',
      operationId: 'getLatestCountryDataByCode',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'confirmed?': 'number.integer',
                    'country?': 'string',
                    'critical?': 'number.integer',
                    'deaths?': 'number.integer',
                    'lastChange?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    'lastUpdate?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    'latitude?': type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38),
                    'longitude?': type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38),
                    'recovered?': 'number.integer',
                  }),
                ).array(),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(
                  type({
                    'confirmed?': 'number.integer',
                    'country?': 'string',
                    'critical?': 'number.integer',
                    'deaths?': 'number.integer',
                    'lastChange?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    'lastUpdate?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    'latitude?': type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38),
                    'longitude?': type('number')
                      .atLeast(-3.4028234663852886e38)
                      .atMost(3.4028234663852886e38),
                    'recovered?': 'number.integer',
                  }),
                ).array(),
              ),
            },
          },
          description: 'Latest data about COVID-19 for selected country',
        },
      },
      summary: 'getLatestCountryDataByCode',
      tags: ['Country'],
    }),
    validator('query', type({ code: 'string', 'format?': "'json' | 'xml'" })),
    (c) => { throw new Error('Not implemented') },
  )
