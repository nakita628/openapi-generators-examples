import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GetFlightOffersQuerySchema } from '../components'

export const shoppingHandler = new Hono()
  .get(
    '/shopping/flight-offers',
    sValidator(
      'query',
      z.object({
        originLocationCode: z.string().regex(/[A-Z]{3}/),
        destinationLocationCode: z.string().regex(/[A-Z]{3}/),
        departureDate: z.iso.date(),
        returnDate: z.iso.date().exactOptional(),
        adults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(9),
          )
          .default(1),
        children: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9),
          )
          .exactOptional(),
        infants: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9),
          )
          .exactOptional(),
        travelClass: z.enum(['ECONOMY', 'PREMIUM_ECONOMY', 'BUSINESS', 'FIRST']).exactOptional(),
        includedAirlineCodes: z
          .string()
          .regex(/[0-9A-Z]{2}/)
          .exactOptional(),
        excludedAirlineCodes: z
          .string()
          .regex(/[0-9A-Z]{2}/)
          .exactOptional(),
        nonStop: z.stringbool().default(false).exactOptional(),
        currencyCode: z
          .string()
          .regex(/[A-Z]{3}/)
          .exactOptional(),
        maxPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(250)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shopping/flight-offers',
    sValidator('header', z.object({ 'x-http-method-override': z.string().default('GET') })),
    sValidator('json', GetFlightOffersQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
