import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const SnapshotSchema = v.partial(
  v.object({
    status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The HTTP status of the URL requested'),
    ),
    timestamp: v.pipe(
      v.string(),
      v.description(
        'The timestamp of the snapshot in [RFC 3339](http://xml2rfc.ietf.org/public/rfc/html/rfc3339.html) format',
      ),
    ),
    url: v.pipe(v.string(), v.description('The URL requested')),
  }),
)

export type Snapshot = v.InferOutput<typeof SnapshotSchema>

export const ArchivedResultSchema = v.object({
  snapshot: SnapshotSchema,
  tag: v.optional(v.pipe(v.string(), v.description('The user-supplied tag for use in collation'))),
  timestamp: v.pipe(
    v.string(),
    v.description(
      'The _intepreted_ timestamp requested, in [RFC 3339](http://xml2rfc.ietf.org/public/rfc/html/rfc3339.html) format',
    ),
  ),
  url: v.pipe(v.string(), v.description('The URL requested')),
})

export type ArchivedResult = v.InferOutput<typeof ArchivedResultSchema>

export const AvailabilityRequestSchema = v.object({
  closest: v.optional(
    v.pipe(
      v.picklist(['either', 'after', 'before']),
      v.description('The direction to find the closest snapshot to the requested timestamp'),
    ),
  ),
  tag: v.optional(v.pipe(v.string(), v.description('A user-supplied tag, used for collation'))),
  timestamp: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Timestamp requested in ISO 8601 format. The following formats are acceptable: - YYYY - YYYY-MM - YYYY-MM-DD - YYYY-MM-DDTHH:mm:SSz - YYYY-MM-DD:HH:mm+00:00\n',
      ),
    ),
  ),
  url: v.pipe(v.string(), v.description('The URL requested')),
})

export type AvailabilityRequest = v.InferOutput<typeof AvailabilityRequestSchema>

export const AvailabilityRequestsSchema = v.pipe(
  v.array(AvailabilityRequestSchema),
  v.metadata({
    examples: [
      [
        { tag: '0', timestamp: '2016-04-07T19:39:18Z', url: 'http://www.entish.org' },
        { tag: '1', url: 'http://www.cnn.com/' },
        { tag: '2', timestamp: '2016-04-07T19:39:18Z', url: 'http://www.youcantfindthis.cat' },
      ],
    ],
  }),
)

export type AvailabilityRequests = v.InferOutput<typeof AvailabilityRequestsSchema>

export const AvailabilityResultsSchema = v.object({
  results: v.pipe(v.array(ArchivedResultSchema), v.description('A list of results')),
})

export type AvailabilityResults = v.InferOutput<typeof AvailabilityResultsSchema>

