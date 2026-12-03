import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const discoveryHandler = new Hono()
  .get(
    '/discovery/v2/attractions',
    describeRoute({
      description:
        'Find attractions (artists, sports, packages, plays and so on) and filter your search by name, and much more.',
      operationId: 'find',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(AttractionSchema))) },
          },
          description: 'successful operation',
        },
      },
      summary: 'Attraction Search',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sort: Type.Optional(
            Type.String({ pattern: '^(name|relevance),(asc|desc)$', default: 'relevance,desc' }),
          ),
          classificationName: Type.Optional(Type.Array(Type.Any())),
          classificationId: Type.Optional(Type.Array(Type.Any())),
          keyword: Type.Optional(Type.String({ default: '' })),
          id: Type.Optional(Type.String({ default: '' })),
          source: Type.Optional(
            Type.Union([
              Type.Literal('ticketmaster'),
              Type.Literal(' universe'),
              Type.Literal(' frontgate'),
              Type.Literal(' tmr'),
            ]),
          ),
          includeTest: Type.Optional(
            Type.Union([Type.Literal('yes'), Type.Literal(' no'), Type.Literal(' only')]),
          ),
          page: Type.Optional(Type.String({ default: '0' })),
          size: Type.Optional(Type.String({ default: '20' })),
          locale: Type.Optional(Type.String({ default: 'en' })),
          includeLicensedContent: Type.Optional(
            Type.Union([Type.Literal('yes'), Type.Literal(' no')]),
          ),
          includeSpellcheck: Type.Optional(Type.Union([Type.Literal('yes'), Type.Literal(' no')])),
        }),
      ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(AttractionSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Get Attraction Details',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          locale: Type.Optional(Type.String({ default: 'en' })),
          includeLicensedContent: Type.Optional(
            Type.Union([Type.Literal('yes'), Type.Literal(' no')]),
          ),
        }),
      ),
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
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(ClassificationSchema))) },
          },
          description: 'successful operation',
        },
      },
      summary: 'Classification Search',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sort: Type.Optional(
            Type.String({ pattern: '^name,asc|name,desc$', default: 'name,asc' }),
          ),
          keyword: Type.Optional(Type.String({ default: '' })),
          id: Type.Optional(Type.String({ default: '' })),
          source: Type.Optional(
            Type.Union([
              Type.Literal('ticketmaster'),
              Type.Literal(' universe'),
              Type.Literal(' frontgate'),
              Type.Literal(' tmr'),
            ]),
          ),
          includeTest: Type.Optional(
            Type.Union([Type.Literal('yes'), Type.Literal(' no'), Type.Literal(' only')]),
          ),
          page: Type.Optional(Type.String({ default: '0' })),
          size: Type.Optional(Type.String({ default: '20' })),
          locale: Type.Optional(Type.String({ default: 'en' })),
          includeLicensedContent: Type.Optional(
            Type.Union([Type.Literal('yes'), Type.Literal(' no')]),
          ),
          includeSpellcheck: Type.Optional(Type.Union([Type.Literal('yes'), Type.Literal(' no')])),
        }),
      ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(GenreSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Get Genre Details',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          locale: Type.Optional(Type.String({ default: 'en' })),
          includeLicensedContent: Type.Optional(
            Type.Union([Type.Literal('yes'), Type.Literal(' no')]),
          ),
        }),
      ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(SegmentSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Get Segment Details',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          locale: Type.Optional(Type.String({ default: 'en' })),
          includeLicensedContent: Type.Optional(
            Type.Union([Type.Literal('yes'), Type.Literal(' no')]),
          ),
        }),
      ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(LevelSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Get Sub-Genre Details',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          locale: Type.Optional(Type.String({ default: 'en' })),
          includeLicensedContent: Type.Optional(
            Type.Union([Type.Literal('yes'), Type.Literal(' no')]),
          ),
        }),
      ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ClassificationSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Get Classification Details',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          locale: Type.Optional(Type.String({ default: 'en' })),
          includeLicensedContent: Type.Optional(
            Type.Union([Type.Literal('yes'), Type.Literal(' no')]),
          ),
        }),
      ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(EventSchema))) } },
          description: 'successful operation',
        },
      },
      summary: 'Event Search',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sort: Type.Optional(
            Type.String({
              pattern:
                '^((name|date|relevance|name,date|date,name),(asc|desc))|(distance,asc)|(onSaleStartDate,asc)|(id,asc)$',
              default: 'relevance,desc',
            }),
          ),
          startDateTime: Type.Optional(Type.String({ default: '' })),
          endDateTime: Type.Optional(Type.String({ default: '' })),
          onsaleStartDateTime: Type.Optional(Type.String({ default: '' })),
          onsaleOnStartDate: Type.Optional(Type.String({ default: '' })),
          onsaleOnAfterStartDate: Type.Optional(Type.String({ default: '' })),
          onsaleEndDateTime: Type.Optional(Type.String({ default: '' })),
          city: Type.Optional(Type.String({ default: '' })),
          countryCode: Type.Optional(Type.String({ default: '' })),
          stateCode: Type.Optional(Type.String({ default: '' })),
          postalCode: Type.Optional(Type.String({ default: '' })),
          venueId: Type.Optional(Type.String({ default: '' })),
          attractionId: Type.Optional(Type.String({ default: '' })),
          segmentId: Type.Optional(Type.String({ default: '' })),
          segmentName: Type.Optional(Type.String({ default: '' })),
          classificationName: Type.Optional(Type.Array(Type.Any())),
          classificationId: Type.Optional(Type.Array(Type.Any())),
          marketId: Type.Optional(
            Type.String({ pattern: '^\\s*$|^(\\d+(,\\d+)*)?$', default: '' }),
          ),
          promoterId: Type.Optional(
            Type.String({ pattern: '^\\s*$|^(\\d+(,\\d+)*)?$', default: '' }),
          ),
          dmaId: Type.Optional(Type.String({ pattern: '^\\s*$|^(\\d+(,\\d+)*)?$', default: '' })),
          includeTBA: Type.Optional(
            Type.Union([Type.Literal('yes'), Type.Literal(' no'), Type.Literal(' only')]),
          ),
          includeTBD: Type.Optional(
            Type.Union([Type.Literal('yes'), Type.Literal(' no'), Type.Literal(' only')]),
          ),
          clientVisibility: Type.Optional(Type.String({ default: '' })),
          latlong: Type.Optional(
            Type.String({
              pattern:
                '^\\s*$|^-?(90(\\.0+)?|[0-8]?[0-9](\\.\\d+)?),-?(180(\\.0+)?|(1[0-7][0-9]|\\d{1,2})(\\.\\d+)?)$',
              default: '',
            }),
          ),
          radius: Type.Optional(Type.String({ pattern: '^\\s*$|^0*1?\\d{1,4}$', default: '50' })),
          unit: Type.Optional(
            Type.Union([Type.Literal('miles'), Type.Literal('km')], { default: 'miles' }),
          ),
          geoPoint: Type.Optional(
            Type.String({
              pattern:
                '^\\s*$|^-?(90(\\.0+)?|[0-8]?[0-9](\\.\\d+)?),-?(180(\\.0+)?|(1[0-7][0-9]|\\d{1,2})(\\.\\d+)?)$|^[a-zA-Z0-9]{1,9}$',
              default: '',
            }),
          ),
          keyword: Type.Optional(Type.String({ default: '' })),
          id: Type.Optional(Type.String({ default: '' })),
          source: Type.Optional(
            Type.Union([
              Type.Literal('ticketmaster'),
              Type.Literal(' universe'),
              Type.Literal(' frontgate'),
              Type.Literal(' tmr'),
            ]),
          ),
          includeTest: Type.Optional(
            Type.Union([Type.Literal('yes'), Type.Literal(' no'), Type.Literal(' only')]),
          ),
          page: Type.Optional(Type.String({ default: '0' })),
          size: Type.Optional(Type.String({ default: '20' })),
          locale: Type.Optional(Type.String({ default: 'en' })),
          includeLicensedContent: Type.Optional(
            Type.Union([Type.Literal('yes'), Type.Literal(' no')]),
          ),
          includeSpellcheck: Type.Optional(Type.Union([Type.Literal('yes'), Type.Literal(' no')])),
        }),
      ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(EventSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Get Event Details',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          locale: Type.Optional(Type.String({ default: 'en' })),
          includeLicensedContent: Type.Optional(
            Type.Union([Type.Literal('yes'), Type.Literal(' no')]),
          ),
        }),
      ),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(EventImagesSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Get Event Images',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          locale: Type.Optional(Type.String({ default: 'en' })),
          includeLicensedContent: Type.Optional(
            Type.Union([Type.Literal('yes'), Type.Literal(' no')]),
          ),
        }),
      ),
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
            'application/hal+json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
            'application/json; charset=utf-8': {
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'Find Suggest',
      tags: ['v2'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          keyword: Type.Optional(Type.String({ default: '' })),
          source: Type.Optional(
            Type.Union([
              Type.Literal('ticketmaster'),
              Type.Literal(' universe'),
              Type.Literal(' frontgate'),
              Type.Literal(' tmr'),
            ]),
          ),
          latlong: Type.Optional(
            Type.String({
              pattern:
                '^\\s*$|^-?(90(\\.0+)?|[0-8]?[0-9](\\.\\d+)?),-?(180(\\.0+)?|(1[0-7][0-9]|\\d{1,2})(\\.\\d+)?)$',
              default: '',
            }),
          ),
          radius: Type.Optional(Type.String({ pattern: '^\\s*$|^0*1?\\d{1,4}$', default: '100' })),
          unit: Type.Optional(
            Type.Union([Type.Literal('miles'), Type.Literal('km')], { default: 'miles' }),
          ),
          size: Type.Optional(Type.String({ default: '5' })),
          includeFuzzy: Type.Optional(Type.Union([Type.Literal('yes'), Type.Literal(' no')])),
          clientVisibility: Type.Optional(Type.String({ default: '' })),
          countryCode: Type.Optional(Type.String({ default: '' })),
          includeTBA: Type.Optional(
            Type.Union([Type.Literal('yes'), Type.Literal(' no'), Type.Literal(' only')]),
          ),
          includeTBD: Type.Optional(
            Type.Union([Type.Literal('yes'), Type.Literal(' no'), Type.Literal(' only')]),
          ),
          segmentId: Type.Optional(Type.String({ default: '' })),
          geoPoint: Type.Optional(
            Type.String({
              pattern:
                '^\\s*$|^-?(90(\\.0+)?|[0-8]?[0-9](\\.\\d+)?),-?(180(\\.0+)?|(1[0-7][0-9]|\\d{1,2})(\\.\\d+)?)$|^[a-zA-Z0-9]{1,9}$',
              default: '',
            }),
          ),
          locale: Type.Optional(Type.String({ default: 'en' })),
          includeLicensedContent: Type.Optional(
            Type.Union([Type.Literal('yes'), Type.Literal(' no')]),
          ),
          includeSpellcheck: Type.Optional(Type.Union([Type.Literal('yes'), Type.Literal(' no')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/venues',
    describeRoute({
      description: 'Find venues and filter your search by name, and much more.',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(VenueSchema))) } },
          description: 'successful operation',
        },
      },
      summary: 'Venue Search',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sort: Type.Optional(
            Type.String({
              pattern: '^(name|relevance|distance),(asc|desc)$',
              default: 'relevance,desc',
            }),
          ),
          stateCode: Type.Optional(Type.String({ default: '' })),
          countryCode: Type.Optional(Type.String({ default: '' })),
          latlong: Type.Optional(
            Type.String({
              pattern:
                '^\\s*$|^-?(90(\\.0+)?|[0-8]?[0-9](\\.\\d+)?),-?(180(\\.0+)?|(1[0-7][0-9]|\\d{1,2})(\\.\\d+)?)$',
              default: '',
            }),
          ),
          radius: Type.Optional(Type.String({ pattern: '^\\s*$|^0*1?\\d{1,4}$', default: '50' })),
          unit: Type.Optional(
            Type.Union([Type.Literal('miles'), Type.Literal('km')], { default: 'miles' }),
          ),
          geoPoint: Type.Optional(
            Type.String({
              pattern:
                '^\\s*$|^-?(90(\\.0+)?|[0-8]?[0-9](\\.\\d+)?),-?(180(\\.0+)?|(1[0-7][0-9]|\\d{1,2})(\\.\\d+)?)$|^[a-zA-Z0-9]{1,9}$',
              default: '',
            }),
          ),
          keyword: Type.Optional(Type.String({ default: '' })),
          id: Type.Optional(Type.String({ default: '' })),
          source: Type.Optional(
            Type.Union([
              Type.Literal('ticketmaster'),
              Type.Literal(' universe'),
              Type.Literal(' frontgate'),
              Type.Literal(' tmr'),
            ]),
          ),
          includeTest: Type.Optional(
            Type.Union([Type.Literal('yes'), Type.Literal(' no'), Type.Literal(' only')]),
          ),
          page: Type.Optional(Type.String({ default: '0' })),
          size: Type.Optional(Type.String({ default: '20' })),
          locale: Type.Optional(Type.String({ default: 'en' })),
          includeLicensedContent: Type.Optional(
            Type.Union([Type.Literal('yes'), Type.Literal(' no')]),
          ),
          includeSpellcheck: Type.Optional(Type.Union([Type.Literal('yes'), Type.Literal(' no')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/venues/:id',
    describeRoute({
      description: 'Get details for a specific venue using the unique identifier for the venue.',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(VenueSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Get Venue Details',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          locale: Type.Optional(Type.String({ default: 'en' })),
          includeLicensedContent: Type.Optional(
            Type.Union([Type.Literal('yes'), Type.Literal(' no')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
