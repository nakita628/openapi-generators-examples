import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const offersHandler = new Hono()
  .get(
    '/offers/fares/allfares',
    describeRoute({
      description:
        'Retrieves all available fares for a specific Origin & Destination pair on a given date. Available fares are: One-way and Return for 4U. Return only for OS',
      operationId: 'All Fares',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('string')) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'All Fares',
      tags: ['Offers'],
    }),
    validator(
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
    validator('header', type({ 'accept?': 'string' })),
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
          content: { 'application/json': { schema: resolver(type('string')) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Best Fares',
      tags: ['Offers'],
    }),
    validator(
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
    validator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/deeplink',
    describeRoute({
      description: 'Returns valid deep links for the provided input parameters',
      operationId: 'Deep Links',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('string')) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Deep Links',
      tags: ['Offers'],
    }),
    validator(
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
    validator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/deeplink/ffp',
    describeRoute({
      description: 'Returns valid LH deep links (FFP - links to flight selection screen on LH.COM)',
      operationId: 'LH Deep Links - FFP',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('string')) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'LH Deep Links - FFP',
      tags: ['Offers'],
    }),
    validator(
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
    validator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/deeplink/itco',
    describeRoute({
      description: 'Returns valid LH deep links (ITCO - links to shopping cart on LH.COM)',
      operationId: 'LH Deep Links - ITCO',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('string')) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'LH Deep Links - ITCO',
      tags: ['Offers'],
    }),
    validator(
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
    validator('header', type({ accept: 'string' })),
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
          content: { 'application/json': { schema: resolver(type('string')) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Fares',
      tags: ['Offers'],
    }),
    validator(
      'query',
      type({
        catalogues: 'string',
        segments: 'string',
        carriers: 'string',
        'travelers?': 'string',
        'fare-types?': 'string',
      }),
    ),
    validator('header', type({ accept: 'string' })),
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
          content: { 'application/json': { schema: resolver(type('string')) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Lowest Fares',
      tags: ['Offers'],
    }),
    validator(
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
    validator('header', type({ accept: 'string' })),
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
          content: { 'application/json': { schema: resolver(type('string')) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Fares Subscriptions',
      tags: ['Offers'],
    }),
    validator(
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
    validator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/ond/route/:origin/:destination',
    describeRoute({
      description: 'Returns LH route origin & destination information',
      operationId: 'OND Route',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('string')) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'OND Route',
      tags: ['Offers'],
    }),
    validator('param', type({ origin: 'string', destination: 'string' })),
    validator('query', type({ 'catalogues?': 'string', 'limit?': 'string', 'offset?': 'string' })),
    validator('header', type({ accept: 'string' })),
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
          content: { 'application/json': { schema: resolver(type('string')) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'OND Status',
      tags: ['Offers'],
    }),
    validator(
      'query',
      type({ 'catalogues?': 'string', 'new-routes?': 'string', 'old-routes?': 'string' }),
    ),
    validator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/ond/top',
    describeRoute({
      description: 'Returns LH Top routes per country or across all countries',
      operationId: 'Top OND',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('string')) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Top OND',
      tags: ['Offers'],
    }),
    validator('query', type({ 'catalogues?': 'string', 'origin?': 'string' })),
    validator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
