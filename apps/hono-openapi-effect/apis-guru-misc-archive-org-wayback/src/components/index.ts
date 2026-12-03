import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const SnapshotSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The HTTP status of the URL requested',
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The timestamp of the snapshot in [RFC 3339](http://xml2rfc.ietf.org/public/rfc/html/rfc3339.html) format',
    }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The URL requested' })),
}).annotate({ identifier: 'Snapshot' })

export type Snapshot = Schema.Schema.Type<typeof SnapshotSchema>

export const ArchivedResultSchema = Schema.Struct({
  snapshot: SnapshotSchema,
  tag: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user-supplied tag for use in collation' }),
  ),
  timestamp: Schema.String.annotate({
    description:
      'The _intepreted_ timestamp requested, in [RFC 3339](http://xml2rfc.ietf.org/public/rfc/html/rfc3339.html) format',
  }),
  url: Schema.String.annotate({ description: 'The URL requested' }),
}).annotate({ identifier: 'ArchivedResult' })

export type ArchivedResult = Schema.Schema.Type<typeof ArchivedResultSchema>

export const AvailabilityRequestSchema = Schema.Struct({
  closest: Schema.optionalKey(
    Schema.Literals(['either', 'after', 'before']).annotate({
      description: 'The direction to find the closest snapshot to the requested timestamp',
    }),
  ),
  tag: Schema.optionalKey(
    Schema.String.annotate({ description: 'A user-supplied tag, used for collation' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Timestamp requested in ISO 8601 format. The following formats are acceptable: - YYYY - YYYY-MM - YYYY-MM-DD - YYYY-MM-DDTHH:mm:SSz - YYYY-MM-DD:HH:mm+00:00\n',
    }),
  ),
  url: Schema.String.annotate({ description: 'The URL requested' }),
}).annotate({ identifier: 'AvailabilityRequest' })

export type AvailabilityRequest = Schema.Schema.Type<typeof AvailabilityRequestSchema>

export const AvailabilityRequestsSchema = Schema.Array(AvailabilityRequestSchema)
  .annotate({
    jsonSchemaExamples: [
      [
        { tag: '0', timestamp: '2016-04-07T19:39:18Z', url: 'http://www.entish.org' },
        { tag: '1', url: 'http://www.cnn.com/' },
        { tag: '2', timestamp: '2016-04-07T19:39:18Z', url: 'http://www.youcantfindthis.cat' },
      ],
    ],
  })
  .annotate({ identifier: 'AvailabilityRequests' })

export type AvailabilityRequests = Schema.Schema.Type<typeof AvailabilityRequestsSchema>

export const AvailabilityResultsSchema = Schema.Struct({
  results: Schema.Array(ArchivedResultSchema).annotate({ description: 'A list of results' }),
}).annotate({ identifier: 'AvailabilityResults' })

export type AvailabilityResults = Schema.Schema.Type<typeof AvailabilityResultsSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ClosestParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['either', 'before', 'after']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('either')),
    ),
  ),
)
export const StatusCodeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .pipe(
        Schema.decodeTo(
          Schema.Literals([
            200, 201, 202, 203, 204, 205, 206, 300, 301, 302, 303, 304, 305, 306, 307, 308, 400,
            401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412, 413, 414, 415, 416, 417,
            418, 421, 426, 428, 429, 431, 500, 501, 502, 503, 504, 505, 506, 507, 511,
          ]),
        ),
      ),
  ),
)
export const TagParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TimeoutParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(5))),
  ),
)
export const TimestampParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UrlParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const AvailabilityResultsResponse = {
  content: {
    'applcation/json': {
      examples: {
        response: {
          value: {
            results: [
              {
                snapshot: {
                  status: '200',
                  timestamp: '2016-04-07T19:39:18Z',
                  url: 'http://web.archive.org/web/20160111075133/http://entish.org/',
                },
                tag: '0',
                timestamp: '2016-04-07T19:39:18Z',
                url: 'http://www.entish.org',
              },
              {
                snapshot: {
                  timestamp: '2016-04-13T13:20:39Z',
                  url: 'http://web.archive.org/web/20160413132039/http://www.cnn.com/',
                },
                tag: '1',
                url: 'http://www.cnn.com/',
              },
              {
                snapshot: {},
                tag: '2',
                timestamp: '2016-04-07T19:39:18Z',
                url: 'http://www.youcantfindthis.cat',
              },
            ],
          },
        },
      },
    },
    'application/javascript': {
      schema: resolver(Schema.toStandardSchemaV1(AvailabilityResultsSchema)),
    },
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(AvailabilityResultsSchema)) },
  },
  description: 'Nominal Availability results',
}
