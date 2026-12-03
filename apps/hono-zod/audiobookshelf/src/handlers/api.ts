import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AuthorIdSchema,
  AuthorAsinSchema,
  AuthorNameSchema,
  AuthorDescriptionSchema,
  AuthorImagePathSchema,
  LibraryItemIdSchema,
  LibraryIdSchema,
  FolderIdSchema,
  SeriesIdSchema,
  SeriesNameSchema,
  ImageWidthSchema,
  ImageHeightSchema,
  ImageFormatSchema,
  ImageRawSchema,
  ImageUrlSchema,
  AuthorSearchNameSchema,
  RegionSchema,
  EreaderNameSchema,
  EreaderDeviceObjectSchema,
  EmailSettingsSchema,
  LibraryNameSchema,
  LibrarySettingsSchema,
  LibraryFoldersSchema,
  LibraryDisplayOrderSchema,
  LibraryIconSchema,
  LibraryMediaTypeSchema,
  LibraryProviderSchema,
  SeriesDescriptionSchema,
  NotificationIdSchema,
  AppriseApiUrlSchema,
  LibraryIdNullableSchema,
  NotificationEventNameSchema,
  UrlsSchema,
  TitleTemplateSchema,
  BodyTemplateSchema,
  EnabledSchema,
  NotificationTypeSchema,
  MaxFailedAttemptsSchema,
  MaxNotificationQueueSchema,
  PodcastIdSchema,
  AutoDownloadEpisodesSchema,
  PodcastSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/authors/:id',
    sValidator('param', z.object({ id: AuthorIdSchema })),
    sValidator('query', z.object({ include: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/authors/:id', sValidator('param', z.object({ id: AuthorIdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/authors/:id',
    sValidator('param', z.object({ id: AuthorIdSchema })),
    sValidator(
      'json',
      z.object({
        name: AuthorNameSchema.exactOptional(),
        description: AuthorDescriptionSchema.exactOptional(),
        imagePath: AuthorImagePathSchema.exactOptional(),
        asin: AuthorAsinSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/authors/:id/image',
    sValidator('param', z.object({ id: AuthorIdSchema })),
    sValidator(
      'query',
      z.object({
        token: z.string().exactOptional(),
        ts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        width: ImageWidthSchema.exactOptional(),
        height: ImageHeightSchema.exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        raw: ImageRawSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/authors/:id/image',
    sValidator('param', z.object({ id: AuthorIdSchema })),
    sValidator(
      'query',
      z.object({
        token: z.string().exactOptional(),
        ts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', ImageUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/authors/:id/image',
    sValidator('param', z.object({ id: AuthorIdSchema })),
    sValidator(
      'query',
      z.object({
        token: z.string().exactOptional(),
        ts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/authors/:id/image',
    sValidator('param', z.object({ id: AuthorIdSchema })),
    sValidator(
      'query',
      z.object({
        token: z.string().exactOptional(),
        ts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        width: ImageWidthSchema.exactOptional(),
        height: ImageHeightSchema.exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        raw: ImageRawSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/authors/:id/match',
    sValidator('param', z.object({ id: AuthorIdSchema })),
    sValidator(
      'json',
      z.object({
        q: AuthorSearchNameSchema.exactOptional(),
        asin: AuthorAsinSchema.exactOptional(),
        region: RegionSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/emails/settings', (c) => { throw new Error('Not implemented') })
  .patch('/api/emails/settings', sValidator('json', EmailSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/emails/test', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/emails/ereader-devices',
    sValidator(
      'json',
      z.object({ ereaderDevices: z.array(EreaderDeviceObjectSchema).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/emails/send-ebook-to-device',
    sValidator(
      'json',
      z.object({
        libraryItemId: LibraryItemIdSchema.exactOptional(),
        deviceName: EreaderNameSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/libraries', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/libraries',
    sValidator(
      'json',
      z.object({
        name: LibraryNameSchema,
        folders: LibraryFoldersSchema,
        displayOrder: LibraryDisplayOrderSchema.exactOptional(),
        icon: LibraryIconSchema.exactOptional(),
        mediaType: LibraryMediaTypeSchema.exactOptional(),
        provider: LibraryProviderSchema.exactOptional(),
        settings: LibrarySettingsSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/libraries/:id',
    sValidator('param', z.object({ id: LibraryIdSchema })),
    sValidator(
      'query',
      z.object({
        include: z.string().exactOptional(),
        minified: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/libraries/:id', sValidator('param', z.object({ id: LibraryIdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/libraries/:id',
    sValidator('param', z.object({ id: LibraryIdSchema })),
    sValidator(
      'json',
      z.object({
        name: LibraryNameSchema.exactOptional(),
        folders: LibraryFoldersSchema.exactOptional(),
        displayOrder: LibraryDisplayOrderSchema.exactOptional(),
        icon: LibraryIconSchema.exactOptional(),
        mediaType: LibraryMediaTypeSchema.exactOptional(),
        provider: LibraryProviderSchema.exactOptional(),
        settings: LibrarySettingsSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/libraries/:id/authors',
    sValidator('param', z.object({ id: LibraryIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/libraries/:id/items',
    sValidator('param', z.object({ id: LibraryIdSchema })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        sort: z.string().default('name').exactOptional(),
        desc: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        filter: z.string().exactOptional(),
        include: z.string().exactOptional(),
        minified: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        collapseSeries: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/libraries/:id/issues',
    sValidator('param', z.object({ id: LibraryIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/libraries/:id/series',
    sValidator('param', z.object({ id: LibraryIdSchema })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        sort: z
          .enum([
            'name',
            'numBooks',
            'totalDuration',
            'addedAt',
            'lastBookAdded',
            'lastBookUpdated',
          ])
          .default('name')
          .exactOptional(),
        desc: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        filter: z.string().exactOptional(),
        include: z.string().exactOptional(),
        minified: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/libraries/:id/series/:seriesId',
    sValidator('param', z.object({ id: LibraryIdSchema, seriesId: SeriesIdSchema })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        sort: z
          .enum([
            'name',
            'numBooks',
            'totalDuration',
            'addedAt',
            'lastBookAdded',
            'lastBookUpdated',
          ])
          .default('name')
          .exactOptional(),
        desc: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        filter: z.string().exactOptional(),
        minified: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/notifications', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/notifications',
    sValidator(
      'json',
      z.object({
        libraryId: LibraryIdNullableSchema.exactOptional(),
        eventName: NotificationEventNameSchema,
        urls: UrlsSchema,
        titleTemplate: TitleTemplateSchema,
        bodyTemplate: BodyTemplateSchema,
        enabled: EnabledSchema.exactOptional(),
        type: NotificationTypeSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/notifications',
    sValidator(
      'json',
      z.object({
        appriseApiUrl: AppriseApiUrlSchema.exactOptional(),
        maxFailedAttempts: MaxFailedAttemptsSchema.exactOptional(),
        maxNotificationQueue: MaxNotificationQueueSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/notificationdata', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/notifications/test',
    sValidator(
      'query',
      z.object({
        fail: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/notifications/:id',
    sValidator('param', z.object({ id: NotificationIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/notifications/:id',
    sValidator('param', z.object({ id: NotificationIdSchema })),
    sValidator(
      'json',
      z.object({
        libraryId: LibraryIdSchema.exactOptional(),
        eventName: NotificationEventNameSchema.exactOptional(),
        urls: UrlsSchema.exactOptional(),
        titleTemplate: TitleTemplateSchema.exactOptional(),
        bodyTemplate: BodyTemplateSchema.exactOptional(),
        enabled: EnabledSchema.exactOptional(),
        type: NotificationTypeSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/notifications/:id/test',
    sValidator('param', z.object({ id: NotificationIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/podcasts', sValidator('json', PodcastSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/podcasts/feed',
    sValidator(
      'json',
      z.object({
        rssFeed: z
          .string()
          .meta({ description: 'The RSS feed URL of the podcast' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/podcasts/opml/parse',
    sValidator('json', z.object({ opmlText: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/podcasts/opml/create',
    sValidator(
      'json',
      z.object({
        feeds: z.array(z.string()).exactOptional(),
        libraryId: LibraryIdSchema.exactOptional(),
        folderId: FolderIdSchema.exactOptional(),
        autoDownloadEpisodes: AutoDownloadEpisodesSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/podcasts/:id/checknew',
    sValidator('param', z.object({ id: PodcastIdSchema })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/podcasts/:id/clear-queue',
    sValidator('param', z.object({ id: PodcastIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/podcasts/:id/downloads',
    sValidator('param', z.object({ id: PodcastIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/podcasts/:id/search-episode',
    sValidator('param', z.object({ id: PodcastIdSchema })),
    sValidator('query', z.object({ title: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/podcasts/:id/download-episodes',
    sValidator('param', z.object({ id: PodcastIdSchema })),
    sValidator('json', z.array(z.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/podcasts/:id/match-episodes',
    sValidator('param', z.object({ id: PodcastIdSchema })),
    sValidator('query', z.object({ override: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/podcasts/:id/episode/:episodeId',
    sValidator('param', z.object({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/podcasts/:id/episode/:episodeId',
    sValidator('param', z.object({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
    sValidator('query', z.object({ hard: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/podcasts/:id/episode/:episodeId',
    sValidator('param', z.object({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/series/:id',
    sValidator('param', z.object({ id: SeriesIdSchema })),
    sValidator(
      'json',
      z.object({
        include: z
          .enum(['progress', 'rssfeed', 'progress,rssfeed', 'rssfeed,progress'])
          .meta({
            description: 'A comma separated list of what to include with the series.',
            examples: ['progress,rssfeed'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/series/:id',
    sValidator('param', z.object({ id: SeriesIdSchema })),
    sValidator(
      'json',
      z.object({
        name: SeriesNameSchema.exactOptional(),
        description: SeriesDescriptionSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
