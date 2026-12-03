import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const offersHandler = new Hono()
  .get(
    '/offers/fares/allfares',
    sValidator(
      'query',
      z.object({
        catalogues: z.string(),
        origin: z.string(),
        destination: z.string(),
        'travel-date': z.string(),
        'return-date': z.string().exactOptional(),
        'cabin-class': z.string().default('economy').exactOptional(),
        travelers: z.string().exactOptional(),
        'fare-family': z.string().default('smart').exactOptional(),
        trackingid: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/json').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/bestfares',
    sValidator(
      'query',
      z.object({
        catalogues: z.string(),
        origin: z.string(),
        destination: z.string(),
        'travel-date': z.string(),
        'trip-duration': z.string(),
        range: z.string(),
        'cabin-class': z.string().exactOptional(),
        country: z.string().exactOptional(),
        trackingid: z.string().exactOptional(),
        'fare-family': z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/deeplink',
    sValidator(
      'query',
      z.object({
        catalogues: z.string(),
        trackingid: z.string(),
        country: z.string(),
        lang: z.string(),
        origin: z.string().exactOptional(),
        'origin-name': z.string().exactOptional(),
        destination: z.string().exactOptional(),
        'destination-name': z.string().exactOptional(),
        'travel-date': z.string().exactOptional(),
        'return-date': z.string().exactOptional(),
        'cabin-class': z.string().exactOptional(),
        'outbound-segments': z.string().exactOptional(),
        'return-segments': z.string().exactOptional(),
        travelers: z.string().exactOptional(),
        fare: z.string().exactOptional(),
        'net-fare': z.string().exactOptional(),
        'fare-currency': z.string().exactOptional(),
        partnerid: z.string().exactOptional(),
        'encryption-key': z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/deeplink/ffp',
    sValidator(
      'query',
      z.object({
        catalogues: z.string(),
        origin: z.string(),
        destination: z.string(),
        'travel-date': z.string(),
        trackingid: z.string(),
        country: z.string(),
        lang: z.string(),
        'return-date': z.string().exactOptional(),
        'cabin-class': z.string().exactOptional(),
        travelers: z.string().exactOptional(),
        partnerid: z.string().exactOptional(),
        'encryption-key': z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/deeplink/itco',
    sValidator(
      'query',
      z.object({
        catalogues: z.string(),
        origin: z.string(),
        destination: z.string(),
        'travel-date': z.string(),
        'outbound-segments': z.string(),
        fare: z.string(),
        'fare-currency': z.string(),
        trackingid: z.string(),
        country: z.string(),
        lang: z.string(),
        'return-date': z.string().exactOptional(),
        'cabin-class': z.string().exactOptional(),
        'return-segments': z.string().exactOptional(),
        travelers: z.string().exactOptional(),
        'net-fare': z.string().exactOptional(),
        partnerid: z.string().exactOptional(),
        'encryption-key': z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/fares',
    sValidator(
      'query',
      z.object({
        catalogues: z.string(),
        segments: z.string(),
        carriers: z.string(),
        travelers: z.string().exactOptional(),
        'fare-types': z.string().default('basic').exactOptional(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/lowestfares',
    sValidator(
      'query',
      z.object({
        catalogues: z.string(),
        origin: z.string(),
        destination: z.string(),
        'travel-date': z.string(),
        'return-date': z.string().exactOptional(),
        'cabin-class': z.string().exactOptional(),
        travelers: z.string().exactOptional(),
        'fare-family': z.string().default('basic').exactOptional(),
        country: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/subscriptions',
    sValidator(
      'query',
      z.object({
        origin: z.string(),
        destination: z.string(),
        'cabin-class': z.string(),
        'trip-duration': z.string(),
        email: z.string(),
        lang: z.string(),
        country: z.string().exactOptional(),
        trackingid: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/ond/route/:origin/:destination',
    sValidator('param', z.object({ origin: z.string(), destination: z.string() })),
    sValidator(
      'query',
      z.object({
        catalogues: z.string().default('LH').exactOptional(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/ond/status',
    sValidator(
      'query',
      z.object({
        catalogues: z.string().default('LH').exactOptional(),
        'new-routes': z.string().exactOptional(),
        'old-routes': z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/ond/top',
    sValidator(
      'query',
      z.object({
        catalogues: z.string().default('LH').exactOptional(),
        origin: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
