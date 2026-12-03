import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const offersHandler = new Hono()
  .get(
    '/offers/fares/allfares',
    describeRoute({
      description:
        'Retrieves all available fares for a specific Origin & Destination pair on a given date. Available fares are: One-way and Return for 4U. Return only for OS',
      operationId: 'All Fares',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.string()) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'All Fares',
      tags: ['Offers'],
    }),
    validator(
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
    validator(
      'header',
      z.object({ accept: z.string().default('application/json').exactOptional() }),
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
          content: { 'application/json': { schema: resolver(z.string()) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Best Fares',
      tags: ['Offers'],
    }),
    validator(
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
    validator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/deeplink',
    describeRoute({
      description: 'Returns valid deep links for the provided input parameters',
      operationId: 'Deep Links',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.string()) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Deep Links',
      tags: ['Offers'],
    }),
    validator(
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
    validator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/deeplink/ffp',
    describeRoute({
      description: 'Returns valid LH deep links (FFP - links to flight selection screen on LH.COM)',
      operationId: 'LH Deep Links - FFP',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.string()) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'LH Deep Links - FFP',
      tags: ['Offers'],
    }),
    validator(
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
    validator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/fares/deeplink/itco',
    describeRoute({
      description: 'Returns valid LH deep links (ITCO - links to shopping cart on LH.COM)',
      operationId: 'LH Deep Links - ITCO',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.string()) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'LH Deep Links - ITCO',
      tags: ['Offers'],
    }),
    validator(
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
    validator('header', z.object({ accept: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.string()) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Fares',
      tags: ['Offers'],
    }),
    validator(
      'query',
      z.object({
        catalogues: z.string(),
        segments: z.string(),
        carriers: z.string(),
        travelers: z.string().exactOptional(),
        'fare-types': z.string().default('basic').exactOptional(),
      }),
    ),
    validator('header', z.object({ accept: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.string()) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Lowest Fares',
      tags: ['Offers'],
    }),
    validator(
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
    validator('header', z.object({ accept: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.string()) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Fares Subscriptions',
      tags: ['Offers'],
    }),
    validator(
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
    validator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/ond/route/:origin/:destination',
    describeRoute({
      description: 'Returns LH route origin & destination information',
      operationId: 'OND Route',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.string()) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'OND Route',
      tags: ['Offers'],
    }),
    validator('param', z.object({ origin: z.string(), destination: z.string() })),
    validator(
      'query',
      z.object({
        catalogues: z.string().default('LH').exactOptional(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ accept: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.string()) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'OND Status',
      tags: ['Offers'],
    }),
    validator(
      'query',
      z.object({
        catalogues: z.string().default('LH').exactOptional(),
        'new-routes': z.string().exactOptional(),
        'old-routes': z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/offers/ond/top',
    describeRoute({
      description: 'Returns LH Top routes per country or across all countries',
      operationId: 'Top OND',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.string()) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Top OND',
      tags: ['Offers'],
    }),
    validator(
      'query',
      z.object({
        catalogues: z.string().default('LH').exactOptional(),
        origin: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ accept: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
