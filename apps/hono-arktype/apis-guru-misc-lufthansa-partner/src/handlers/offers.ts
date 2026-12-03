import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const offersHandler = new Hono()
  .get(
    '/offers/fares/allfares',
    sValidator(
      'query',
      type({
        catalogues: 'string',
        origin: 'string',
        destination: 'string',
        'travel-date': 'string',
        'return-date?': 'string',
        'cabin-class?': 'string',
        'travelers?': 'string',
        'fare-family?': 'string',
        'trackingid?': 'string',
      }),
    ),
    sValidator('header', type({ 'accept?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/bestfares',
    sValidator(
      'query',
      type({
        catalogues: 'string',
        origin: 'string',
        destination: 'string',
        'travel-date': 'string',
        'trip-duration': 'string',
        range: 'string',
        'cabin-class?': 'string',
        'country?': 'string',
        'trackingid?': 'string',
        'fare-family?': 'string',
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/deeplink',
    sValidator(
      'query',
      type({
        catalogues: 'string',
        trackingid: 'string',
        country: 'string',
        lang: 'string',
        'origin?': 'string',
        'origin-name?': 'string',
        'destination?': 'string',
        'destination-name?': 'string',
        'travel-date?': 'string',
        'return-date?': 'string',
        'cabin-class?': 'string',
        'outbound-segments?': 'string',
        'return-segments?': 'string',
        'travelers?': 'string',
        'fare?': 'string',
        'net-fare?': 'string',
        'fare-currency?': 'string',
        'partnerid?': 'string',
        'encryption-key?': 'string',
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/deeplink/ffp',
    sValidator(
      'query',
      type({
        catalogues: 'string',
        origin: 'string',
        destination: 'string',
        'travel-date': 'string',
        trackingid: 'string',
        country: 'string',
        lang: 'string',
        'return-date?': 'string',
        'cabin-class?': 'string',
        'travelers?': 'string',
        'partnerid?': 'string',
        'encryption-key?': 'string',
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/deeplink/itco',
    sValidator(
      'query',
      type({
        catalogues: 'string',
        origin: 'string',
        destination: 'string',
        'travel-date': 'string',
        'outbound-segments': 'string',
        fare: 'string',
        'fare-currency': 'string',
        trackingid: 'string',
        country: 'string',
        lang: 'string',
        'return-date?': 'string',
        'cabin-class?': 'string',
        'return-segments?': 'string',
        'travelers?': 'string',
        'net-fare?': 'string',
        'partnerid?': 'string',
        'encryption-key?': 'string',
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/fares',
    sValidator(
      'query',
      type({
        catalogues: 'string',
        segments: 'string',
        carriers: 'string',
        'travelers?': 'string',
        'fare-types?': 'string',
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/lowestfares',
    sValidator(
      'query',
      type({
        catalogues: 'string',
        origin: 'string',
        destination: 'string',
        'travel-date': 'string',
        'return-date?': 'string',
        'cabin-class?': 'string',
        'travelers?': 'string',
        'fare-family?': 'string',
        'country?': 'string',
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/subscriptions',
    sValidator(
      'query',
      type({
        origin: 'string',
        destination: 'string',
        'cabin-class': 'string',
        'trip-duration': 'string',
        email: 'string',
        lang: 'string',
        'country?': 'string',
        'trackingid?': 'string',
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/ond/route/:origin/:destination',
    sValidator('param', type({ origin: 'string', destination: 'string' })),
    sValidator('query', type({ 'catalogues?': 'string', 'limit?': 'string', 'offset?': 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/ond/status',
    sValidator(
      'query',
      type({ 'catalogues?': 'string', 'new-routes?': 'string', 'old-routes?': 'string' }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/ond/top',
    sValidator('query', type({ 'catalogues?': 'string', 'origin?': 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
