import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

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

export const SnapshotSchema = Type.Object(
  {
    status: Type.Optional(Type.Integer({ description: 'The HTTP status of the URL requested' })),
    timestamp: Type.Optional(
      Type.String({
        description:
          'The timestamp of the snapshot in [RFC 3339](http://xml2rfc.ietf.org/public/rfc/html/rfc3339.html) format',
      }),
    ),
    url: Type.Optional(Type.String({ description: 'The URL requested' })),
  },
  { ref: 'Snapshot' },
)

export type Snapshot = Static<typeof SnapshotSchema>

export const ArchivedResultSchema = Type.Object(
  {
    snapshot: SnapshotSchema,
    tag: Type.Optional(Type.String({ description: 'The user-supplied tag for use in collation' })),
    timestamp: Type.String({
      description:
        'The _intepreted_ timestamp requested, in [RFC 3339](http://xml2rfc.ietf.org/public/rfc/html/rfc3339.html) format',
    }),
    url: Type.String({ description: 'The URL requested' }),
  },
  { ref: 'ArchivedResult' },
)

export type ArchivedResult = Static<typeof ArchivedResultSchema>

export const AvailabilityRequestSchema = Type.Object(
  {
    closest: Type.Optional(
      Type.Union([Type.Literal('either'), Type.Literal('after'), Type.Literal('before')], {
        description: 'The direction to find the closest snapshot to the requested timestamp',
      }),
    ),
    tag: Type.Optional(Type.String({ description: 'A user-supplied tag, used for collation' })),
    timestamp: Type.Optional(
      Type.String({
        description:
          'Timestamp requested in ISO 8601 format. The following formats are acceptable: - YYYY - YYYY-MM - YYYY-MM-DD - YYYY-MM-DDTHH:mm:SSz - YYYY-MM-DD:HH:mm+00:00\n',
      }),
    ),
    url: Type.String({ description: 'The URL requested' }),
  },
  { ref: 'AvailabilityRequest' },
)

export type AvailabilityRequest = Static<typeof AvailabilityRequestSchema>

export const AvailabilityRequestsSchema = Type.Array(AvailabilityRequestSchema, {
  ref: 'AvailabilityRequests',
  examples: [
    [
      { tag: '0', timestamp: '2016-04-07T19:39:18Z', url: 'http://www.entish.org' },
      { tag: '1', url: 'http://www.cnn.com/' },
      { tag: '2', timestamp: '2016-04-07T19:39:18Z', url: 'http://www.youcantfindthis.cat' },
    ],
  ],
})

export type AvailabilityRequests = Static<typeof AvailabilityRequestsSchema>

export const AvailabilityResultsSchema = Type.Object(
  { results: Type.Array(ArchivedResultSchema, { description: 'A list of results' }) },
  { ref: 'AvailabilityResults' },
)

export type AvailabilityResults = Static<typeof AvailabilityResultsSchema>

export const ErrorSchema = Type.Object(
  { code: Type.Optional(Type.Integer()), message: Type.Optional(Type.String()) },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ClosestParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('either'), Type.Literal('before'), Type.Literal('after')], {
        default: 'either',
      }),
    ),
  ),
)
export const StatusCodeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal(200),
      Type.Literal(201),
      Type.Literal(202),
      Type.Literal(203),
      Type.Literal(204),
      Type.Literal(205),
      Type.Literal(206),
      Type.Literal(300),
      Type.Literal(301),
      Type.Literal(302),
      Type.Literal(303),
      Type.Literal(304),
      Type.Literal(305),
      Type.Literal(306),
      Type.Literal(307),
      Type.Literal(308),
      Type.Literal(400),
      Type.Literal(401),
      Type.Literal(402),
      Type.Literal(403),
      Type.Literal(404),
      Type.Literal(405),
      Type.Literal(406),
      Type.Literal(407),
      Type.Literal(408),
      Type.Literal(409),
      Type.Literal(410),
      Type.Literal(411),
      Type.Literal(412),
      Type.Literal(413),
      Type.Literal(414),
      Type.Literal(415),
      Type.Literal(416),
      Type.Literal(417),
      Type.Literal(418),
      Type.Literal(421),
      Type.Literal(426),
      Type.Literal(428),
      Type.Literal(429),
      Type.Literal(431),
      Type.Literal(500),
      Type.Literal(501),
      Type.Literal(502),
      Type.Literal(503),
      Type.Literal(504),
      Type.Literal(505),
      Type.Literal(506),
      Type.Literal(507),
      Type.Literal(511),
    ]),
  ),
)
export const TagParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TimeoutParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({
            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
            default: '5',
          }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const TimestampParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UrlParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
    'application/javascript': { schema: resolver(toStandardSchemaV1(AvailabilityResultsSchema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(AvailabilityResultsSchema)) },
  },
  description: 'Nominal Availability results',
}
