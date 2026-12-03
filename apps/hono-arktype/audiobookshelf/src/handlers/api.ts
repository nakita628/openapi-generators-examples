import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ id: AuthorIdSchema })),
    sValidator('query', type({ 'include?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/authors/:id', sValidator('param', type({ id: AuthorIdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/authors/:id',
    sValidator('param', type({ id: AuthorIdSchema })),
    sValidator(
      'json',
      type({
        'name?': AuthorNameSchema,
        'description?': AuthorDescriptionSchema,
        'imagePath?': AuthorImagePathSchema,
        'asin?': AuthorAsinSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/authors/:id/image',
    sValidator('param', type({ id: AuthorIdSchema })),
    sValidator(
      'query',
      type({
        'token?': 'string',
        'ts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'width?': ImageWidthSchema,
        'height?': ImageHeightSchema,
        'format?': ImageFormatSchema,
        'raw?': ImageRawSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/authors/:id/image',
    sValidator('param', type({ id: AuthorIdSchema })),
    sValidator(
      'query',
      type({
        'token?': 'string',
        'ts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', ImageUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/authors/:id/image',
    sValidator('param', type({ id: AuthorIdSchema })),
    sValidator(
      'query',
      type({
        'token?': 'string',
        'ts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/authors/:id/image',
    sValidator('param', type({ id: AuthorIdSchema })),
    sValidator(
      'query',
      type({
        'token?': 'string',
        'ts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'width?': ImageWidthSchema,
        'height?': ImageHeightSchema,
        'format?': ImageFormatSchema,
        'raw?': ImageRawSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/authors/:id/match',
    sValidator('param', type({ id: AuthorIdSchema })),
    sValidator(
      'json',
      type({ 'q?': AuthorSearchNameSchema, 'asin?': AuthorAsinSchema, 'region?': RegionSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/emails/settings', (c) => { throw new Error('Not implemented') })
  .patch('/api/emails/settings', sValidator('json', EmailSettingsSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/emails/test', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/emails/ereader-devices',
    sValidator('json', type({ 'ereaderDevices?': type(EreaderDeviceObjectSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/emails/send-ebook-to-device',
    sValidator(
      'json',
      type({ 'libraryItemId?': LibraryItemIdSchema, 'deviceName?': EreaderNameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/libraries', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/libraries',
    sValidator(
      'json',
      type({
        name: LibraryNameSchema,
        folders: LibraryFoldersSchema,
        'displayOrder?': LibraryDisplayOrderSchema,
        'icon?': LibraryIconSchema,
        'mediaType?': LibraryMediaTypeSchema,
        'provider?': LibraryProviderSchema,
        'settings?': LibrarySettingsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/libraries/:id',
    sValidator('param', type({ id: LibraryIdSchema })),
    sValidator(
      'query',
      type({
        'include?': 'string',
        'minified?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/libraries/:id', sValidator('param', type({ id: LibraryIdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/libraries/:id',
    sValidator('param', type({ id: LibraryIdSchema })),
    sValidator(
      'json',
      type({
        'name?': LibraryNameSchema,
        'folders?': LibraryFoldersSchema,
        'displayOrder?': LibraryDisplayOrderSchema,
        'icon?': LibraryIconSchema,
        'mediaType?': LibraryMediaTypeSchema,
        'provider?': LibraryProviderSchema,
        'settings?': LibrarySettingsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/libraries/:id/authors', sValidator('param', type({ id: LibraryIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/libraries/:id/items',
    sValidator('param', type({ id: LibraryIdSchema })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'string',
        'desc?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter?': 'string',
        'include?': 'string',
        'minified?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'collapseSeries?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/libraries/:id/issues',
    sValidator('param', type({ id: LibraryIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/libraries/:id/series',
    sValidator('param', type({ id: LibraryIdSchema })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?':
          "'name' | 'numBooks' | 'totalDuration' | 'addedAt' | 'lastBookAdded' | 'lastBookUpdated'",
        'desc?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter?': 'string',
        'include?': 'string',
        'minified?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/libraries/:id/series/:seriesId',
    sValidator('param', type({ id: LibraryIdSchema, seriesId: SeriesIdSchema })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?':
          "'name' | 'numBooks' | 'totalDuration' | 'addedAt' | 'lastBookAdded' | 'lastBookUpdated'",
        'desc?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter?': 'string',
        'minified?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'include?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/notifications', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/notifications',
    sValidator(
      'json',
      type({
        'libraryId?': LibraryIdNullableSchema,
        eventName: NotificationEventNameSchema,
        urls: UrlsSchema,
        titleTemplate: TitleTemplateSchema,
        bodyTemplate: BodyTemplateSchema,
        'enabled?': EnabledSchema,
        'type?': NotificationTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/notifications',
    sValidator(
      'json',
      type({
        'appriseApiUrl?': AppriseApiUrlSchema,
        'maxFailedAttempts?': MaxFailedAttemptsSchema,
        'maxNotificationQueue?': MaxNotificationQueueSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/notificationdata', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/notifications/test',
    sValidator(
      'query',
      type({
        'fail?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/notifications/:id',
    sValidator('param', type({ id: NotificationIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/notifications/:id',
    sValidator('param', type({ id: NotificationIdSchema })),
    sValidator(
      'json',
      type({
        'libraryId?': LibraryIdSchema,
        'eventName?': NotificationEventNameSchema,
        'urls?': UrlsSchema,
        'titleTemplate?': TitleTemplateSchema,
        'bodyTemplate?': BodyTemplateSchema,
        'enabled?': EnabledSchema,
        'type?': NotificationTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/notifications/:id/test',
    sValidator('param', type({ id: NotificationIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/podcasts', sValidator('json', PodcastSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/podcasts/feed',
    sValidator(
      'json',
      type({ 'rssFeed?': type('string').describe('The RSS feed URL of the podcast') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/podcasts/opml/parse', sValidator('json', type({ 'opmlText?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/podcasts/opml/create',
    sValidator(
      'json',
      type({
        'feeds?': 'string[]',
        'libraryId?': LibraryIdSchema,
        'folderId?': FolderIdSchema,
        'autoDownloadEpisodes?': AutoDownloadEpisodesSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/podcasts/:id/checknew',
    sValidator('param', type({ id: PodcastIdSchema })),
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/podcasts/:id/clear-queue',
    sValidator('param', type({ id: PodcastIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/podcasts/:id/downloads', sValidator('param', type({ id: PodcastIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/podcasts/:id/search-episode',
    sValidator('param', type({ id: PodcastIdSchema })),
    sValidator('query', type({ title: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/podcasts/:id/download-episodes',
    sValidator('param', type({ id: PodcastIdSchema })),
    sValidator('json', type('string[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/podcasts/:id/match-episodes',
    sValidator('param', type({ id: PodcastIdSchema })),
    sValidator('query', type({ 'override?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/podcasts/:id/episode/:episodeId',
    sValidator('param', type({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/podcasts/:id/episode/:episodeId',
    sValidator('param', type({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
    sValidator('query', type({ 'hard?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/podcasts/:id/episode/:episodeId',
    sValidator('param', type({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/series/:id',
    sValidator('param', type({ id: SeriesIdSchema })),
    sValidator(
      'json',
      type({
        'include?': type(
          "'progress' | 'rssfeed' | 'progress,rssfeed' | 'rssfeed,progress'",
        ).describe('A comma separated list of what to include with the series.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/series/:id',
    sValidator('param', type({ id: SeriesIdSchema })),
    sValidator(
      'json',
      type({ 'name?': SeriesNameSchema, 'description?': SeriesDescriptionSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
