import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { '*/*': { schema: resolver(v.array(AttractionSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Attraction Search',
    }),
    validator(
      'query',
      v.object({
        sort: v.optional(
          v.pipe(v.string(), v.regex(/^(name|relevance),(asc|desc)$/)),
          'relevance,desc',
        ),
        classificationName: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
        ),
        classificationId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
        ),
        keyword: v.optional(v.string(), ''),
        id: v.optional(v.string(), ''),
        source: v.optional(v.picklist(['ticketmaster', ' universe', ' frontgate', ' tmr'])),
        includeTest: v.optional(v.picklist(['yes', ' no', ' only'])),
        page: v.optional(v.string(), '0'),
        size: v.optional(v.string(), '20'),
        locale: v.optional(v.string(), 'en'),
        includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
        includeSpellcheck: v.optional(v.picklist(['yes', ' no'])),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        locale: v.optional(v.string(), 'en'),
        includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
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
          content: { '*/*': { schema: resolver(v.array(ClassificationSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Classification Search',
    }),
    validator(
      'query',
      v.object({
        sort: v.optional(v.pipe(v.string(), v.regex(/^name,asc|name,desc$/)), 'name,asc'),
        keyword: v.optional(v.string(), ''),
        id: v.optional(v.string(), ''),
        source: v.optional(v.picklist(['ticketmaster', ' universe', ' frontgate', ' tmr'])),
        includeTest: v.optional(v.picklist(['yes', ' no', ' only'])),
        page: v.optional(v.string(), '0'),
        size: v.optional(v.string(), '20'),
        locale: v.optional(v.string(), 'en'),
        includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
        includeSpellcheck: v.optional(v.picklist(['yes', ' no'])),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        locale: v.optional(v.string(), 'en'),
        includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        locale: v.optional(v.string(), 'en'),
        includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        locale: v.optional(v.string(), 'en'),
        includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        locale: v.optional(v.string(), 'en'),
        includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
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
          content: { '*/*': { schema: resolver(v.array(EventSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Event Search',
    }),
    validator(
      'query',
      v.object({
        sort: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^((name|date|relevance|name,date|date,name),(asc|desc))|(distance,asc)|(onSaleStartDate,asc)|(id,asc)$/,
            ),
          ),
          'relevance,desc',
        ),
        startDateTime: v.optional(v.string(), ''),
        endDateTime: v.optional(v.string(), ''),
        onsaleStartDateTime: v.optional(v.string(), ''),
        onsaleOnStartDate: v.optional(v.string(), ''),
        onsaleOnAfterStartDate: v.optional(v.string(), ''),
        onsaleEndDateTime: v.optional(v.string(), ''),
        city: v.optional(v.string(), ''),
        countryCode: v.optional(v.string(), ''),
        stateCode: v.optional(v.string(), ''),
        postalCode: v.optional(v.string(), ''),
        venueId: v.optional(v.string(), ''),
        attractionId: v.optional(v.string(), ''),
        segmentId: v.optional(v.string(), ''),
        segmentName: v.optional(v.string(), ''),
        classificationName: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
        ),
        classificationId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
        ),
        marketId: v.optional(v.pipe(v.string(), v.regex(/^\s*$|^(\d+(,\d+)*)?$/)), ''),
        promoterId: v.optional(v.pipe(v.string(), v.regex(/^\s*$|^(\d+(,\d+)*)?$/)), ''),
        dmaId: v.optional(v.pipe(v.string(), v.regex(/^\s*$|^(\d+(,\d+)*)?$/)), ''),
        includeTBA: v.optional(v.picklist(['yes', ' no', ' only'])),
        includeTBD: v.optional(v.picklist(['yes', ' no', ' only'])),
        clientVisibility: v.optional(v.string(), ''),
        latlong: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
            ),
          ),
          '',
        ),
        radius: v.optional(v.pipe(v.string(), v.regex(/^\s*$|^0*1?\d{1,4}$/)), '50'),
        unit: v.optional(v.picklist(['miles', 'km']), 'miles'),
        geoPoint: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
            ),
          ),
          '',
        ),
        keyword: v.optional(v.string(), ''),
        id: v.optional(v.string(), ''),
        source: v.optional(v.picklist(['ticketmaster', ' universe', ' frontgate', ' tmr'])),
        includeTest: v.optional(v.picklist(['yes', ' no', ' only'])),
        page: v.optional(v.string(), '0'),
        size: v.optional(v.string(), '20'),
        locale: v.optional(v.string(), 'en'),
        includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
        includeSpellcheck: v.optional(v.picklist(['yes', ' no'])),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        locale: v.optional(v.string(), 'en'),
        includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        locale: v.optional(v.string(), 'en'),
        includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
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
            'application/hal+json; charset=utf-8': { schema: resolver(v.string()) },
            'application/json; charset=utf-8': { schema: resolver(v.string()) },
          },
          description: 'successful operation',
        },
      },
      summary: 'Find Suggest',
      tags: ['v2'],
    }),
    validator(
      'query',
      v.object({
        keyword: v.optional(v.string(), ''),
        source: v.optional(v.picklist(['ticketmaster', ' universe', ' frontgate', ' tmr'])),
        latlong: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
            ),
          ),
          '',
        ),
        radius: v.optional(v.pipe(v.string(), v.regex(/^\s*$|^0*1?\d{1,4}$/)), '100'),
        unit: v.optional(v.picklist(['miles', 'km']), 'miles'),
        size: v.optional(v.string(), '5'),
        includeFuzzy: v.optional(v.picklist(['yes', ' no'])),
        clientVisibility: v.optional(v.string(), ''),
        countryCode: v.optional(v.string(), ''),
        includeTBA: v.optional(v.picklist(['yes', ' no', ' only'])),
        includeTBD: v.optional(v.picklist(['yes', ' no', ' only'])),
        segmentId: v.optional(v.string(), ''),
        geoPoint: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
            ),
          ),
          '',
        ),
        locale: v.optional(v.string(), 'en'),
        includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
        includeSpellcheck: v.optional(v.picklist(['yes', ' no'])),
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
          content: { '*/*': { schema: resolver(v.array(VenueSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Venue Search',
    }),
    validator(
      'query',
      v.object({
        sort: v.optional(
          v.pipe(v.string(), v.regex(/^(name|relevance|distance),(asc|desc)$/)),
          'relevance,desc',
        ),
        stateCode: v.optional(v.string(), ''),
        countryCode: v.optional(v.string(), ''),
        latlong: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
            ),
          ),
          '',
        ),
        radius: v.optional(v.pipe(v.string(), v.regex(/^\s*$|^0*1?\d{1,4}$/)), '50'),
        unit: v.optional(v.picklist(['miles', 'km']), 'miles'),
        geoPoint: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
            ),
          ),
          '',
        ),
        keyword: v.optional(v.string(), ''),
        id: v.optional(v.string(), ''),
        source: v.optional(v.picklist(['ticketmaster', ' universe', ' frontgate', ' tmr'])),
        includeTest: v.optional(v.picklist(['yes', ' no', ' only'])),
        page: v.optional(v.string(), '0'),
        size: v.optional(v.string(), '20'),
        locale: v.optional(v.string(), 'en'),
        includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
        includeSpellcheck: v.optional(v.picklist(['yes', ' no'])),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        locale: v.optional(v.string(), 'en'),
        includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
