import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  GetFlightOffersQuerySchema,
  _500Response,
  _400SearchResponse,
  GETAirOffersReplyResponse,
  ReturnAirOffersResponse,
} from '../components'

export const shoppingHandler = new Hono()
  .get(
    '/shopping/flight-offers',
    describeRoute({
      description: '',
      operationId: 'getFlightOffers',
      responses: {
        '200': GETAirOffersReplyResponse,
        '400': _400SearchResponse,
        default: _500Response,
      },
      summary: 'Return list of Flight Offers based on searching criteria.',
      tags: ['Shopping'],
    }),
    validator(
      'query',
      type({
        originLocationCode: type('string').and(/[A-Z]{3}/),
        destinationLocationCode: type('string').and(/[A-Z]{3}/),
        departureDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'returnDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        adults: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 9'),
        'children?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9'),
        'infants?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9'),
        'travelClass?': "'ECONOMY' | 'PREMIUM_ECONOMY' | 'BUSINESS' | 'FIRST'",
        'includedAirlineCodes?': type('string').and(/[0-9A-Z]{2}/),
        'excludedAirlineCodes?': type('string').and(/[0-9A-Z]{2}/),
        'nonStop?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'currencyCode?': type('string').and(/[A-Z]{3}/),
        'maxPrice?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'max?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shopping/flight-offers',
    describeRoute({
      description: '',
      operationId: 'searchFlightOffers',
      responses: {
        '200': ReturnAirOffersResponse,
        '400': _400SearchResponse,
        default: _500Response,
      },
      summary: 'Return list of Flight Offers based on posted searching criteria.',
      tags: ['Shopping'],
    }),
    validator('header', type({ 'x-http-method-override': 'string' })),
    validator('json', GetFlightOffersQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
