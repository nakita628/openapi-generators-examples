import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ id: AuthorIdSchema })),
    sValidator('query', v.partial(v.object({ include: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/authors/:id', sValidator('param', v.object({ id: AuthorIdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/authors/:id',
    sValidator('param', v.object({ id: AuthorIdSchema })),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: AuthorNameSchema,
          description: AuthorDescriptionSchema,
          imagePath: AuthorImagePathSchema,
          asin: AuthorAsinSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/authors/:id/image',
    sValidator('param', v.object({ id: AuthorIdSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          token: v.string(),
          ts: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          width: ImageWidthSchema,
          height: ImageHeightSchema,
          format: ImageFormatSchema,
          raw: ImageRawSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/authors/:id/image',
    sValidator('param', v.object({ id: AuthorIdSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          token: v.string(),
          ts: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator('json', ImageUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/authors/:id/image',
    sValidator('param', v.object({ id: AuthorIdSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          token: v.string(),
          ts: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/authors/:id/image',
    sValidator('param', v.object({ id: AuthorIdSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          token: v.string(),
          ts: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          width: ImageWidthSchema,
          height: ImageHeightSchema,
          format: ImageFormatSchema,
          raw: ImageRawSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/authors/:id/match',
    sValidator('param', v.object({ id: AuthorIdSchema })),
    sValidator(
      'json',
      v.partial(
        v.object({ q: AuthorSearchNameSchema, asin: AuthorAsinSchema, region: RegionSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/emails/settings', (c) => { throw new Error('Not implemented') })
  .patch('/api/emails/settings', sValidator('json', EmailSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/emails/test', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/emails/ereader-devices',
    sValidator('json', v.partial(v.object({ ereaderDevices: v.array(EreaderDeviceObjectSchema) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/emails/send-ebook-to-device',
    sValidator(
      'json',
      v.partial(v.object({ libraryItemId: LibraryItemIdSchema, deviceName: EreaderNameSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/libraries', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/libraries',
    sValidator(
      'json',
      v.object({
        name: LibraryNameSchema,
        folders: LibraryFoldersSchema,
        displayOrder: v.optional(LibraryDisplayOrderSchema),
        icon: v.optional(LibraryIconSchema),
        mediaType: v.optional(LibraryMediaTypeSchema),
        provider: v.optional(LibraryProviderSchema),
        settings: v.optional(LibrarySettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/libraries/:id',
    sValidator('param', v.object({ id: LibraryIdSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.string(),
          minified: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/libraries/:id', sValidator('param', v.object({ id: LibraryIdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/libraries/:id',
    sValidator('param', v.object({ id: LibraryIdSchema })),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: LibraryNameSchema,
          folders: LibraryFoldersSchema,
          displayOrder: LibraryDisplayOrderSchema,
          icon: LibraryIconSchema,
          mediaType: LibraryMediaTypeSchema,
          provider: LibraryProviderSchema,
          settings: LibrarySettingsSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/libraries/:id/authors',
    sValidator('param', v.object({ id: LibraryIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/libraries/:id/items',
    sValidator('param', v.object({ id: LibraryIdSchema })),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        sort: v.optional(v.string(), 'name'),
        desc: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        filter: v.optional(v.string()),
        include: v.optional(v.string()),
        minified: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        collapseSeries: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/libraries/:id/issues',
    sValidator('param', v.object({ id: LibraryIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/libraries/:id/series',
    sValidator('param', v.object({ id: LibraryIdSchema })),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        sort: v.optional(
          v.picklist([
            'name',
            'numBooks',
            'totalDuration',
            'addedAt',
            'lastBookAdded',
            'lastBookUpdated',
          ]),
          'name',
        ),
        desc: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        filter: v.optional(v.string()),
        include: v.optional(v.string()),
        minified: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/libraries/:id/series/:seriesId',
    sValidator('param', v.object({ id: LibraryIdSchema, seriesId: SeriesIdSchema })),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        sort: v.optional(
          v.picklist([
            'name',
            'numBooks',
            'totalDuration',
            'addedAt',
            'lastBookAdded',
            'lastBookUpdated',
          ]),
          'name',
        ),
        desc: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        filter: v.optional(v.string()),
        minified: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        include: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/notifications', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/notifications',
    sValidator(
      'json',
      v.object({
        libraryId: v.optional(LibraryIdNullableSchema),
        eventName: NotificationEventNameSchema,
        urls: UrlsSchema,
        titleTemplate: TitleTemplateSchema,
        bodyTemplate: BodyTemplateSchema,
        enabled: v.optional(EnabledSchema),
        type: v.optional(NotificationTypeSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/notifications',
    sValidator(
      'json',
      v.partial(
        v.object({
          appriseApiUrl: AppriseApiUrlSchema,
          maxFailedAttempts: MaxFailedAttemptsSchema,
          maxNotificationQueue: MaxNotificationQueueSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/notificationdata', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/notifications/test',
    sValidator(
      'query',
      v.partial(
        v.object({
          fail: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/notifications/:id',
    sValidator('param', v.object({ id: NotificationIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/notifications/:id',
    sValidator('param', v.object({ id: NotificationIdSchema })),
    sValidator(
      'json',
      v.partial(
        v.object({
          libraryId: LibraryIdSchema,
          eventName: NotificationEventNameSchema,
          urls: UrlsSchema,
          titleTemplate: TitleTemplateSchema,
          bodyTemplate: BodyTemplateSchema,
          enabled: EnabledSchema,
          type: NotificationTypeSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/notifications/:id/test',
    sValidator('param', v.object({ id: NotificationIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/podcasts', sValidator('json', PodcastSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/podcasts/feed',
    sValidator(
      'json',
      v.partial(
        v.object({ rssFeed: v.pipe(v.string(), v.description('The RSS feed URL of the podcast')) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/podcasts/opml/parse',
    sValidator('json', v.partial(v.object({ opmlText: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/podcasts/opml/create',
    sValidator(
      'json',
      v.partial(
        v.object({
          feeds: v.array(v.string()),
          libraryId: LibraryIdSchema,
          folderId: FolderIdSchema,
          autoDownloadEpisodes: AutoDownloadEpisodesSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/podcasts/:id/checknew',
    sValidator('param', v.object({ id: PodcastIdSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/podcasts/:id/clear-queue',
    sValidator('param', v.object({ id: PodcastIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/podcasts/:id/downloads',
    sValidator('param', v.object({ id: PodcastIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/podcasts/:id/search-episode',
    sValidator('param', v.object({ id: PodcastIdSchema })),
    sValidator('query', v.object({ title: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/podcasts/:id/download-episodes',
    sValidator('param', v.object({ id: PodcastIdSchema })),
    sValidator('json', v.array(v.string())),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/podcasts/:id/match-episodes',
    sValidator('param', v.object({ id: PodcastIdSchema })),
    sValidator('query', v.partial(v.object({ override: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/podcasts/:id/episode/:episodeId',
    sValidator('param', v.object({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/podcasts/:id/episode/:episodeId',
    sValidator('param', v.object({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
    sValidator('query', v.partial(v.object({ hard: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/podcasts/:id/episode/:episodeId',
    sValidator('param', v.object({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/series/:id',
    sValidator('param', v.object({ id: SeriesIdSchema })),
    sValidator(
      'json',
      v.partial(
        v.object({
          include: v.pipe(
            v.picklist(['progress', 'rssfeed', 'progress,rssfeed', 'rssfeed,progress']),
            v.description('A comma separated list of what to include with the series.'),
            v.metadata({ examples: ['progress,rssfeed'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/series/:id',
    sValidator('param', v.object({ id: SeriesIdSchema })),
    sValidator(
      'json',
      v.partial(v.object({ name: SeriesNameSchema, description: SeriesDescriptionSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
