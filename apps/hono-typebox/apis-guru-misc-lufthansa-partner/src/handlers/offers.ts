import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const offersHandler = new Hono()
  .get(
    '/offers/fares/allfares',
    tbValidator(
      'query',
      Type.Object({
        catalogues: Type.String(),
        origin: Type.String(),
        destination: Type.String(),
        'travel-date': Type.String(),
        'return-date': Type.Optional(Type.String()),
        'cabin-class': Type.Optional(Type.String({ default: 'economy' })),
        travelers: Type.Optional(Type.String()),
        'fare-family': Type.Optional(Type.String({ default: 'smart' })),
        trackingid: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ accept: Type.Optional(Type.String({ default: 'application/json' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/bestfares',
    tbValidator(
      'query',
      Type.Object({
        catalogues: Type.String(),
        origin: Type.String(),
        destination: Type.String(),
        'travel-date': Type.String(),
        'trip-duration': Type.String(),
        range: Type.String(),
        'cabin-class': Type.Optional(Type.String()),
        country: Type.Optional(Type.String()),
        trackingid: Type.Optional(Type.String()),
        'fare-family': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ accept: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/deeplink',
    tbValidator(
      'query',
      Type.Object({
        catalogues: Type.String(),
        trackingid: Type.String(),
        country: Type.String(),
        lang: Type.String(),
        origin: Type.Optional(Type.String()),
        'origin-name': Type.Optional(Type.String()),
        destination: Type.Optional(Type.String()),
        'destination-name': Type.Optional(Type.String()),
        'travel-date': Type.Optional(Type.String()),
        'return-date': Type.Optional(Type.String()),
        'cabin-class': Type.Optional(Type.String()),
        'outbound-segments': Type.Optional(Type.String()),
        'return-segments': Type.Optional(Type.String()),
        travelers: Type.Optional(Type.String()),
        fare: Type.Optional(Type.String()),
        'net-fare': Type.Optional(Type.String()),
        'fare-currency': Type.Optional(Type.String()),
        partnerid: Type.Optional(Type.String()),
        'encryption-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ accept: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/deeplink/ffp',
    tbValidator(
      'query',
      Type.Object({
        catalogues: Type.String(),
        origin: Type.String(),
        destination: Type.String(),
        'travel-date': Type.String(),
        trackingid: Type.String(),
        country: Type.String(),
        lang: Type.String(),
        'return-date': Type.Optional(Type.String()),
        'cabin-class': Type.Optional(Type.String()),
        travelers: Type.Optional(Type.String()),
        partnerid: Type.Optional(Type.String()),
        'encryption-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ accept: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/deeplink/itco',
    tbValidator(
      'query',
      Type.Object({
        catalogues: Type.String(),
        origin: Type.String(),
        destination: Type.String(),
        'travel-date': Type.String(),
        'outbound-segments': Type.String(),
        fare: Type.String(),
        'fare-currency': Type.String(),
        trackingid: Type.String(),
        country: Type.String(),
        lang: Type.String(),
        'return-date': Type.Optional(Type.String()),
        'cabin-class': Type.Optional(Type.String()),
        'return-segments': Type.Optional(Type.String()),
        travelers: Type.Optional(Type.String()),
        'net-fare': Type.Optional(Type.String()),
        partnerid: Type.Optional(Type.String()),
        'encryption-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ accept: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/fares',
    tbValidator(
      'query',
      Type.Object({
        catalogues: Type.String(),
        segments: Type.String(),
        carriers: Type.String(),
        travelers: Type.Optional(Type.String()),
        'fare-types': Type.Optional(Type.String({ default: 'basic' })),
      }),
    ),
    tbValidator('header', Type.Object({ accept: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/lowestfares',
    tbValidator(
      'query',
      Type.Object({
        catalogues: Type.String(),
        origin: Type.String(),
        destination: Type.String(),
        'travel-date': Type.String(),
        'return-date': Type.Optional(Type.String()),
        'cabin-class': Type.Optional(Type.String()),
        travelers: Type.Optional(Type.String()),
        'fare-family': Type.Optional(Type.String({ default: 'basic' })),
        country: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ accept: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/subscriptions',
    tbValidator(
      'query',
      Type.Object({
        origin: Type.String(),
        destination: Type.String(),
        'cabin-class': Type.String(),
        'trip-duration': Type.String(),
        email: Type.String(),
        lang: Type.String(),
        country: Type.Optional(Type.String()),
        trackingid: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ accept: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/ond/route/:origin/:destination',
    tbValidator('param', Type.Object({ origin: Type.String(), destination: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        catalogues: Type.Optional(Type.String({ default: 'LH' })),
        limit: Type.Optional(Type.String()),
        offset: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ accept: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/ond/status',
    tbValidator(
      'query',
      Type.Object({
        catalogues: Type.Optional(Type.String({ default: 'LH' })),
        'new-routes': Type.Optional(Type.String()),
        'old-routes': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ accept: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/ond/top',
    tbValidator(
      'query',
      Type.Object({
        catalogues: Type.Optional(Type.String({ default: 'LH' })),
        origin: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ accept: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
