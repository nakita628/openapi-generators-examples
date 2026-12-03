import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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
    validator('param', z.object({ id: AuthorIdSchema })),
    validator('query', z.object({ include: z.string().exactOptional() })),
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
          content: {
            'text/plain': { schema: resolver(z.string().meta({ examples: ['Author deleted.'] })) },
          },
        },
        '404': Author404Response,
      },
    }),
    validator('param', z.object({ id: AuthorIdSchema })),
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
              schema: resolver(z.xor([AuthorSchema, AuthorUpdatedSchema, AuthorMergedSchema])),
            },
          },
        },
        '404': Author404Response,
      },
    }),
    validator('param', z.object({ id: AuthorIdSchema })),
    validator(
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
            'image/webp': { schema: resolver(z.file()) },
            'image/jpeg': { schema: resolver(z.file()) },
            'image/*': { schema: resolver(z.file()) },
          },
        },
        '404': Author404Response,
      },
    }),
    validator('param', z.object({ id: AuthorIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'addAuthorImageById',
      summary: 'Add an author image to the server',
      description:
        'Add an author image to the server. The image will be downloaded from the provided URL and stored on the server.',
      tags: ['Authors'],
      responses: {
        '200': {
          description: 'addAuthorImageById OK',
          content: { 'image/*': { schema: resolver(z.file()) } },
        },
        '404': Author404Response,
      },
    }),
    validator('param', z.object({ id: AuthorIdSchema })),
    validator(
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
    validator('param', z.object({ id: AuthorIdSchema })),
    validator(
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
    describeRoute({
      operationId: 'updateAuthorImageById',
      summary: 'Update an author image by author ID',
      description:
        'Update an author image by author ID. The image will be resized if the width, height, or format is provided.',
      tags: ['Authors'],
      responses: {
        '200': {
          description: 'updateAuthorImageById OK',
          content: { 'image/*': { schema: resolver(z.file()) } },
        },
        '404': Author404Response,
      },
    }),
    validator('param', z.object({ id: AuthorIdSchema })),
    validator(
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
    validator(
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
            'application/json': { schema: resolver(z.xor([AuthorSchema, AuthorUpdatedSchema])) },
          },
        },
        '404': Author404Response,
      },
    }),
    validator('param', z.object({ id: AuthorIdSchema })),
    validator(
      'json',
      z.object({
        q: AuthorSearchNameSchema.exactOptional(),
        asin: AuthorAsinSchema.exactOptional(),
        region: RegionSchema.exactOptional(),
      }),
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
    validator(
      'json',
      z.object({ ereaderDevices: z.array(EreaderDeviceObjectSchema).exactOptional() }),
    ),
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
      z.object({
        libraryItemId: LibraryItemIdSchema.exactOptional(),
        deviceName: EreaderNameSchema.exactOptional(),
      }),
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
              schema: resolver(z.object({ libraries: z.array(LibrarySchema).exactOptional() })),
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
    describeRoute({
      operationId: 'getLibraryById',
      summary: 'Get a single library by ID on server',
      description: 'Get a single library by ID on server.',
      tags: ['Libraries'],
      responses: { '200': Library200Response, '404': Library404Response },
    }),
    validator('param', z.object({ id: LibraryIdSchema })),
    validator(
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
  .delete(
    '/api/libraries/:id',
    describeRoute({
      operationId: 'deleteLibraryById',
      summary: 'Delete a single library by ID on server',
      description: 'Delete a single library by ID on server and return the deleted object.',
      tags: ['Libraries'],
      responses: { '200': Library200Response, '404': Library404Response },
    }),
    validator('param', z.object({ id: LibraryIdSchema })),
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
    validator('param', z.object({ id: LibraryIdSchema })),
    validator(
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
              schema: resolver(
                z.object({ authors: z.array(AuthorExpandedSchema).exactOptional() }),
              ),
            },
          },
        },
        '404': Library404Response,
      },
    }),
    validator('param', z.object({ id: LibraryIdSchema })),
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
                z.object({
                  results: z.array(LibraryItemBaseSchema).exactOptional(),
                  total: TotalSchema.exactOptional(),
                  limit: LimitSchema.exactOptional(),
                  page: PageSchema.exactOptional(),
                  sortBy: SortBySchema.exactOptional(),
                  sortDesc: SortDescSchema.exactOptional(),
                  filterBy: FilterBySchema.exactOptional(),
                  mediaType: MediaTypeSchema.exactOptional(),
                  minified: MinifiedSchema.exactOptional(),
                  collapseSeries: CollapseSeriesSchema.exactOptional(),
                  include: LibraryIncludeSchema.exactOptional(),
                }),
              ),
            },
          },
        },
        '404': Library404Response,
      },
    }),
    validator('param', z.object({ id: LibraryIdSchema })),
    validator(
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
    describeRoute({
      operationId: 'deleteLibraryIssues',
      summary: 'Delete items with issues in a library.',
      description:
        'Delete all items with issues in a library by library ID on the server. This only removes the items from the ABS database and does not delete media files.',
      tags: ['Libraries'],
      responses: {
        '200': {
          description: 'deleteLibraryIssues OK',
          content: {
            'application/json': {
              schema: resolver(z.string().meta({ examples: ['Issues deleted.'] })),
            },
          },
        },
        '404': Library404Response,
      },
    }),
    validator('param', z.object({ id: LibraryIdSchema })),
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
                z.object({
                  results: z.array(SeriesBooksSchema).exactOptional(),
                  total: TotalSchema.exactOptional(),
                  limit: LimitSchema.exactOptional(),
                  page: PageSchema.exactOptional(),
                  sortBy: SortBySchema.exactOptional(),
                  sortDesc: SortDescSchema.exactOptional(),
                  filterBy: FilterBySchema.exactOptional(),
                  minified: MinifiedSchema.exactOptional(),
                  include: LibraryIncludeSchema.exactOptional(),
                }),
              ),
            },
          },
        },
        '404': Library404Response,
      },
    }),
    validator('param', z.object({ id: LibraryIdSchema })),
    validator(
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
    validator('param', z.object({ id: LibraryIdSchema, seriesId: SeriesIdSchema })),
    validator(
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
                z.object({
                  data: z
                    .object({ events: z.array(NotificationEventSchema).exactOptional() })
                    .exactOptional(),
                  settings: NotificationSettingsSchema.exactOptional(),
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
              schema: resolver(z.object({ settings: NotificationSettingsSchema.exactOptional() })),
            },
          },
        },
        '404': Notification404Response,
      },
    }),
    validator(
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
      z.object({
        appriseApiUrl: AppriseApiUrlSchema.exactOptional(),
        maxFailedAttempts: MaxFailedAttemptsSchema.exactOptional(),
        maxNotificationQueue: MaxNotificationQueueSchema.exactOptional(),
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
              schema: resolver(
                z.object({ events: z.array(NotificationEventSchema).exactOptional() }),
              ),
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
              schema: resolver(z.object({ settings: NotificationSettingsSchema.exactOptional() })),
            },
          },
        },
        '404': Notification404Response,
      },
    }),
    validator('param', z.object({ id: NotificationIdSchema })),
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
              schema: resolver(z.object({ settings: NotificationSettingsSchema.exactOptional() })),
            },
          },
        },
        '404': Notification404Response,
      },
    }),
    validator('param', z.object({ id: NotificationIdSchema })),
    validator(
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
    describeRoute({
      operationId: 'sendTestNotification',
      summary: 'Send a test notification',
      description: 'Send a test to the given notification by ID.',
      tags: ['Notification'],
      responses: { '200': Notification200Response, '404': Notification404Response },
    }),
    validator('param', z.object({ id: NotificationIdSchema })),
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
            'application/json': {
              schema: resolver(z.object({ podcast: PodcastSchema.exactOptional() })),
            },
          },
        },
        '400': { description: 'Bad request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not found' },
      },
    }),
    validator(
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
                z.object({
                  feeds: z
                    .array(
                      z.object({
                        title: z.string().exactOptional(),
                        feedUrl: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '400': { description: 'Bad request, OPML text not provided' },
        '403': { description: 'Forbidden, user is not admin' },
      },
    }),
    validator('json', z.object({ opmlText: z.string().exactOptional() })),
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
    describeRoute({
      summary: 'Check and download new episodes',
      operationId: 'checkNewEpisodes',
      tags: ['Podcasts'],
      responses: {
        '200': {
          description: 'Successfully checked and downloaded new episodes',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ episodes: z.array(PodcastEpisodeSchema).exactOptional() }),
              ),
            },
          },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not found' },
        '500': { description: 'Server error' },
      },
    }),
    validator('param', z.object({ id: PodcastIdSchema })),
    validator(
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
    describeRoute({
      summary: 'Clear episode download queue',
      operationId: 'clearEpisodeDownloadQueue',
      tags: ['Podcasts'],
      responses: {
        '200': { description: 'Successfully cleared download queue' },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', z.object({ id: PodcastIdSchema })),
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
              schema: resolver(
                z.object({ downloads: z.array(PodcastEpisodeSchema).exactOptional() }),
              ),
            },
          },
        },
        '404': { description: 'Not found' },
      },
    }),
    validator('param', z.object({ id: PodcastIdSchema })),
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
              schema: resolver(
                z.object({ episodes: z.array(PodcastEpisodeSchema).exactOptional() }),
              ),
            },
          },
        },
        '404': { description: 'Not found' },
        '500': { description: 'Server error' },
      },
    }),
    validator('param', z.object({ id: PodcastIdSchema })),
    validator('query', z.object({ title: z.string() })),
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
    validator('param', z.object({ id: PodcastIdSchema })),
    validator('json', z.array(z.string())),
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
              schema: resolver(z.object({ numEpisodesUpdated: z.int().exactOptional() })),
            },
          },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', z.object({ id: PodcastIdSchema })),
    validator('query', z.object({ override: z.string().exactOptional() })),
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
    validator('param', z.object({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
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
    validator('param', z.object({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
    validator('query', z.object({ hard: z.string().exactOptional() })),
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
    validator('param', z.object({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
    validator('json', z.object({})),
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
    validator('param', z.object({ id: SeriesIdSchema })),
    validator(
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
    validator('param', z.object({ id: SeriesIdSchema })),
    validator(
      'json',
      z.object({
        name: SeriesNameSchema.exactOptional(),
        description: SeriesDescriptionSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
