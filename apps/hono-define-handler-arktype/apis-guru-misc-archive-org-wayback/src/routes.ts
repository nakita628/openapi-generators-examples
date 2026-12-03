import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const SnapshotSchema = type({
  'status?': type('number.integer').describe('The HTTP status of the URL requested'),
  'timestamp?': type('string').describe(
    'The timestamp of the snapshot in [RFC 3339](http://xml2rfc.ietf.org/public/rfc/html/rfc3339.html) format',
  ),
  'url?': type('string').describe('The URL requested'),
})

export type Snapshot = typeof SnapshotSchema.infer

export const ArchivedResultSchema = type({
  snapshot: SnapshotSchema,
  'tag?': type('string').describe('The user-supplied tag for use in collation'),
  timestamp: type('string').describe(
    'The _intepreted_ timestamp requested, in [RFC 3339](http://xml2rfc.ietf.org/public/rfc/html/rfc3339.html) format',
  ),
  url: type('string').describe('The URL requested'),
})

export type ArchivedResult = typeof ArchivedResultSchema.infer

export const AvailabilityRequestSchema = type({
  'closest?': type("'either' | 'after' | 'before'").describe(
    'The direction to find the closest snapshot to the requested timestamp',
  ),
  'tag?': type('string').describe('A user-supplied tag, used for collation'),
  'timestamp?': type('string').describe(
    'Timestamp requested in ISO 8601 format. The following formats are acceptable: - YYYY - YYYY-MM - YYYY-MM-DD - YYYY-MM-DDTHH:mm:SSz - YYYY-MM-DD:HH:mm+00:00\n',
  ),
  url: type('string').describe('The URL requested'),
})

export type AvailabilityRequest = typeof AvailabilityRequestSchema.infer

export const AvailabilityRequestsSchema = type(AvailabilityRequestSchema).array()

export type AvailabilityRequests = typeof AvailabilityRequestsSchema.infer

export const AvailabilityResultsSchema = type({
  results: type(ArchivedResultSchema).array().describe('A list of results'),
})

export type AvailabilityResults = typeof AvailabilityResultsSchema.infer

export const ErrorSchema = type({ 'code?': 'number.integer', 'message?': 'string' })

export type Error = typeof ErrorSchema.infer

export const CallbackParamsSchema = type('string')
export const ClosestParamsSchema = type("'either' | 'before' | 'after'")
export const StatusCodeParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .pipe(
    type.enumerated(
      200,
      201,
      202,
      203,
      204,
      205,
      206,
      300,
      301,
      302,
      303,
      304,
      305,
      306,
      307,
      308,
      400,
      401,
      402,
      403,
      404,
      405,
      406,
      407,
      408,
      409,
      410,
      411,
      412,
      413,
      414,
      415,
      416,
      417,
      418,
      421,
      426,
      428,
      429,
      431,
      500,
      501,
      502,
      503,
      504,
      505,
      506,
      507,
      511,
    ),
  )
export const TagParamsSchema = type('string')
export const TimeoutParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const TimestampParamsSchema = type('string')
export const UrlParamsSchema = type('string')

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
  query: {
    '~standard': type({
      url: 'string',
      'timestamp?': 'string',
      'callback?': 'string',
      'timeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'closest?': "'either' | 'before' | 'after'",
      'status_code?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .pipe(
          type.enumerated(
            200,
            201,
            202,
            203,
            204,
            205,
            206,
            300,
            301,
            302,
            303,
            304,
            305,
            306,
            307,
            308,
            400,
            401,
            402,
            403,
            404,
            405,
            406,
            407,
            408,
            409,
            410,
            411,
            412,
            413,
            414,
            415,
            416,
            417,
            418,
            421,
            426,
            428,
            429,
            431,
            500,
            501,
            502,
            503,
            504,
            505,
            506,
            507,
            511,
          ),
        ),
      'tag?': 'string',
    })['~standard'],
  },
  response: { '~standard': AvailabilityResultsSchema['~standard'] },
})

export const postWaybackV1AvailableHandler = defineHandler({
  query: {
    '~standard': type({
      url: 'string',
      'timestamp?': 'string',
      'callback?': 'string',
      'timeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'closest?': "'either' | 'before' | 'after'",
      'status_code?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .pipe(
          type.enumerated(
            200,
            201,
            202,
            203,
            204,
            205,
            206,
            300,
            301,
            302,
            303,
            304,
            305,
            306,
            307,
            308,
            400,
            401,
            402,
            403,
            404,
            405,
            406,
            407,
            408,
            409,
            410,
            411,
            412,
            413,
            414,
            415,
            416,
            417,
            418,
            421,
            426,
            428,
            429,
            431,
            500,
            501,
            502,
            503,
            504,
            505,
            506,
            507,
            511,
          ),
        ),
      'tag?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type('unknown').pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(AvailabilityRequestSchema).array(),
    )['~standard'],
  },
  json: { '~standard': AvailabilityRequestsSchema['~standard'] },
  response: { '~standard': AvailabilityResultsSchema['~standard'] },
})
