import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const SnapshotSchema = z.object({
  status: z.int().meta({ description: 'The HTTP status of the URL requested' }).exactOptional(),
  timestamp: z
    .string()
    .meta({
      description:
        'The timestamp of the snapshot in [RFC 3339](http://xml2rfc.ietf.org/public/rfc/html/rfc3339.html) format',
    })
    .exactOptional(),
  url: z.string().meta({ description: 'The URL requested' }).exactOptional(),
})

export type Snapshot = z.infer<typeof SnapshotSchema>

export const ArchivedResultSchema = z.object({
  snapshot: SnapshotSchema,
  tag: z
    .string()
    .meta({ description: 'The user-supplied tag for use in collation' })
    .exactOptional(),
  timestamp: z
    .string()
    .meta({
      description:
        'The _intepreted_ timestamp requested, in [RFC 3339](http://xml2rfc.ietf.org/public/rfc/html/rfc3339.html) format',
    }),
  url: z.string().meta({ description: 'The URL requested' }),
})

export type ArchivedResult = z.infer<typeof ArchivedResultSchema>

export const AvailabilityRequestSchema = z.object({
  closest: z
    .enum(['either', 'after', 'before'])
    .meta({ description: 'The direction to find the closest snapshot to the requested timestamp' })
    .exactOptional(),
  tag: z.string().meta({ description: 'A user-supplied tag, used for collation' }).exactOptional(),
  timestamp: z
    .string()
    .meta({
      description:
        'Timestamp requested in ISO 8601 format. The following formats are acceptable: - YYYY - YYYY-MM - YYYY-MM-DD - YYYY-MM-DDTHH:mm:SSz - YYYY-MM-DD:HH:mm+00:00\n',
    })
    .exactOptional(),
  url: z.string().meta({ description: 'The URL requested' }),
})

export type AvailabilityRequest = z.infer<typeof AvailabilityRequestSchema>

export const AvailabilityRequestsSchema = z.array(AvailabilityRequestSchema).meta({
  examples: [
    [
      { tag: '0', timestamp: '2016-04-07T19:39:18Z', url: 'http://www.entish.org' },
      { tag: '1', url: 'http://www.cnn.com/' },
      { tag: '2', timestamp: '2016-04-07T19:39:18Z', url: 'http://www.youcantfindthis.cat' },
    ],
  ],
})

export type AvailabilityRequests = z.infer<typeof AvailabilityRequestsSchema>

export const AvailabilityResultsSchema = z.object({
  results: z.array(ArchivedResultSchema).meta({ description: 'A list of results' }),
})

export type AvailabilityResults = z.infer<typeof AvailabilityResultsSchema>

export const ErrorSchema = z.object({
  code: z.int().exactOptional(),
  message: z.string().exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const CallbackParamsSchema = z.string()
export const ClosestParamsSchema = z.enum(['either', 'before', 'after']).default('either')
export const StatusCodeParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.union([
    z.literal(200),
    z.literal(201),
    z.literal(202),
    z.literal(203),
    z.literal(204),
    z.literal(205),
    z.literal(206),
    z.literal(300),
    z.literal(301),
    z.literal(302),
    z.literal(303),
    z.literal(304),
    z.literal(305),
    z.literal(306),
    z.literal(307),
    z.literal(308),
    z.literal(400),
    z.literal(401),
    z.literal(402),
    z.literal(403),
    z.literal(404),
    z.literal(405),
    z.literal(406),
    z.literal(407),
    z.literal(408),
    z.literal(409),
    z.literal(410),
    z.literal(411),
    z.literal(412),
    z.literal(413),
    z.literal(414),
    z.literal(415),
    z.literal(416),
    z.literal(417),
    z.literal(418),
    z.literal(421),
    z.literal(426),
    z.literal(428),
    z.literal(429),
    z.literal(431),
    z.literal(500),
    z.literal(501),
    z.literal(502),
    z.literal(503),
    z.literal(504),
    z.literal(505),
    z.literal(506),
    z.literal(507),
    z.literal(511),
  ]),
)
export const TagParamsSchema = z.string()
export const TimeoutParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .default(5)
export const TimestampParamsSchema = z.string()
export const UrlParamsSchema = z.string()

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
    'application/javascript': { schema: AvailabilityResultsSchema },
    'application/json': { schema: AvailabilityResultsSchema },
  },
  description: 'Nominal Availability results',
}

