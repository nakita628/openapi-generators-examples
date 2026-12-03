import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { '*/*': { schema: resolver(type(AttractionSchema).array()) } },
          description: 'successful operation',
        },
      },
      summary: 'Attraction Search',
    }),
    validator(
      'query',
      type({
        'sort?': type('string').and(/^(name|relevance),(asc|desc)$/),
        'classificationName?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
        'classificationId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
        'keyword?': 'string',
        'id?': 'string',
        'source?': "'ticketmaster' | ' universe' | ' frontgate' | ' tmr'",
        'includeTest?': "'yes' | ' no' | ' only'",
        'page?': 'string',
        'size?': 'string',
        'locale?': 'string',
        'includeLicensedContent?': "'yes' | ' no'",
        'includeSpellcheck?': "'yes' | ' no'",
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
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/classifications',
    describeRoute({
      description:
        'Find classifications and filter your search by name, and much more. Classifications help define the nature of attractions and events.',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(ClassificationSchema).array()) } },
          description: 'successful operation',
        },
      },
      summary: 'Classification Search',
    }),
    validator(
      'query',
      type({
        'sort?': type('string').and(/^name,asc|name,desc$/),
        'keyword?': 'string',
        'id?': 'string',
        'source?': "'ticketmaster' | ' universe' | ' frontgate' | ' tmr'",
        'includeTest?': "'yes' | ' no' | ' only'",
        'page?': 'string',
        'size?': 'string',
        'locale?': 'string',
        'includeLicensedContent?': "'yes' | ' no'",
        'includeSpellcheck?': "'yes' | ' no'",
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
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" })),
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
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" })),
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
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" })),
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
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/events',
    describeRoute({
      description:
        'Find events and filter your search by location, date, availability, and much more.',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(EventSchema).array()) } },
          description: 'successful operation',
        },
      },
      summary: 'Event Search',
    }),
    validator(
      'query',
      type({
        'sort?': type('string').and(
          /^((name|date|relevance|name,date|date,name),(asc|desc))|(distance,asc)|(onSaleStartDate,asc)|(id,asc)$/,
        ),
        'startDateTime?': 'string',
        'endDateTime?': 'string',
        'onsaleStartDateTime?': 'string',
        'onsaleOnStartDate?': 'string',
        'onsaleOnAfterStartDate?': 'string',
        'onsaleEndDateTime?': 'string',
        'city?': 'string',
        'countryCode?': 'string',
        'stateCode?': 'string',
        'postalCode?': 'string',
        'venueId?': 'string',
        'attractionId?': 'string',
        'segmentId?': 'string',
        'segmentName?': 'string',
        'classificationName?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
        'classificationId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
        'marketId?': type('string').and(/^\s*$|^(\d+(,\d+)*)?$/),
        'promoterId?': type('string').and(/^\s*$|^(\d+(,\d+)*)?$/),
        'dmaId?': type('string').and(/^\s*$|^(\d+(,\d+)*)?$/),
        'includeTBA?': "'yes' | ' no' | ' only'",
        'includeTBD?': "'yes' | ' no' | ' only'",
        'clientVisibility?': 'string',
        'latlong?': type('string').and(
          /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
        ),
        'radius?': type('string').and(/^\s*$|^0*1?\d{1,4}$/),
        'unit?': "'miles' | 'km'",
        'geoPoint?': type('string').and(
          /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
        ),
        'keyword?': 'string',
        'id?': 'string',
        'source?': "'ticketmaster' | ' universe' | ' frontgate' | ' tmr'",
        'includeTest?': "'yes' | ' no' | ' only'",
        'page?': 'string',
        'size?': 'string',
        'locale?': 'string',
        'includeLicensedContent?': "'yes' | ' no'",
        'includeSpellcheck?': "'yes' | ' no'",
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
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" })),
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
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/suggest',
    describeRoute({
      description: 'Find search suggestions and filter your suggestions by location, source, etc.',
      responses: {
        '200': {
          content: {
            'application/hal+json; charset=utf-8': { schema: resolver(type('string')) },
            'application/json; charset=utf-8': { schema: resolver(type('string')) },
          },
          description: 'successful operation',
        },
      },
      summary: 'Find Suggest',
      tags: ['v2'],
    }),
    validator(
      'query',
      type({
        'keyword?': 'string',
        'source?': "'ticketmaster' | ' universe' | ' frontgate' | ' tmr'",
        'latlong?': type('string').and(
          /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
        ),
        'radius?': type('string').and(/^\s*$|^0*1?\d{1,4}$/),
        'unit?': "'miles' | 'km'",
        'size?': 'string',
        'includeFuzzy?': "'yes' | ' no'",
        'clientVisibility?': 'string',
        'countryCode?': 'string',
        'includeTBA?': "'yes' | ' no' | ' only'",
        'includeTBD?': "'yes' | ' no' | ' only'",
        'segmentId?': 'string',
        'geoPoint?': type('string').and(
          /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
        ),
        'locale?': 'string',
        'includeLicensedContent?': "'yes' | ' no'",
        'includeSpellcheck?': "'yes' | ' no'",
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
          content: { '*/*': { schema: resolver(type(VenueSchema).array()) } },
          description: 'successful operation',
        },
      },
      summary: 'Venue Search',
    }),
    validator(
      'query',
      type({
        'sort?': type('string').and(/^(name|relevance|distance),(asc|desc)$/),
        'stateCode?': 'string',
        'countryCode?': 'string',
        'latlong?': type('string').and(
          /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
        ),
        'radius?': type('string').and(/^\s*$|^0*1?\d{1,4}$/),
        'unit?': "'miles' | 'km'",
        'geoPoint?': type('string').and(
          /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
        ),
        'keyword?': 'string',
        'id?': 'string',
        'source?': "'ticketmaster' | ' universe' | ' frontgate' | ' tmr'",
        'includeTest?': "'yes' | ' no' | ' only'",
        'page?': 'string',
        'size?': 'string',
        'locale?': 'string',
        'includeLicensedContent?': "'yes' | ' no'",
        'includeSpellcheck?': "'yes' | ' no'",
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
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" })),
    (c) => { throw new Error('Not implemented') },
  )
