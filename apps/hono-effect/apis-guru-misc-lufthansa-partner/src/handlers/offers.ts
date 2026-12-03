import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const offersHandler = new Hono()
  .get(
    '/offers/fares/allfares',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalogues: Schema.String,
          origin: Schema.String,
          destination: Schema.String,
          'travel-date': Schema.String,
          'return-date': Schema.optionalKey(Schema.String),
          'cabin-class': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('economy')),
          ),
          travelers: Schema.optionalKey(Schema.String),
          'fare-family': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('smart')),
          ),
          trackingid: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/bestfares',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalogues: Schema.String,
          origin: Schema.String,
          destination: Schema.String,
          'travel-date': Schema.String,
          'trip-duration': Schema.String,
          range: Schema.String,
          'cabin-class': Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          trackingid: Schema.optionalKey(Schema.String),
          'fare-family': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/deeplink',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalogues: Schema.String,
          trackingid: Schema.String,
          country: Schema.String,
          lang: Schema.String,
          origin: Schema.optionalKey(Schema.String),
          'origin-name': Schema.optionalKey(Schema.String),
          destination: Schema.optionalKey(Schema.String),
          'destination-name': Schema.optionalKey(Schema.String),
          'travel-date': Schema.optionalKey(Schema.String),
          'return-date': Schema.optionalKey(Schema.String),
          'cabin-class': Schema.optionalKey(Schema.String),
          'outbound-segments': Schema.optionalKey(Schema.String),
          'return-segments': Schema.optionalKey(Schema.String),
          travelers: Schema.optionalKey(Schema.String),
          fare: Schema.optionalKey(Schema.String),
          'net-fare': Schema.optionalKey(Schema.String),
          'fare-currency': Schema.optionalKey(Schema.String),
          partnerid: Schema.optionalKey(Schema.String),
          'encryption-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/deeplink/ffp',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalogues: Schema.String,
          origin: Schema.String,
          destination: Schema.String,
          'travel-date': Schema.String,
          trackingid: Schema.String,
          country: Schema.String,
          lang: Schema.String,
          'return-date': Schema.optionalKey(Schema.String),
          'cabin-class': Schema.optionalKey(Schema.String),
          travelers: Schema.optionalKey(Schema.String),
          partnerid: Schema.optionalKey(Schema.String),
          'encryption-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/deeplink/itco',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalogues: Schema.String,
          origin: Schema.String,
          destination: Schema.String,
          'travel-date': Schema.String,
          'outbound-segments': Schema.String,
          fare: Schema.String,
          'fare-currency': Schema.String,
          trackingid: Schema.String,
          country: Schema.String,
          lang: Schema.String,
          'return-date': Schema.optionalKey(Schema.String),
          'cabin-class': Schema.optionalKey(Schema.String),
          'return-segments': Schema.optionalKey(Schema.String),
          travelers: Schema.optionalKey(Schema.String),
          'net-fare': Schema.optionalKey(Schema.String),
          partnerid: Schema.optionalKey(Schema.String),
          'encryption-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/fares',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalogues: Schema.String,
          segments: Schema.String,
          carriers: Schema.String,
          travelers: Schema.optionalKey(Schema.String),
          'fare-types': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('basic'))),
        }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/lowestfares',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalogues: Schema.String,
          origin: Schema.String,
          destination: Schema.String,
          'travel-date': Schema.String,
          'return-date': Schema.optionalKey(Schema.String),
          'cabin-class': Schema.optionalKey(Schema.String),
          travelers: Schema.optionalKey(Schema.String),
          'fare-family': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('basic')),
          ),
          country: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/subscriptions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          origin: Schema.String,
          destination: Schema.String,
          'cabin-class': Schema.String,
          'trip-duration': Schema.String,
          email: Schema.String,
          lang: Schema.String,
          country: Schema.optionalKey(Schema.String),
          trackingid: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/ond/route/:origin/:destination',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ origin: Schema.String, destination: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalogues: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('LH'))),
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/ond/status',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalogues: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('LH'))),
          'new-routes': Schema.optionalKey(Schema.String),
          'old-routes': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/ond/top',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalogues: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('LH'))),
          origin: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
