import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const offersHandler = new Hono()
  .get(
    '/offers/fares/allfares',
    describeRoute({
      description:
        'Retrieves all available fares for a specific Origin & Destination pair on a given date. Available fares are: One-way and Return for 4U. Return only for OS',
      operationId: 'All Fares',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.string()) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'All Fares',
      tags: ['Offers'],
    }),
    validator(
      'query',
      v.object({
        catalogues: v.string(),
        origin: v.string(),
        destination: v.string(),
        'travel-date': v.string(),
        'return-date': v.optional(v.string()),
        'cabin-class': v.optional(v.string(), 'economy'),
        travelers: v.optional(v.string()),
        'fare-family': v.optional(v.string(), 'smart'),
        trackingid: v.optional(v.string()),
      }),
    ),
    validator('header', v.object({ accept: v.optional(v.string(), 'application/json') })),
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
          content: { 'application/json': { schema: resolver(v.string()) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Best Fares',
      tags: ['Offers'],
    }),
    validator(
      'query',
      v.object({
        catalogues: v.string(),
        origin: v.string(),
        destination: v.string(),
        'travel-date': v.string(),
        'trip-duration': v.string(),
        range: v.string(),
        'cabin-class': v.optional(v.string()),
        country: v.optional(v.string()),
        trackingid: v.optional(v.string()),
        'fare-family': v.optional(v.string()),
      }),
    ),
    validator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/deeplink',
    describeRoute({
      description: 'Returns valid deep links for the provided input parameters',
      operationId: 'Deep Links',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.string()) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Deep Links',
      tags: ['Offers'],
    }),
    validator(
      'query',
      v.object({
        catalogues: v.string(),
        trackingid: v.string(),
        country: v.string(),
        lang: v.string(),
        origin: v.optional(v.string()),
        'origin-name': v.optional(v.string()),
        destination: v.optional(v.string()),
        'destination-name': v.optional(v.string()),
        'travel-date': v.optional(v.string()),
        'return-date': v.optional(v.string()),
        'cabin-class': v.optional(v.string()),
        'outbound-segments': v.optional(v.string()),
        'return-segments': v.optional(v.string()),
        travelers: v.optional(v.string()),
        fare: v.optional(v.string()),
        'net-fare': v.optional(v.string()),
        'fare-currency': v.optional(v.string()),
        partnerid: v.optional(v.string()),
        'encryption-key': v.optional(v.string()),
      }),
    ),
    validator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/deeplink/ffp',
    describeRoute({
      description: 'Returns valid LH deep links (FFP - links to flight selection screen on LH.COM)',
      operationId: 'LH Deep Links - FFP',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.string()) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'LH Deep Links - FFP',
      tags: ['Offers'],
    }),
    validator(
      'query',
      v.object({
        catalogues: v.string(),
        origin: v.string(),
        destination: v.string(),
        'travel-date': v.string(),
        trackingid: v.string(),
        country: v.string(),
        lang: v.string(),
        'return-date': v.optional(v.string()),
        'cabin-class': v.optional(v.string()),
        travelers: v.optional(v.string()),
        partnerid: v.optional(v.string()),
        'encryption-key': v.optional(v.string()),
      }),
    ),
    validator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/deeplink/itco',
    describeRoute({
      description: 'Returns valid LH deep links (ITCO - links to shopping cart on LH.COM)',
      operationId: 'LH Deep Links - ITCO',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.string()) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'LH Deep Links - ITCO',
      tags: ['Offers'],
    }),
    validator(
      'query',
      v.object({
        catalogues: v.string(),
        origin: v.string(),
        destination: v.string(),
        'travel-date': v.string(),
        'outbound-segments': v.string(),
        fare: v.string(),
        'fare-currency': v.string(),
        trackingid: v.string(),
        country: v.string(),
        lang: v.string(),
        'return-date': v.optional(v.string()),
        'cabin-class': v.optional(v.string()),
        'return-segments': v.optional(v.string()),
        travelers: v.optional(v.string()),
        'net-fare': v.optional(v.string()),
        partnerid: v.optional(v.string()),
        'encryption-key': v.optional(v.string()),
      }),
    ),
    validator('header', v.object({ accept: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.string()) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Fares',
      tags: ['Offers'],
    }),
    validator(
      'query',
      v.object({
        catalogues: v.string(),
        segments: v.string(),
        carriers: v.string(),
        travelers: v.optional(v.string()),
        'fare-types': v.optional(v.string(), 'basic'),
      }),
    ),
    validator('header', v.object({ accept: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.string()) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Lowest Fares',
      tags: ['Offers'],
    }),
    validator(
      'query',
      v.object({
        catalogues: v.string(),
        origin: v.string(),
        destination: v.string(),
        'travel-date': v.string(),
        'return-date': v.optional(v.string()),
        'cabin-class': v.optional(v.string()),
        travelers: v.optional(v.string()),
        'fare-family': v.optional(v.string(), 'basic'),
        country: v.optional(v.string()),
      }),
    ),
    validator('header', v.object({ accept: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.string()) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Fares Subscriptions',
      tags: ['Offers'],
    }),
    validator(
      'query',
      v.object({
        origin: v.string(),
        destination: v.string(),
        'cabin-class': v.string(),
        'trip-duration': v.string(),
        email: v.string(),
        lang: v.string(),
        country: v.optional(v.string()),
        trackingid: v.optional(v.string()),
      }),
    ),
    validator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/ond/route/:origin/:destination',
    describeRoute({
      description: 'Returns LH route origin & destination information',
      operationId: 'OND Route',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.string()) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'OND Route',
      tags: ['Offers'],
    }),
    validator('param', v.object({ origin: v.string(), destination: v.string() })),
    validator(
      'query',
      v.object({
        catalogues: v.optional(v.string(), 'LH'),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    ),
    validator('header', v.object({ accept: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.string()) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'OND Status',
      tags: ['Offers'],
    }),
    validator(
      'query',
      v.object({
        catalogues: v.optional(v.string(), 'LH'),
        'new-routes': v.optional(v.string()),
        'old-routes': v.optional(v.string()),
      }),
    ),
    validator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/ond/top',
    describeRoute({
      description: 'Returns LH Top routes per country or across all countries',
      operationId: 'Top OND',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.string()) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Top OND',
      tags: ['Offers'],
    }),
    validator(
      'query',
      v.object({ catalogues: v.optional(v.string(), 'LH'), origin: v.optional(v.string()) }),
    ),
    validator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