export const getWaybackV1AvailableHandler = defineHandler({
  query: z.object({
    url: z.string(),
    timestamp: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    timeout: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(5)
      .exactOptional(),
    closest: z.enum(['either', 'before', 'after']).default('either').exactOptional(),
    status_code: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(200),
          z.literal(201),
          z.literal(202),
          z.literal(203),
          z.literal(204),
          z.literal(205),
          z.literal(206),
          z.literal(300),
          z.literal(301),
          z.literal(302),
          z.literal(303),
          z.literal(304),
          z.literal(305),
          z.literal(306),
          z.literal(307),
          z.literal(308),
          z.literal(400),
          z.literal(401),
          z.literal(402),
          z.literal(403),
          z.literal(404),
          z.literal(405),
          z.literal(406),
          z.literal(407),
          z.literal(408),
          z.literal(409),
          z.literal(410),
          z.literal(411),
          z.literal(412),
          z.literal(413),
          z.literal(414),
          z.literal(415),
          z.literal(416),
          z.literal(417),
          z.literal(418),
          z.literal(421),
          z.literal(426),
          z.literal(428),
          z.literal(429),
          z.literal(431),
          z.literal(500),
          z.literal(501),
          z.literal(502),
          z.literal(503),
          z.literal(504),
          z.literal(505),
          z.literal(506),
          z.literal(507),
          z.literal(511),
        ]),
      )
      .exactOptional(),
    tag: z.string().exactOptional(),
  }),
  response: AvailabilityResultsSchema,
})

export const postWaybackV1AvailableHandler = defineHandler({
  query: z.object({
    url: z.string(),
    timestamp: z.string().exactOptional(),
    callback: z.string().exactOptional(),
    timeout: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(5)
      .exactOptional(),
    closest: z.enum(['either', 'before', 'after']).default('either').exactOptional(),
    status_code: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(200),
          z.literal(201),
          z.literal(202),
          z.literal(203),
          z.literal(204),
          z.literal(205),
          z.literal(206),
          z.literal(300),
          z.literal(301),
          z.literal(302),
          z.literal(303),
          z.literal(304),
          z.literal(305),
          z.literal(306),
          z.literal(307),
          z.literal(308),
          z.literal(400),
          z.literal(401),
          z.literal(402),
          z.literal(403),
          z.literal(404),
          z.literal(405),
          z.literal(406),
          z.literal(407),
          z.literal(408),
          z.literal(409),
          z.literal(410),
          z.literal(411),
          z.literal(412),
          z.literal(413),
          z.literal(414),
          z.literal(415),
          z.literal(416),
          z.literal(417),
          z.literal(418),
          z.literal(421),
          z.literal(426),
          z.literal(428),
          z.literal(429),
          z.literal(431),
          z.literal(500),
          z.literal(501),
          z.literal(502),
          z.literal(503),
          z.literal(504),
          z.literal(505),
          z.literal(506),
          z.literal(507),
          z.literal(511),
        ]),
      )
      .exactOptional(),
    tag: z.string().exactOptional(),
  }),
  form: z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(AvailabilityRequestSchema),
    )
    .meta({
      examples: [
        [
          { tag: '0', timestamp: '2016-04-07T19:39:18Z', url: 'http://www.entish.org' },
          { tag: '1', url: 'http://www.cnn.com/' },
          { tag: '2', timestamp: '2016-04-07T19:39:18Z', url: 'http://www.youcantfindthis.cat' },
        ],
      ],
    }),
  json: AvailabilityRequestsSchema,
  response: AvailabilityResultsSchema,
})
