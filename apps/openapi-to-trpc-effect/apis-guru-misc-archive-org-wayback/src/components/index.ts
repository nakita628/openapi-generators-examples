import { Schema } from 'effect'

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
})

export type SnapshotSchema = Schema.Schema.Type<typeof SnapshotSchema>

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
})

export type ArchivedResultSchema = Schema.Schema.Type<typeof ArchivedResultSchema>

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
})

export type AvailabilityRequestSchema = Schema.Schema.Type<typeof AvailabilityRequestSchema>

export const AvailabilityRequestsSchema = Schema.Array(AvailabilityRequestSchema).annotate({
  jsonSchemaExamples: [
    [
      { tag: '0', timestamp: '2016-04-07T19:39:18Z', url: 'http://www.entish.org' },
      { tag: '1', url: 'http://www.cnn.com/' },
      { tag: '2', timestamp: '2016-04-07T19:39:18Z', url: 'http://www.youcantfindthis.cat' },
    ],
  ],
})

export type AvailabilityRequestsSchema = Schema.Schema.Type<typeof AvailabilityRequestsSchema>

export const AvailabilityResultsSchema = Schema.Struct({
  results: Schema.Array(ArchivedResultSchema).annotate({ description: 'A list of results' }),
})

export type AvailabilityResultsSchema = Schema.Schema.Type<typeof AvailabilityResultsSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  message: Schema.optionalKey(Schema.String),
})

export type ErrorSchema = Schema.Schema.Type<typeof ErrorSchema>