export const ErrorSchema = v.partial(
  v.object({ code: v.pipe(v.number(), v.integer()), message: v.string() }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const CallbackParamsSchema = v.string()
export const ClosestParamsSchema = v.optional(v.picklist(['either', 'before', 'after']), 'either')
export const StatusCodeParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({
    type: 'integer',
    enum: [
      200, 201, 202, 203, 204, 205, 206, 300, 301, 302, 303, 304, 305, 306, 307, 308, 400, 401, 402,
      403, 404, 405, 406, 407, 408, 409, 410, 411, 412, 413, 414, 415, 416, 417, 418, 421, 426, 428,
      429, 431, 500, 501, 502, 503, 504, 505, 506, 507, 511,
    ],
  }),
  v.transform((input) => Number(input)),
  v.union([
    v.literal(200),
    v.literal(201),
    v.literal(202),
    v.literal(203),
    v.literal(204),
    v.literal(205),
    v.literal(206),
    v.literal(300),
    v.literal(301),
    v.literal(302),
    v.literal(303),
    v.literal(304),
    v.literal(305),
    v.literal(306),
    v.literal(307),
    v.literal(308),
    v.literal(400),
    v.literal(401),
    v.literal(402),
    v.literal(403),
    v.literal(404),
    v.literal(405),
    v.literal(406),
    v.literal(407),
    v.literal(408),
    v.literal(409),
    v.literal(410),
    v.literal(411),
    v.literal(412),
    v.literal(413),
    v.literal(414),
    v.literal(415),
    v.literal(416),
    v.literal(417),
    v.literal(418),
    v.literal(421),
    v.literal(426),
    v.literal(428),
    v.literal(429),
    v.literal(431),
    v.literal(500),
    v.literal(501),
    v.literal(502),
    v.literal(503),
    v.literal(504),
    v.literal(505),
    v.literal(506),
    v.literal(507),
    v.literal(511),
  ]),
)
export const TagParamsSchema = v.string()
export const TimeoutParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    '5',
  ),
  v.metadata({ default: 5 }),
)
export const TimestampParamsSchema = v.string()
export const UrlParamsSchema = v.string()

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
  query: v.object({
    url: v.string(),
    timestamp: v.optional(v.string()),
    callback: v.optional(v.string()),
    timeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '5',
      ),
      v.metadata({ default: 5 }),
    ),
    closest: v.optional(v.picklist(['either', 'before', 'after']), 'either'),
    status_code: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          enum: [
            200, 201, 202, 203, 204, 205, 206, 300, 301, 302, 303, 304, 305, 306, 307, 308, 400,
            401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412, 413, 414, 415, 416, 417,
            418, 421, 426, 428, 429, 431, 500, 501, 502, 503, 504, 505, 506, 507, 511,
          ],
        }),
        v.transform((input) => Number(input)),
        v.union([
          v.literal(200),
          v.literal(201),
          v.literal(202),
          v.literal(203),
          v.literal(204),
          v.literal(205),
          v.literal(206),
          v.literal(300),
          v.literal(301),
          v.literal(302),
          v.literal(303),
          v.literal(304),
          v.literal(305),
          v.literal(306),
          v.literal(307),
          v.literal(308),
          v.literal(400),
          v.literal(401),
          v.literal(402),
          v.literal(403),
          v.literal(404),
          v.literal(405),
          v.literal(406),
          v.literal(407),
          v.literal(408),
          v.literal(409),
          v.literal(410),
          v.literal(411),
          v.literal(412),
          v.literal(413),
          v.literal(414),
          v.literal(415),
          v.literal(416),
          v.literal(417),
          v.literal(418),
          v.literal(421),
          v.literal(426),
          v.literal(428),
          v.literal(429),
          v.literal(431),
          v.literal(500),
          v.literal(501),
          v.literal(502),
          v.literal(503),
          v.literal(504),
          v.literal(505),
          v.literal(506),
          v.literal(507),
          v.literal(511),
        ]),
      ),
    ),
    tag: v.optional(v.string()),
  }),
  response: AvailabilityResultsSchema,
})

export const postWaybackV1AvailableHandler = defineHandler({
  query: v.object({
    url: v.string(),
    timestamp: v.optional(v.string()),
    callback: v.optional(v.string()),
    timeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '5',
      ),
      v.metadata({ default: 5 }),
    ),
    closest: v.optional(v.picklist(['either', 'before', 'after']), 'either'),
    status_code: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          enum: [
            200, 201, 202, 203, 204, 205, 206, 300, 301, 302, 303, 304, 305, 306, 307, 308, 400,
            401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412, 413, 414, 415, 416, 417,
            418, 421, 426, 428, 429, 431, 500, 501, 502, 503, 504, 505, 506, 507, 511,
          ],
        }),
        v.transform((input) => Number(input)),
        v.union([
          v.literal(200),
          v.literal(201),
          v.literal(202),
          v.literal(203),
          v.literal(204),
          v.literal(205),
          v.literal(206),
          v.literal(300),
          v.literal(301),
          v.literal(302),
          v.literal(303),
          v.literal(304),
          v.literal(305),
          v.literal(306),
          v.literal(307),
          v.literal(308),
          v.literal(400),
          v.literal(401),
          v.literal(402),
          v.literal(403),
          v.literal(404),
          v.literal(405),
          v.literal(406),
          v.literal(407),
          v.literal(408),
          v.literal(409),
          v.literal(410),
          v.literal(411),
          v.literal(412),
          v.literal(413),
          v.literal(414),
          v.literal(415),
          v.literal(416),
          v.literal(417),
          v.literal(418),
          v.literal(421),
          v.literal(426),
          v.literal(428),
          v.literal(429),
          v.literal(431),
          v.literal(500),
          v.literal(501),
          v.literal(502),
          v.literal(503),
          v.literal(504),
          v.literal(505),
          v.literal(506),
          v.literal(507),
          v.literal(511),
        ]),
      ),
    ),
    tag: v.optional(v.string()),
  }),
  form: v.pipe(
    v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(AvailabilityRequestSchema),
    ),
    v.metadata({
      examples: [
        [
          { tag: '0', timestamp: '2016-04-07T19:39:18Z', url: 'http://www.entish.org' },
          { tag: '1', url: 'http://www.cnn.com/' },
          { tag: '2', timestamp: '2016-04-07T19:39:18Z', url: 'http://www.youcantfindthis.cat' },
        ],
      ],
    }),
  ),
  json: AvailabilityRequestsSchema,
  response: AvailabilityResultsSchema,
})
