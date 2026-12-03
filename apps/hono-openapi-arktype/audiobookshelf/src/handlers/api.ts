import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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
  MediaTypeSchema,
  LibraryItemBaseSchema,
  SeriesIdSchema,
  SeriesNameSchema,
  AuthorSchema,
  AuthorUpdatedSchema,
  AuthorMergedSchema,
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
  LibrarySchema,
  LibraryFoldersSchema,
  LibraryDisplayOrderSchema,
  LibraryIconSchema,
  LibraryMediaTypeSchema,
  LibraryProviderSchema,
  AuthorExpandedSchema,
  TotalSchema,
  LimitSchema,
  PageSchema,
  SortBySchema,
  SortDescSchema,
  FilterBySchema,
  MinifiedSchema,
  CollapseSeriesSchema,
  LibraryIncludeSchema,
  SeriesBooksSchema,
  SeriesDescriptionSchema,
  SeriesSchema,
  SeriesWithProgressAndRSSSchema,
  NotificationEventSchema,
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
  NotificationSettingsSchema,
  PodcastIdSchema,
  PodcastEpisodeSchema,
  AutoDownloadEpisodesSchema,
  PodcastSchema,
  Author404Response,
  Email200Response,
  Ereader200Response,
  Library200Response,
  Library404Response,
  Notification404Response,
  Notification200Response,
  Series404Response,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/authors/:id',
    describeRoute({
      operationId: 'getAuthorById',
      summary: 'Get an author by ID',
      description:
        "Get an author by ID. The author's books and series can be included in the response.",
      tags: ['Authors'],
      responses: {
        '200': {
          description: 'getAuthorById OK',
          content: { 'application/json': { schema: resolver(AuthorSchema) } },
        },
        '404': Author404Response,
      },
    }),
    validator('param', type({ id: AuthorIdSchema })),
    validator('query', type({ 'include?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/authors/:id',
    describeRoute({
      operationId: 'deleteAuthorById',
      summary: 'Delete an author by ID',
      description: 'Delete an author by ID. This will remove the author from all books.',
      tags: ['Authors'],
      responses: {
        '200': {
          description: 'deleteAuthorById OK',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': Author404Response,
      },
    }),
    validator('param', type({ id: AuthorIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/authors/:id',
    describeRoute({
      operationId: 'updateAuthorById',
      summary: 'Update an author by ID',
      description:
        "Update an author by ID. The author's name and description can be updated. This endpoint will merge two authors if the new author name matches another author name in the database.",
      tags: ['Authors'],
      responses: {
        '200': {
          description: 'updateAuthorById OK',
          content: {
            'application/json': {
              schema: resolver(
                type(type(AuthorSchema).or(AuthorUpdatedSchema)).or(AuthorMergedSchema),
              ),
            },
          },
        },
        '404': Author404Response,
      },
    }),
    validator('param', type({ id: AuthorIdSchema })),
    validator(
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
    describeRoute({
      operationId: 'getAuthorImageById',
      summary: 'Get an author image by author ID',
      description:
        'Get an author image by author ID. The image will be returned in the requested format and size.',
      security: [],
      tags: ['Authors'],
      responses: {
        '200': {
          description: 'getAuthorImageById OK',
          content: {
            'image/webp': { schema: resolver(type('File')) },
            'image/jpeg': { schema: resolver(type('File')) },
            'image/*': { schema: resolver(type('File')) },
          },
        },
        '404': Author404Response,
      },
    }),
    validator('param', type({ id: AuthorIdSchema })),
    validator(
      'query',
      type({
        'token?': 'string',
        'ts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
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
    describeRoute({
      operationId: 'addAuthorImageById',
      summary: 'Add an author image to the server',
      description:
        'Add an author image to the server. The image will be downloaded from the provided URL and stored on the server.',
      tags: ['Authors'],
      responses: {
        '200': {
          description: 'addAuthorImageById OK',
          content: { 'image/*': { schema: resolver(type('File')) } },
        },
        '404': Author404Response,
      },
    }),
    validator('param', type({ id: AuthorIdSchema })),
    validator(
      'query',
      type({
        'token?': 'string',
        'ts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', ImageUrlSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/authors/:id/image',
    describeRoute({
      operationId: 'deleteAuthorImageById',
      summary: 'Delete an author image by author ID',
      description:
        'Delete an author image by author ID. This will remove the image from the server and the database.',
      tags: ['Authors'],
      responses: { '200': { description: 'deleteAuthorImageById OK' }, '404': Author404Response },
    }),
    validator('param', type({ id: AuthorIdSchema })),
    validator(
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
    describeRoute({
      operationId: 'updateAuthorImageById',
      summary: 'Update an author image by author ID',
      description:
        'Update an author image by author ID. The image will be resized if the width, height, or format is provided.',
      tags: ['Authors'],
      responses: {
        '200': {
          description: 'updateAuthorImageById OK',
          content: { 'image/*': { schema: resolver(type('File')) } },
        },
        '404': Author404Response,
      },
    }),
    validator('param', type({ id: AuthorIdSchema })),
    validator(
      'query',
      type({
        'token?': 'string',
        'ts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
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
    describeRoute({
      operationId: 'matchAuthorById',
      summary: 'Match the author against Audible using quick match',
      description:
        "Match the author against Audible using quick match. Quick match updates the author's description and image (if no image already existed) with information from audible. Either `asin` or `q` must be provided, with `asin` taking priority if both are provided.",
      tags: ['Authors'],
      responses: {
        '200': {
          description: 'matchAuthorById OK',
          content: {
            'application/json': { schema: resolver(type(AuthorSchema).or(AuthorUpdatedSchema)) },
          },
        },
        '404': Author404Response,
      },
    }),
    validator('param', type({ id: AuthorIdSchema })),
    validator(
      'json',
      type({ 'q?': AuthorSearchNameSchema, 'asin?': AuthorAsinSchema, 'region?': RegionSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/emails/settings',
    describeRoute({
      summary: 'Get email settings',
      description: 'Get email settings for sending e-books to e-readers.',
      operationId: 'getEmailSettings',
      tags: ['Email'],
      responses: { '200': Email200Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/emails/settings',
    describeRoute({
      summary: 'Update email settings',
      operationId: 'updateEmailSettings',
      tags: ['Email'],
      responses: { '200': Email200Response },
    }),
    validator('json', EmailSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/emails/test',
    describeRoute({
      summary: 'Send test email',
      operationId: 'sendTestEmail',
      tags: ['Email'],
      responses: { '200': { description: 'Successful response' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/emails/ereader-devices',
    describeRoute({
      summary: 'Update e-reader devices',
      operationId: 'updateEReaderDevices',
      tags: ['Email'],
      responses: { '200': Ereader200Response, '400': { description: 'Invalid payload' } },
    }),
    validator('json', type({ 'ereaderDevices?': type(EreaderDeviceObjectSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/emails/send-ebook-to-device',
    describeRoute({
      summary: 'Send ebook to device',
      operationId: 'sendEBookToDevice',
      tags: ['Email'],
      responses: {
        '200': { description: 'Successful response' },
        '400': { description: 'Invalid request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not found' },
      },
    }),
    validator(
      'json',
      type({ 'libraryItemId?': LibraryItemIdSchema, 'deviceName?': EreaderNameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/libraries',
    describeRoute({
      operationId: 'getLibraries',
      summary: 'Get all libraries on server',
      description: 'Get all libraries on server.',
      tags: ['Libraries'],
      responses: {
        '200': {
          description: 'getLibraries OK',
          content: {
            'application/json': {
              schema: resolver(type({ 'libraries?': type(LibrarySchema).array() })),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/libraries',
    describeRoute({
      operationId: 'createLibrary',
      summary: 'Create a new library on server',
      description: 'Create a new library on server.',
      tags: ['Libraries'],
      responses: { '200': Library200Response, '404': Library404Response },
    }),
    validator(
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
    describeRoute({
      operationId: 'getLibraryById',
      summary: 'Get a single library by ID on server',
      description: 'Get a single library by ID on server.',
      tags: ['Libraries'],
      responses: { '200': Library200Response, '404': Library404Response },
    }),
    validator('param', type({ id: LibraryIdSchema })),
    validator(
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
  .delete(
    '/api/libraries/:id',
    describeRoute({
      operationId: 'deleteLibraryById',
      summary: 'Delete a single library by ID on server',
      description: 'Delete a single library by ID on server and return the deleted object.',
      tags: ['Libraries'],
      responses: { '200': Library200Response, '404': Library404Response },
    }),
    validator('param', type({ id: LibraryIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/libraries/:id',
    describeRoute({
      operationId: 'updateLibraryById',
      summary: 'Update a single library by ID on server',
      description: 'Update a single library by ID on server.',
      tags: ['Libraries'],
      responses: { '200': Library200Response, '404': Library404Response },
    }),
    validator('param', type({ id: LibraryIdSchema })),
    validator(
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
  .get(
    '/api/libraries/:id/authors',
    describeRoute({
      operationId: 'getLibraryAuthors',
      summary: 'Get all authors in a library',
      description: 'Get all authors in a library by ID on server.',
      tags: ['Libraries'],
      responses: {
        '200': {
          description: 'getLibraryAuthors OK',
          content: {
            'application/json': {
              schema: resolver(type({ 'authors?': type(AuthorExpandedSchema).array() })),
            },
          },
        },
        '404': Library404Response,
      },
    }),
    validator('param', type({ id: LibraryIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/libraries/:id/items',
    describeRoute({
      operationId: 'getLibraryItems',
      summary: 'Get items in a library',
      description: 'Get items in a library by ID on server.',
      tags: ['Libraries'],
      responses: {
        '200': {
          description: 'getLibraryItems OK',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'results?': type(LibraryItemBaseSchema).array(),
                  'total?': TotalSchema,
                  'limit?': LimitSchema,
                  'page?': PageSchema,
                  'sortBy?': SortBySchema,
                  'sortDesc?': SortDescSchema,
                  'filterBy?': FilterBySchema,
                  'mediaType?': MediaTypeSchema,
                  'minified?': MinifiedSchema,
                  'collapseSeries?': CollapseSeriesSchema,
                  'include?': LibraryIncludeSchema,
                }),
              ),
            },
          },
        },
        '404': Library404Response,
      },
    }),
    validator('param', type({ id: LibraryIdSchema })),
    validator(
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
    describeRoute({
      operationId: 'deleteLibraryIssues',
      summary: 'Delete items with issues in a library.',
      description:
        'Delete all items with issues in a library by library ID on the server. This only removes the items from the ABS database and does not delete media files.',
      tags: ['Libraries'],
      responses: {
        '200': {
          description: 'deleteLibraryIssues OK',
          content: { 'application/json': { schema: resolver(type('string')) } },
        },
        '404': Library404Response,
      },
    }),
    validator('param', type({ id: LibraryIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/libraries/:id/series',
    describeRoute({
      operationId: 'getLibrarySeries',
      summary: 'Get library series',
      description: 'Get series in a library. Filtering and sorting can be applied.',
      tags: ['Libraries'],
      responses: {
        '200': {
          description: 'getLibrarySeries OK',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'results?': type(SeriesBooksSchema).array(),
                  'total?': TotalSchema,
                  'limit?': LimitSchema,
                  'page?': PageSchema,
                  'sortBy?': SortBySchema,
                  'sortDesc?': SortDescSchema,
                  'filterBy?': FilterBySchema,
                  'minified?': MinifiedSchema,
                  'include?': LibraryIncludeSchema,
                }),
              ),
            },
          },
        },
        '404': Library404Response,
      },
    }),
    validator('param', type({ id: LibraryIdSchema })),
    validator(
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
    describeRoute({
      operationId: 'getLibrarySeriesById',
      summary: 'Get single series in library',
      description:
        'Get a single series in a library by ID on server. This endpoint is deprecated and `/api/series/{id}` should be used instead.',
      deprecated: true,
      tags: ['Libraries'],
      responses: {
        '200': {
          description: 'getLibrarySeriesById OK',
          content: { 'application/json': { schema: resolver(SeriesWithProgressAndRSSSchema) } },
        },
        '404': Library404Response,
      },
    }),
    validator('param', type({ id: LibraryIdSchema, seriesId: SeriesIdSchema })),
    validator(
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
  .get(
    '/api/notifications',
    describeRoute({
      operationId: 'getNotifications',
      summary: 'Get notification settings',
      description: 'Get all Apprise notification events and notification settings for server.',
      tags: ['Notification'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'data?': type({ 'events?': type(NotificationEventSchema).array() }),
                  'settings?': NotificationSettingsSchema,
                }),
              ),
            },
          },
        },
        '404': Notification404Response,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/notifications',
    describeRoute({
      operationId: 'createNotification',
      summary: 'Create notification settings',
      description: 'Create or update Notification settings.',
      tags: ['Notification'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(type({ 'settings?': NotificationSettingsSchema })),
            },
          },
        },
        '404': Notification404Response,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'configureNotificationSettings',
      summary: 'Update select notification settings',
      description:
        'Update the URL, max failed attempts, and maximum notifications that can be queued for Apprise.',
      tags: ['Notification'],
      responses: { '200': Notification200Response, '404': Notification404Response },
    }),
    validator(
      'json',
      type({
        'appriseApiUrl?': AppriseApiUrlSchema,
        'maxFailedAttempts?': MaxFailedAttemptsSchema,
        'maxNotificationQueue?': MaxNotificationQueueSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/notificationdata',
    describeRoute({
      operationId: 'getNotificationEventData',
      summary: 'Get notification event data',
      description: 'Get all Apprise notification event data for the server.',
      tags: ['Notification'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(type({ 'events?': type(NotificationEventSchema).array() })),
            },
          },
        },
        '404': Notification404Response,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/notifications/test',
    describeRoute({
      operationId: 'sendDefaultTestNotification',
      summary: 'Send general test notification',
      description: 'Send a test notification.',
      tags: ['Notification'],
      responses: { '200': Notification200Response, '404': Notification404Response },
    }),
    validator(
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
    describeRoute({
      operationId: 'deleteNotification',
      summary: 'Delete a notification',
      description: 'Delete the notification by ID and return the notification settings.',
      tags: ['Notification'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(type({ 'settings?': NotificationSettingsSchema })),
            },
          },
        },
        '404': Notification404Response,
      },
    }),
    validator('param', type({ id: NotificationIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/notifications/:id',
    describeRoute({
      operationId: 'updateNotification',
      summary: 'Update a notification',
      description: 'Update an individual Notification by ID',
      tags: ['Notification'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(type({ 'settings?': NotificationSettingsSchema })),
            },
          },
        },
        '404': Notification404Response,
      },
    }),
    validator('param', type({ id: NotificationIdSchema })),
    validator(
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
    describeRoute({
      operationId: 'sendTestNotification',
      summary: 'Send a test notification',
      description: 'Send a test to the given notification by ID.',
      tags: ['Notification'],
      responses: { '200': Notification200Response, '404': Notification404Response },
    }),
    validator('param', type({ id: NotificationIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/podcasts',
    describeRoute({
      summary: 'Create a new podcast',
      operationId: 'createPodcast',
      tags: ['Podcasts'],
      responses: {
        '200': {
          description: 'Successfully created a podcast',
          content: { 'application/json': { schema: resolver(PodcastSchema) } },
        },
        '400': { description: 'Bad request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not found' },
      },
    }),
    validator('json', PodcastSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/podcasts/feed',
    describeRoute({
      summary: 'Get podcast feed',
      operationId: 'getPodcastFeed',
      tags: ['Podcasts'],
      responses: {
        '200': {
          description: 'Successfully retrieved podcast feed',
          content: {
            'application/json': { schema: resolver(type({ 'podcast?': PodcastSchema })) },
          },
        },
        '400': { description: 'Bad request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not found' },
      },
    }),
    validator(
      'json',
      type({ 'rssFeed?': type('string').describe('The RSS feed URL of the podcast') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/podcasts/opml/parse',
    describeRoute({
      summary: 'Get feeds from OPML text',
      description: 'Parse OPML text and return an array of feeds',
      operationId: 'getFeedsFromOPMLText',
      tags: ['Podcasts'],
      responses: {
        '200': {
          description: 'Successfully parsed OPML text and returned feeds',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'feeds?': type(type({ 'title?': 'string', 'feedUrl?': 'string' })).array(),
                }),
              ),
            },
          },
        },
        '400': { description: 'Bad request, OPML text not provided' },
        '403': { description: 'Forbidden, user is not admin' },
      },
    }),
    validator('json', type({ 'opmlText?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/podcasts/opml/create',
    describeRoute({
      summary: 'Bulk create podcasts from OPML feed URLs',
      operationId: 'bulkCreatePodcastsFromOpmlFeedUrls',
      tags: ['Podcasts'],
      responses: {
        '200': { description: 'Successfully created podcasts from feed URLs' },
        '400': { description: 'Bad request, invalid request body' },
        '403': { description: 'Forbidden, user is not admin' },
        '404': { description: 'Folder not found' },
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Check and download new episodes',
      operationId: 'checkNewEpisodes',
      tags: ['Podcasts'],
      responses: {
        '200': {
          description: 'Successfully checked and downloaded new episodes',
          content: {
            'application/json': {
              schema: resolver(type({ 'episodes?': type(PodcastEpisodeSchema).array() })),
            },
          },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not found' },
        '500': { description: 'Server error' },
      },
    }),
    validator('param', type({ id: PodcastIdSchema })),
    validator(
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
    describeRoute({
      summary: 'Clear episode download queue',
      operationId: 'clearEpisodeDownloadQueue',
      tags: ['Podcasts'],
      responses: {
        '200': { description: 'Successfully cleared download queue' },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', type({ id: PodcastIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/podcasts/:id/downloads',
    describeRoute({
      summary: 'Get episode downloads',
      operationId: 'getEpisodeDownloads',
      tags: ['Podcasts'],
      responses: {
        '200': {
          description: 'Successfully retrieved episode downloads',
          content: {
            'application/json': {
              schema: resolver(type({ 'downloads?': type(PodcastEpisodeSchema).array() })),
            },
          },
        },
        '404': { description: 'Not found' },
      },
    }),
    validator('param', type({ id: PodcastIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/podcasts/:id/search-episode',
    describeRoute({
      summary: 'Find episode by title',
      operationId: 'findEpisode',
      tags: ['Podcasts'],
      responses: {
        '200': {
          description: 'Successfully found episodes',
          content: {
            'application/json': {
              schema: resolver(type({ 'episodes?': type(PodcastEpisodeSchema).array() })),
            },
          },
        },
        '404': { description: 'Not found' },
        '500': { description: 'Server error' },
      },
    }),
    validator('param', type({ id: PodcastIdSchema })),
    validator('query', type({ title: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/podcasts/:id/download-episodes',
    describeRoute({
      summary: 'Download podcast episodes',
      operationId: 'downloadEpisodes',
      tags: ['Podcasts'],
      responses: {
        '200': { description: 'Successfully started episode download' },
        '400': { description: 'Bad request' },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', type({ id: PodcastIdSchema })),
    validator('json', type('string[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/podcasts/:id/match-episodes',
    describeRoute({
      summary: 'Quick match podcast episodes',
      operationId: 'quickMatchEpisodes',
      tags: ['Podcasts'],
      responses: {
        '200': {
          description: 'Successfully matched episodes',
          content: {
            'application/json': {
              schema: resolver(type({ 'numEpisodesUpdated?': 'number.integer' })),
            },
          },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', type({ id: PodcastIdSchema })),
    validator('query', type({ 'override?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/podcasts/:id/episode/:episodeId',
    describeRoute({
      summary: 'Get a specific podcast episode',
      operationId: 'getEpisode',
      tags: ['Podcasts'],
      responses: {
        '200': {
          description: 'Successfully retrieved episode',
          content: { 'application/json': { schema: resolver(PodcastEpisodeSchema) } },
        },
        '404': { description: 'Not found' },
      },
    }),
    validator('param', type({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/podcasts/:id/episode/:episodeId',
    describeRoute({
      summary: 'Remove a podcast episode',
      operationId: 'removeEpisode',
      tags: ['Podcasts'],
      responses: {
        '200': {
          description: 'Successfully removed episode',
          content: { 'application/json': { schema: resolver(PodcastSchema) } },
        },
        '404': { description: 'Not found' },
        '500': { description: 'Server error' },
      },
    }),
    validator('param', type({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
    validator('query', type({ 'hard?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/podcasts/:id/episode/:episodeId',
    describeRoute({
      summary: 'Update a podcast episode',
      operationId: 'updateEpisode',
      tags: ['Podcasts'],
      responses: {
        '200': {
          description: 'Successfully updated episode',
          content: { 'application/json': { schema: resolver(PodcastSchema) } },
        },
        '404': { description: 'Not found' },
      },
    }),
    validator('param', type({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
    validator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/series/:id',
    describeRoute({
      operationId: 'getSeries',
      tags: ['Series'],
      summary: 'Get series',
      description: 'Get a series by ID.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SeriesWithProgressAndRSSSchema) } },
        },
        '404': Series404Response,
      },
    }),
    validator('param', type({ id: SeriesIdSchema })),
    validator(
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
    describeRoute({
      operationId: 'updateSeries',
      tags: ['Series'],
      summary: 'Update series',
      description: 'Update a series by ID.',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SeriesSchema) } },
        },
        '404': Series404Response,
      },
    }),
    validator('param', type({ id: SeriesIdSchema })),
    validator('json', type({ 'name?': SeriesNameSchema, 'description?': SeriesDescriptionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
