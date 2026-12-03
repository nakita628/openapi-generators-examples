import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const offersHandler = new Hono()
  .get(
    '/offers/fares/allfares',
    describeRoute({
      description:
        'Retrieves all available fares for a specific Origin & Destination pair on a given date. Available fares are: One-way and Return for 4U. Return only for OS',
      operationId: 'All Fares',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'All Fares',
      tags: ['Offers'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ accept: Type.Optional(Type.String({ default: 'application/json' })) }),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Best Fares',
      tags: ['Offers'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/deeplink',
    describeRoute({
      description: 'Returns valid deep links for the provided input parameters',
      operationId: 'Deep Links',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Deep Links',
      tags: ['Offers'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/deeplink/ffp',
    describeRoute({
      description: 'Returns valid LH deep links (FFP - links to flight selection screen on LH.COM)',
      operationId: 'LH Deep Links - FFP',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'LH Deep Links - FFP',
      tags: ['Offers'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/deeplink/itco',
    describeRoute({
      description: 'Returns valid LH deep links (ITCO - links to shopping cart on LH.COM)',
      operationId: 'LH Deep Links - ITCO',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'LH Deep Links - ITCO',
      tags: ['Offers'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Fares',
      tags: ['Offers'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          catalogues: Type.String(),
          segments: Type.String(),
          carriers: Type.String(),
          travelers: Type.Optional(Type.String()),
          'fare-types': Type.Optional(Type.String({ default: 'basic' })),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Lowest Fares',
      tags: ['Offers'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Fares Subscriptions',
      tags: ['Offers'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/ond/route/:origin/:destination',
    describeRoute({
      description: 'Returns LH route origin & destination information',
      operationId: 'OND Route',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'OND Route',
      tags: ['Offers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ origin: Type.String(), destination: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          catalogues: Type.Optional(Type.String({ default: 'LH' })),
          limit: Type.Optional(Type.String()),
          offset: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'OND Status',
      tags: ['Offers'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          catalogues: Type.Optional(Type.String({ default: 'LH' })),
          'new-routes': Type.Optional(Type.String()),
          'old-routes': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/ond/top',
    describeRoute({
      description: 'Returns LH Top routes per country or across all countries',
      operationId: 'Top OND',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Top OND',
      tags: ['Offers'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          catalogues: Type.Optional(Type.String({ default: 'LH' })),
          origin: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ accept: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
