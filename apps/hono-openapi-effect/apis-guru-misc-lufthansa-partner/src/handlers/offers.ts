import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const offersHandler = new Hono()
  .get(
    '/offers/fares/allfares',
    describeRoute({
      description:
        'Retrieves all available fares for a specific Origin & Destination pair on a given date. Available fares are: One-way and Return for 4U. Return only for OS',
      operationId: 'All Fares',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'All Fares',
      tags: ['Offers'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description:
        'Retrieve best fares for the requested journey across multiple days or multiple months.',
      operationId: 'Best Fares',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Best Fares',
      tags: ['Offers'],
    }),
    validator(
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
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/deeplink',
    describeRoute({
      description: 'Returns valid deep links for the provided input parameters',
      operationId: 'Deep Links',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Deep Links',
      tags: ['Offers'],
    }),
    validator(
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
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/deeplink/ffp',
    describeRoute({
      description: 'Returns valid LH deep links (FFP - links to flight selection screen on LH.COM)',
      operationId: 'LH Deep Links - FFP',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'LH Deep Links - FFP',
      tags: ['Offers'],
    }),
    validator(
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
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/deeplink/itco',
    describeRoute({
      description: 'Returns valid LH deep links (ITCO - links to shopping cart on LH.COM)',
      operationId: 'LH Deep Links - ITCO',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'LH Deep Links - ITCO',
      tags: ['Offers'],
    }),
    validator(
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
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/fares',
    describeRoute({
      description:
        'Retrieve all available fares per fare family for a specific Origin & Destination on a given date',
      operationId: 'Fares',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Fares',
      tags: ['Offers'],
    }),
    validator(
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
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/lowestfares',
    describeRoute({
      description:
        'Retrieve lowest fare for a specific Origin & Destination pair on a given date. Available fares are: One-way and Return for 4U. Return only for OS & LH',
      operationId: 'Lowest Fares',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Lowest Fares',
      tags: ['Offers'],
    }),
    validator(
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
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/subscriptions',
    describeRoute({
      description:
        'Create a subscription for best price O&D. Receive regular updates on lowest fares',
      operationId: 'Fares Subscriptions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Fares Subscriptions',
      tags: ['Offers'],
    }),
    validator(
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
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/ond/route/:origin/:destination',
    describeRoute({
      description: 'Returns LH route origin & destination information',
      operationId: 'OND Route',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'OND Route',
      tags: ['Offers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ origin: Schema.String, destination: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalogues: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('LH'))),
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/ond/status',
    describeRoute({
      description:
        'Returns LH network route status information. Search for recently added or retired routes',
      operationId: 'OND Status',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'OND Status',
      tags: ['Offers'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalogues: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('LH'))),
          'new-routes': Schema.optionalKey(Schema.String),
          'old-routes': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/ond/top',
    describeRoute({
      description: 'Returns LH Top routes per country or across all countries',
      operationId: 'Top OND',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Top OND',
      tags: ['Offers'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalogues: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('LH'))),
          origin: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
