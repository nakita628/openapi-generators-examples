import { t } from 'elysia'

export const SnapshotSchema = t.Object({
  status: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The HTTP status of the URL requested' }),
  ),
  timestamp: t.Optional(
    t.String({
      description:
        'The timestamp of the snapshot in [RFC 3339](http://xml2rfc.ietf.org/public/rfc/html/rfc3339.html) format',
    }),
  ),
  url: t.Optional(t.String({ description: 'The URL requested' })),
})

export const ArchivedResultSchema = t.Object({
  snapshot: SnapshotSchema,
  tag: t.Optional(t.String({ description: 'The user-supplied tag for use in collation' })),
  timestamp: t.String({
    description:
      'The _intepreted_ timestamp requested, in [RFC 3339](http://xml2rfc.ietf.org/public/rfc/html/rfc3339.html) format',
  }),
  url: t.String({ description: 'The URL requested' }),
})

export const AvailabilityRequestSchema = t.Object({
  closest: t.Optional(
    t.UnionEnum(['either', 'after', 'before'], {
      description: 'The direction to find the closest snapshot to the requested timestamp',
      default: undefined,
    }),
  ),
  tag: t.Optional(t.String({ description: 'A user-supplied tag, used for collation' })),
  timestamp: t.Optional(
    t.String({
      description:
        'Timestamp requested in ISO 8601 format. The following formats are acceptable: - YYYY - YYYY-MM - YYYY-MM-DD - YYYY-MM-DDTHH:mm:SSz - YYYY-MM-DD:HH:mm+00:00\n',
    }),
  ),
  url: t.String({ description: 'The URL requested' }),
})

export const AvailabilityRequestsSchema = t.Array(AvailabilityRequestSchema, {
  example: [
    { tag: '0', timestamp: '2016-04-07T19:39:18Z', url: 'http://www.entish.org' },
    { tag: '1', url: 'http://www.cnn.com/' },
    { tag: '2', timestamp: '2016-04-07T19:39:18Z', url: 'http://www.youcantfindthis.cat' },
  ],
})

export const AvailabilityResultsSchema = t.Object({
  results: t.Array(ArchivedResultSchema, { description: 'A list of results' }),
})

export const ErrorSchema = t.Object({
  code: t.Optional(t.Integer({ format: 'integer', maximum: 9007199254740991 })),
  message: t.Optional(t.String()),
})
