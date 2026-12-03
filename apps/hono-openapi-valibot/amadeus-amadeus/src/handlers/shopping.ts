import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        originLocationCode: v.pipe(v.string(), v.regex(/[A-Z]{3}/)),
        destinationLocationCode: v.pipe(v.string(), v.regex(/[A-Z]{3}/)),
        departureDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        returnDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        adults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 9 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(9),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        children: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9),
          ),
        ),
        infants: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9),
          ),
        ),
        travelClass: v.optional(v.picklist(['ECONOMY', 'PREMIUM_ECONOMY', 'BUSINESS', 'FIRST'])),
        includedAirlineCodes: v.optional(v.pipe(v.string(), v.regex(/[0-9A-Z]{2}/))),
        excludedAirlineCodes: v.optional(v.pipe(v.string(), v.regex(/[0-9A-Z]{2}/))),
        nonStop: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        currencyCode: v.optional(v.pipe(v.string(), v.regex(/[A-Z]{3}/))),
        maxPrice: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        max: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '250',
          ),
          v.metadata({ default: 250 }),
        ),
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
    validator('header', v.object({ 'x-http-method-override': v.optional(v.string(), 'GET') })),
    validator('json', GetFlightOffersQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
