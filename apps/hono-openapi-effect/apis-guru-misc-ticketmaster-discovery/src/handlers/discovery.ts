import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AttractionSchema))) },
          },
          description: 'successful operation',
        },
      },
      summary: 'Attraction Search',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.String.check(Schema.isPattern(/^(name|relevance),(asc|desc)$/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('relevance,desc')),
          ),
          classificationName: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Unknown)),
            ),
          ),
          classificationId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Unknown)),
            ),
          ),
          keyword: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          source: Schema.optionalKey(
            Schema.Literals(['ticketmaster', ' universe', ' frontgate', ' tmr']),
          ),
          includeTest: Schema.optionalKey(Schema.Literals(['yes', ' no', ' only'])),
          page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
          size: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('20'))),
          locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
          includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
          includeSpellcheck: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(AttractionSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Get Attraction Details',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
          includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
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
            '*/*': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ClassificationSchema))),
            },
          },
          description: 'successful operation',
        },
      },
      summary: 'Classification Search',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.String.check(Schema.isPattern(/^name,asc|name,desc$/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('name,asc')),
          ),
          keyword: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          source: Schema.optionalKey(
            Schema.Literals(['ticketmaster', ' universe', ' frontgate', ' tmr']),
          ),
          includeTest: Schema.optionalKey(Schema.Literals(['yes', ' no', ' only'])),
          page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
          size: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('20'))),
          locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
          includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
          includeSpellcheck: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(GenreSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Get Genre Details',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
          includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(SegmentSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Get Segment Details',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
          includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(LevelSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Get Sub-Genre Details',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
          includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ClassificationSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Get Classification Details',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
          includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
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
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(EventSchema))) },
          },
          description: 'successful operation',
        },
      },
      summary: 'Event Search',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.String.check(
            Schema.isPattern(
              /^((name|date|relevance|name,date|date,name),(asc|desc))|(distance,asc)|(onSaleStartDate,asc)|(id,asc)$/,
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('relevance,desc'))),
          startDateTime: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          endDateTime: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          onsaleStartDateTime: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
          onsaleOnStartDate: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          onsaleOnAfterStartDate: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
          onsaleEndDateTime: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          city: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          countryCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          stateCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          postalCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          venueId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          attractionId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          segmentId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          segmentName: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          classificationName: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Unknown)),
            ),
          ),
          classificationId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Unknown)),
            ),
          ),
          marketId: Schema.String.check(Schema.isPattern(/^\s*$|^(\d+(,\d+)*)?$/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
          promoterId: Schema.String.check(Schema.isPattern(/^\s*$|^(\d+(,\d+)*)?$/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
          dmaId: Schema.String.check(Schema.isPattern(/^\s*$|^(\d+(,\d+)*)?$/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ),
          includeTBA: Schema.optionalKey(Schema.Literals(['yes', ' no', ' only'])),
          includeTBD: Schema.optionalKey(Schema.Literals(['yes', ' no', ' only'])),
          clientVisibility: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          latlong: Schema.String.check(
            Schema.isPattern(
              /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          radius: Schema.String.check(Schema.isPattern(/^\s*$|^0*1?\d{1,4}$/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('50')),
          ),
          unit: Schema.Literals(['miles', 'km']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('miles')),
          ),
          geoPoint: Schema.String.check(
            Schema.isPattern(
              /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          keyword: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          source: Schema.optionalKey(
            Schema.Literals(['ticketmaster', ' universe', ' frontgate', ' tmr']),
          ),
          includeTest: Schema.optionalKey(Schema.Literals(['yes', ' no', ' only'])),
          page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
          size: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('20'))),
          locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
          includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
          includeSpellcheck: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(EventSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Get Event Details',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
          includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(EventImagesSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Get Event Images',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
          includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
            'application/json; charset=utf-8': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keyword: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          source: Schema.optionalKey(
            Schema.Literals(['ticketmaster', ' universe', ' frontgate', ' tmr']),
          ),
          latlong: Schema.String.check(
            Schema.isPattern(
              /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          radius: Schema.String.check(Schema.isPattern(/^\s*$|^0*1?\d{1,4}$/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('100')),
          ),
          unit: Schema.Literals(['miles', 'km']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('miles')),
          ),
          size: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5'))),
          includeFuzzy: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
          clientVisibility: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          countryCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          includeTBA: Schema.optionalKey(Schema.Literals(['yes', ' no', ' only'])),
          includeTBD: Schema.optionalKey(Schema.Literals(['yes', ' no', ' only'])),
          segmentId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          geoPoint: Schema.String.check(
            Schema.isPattern(
              /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
          includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
          includeSpellcheck: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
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
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VenueSchema))) },
          },
          description: 'successful operation',
        },
      },
      summary: 'Venue Search',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.String.check(
            Schema.isPattern(/^(name|relevance|distance),(asc|desc)$/),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('relevance,desc'))),
          stateCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          countryCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          latlong: Schema.String.check(
            Schema.isPattern(
              /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          radius: Schema.String.check(Schema.isPattern(/^\s*$|^0*1?\d{1,4}$/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('50')),
          ),
          unit: Schema.Literals(['miles', 'km']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('miles')),
          ),
          geoPoint: Schema.String.check(
            Schema.isPattern(
              /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          keyword: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          source: Schema.optionalKey(
            Schema.Literals(['ticketmaster', ' universe', ' frontgate', ' tmr']),
          ),
          includeTest: Schema.optionalKey(Schema.Literals(['yes', ' no', ' only'])),
          page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
          size: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('20'))),
          locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
          includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
          includeSpellcheck: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(VenueSchema)) } },
          description: 'successful operation',
        },
      },
      summary: 'Get Venue Details',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en'))),
          includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
