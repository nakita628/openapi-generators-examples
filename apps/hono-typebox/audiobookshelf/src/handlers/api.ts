import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ id: AuthorIdSchema })),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/authors/:id', tbValidator('param', Type.Object({ id: AuthorIdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/authors/:id',
    tbValidator('param', Type.Object({ id: AuthorIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(AuthorNameSchema),
        description: Type.Optional(AuthorDescriptionSchema),
        imagePath: Type.Optional(AuthorImagePathSchema),
        asin: Type.Optional(AuthorAsinSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/authors/:id/image',
    tbValidator('param', Type.Object({ id: AuthorIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        token: Type.Optional(Type.String()),
        ts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        width: Type.Optional(ImageWidthSchema),
        height: Type.Optional(ImageHeightSchema),
        format: Type.Optional(ImageFormatSchema),
        raw: Type.Optional(ImageRawSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/authors/:id/image',
    tbValidator('param', Type.Object({ id: AuthorIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        token: Type.Optional(Type.String()),
        ts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('json', ImageUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/authors/:id/image',
    tbValidator('param', Type.Object({ id: AuthorIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        token: Type.Optional(Type.String()),
        ts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/authors/:id/image',
    tbValidator('param', Type.Object({ id: AuthorIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        token: Type.Optional(Type.String()),
        ts: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        width: Type.Optional(ImageWidthSchema),
        height: Type.Optional(ImageHeightSchema),
        format: Type.Optional(ImageFormatSchema),
        raw: Type.Optional(ImageRawSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/authors/:id/match',
    tbValidator('param', Type.Object({ id: AuthorIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        q: Type.Optional(AuthorSearchNameSchema),
        asin: Type.Optional(AuthorAsinSchema),
        region: Type.Optional(RegionSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/emails/settings', (c) => { throw new Error('Not implemented') })
  .patch('/api/emails/settings', tbValidator('json', EmailSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/emails/test', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/emails/ereader-devices',
    tbValidator(
      'json',
      Type.Object({ ereaderDevices: Type.Optional(Type.Array(EreaderDeviceObjectSchema)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/emails/send-ebook-to-device',
    tbValidator(
      'json',
      Type.Object({
        libraryItemId: Type.Optional(LibraryItemIdSchema),
        deviceName: Type.Optional(EreaderNameSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/libraries', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/libraries',
    tbValidator(
      'json',
      Type.Object({
        name: LibraryNameSchema,
        folders: LibraryFoldersSchema,
        displayOrder: Type.Optional(LibraryDisplayOrderSchema),
        icon: Type.Optional(LibraryIconSchema),
        mediaType: Type.Optional(LibraryMediaTypeSchema),
        provider: Type.Optional(LibraryProviderSchema),
        settings: Type.Optional(LibrarySettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/libraries/:id',
    tbValidator('param', Type.Object({ id: LibraryIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String()),
        minified: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/libraries/:id',
    tbValidator('param', Type.Object({ id: LibraryIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/libraries/:id',
    tbValidator('param', Type.Object({ id: LibraryIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(LibraryNameSchema),
        folders: Type.Optional(LibraryFoldersSchema),
        displayOrder: Type.Optional(LibraryDisplayOrderSchema),
        icon: Type.Optional(LibraryIconSchema),
        mediaType: Type.Optional(LibraryMediaTypeSchema),
        provider: Type.Optional(LibraryProviderSchema),
        settings: Type.Optional(LibrarySettingsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/libraries/:id/authors',
    tbValidator('param', Type.Object({ id: LibraryIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/libraries/:id/items',
    tbValidator('param', Type.Object({ id: LibraryIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String({ default: 'name' })),
        desc: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filter: Type.Optional(Type.String()),
        include: Type.Optional(Type.String()),
        minified: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        collapseSeries: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/libraries/:id/issues',
    tbValidator('param', Type.Object({ id: LibraryIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/libraries/:id/series',
    tbValidator('param', Type.Object({ id: LibraryIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('name'),
              Type.Literal('numBooks'),
              Type.Literal('totalDuration'),
              Type.Literal('addedAt'),
              Type.Literal('lastBookAdded'),
              Type.Literal('lastBookUpdated'),
            ],
            { default: 'name' },
          ),
        ),
        desc: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filter: Type.Optional(Type.String()),
        include: Type.Optional(Type.String()),
        minified: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/libraries/:id/series/:seriesId',
    tbValidator('param', Type.Object({ id: LibraryIdSchema, seriesId: SeriesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('name'),
              Type.Literal('numBooks'),
              Type.Literal('totalDuration'),
              Type.Literal('addedAt'),
              Type.Literal('lastBookAdded'),
              Type.Literal('lastBookUpdated'),
            ],
            { default: 'name' },
          ),
        ),
        desc: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filter: Type.Optional(Type.String()),
        minified: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/notifications', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/notifications',
    tbValidator(
      'json',
      Type.Object({
        libraryId: Type.Optional(LibraryIdNullableSchema),
        eventName: NotificationEventNameSchema,
        urls: UrlsSchema,
        titleTemplate: TitleTemplateSchema,
        bodyTemplate: BodyTemplateSchema,
        enabled: Type.Optional(EnabledSchema),
        type: Type.Optional(NotificationTypeSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/notifications',
    tbValidator(
      'json',
      Type.Object({
        appriseApiUrl: Type.Optional(AppriseApiUrlSchema),
        maxFailedAttempts: Type.Optional(MaxFailedAttemptsSchema),
        maxNotificationQueue: Type.Optional(MaxNotificationQueueSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/notificationdata', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/notifications/test',
    tbValidator(
      'query',
      Type.Object({
        fail: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/notifications/:id',
    tbValidator('param', Type.Object({ id: NotificationIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/notifications/:id',
    tbValidator('param', Type.Object({ id: NotificationIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        libraryId: Type.Optional(LibraryIdSchema),
        eventName: Type.Optional(NotificationEventNameSchema),
        urls: Type.Optional(UrlsSchema),
        titleTemplate: Type.Optional(TitleTemplateSchema),
        bodyTemplate: Type.Optional(BodyTemplateSchema),
        enabled: Type.Optional(EnabledSchema),
        type: Type.Optional(NotificationTypeSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/notifications/:id/test',
    tbValidator('param', Type.Object({ id: NotificationIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/podcasts', tbValidator('json', PodcastSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/podcasts/feed',
    tbValidator(
      'json',
      Type.Object({
        rssFeed: Type.Optional(Type.String({ description: 'The RSS feed URL of the podcast' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/podcasts/opml/parse',
    tbValidator('json', Type.Object({ opmlText: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/podcasts/opml/create',
    tbValidator(
      'json',
      Type.Object({
        feeds: Type.Optional(Type.Array(Type.String())),
        libraryId: Type.Optional(LibraryIdSchema),
        folderId: Type.Optional(FolderIdSchema),
        autoDownloadEpisodes: Type.Optional(AutoDownloadEpisodesSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/podcasts/:id/checknew',
    tbValidator('param', Type.Object({ id: PodcastIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/podcasts/:id/clear-queue',
    tbValidator('param', Type.Object({ id: PodcastIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/podcasts/:id/downloads',
    tbValidator('param', Type.Object({ id: PodcastIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/podcasts/:id/search-episode',
    tbValidator('param', Type.Object({ id: PodcastIdSchema })),
    tbValidator('query', Type.Object({ title: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/podcasts/:id/download-episodes',
    tbValidator('param', Type.Object({ id: PodcastIdSchema })),
    tbValidator('json', Type.Array(Type.String())),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/podcasts/:id/match-episodes',
    tbValidator('param', Type.Object({ id: PodcastIdSchema })),
    tbValidator('query', Type.Object({ override: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/podcasts/:id/episode/:episodeId',
    tbValidator('param', Type.Object({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/podcasts/:id/episode/:episodeId',
    tbValidator('param', Type.Object({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
    tbValidator('query', Type.Object({ hard: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/podcasts/:id/episode/:episodeId',
    tbValidator('param', Type.Object({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/series/:id',
    tbValidator('param', Type.Object({ id: SeriesIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        include: Type.Optional(
          Type.Union(
            [
              Type.Literal('progress'),
              Type.Literal('rssfeed'),
              Type.Literal('progress,rssfeed'),
              Type.Literal('rssfeed,progress'),
            ],
            {
              description: 'A comma separated list of what to include with the series.',
              examples: ['progress,rssfeed'],
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/series/:id',
    tbValidator('param', Type.Object({ id: SeriesIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(SeriesNameSchema),
        description: Type.Optional(SeriesDescriptionSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
