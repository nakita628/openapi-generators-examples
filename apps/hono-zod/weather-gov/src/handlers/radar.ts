import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ISO8601DurationSchema } from '../components'

export const radarHandler = new Hono()
  .get(
    '/radar/servers',
    sValidator('query', z.object({ reportingHost: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/servers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ reportingHost: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/spgds',
    sValidator(
      'query',
      z.object({
        published: z
          .union([
            z
              .string()
              .regex(
                /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
              )
              .meta({ examples: ['2007-03-01T13:00:00Z/2008-05-11T15:30:00Z'] }),
            z
              .string()
              .regex(
                /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?$/,
              )
              .meta({ examples: ['2007-03-01T13:00:00Z/P1Y2M10DT2H30M'] }),
            z
              .string()
              .regex(
                /^P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
              )
              .meta({ examples: ['P1Y2M10DT2H30M/2008-05-11T15:30:00Z'] }),
          ])
          .meta({
            description:
              'A time interval in ISO 8601 format. This can be one of:\n\n    1. Start and end time\n    2. Start time and duration\n    3. Duration and end time\nThe string "NOW" can also be used in place of a start/end time.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/stations',
    sValidator(
      'query',
      z.object({
        stationType: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().regex(/^[A-Za-z0-9-]+$/)),
          )
          .exactOptional(),
        reportingHost: z.string().exactOptional(),
        host: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/stations/:stationId',
    sValidator('param', z.object({ stationId: z.string() })),
    sValidator(
      'query',
      z.object({ reportingHost: z.string().exactOptional(), host: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/stations/:stationId/alarms',
    sValidator('param', z.object({ stationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/queues/:host',
    sValidator('param', z.object({ host: z.enum(['rds', 'tds']) })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50000),
          )
          .exactOptional(),
        arrived: z
          .union([
            z
              .string()
              .regex(
                /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
              )
              .meta({ examples: ['2007-03-01T13:00:00Z/2008-05-11T15:30:00Z'] }),
            z
              .string()
              .regex(
                /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?$/,
              )
              .meta({ examples: ['2007-03-01T13:00:00Z/P1Y2M10DT2H30M'] }),
            z
              .string()
              .regex(
                /^P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
              )
              .meta({ examples: ['P1Y2M10DT2H30M/2008-05-11T15:30:00Z'] }),
          ])
          .meta({
            description:
              'A time interval in ISO 8601 format. This can be one of:\n\n    1. Start and end time\n    2. Start time and duration\n    3. Duration and end time\nThe string "NOW" can also be used in place of a start/end time.\n',
          })
          .exactOptional(),
        created: z
          .union([
            z
              .string()
              .regex(
                /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
              )
              .meta({ examples: ['2007-03-01T13:00:00Z/2008-05-11T15:30:00Z'] }),
            z
              .string()
              .regex(
                /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?$/,
              )
              .meta({ examples: ['2007-03-01T13:00:00Z/P1Y2M10DT2H30M'] }),
            z
              .string()
              .regex(
                /^P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
              )
              .meta({ examples: ['P1Y2M10DT2H30M/2008-05-11T15:30:00Z'] }),
          ])
          .meta({
            description:
              'A time interval in ISO 8601 format. This can be one of:\n\n    1. Start and end time\n    2. Start time and duration\n    3. Duration and end time\nThe string "NOW" can also be used in place of a start/end time.\n',
          })
          .exactOptional(),
        published: z
          .union([
            z
              .string()
              .regex(
                /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
              )
              .meta({ examples: ['2007-03-01T13:00:00Z/2008-05-11T15:30:00Z'] }),
            z
              .string()
              .regex(
                /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?$/,
              )
              .meta({ examples: ['2007-03-01T13:00:00Z/P1Y2M10DT2H30M'] }),
            z
              .string()
              .regex(
                /^P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
              )
              .meta({ examples: ['P1Y2M10DT2H30M/2008-05-11T15:30:00Z'] }),
          ])
          .meta({
            description:
              'A time interval in ISO 8601 format. This can be one of:\n\n    1. Start and end time\n    2. Start time and duration\n    3. Duration and end time\nThe string "NOW" can also be used in place of a start/end time.\n',
          })
          .exactOptional(),
        station: z.string().exactOptional(),
        type: z.string().exactOptional(),
        feed: z.string().exactOptional(),
        resolution: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radar/profilers/:stationId',
    sValidator('param', z.object({ stationId: z.string() })),
    sValidator(
      'query',
      z.object({
        time: z
          .union([
            z
              .string()
              .regex(
                /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
              )
              .meta({ examples: ['2007-03-01T13:00:00Z/2008-05-11T15:30:00Z'] }),
            z
              .string()
              .regex(
                /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?$/,
              )
              .meta({ examples: ['2007-03-01T13:00:00Z/P1Y2M10DT2H30M'] }),
            z
              .string()
              .regex(
                /^P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
              )
              .meta({ examples: ['P1Y2M10DT2H30M/2008-05-11T15:30:00Z'] }),
          ])
          .meta({
            description:
              'A time interval in ISO 8601 format. This can be one of:\n\n    1. Start and end time\n    2. Start time and duration\n    3. Duration and end time\nThe string "NOW" can also be used in place of a start/end time.\n',
          })
          .exactOptional(),
        interval: ISO8601DurationSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
