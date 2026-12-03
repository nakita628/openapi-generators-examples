import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AttractionSchema,
  ClassificationSchema,
  EventSchema,
  EventImagesSchema,
  GenreSchema,
  LevelSchema,
  SegmentSchema,
  VenueSchema,
} from '../components'

export const discoveryHandler = new Hono()
  .get(
    '/discovery/v2/attractions',
    describeRoute({
      description:
        'Find attractions (artists, sports, packages, plays and so on) and filter your search by name, and much more.',
      operationId: 'find',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.array(AttractionSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Attraction Search',
    }),
    validator(
      'query',
      z.object({
        sort: z
          .string()
          .regex(/^(name|relevance),(asc|desc)$/)
          .default('relevance,desc')
          .exactOptional(),
        classificationName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .exactOptional(),
        classificationId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .exactOptional(),
        keyword: z.string().default('').exactOptional(),
        id: z.string().default('').exactOptional(),
        source: z.enum(['ticketmaster', ' universe', ' frontgate', ' tmr']).exactOptional(),
        includeTest: z.enum(['yes', ' no', ' only']).exactOptional(),
        page: z.string().default('0').exactOptional(),
        size: z.string().default('20').exactOptional(),
        locale: z.string().default('en').exactOptional(),
        includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
        includeSpellcheck: z.enum(['yes', ' no']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/attractions/:id',
    describeRoute({
      description:
        'Get details for a specific attraction using the unique identifier for the attraction.',
      operationId: 'get',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(AttractionSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Get Attraction Details',
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        locale: z.string().default('en').exactOptional(),
        includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/classifications',
    describeRoute({
      description:
        'Find classifications and filter your search by name, and much more. Classifications help define the nature of attractions and events.',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.array(ClassificationSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Classification Search',
    }),
    validator(
      'query',
      z.object({
        sort: z
          .string()
          .regex(/^name,asc|name,desc$/)
          .default('name,asc')
          .exactOptional(),
        keyword: z.string().default('').exactOptional(),
        id: z.string().default('').exactOptional(),
        source: z.enum(['ticketmaster', ' universe', ' frontgate', ' tmr']).exactOptional(),
        includeTest: z.enum(['yes', ' no', ' only']).exactOptional(),
        page: z.string().default('0').exactOptional(),
        size: z.string().default('20').exactOptional(),
        locale: z.string().default('en').exactOptional(),
        includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
        includeSpellcheck: z.enum(['yes', ' no']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/classifications/genres/:id',
    describeRoute({
      description: 'Get details for a specific genre using its unique identifier.',
      operationId: 'getGenre',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(GenreSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Get Genre Details',
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        locale: z.string().default('en').exactOptional(),
        includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/classifications/segments/:id',
    describeRoute({
      description: 'Get details for a specific segment using its unique identifier.',
      operationId: 'getSegment',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(SegmentSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Get Segment Details',
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        locale: z.string().default('en').exactOptional(),
        includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/classifications/subgenres/:id',
    describeRoute({
      description: 'Get details for a specific sub-genre using its unique identifier.',
      operationId: 'getSubgenre',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(LevelSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Get Sub-Genre Details',
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        locale: z.string().default('en').exactOptional(),
        includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/classifications/:id',
    describeRoute({
      description:
        'Get details for a specific segment, genre, or sub-genre using its unique identifier.',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(ClassificationSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Get Classification Details',
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        locale: z.string().default('en').exactOptional(),
        includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/events',
    describeRoute({
      description:
        'Find events and filter your search by location, date, availability, and much more.',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.array(EventSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Event Search',
    }),
    validator(
      'query',
      z.object({
        sort: z
          .string()
          .regex(
            /^((name|date|relevance|name,date|date,name),(asc|desc))|(distance,asc)|(onSaleStartDate,asc)|(id,asc)$/,
          )
          .default('relevance,desc')
          .exactOptional(),
        startDateTime: z.string().default('').exactOptional(),
        endDateTime: z.string().default('').exactOptional(),
        onsaleStartDateTime: z.string().default('').exactOptional(),
        onsaleOnStartDate: z.string().default('').exactOptional(),
        onsaleOnAfterStartDate: z.string().default('').exactOptional(),
        onsaleEndDateTime: z.string().default('').exactOptional(),
        city: z.string().default('').exactOptional(),
        countryCode: z.string().default('').exactOptional(),
        stateCode: z.string().default('').exactOptional(),
        postalCode: z.string().default('').exactOptional(),
        venueId: z.string().default('').exactOptional(),
        attractionId: z.string().default('').exactOptional(),
        segmentId: z.string().default('').exactOptional(),
        segmentName: z.string().default('').exactOptional(),
        classificationName: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .exactOptional(),
        classificationId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .exactOptional(),
        marketId: z
          .string()
          .regex(/^\s*$|^(\d+(,\d+)*)?$/)
          .default('')
          .exactOptional(),
        promoterId: z
          .string()
          .regex(/^\s*$|^(\d+(,\d+)*)?$/)
          .default('')
          .exactOptional(),
        dmaId: z
          .string()
          .regex(/^\s*$|^(\d+(,\d+)*)?$/)
          .default('')
          .exactOptional(),
        includeTBA: z.enum(['yes', ' no', ' only']).exactOptional(),
        includeTBD: z.enum(['yes', ' no', ' only']).exactOptional(),
        clientVisibility: z.string().default('').exactOptional(),
        latlong: z
          .string()
          .regex(
            /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
          )
          .default('')
          .exactOptional(),
        radius: z
          .string()
          .regex(/^\s*$|^0*1?\d{1,4}$/)
          .default('50')
          .exactOptional(),
        unit: z.enum(['miles', 'km']).default('miles').exactOptional(),
        geoPoint: z
          .string()
          .regex(
            /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
          )
          .default('')
          .exactOptional(),
        keyword: z.string().default('').exactOptional(),
        id: z.string().default('').exactOptional(),
        source: z.enum(['ticketmaster', ' universe', ' frontgate', ' tmr']).exactOptional(),
        includeTest: z.enum(['yes', ' no', ' only']).exactOptional(),
        page: z.string().default('0').exactOptional(),
        size: z.string().default('20').exactOptional(),
        locale: z.string().default('en').exactOptional(),
        includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
        includeSpellcheck: z.enum(['yes', ' no']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/events/:id',
    describeRoute({
      description:
        'Get details for a specific event using the unique identifier for the event. This includes the venue and location, the attraction(s), and the Ticketmaster Website URL for purchasing tickets for the event.',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(EventSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Get Event Details',
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        locale: z.string().default('en').exactOptional(),
        includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/events/:id/images',
    describeRoute({
      description: 'Get images for a specific event using the unique identifier for the event.',
      operationId: 'getImages',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(EventImagesSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Get Event Images',
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        locale: z.string().default('en').exactOptional(),
        includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/suggest',
    describeRoute({
      description: 'Find search suggestions and filter your suggestions by location, source, etc.',
      responses: {
        '200': {
          content: {
            'application/hal+json; charset=utf-8': { schema: resolver(z.string()) },
            'application/json; charset=utf-8': { schema: resolver(z.string()) },
          },
          description: 'successful operation',
        },
      },
      summary: 'Find Suggest',
      tags: ['v2'],
    }),
    validator(
      'query',
      z.object({
        keyword: z.string().default('').exactOptional(),
        source: z.enum(['ticketmaster', ' universe', ' frontgate', ' tmr']).exactOptional(),
        latlong: z
          .string()
          .regex(
            /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
          )
          .default('')
          .exactOptional(),
        radius: z
          .string()
          .regex(/^\s*$|^0*1?\d{1,4}$/)
          .default('100')
          .exactOptional(),
        unit: z.enum(['miles', 'km']).default('miles').exactOptional(),
        size: z.string().default('5').exactOptional(),
        includeFuzzy: z.enum(['yes', ' no']).exactOptional(),
        clientVisibility: z.string().default('').exactOptional(),
        countryCode: z.string().default('').exactOptional(),
        includeTBA: z.enum(['yes', ' no', ' only']).exactOptional(),
        includeTBD: z.enum(['yes', ' no', ' only']).exactOptional(),
        segmentId: z.string().default('').exactOptional(),
        geoPoint: z
          .string()
          .regex(
            /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
          )
          .default('')
          .exactOptional(),
        locale: z.string().default('en').exactOptional(),
        includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
        includeSpellcheck: z.enum(['yes', ' no']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/venues',
    describeRoute({
      description: 'Find venues and filter your search by name, and much more.',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.array(VenueSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Venue Search',
    }),
    validator(
      'query',
      z.object({
        sort: z
          .string()
          .regex(/^(name|relevance|distance),(asc|desc)$/)
          .default('relevance,desc')
          .exactOptional(),
        stateCode: z.string().default('').exactOptional(),
        countryCode: z.string().default('').exactOptional(),
        latlong: z
          .string()
          .regex(
            /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
          )
          .default('')
          .exactOptional(),
        radius: z
          .string()
          .regex(/^\s*$|^0*1?\d{1,4}$/)
          .default('50')
          .exactOptional(),
        unit: z.enum(['miles', 'km']).default('miles').exactOptional(),
        geoPoint: z
          .string()
          .regex(
            /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
          )
          .default('')
          .exactOptional(),
        keyword: z.string().default('').exactOptional(),
        id: z.string().default('').exactOptional(),
        source: z.enum(['ticketmaster', ' universe', ' frontgate', ' tmr']).exactOptional(),
        includeTest: z.enum(['yes', ' no', ' only']).exactOptional(),
        page: z.string().default('0').exactOptional(),
        size: z.string().default('20').exactOptional(),
        locale: z.string().default('en').exactOptional(),
        includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
        includeSpellcheck: z.enum(['yes', ' no']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/venues/:id',
    describeRoute({
      description: 'Get details for a specific venue using the unique identifier for the venue.',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(VenueSchema) } },
          description: 'successful operation',
        },
      },
      summary: 'Get Venue Details',
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        locale: z.string().default('en').exactOptional(),
        includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
