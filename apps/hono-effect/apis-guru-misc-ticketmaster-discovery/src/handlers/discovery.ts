import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const discoveryHandler = new Hono()
  .get(
    '/discovery/v2/attractions',
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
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
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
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
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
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
