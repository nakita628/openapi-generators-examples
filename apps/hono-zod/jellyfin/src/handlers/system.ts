import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ActivityLogSortBySchema,
  BrandingOptionsDtoSchema,
  LogLevelSchema,
  ServerConfigurationSchema,
  SortOrderSchema,
} from '../components'

export const systemHandler = new Hono()
  .get(
    '/System/ActivityLog/Entries',
    sValidator(
      'query',
      z.object({
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        minDate: z.iso.datetime({ offset: true }).exactOptional(),
        maxDate: z.iso.datetime({ offset: true }).exactOptional(),
        hasUserId: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        overview: z.string().exactOptional(),
        shortOverview: z.string().exactOptional(),
        type: z.string().exactOptional(),
        itemId: z.uuid().exactOptional(),
        username: z.string().exactOptional(),
        severity: LogLevelSchema.exactOptional(),
        sortBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ActivityLogSortBySchema),
          )
          .exactOptional(),
        sortOrder: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SortOrderSchema),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/System/Configuration', (c) => { throw new Error('Not implemented') })
  .post(
    '/System/Configuration',
    sValidator(
      'json',
      ServerConfigurationSchema.meta({ description: 'Represents the server configuration.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/System/Configuration/:key', sValidator('param', z.object({ key: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/System/Configuration/:key',
    sValidator('param', z.object({ key: z.string() })),
    sValidator('json', z.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/System/Configuration/Branding',
    sValidator(
      'json',
      BrandingOptionsDtoSchema.meta({
        description:
          'The branding options DTO for API use.\nThis DTO excludes SplashscreenLocation to prevent it from being updated via API.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/System/Configuration/MetadataOptions/Default', (c) => { throw new Error('Not implemented') })
  .get('/System/Endpoint', (c) => { throw new Error('Not implemented') })
  .get('/System/Info', (c) => { throw new Error('Not implemented') })
  .get('/System/Info/Public', (c) => { throw new Error('Not implemented') })
  .get('/System/Info/Storage', (c) => { throw new Error('Not implemented') })
  .get('/System/Logs', (c) => { throw new Error('Not implemented') })
  .get('/System/Logs/Log', sValidator('query', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/System/Ping', (c) => { throw new Error('Not implemented') })
  .post('/System/Ping', (c) => { throw new Error('Not implemented') })
  .post('/System/Restart', (c) => { throw new Error('Not implemented') })
  .post('/System/Shutdown', (c) => { throw new Error('Not implemented') })
