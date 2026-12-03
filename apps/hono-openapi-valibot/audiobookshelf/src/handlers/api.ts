import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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
    validator('param', v.object({ id: AuthorIdSchema })),
    validator('query', v.partial(v.object({ include: v.string() }))),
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
            'text/plain': {
              schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['Author deleted.'] }))),
            },
          },
        },
        '404': Author404Response,
      },
    }),
    validator('param', v.object({ id: AuthorIdSchema })),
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
              schema: resolver(v.union([AuthorSchema, AuthorUpdatedSchema, AuthorMergedSchema])),
            },
          },
        },
        '404': Author404Response,
      },
    }),
    validator('param', v.object({ id: AuthorIdSchema })),
    validator(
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
            'image/webp': { schema: resolver(v.file()) },
            'image/jpeg': { schema: resolver(v.file()) },
            'image/*': { schema: resolver(v.file()) },
          },
        },
        '404': Author404Response,
      },
    }),
    validator('param', v.object({ id: AuthorIdSchema })),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'addAuthorImageById',
      summary: 'Add an author image to the server',
      description:
        'Add an author image to the server. The image will be downloaded from the provided URL and stored on the server.',
      tags: ['Authors'],
      responses: {
        '200': {
          description: 'addAuthorImageById OK',
          content: { 'image/*': { schema: resolver(v.file()) } },
        },
        '404': Author404Response,
      },
    }),
    validator('param', v.object({ id: AuthorIdSchema })),
    validator(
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
    validator('param', v.object({ id: AuthorIdSchema })),
    validator(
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
    describeRoute({
      operationId: 'updateAuthorImageById',
      summary: 'Update an author image by author ID',
      description:
        'Update an author image by author ID. The image will be resized if the width, height, or format is provided.',
      tags: ['Authors'],
      responses: {
        '200': {
          description: 'updateAuthorImageById OK',
          content: { 'image/*': { schema: resolver(v.file()) } },
        },
        '404': Author404Response,
      },
    }),
    validator('param', v.object({ id: AuthorIdSchema })),
    validator(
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
    validator(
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
            'application/json': { schema: resolver(v.union([AuthorSchema, AuthorUpdatedSchema])) },
          },
        },
        '404': Author404Response,
      },
    }),
    validator('param', v.object({ id: AuthorIdSchema })),
    validator(
      'json',
      v.partial(
        v.object({ q: AuthorSearchNameSchema, asin: AuthorAsinSchema, region: RegionSchema }),
      ),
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
    validator('json', v.partial(v.object({ ereaderDevices: v.array(EreaderDeviceObjectSchema) }))),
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
      v.partial(v.object({ libraryItemId: LibraryItemIdSchema, deviceName: EreaderNameSchema })),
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
              schema: resolver(v.partial(v.object({ libraries: v.array(LibrarySchema) }))),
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
    describeRoute({
      operationId: 'getLibraryById',
      summary: 'Get a single library by ID on server',
      description: 'Get a single library by ID on server.',
      tags: ['Libraries'],
      responses: { '200': Library200Response, '404': Library404Response },
    }),
    validator('param', v.object({ id: LibraryIdSchema })),
    validator(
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
  .delete(
    '/api/libraries/:id',
    describeRoute({
      operationId: 'deleteLibraryById',
      summary: 'Delete a single library by ID on server',
      description: 'Delete a single library by ID on server and return the deleted object.',
      tags: ['Libraries'],
      responses: { '200': Library200Response, '404': Library404Response },
    }),
    validator('param', v.object({ id: LibraryIdSchema })),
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
    validator('param', v.object({ id: LibraryIdSchema })),
    validator(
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
              schema: resolver(v.partial(v.object({ authors: v.array(AuthorExpandedSchema) }))),
            },
          },
        },
        '404': Library404Response,
      },
    }),
    validator('param', v.object({ id: LibraryIdSchema })),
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
                v.partial(
                  v.object({
                    results: v.array(LibraryItemBaseSchema),
                    total: TotalSchema,
                    limit: LimitSchema,
                    page: PageSchema,
                    sortBy: SortBySchema,
                    sortDesc: SortDescSchema,
                    filterBy: FilterBySchema,
                    mediaType: MediaTypeSchema,
                    minified: MinifiedSchema,
                    collapseSeries: CollapseSeriesSchema,
                    include: LibraryIncludeSchema,
                  }),
                ),
              ),
            },
          },
        },
        '404': Library404Response,
      },
    }),
    validator('param', v.object({ id: LibraryIdSchema })),
    validator(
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
              schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['Issues deleted.'] }))),
            },
          },
        },
        '404': Library404Response,
      },
    }),
    validator('param', v.object({ id: LibraryIdSchema })),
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
                v.partial(
                  v.object({
                    results: v.array(SeriesBooksSchema),
                    total: TotalSchema,
                    limit: LimitSchema,
                    page: PageSchema,
                    sortBy: SortBySchema,
                    sortDesc: SortDescSchema,
                    filterBy: FilterBySchema,
                    minified: MinifiedSchema,
                    include: LibraryIncludeSchema,
                  }),
                ),
              ),
            },
          },
        },
        '404': Library404Response,
      },
    }),
    validator('param', v.object({ id: LibraryIdSchema })),
    validator(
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
    validator('param', v.object({ id: LibraryIdSchema, seriesId: SeriesIdSchema })),
    validator(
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
                v.partial(
                  v.object({
                    data: v.partial(v.object({ events: v.array(NotificationEventSchema) })),
                    settings: NotificationSettingsSchema,
                  }),
                ),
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
              schema: resolver(v.partial(v.object({ settings: NotificationSettingsSchema }))),
            },
          },
        },
        '404': Notification404Response,
      },
    }),
    validator(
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
              schema: resolver(v.partial(v.object({ events: v.array(NotificationEventSchema) }))),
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
              schema: resolver(v.partial(v.object({ settings: NotificationSettingsSchema }))),
            },
          },
        },
        '404': Notification404Response,
      },
    }),
    validator('param', v.object({ id: NotificationIdSchema })),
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
              schema: resolver(v.partial(v.object({ settings: NotificationSettingsSchema }))),
            },
          },
        },
        '404': Notification404Response,
      },
    }),
    validator('param', v.object({ id: NotificationIdSchema })),
    validator(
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
    describeRoute({
      operationId: 'sendTestNotification',
      summary: 'Send a test notification',
      description: 'Send a test to the given notification by ID.',
      tags: ['Notification'],
      responses: { '200': Notification200Response, '404': Notification404Response },
    }),
    validator('param', v.object({ id: NotificationIdSchema })),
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
              schema: resolver(v.partial(v.object({ podcast: PodcastSchema }))),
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
      v.partial(
        v.object({ rssFeed: v.pipe(v.string(), v.description('The RSS feed URL of the podcast')) }),
      ),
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
                v.partial(
                  v.object({
                    feeds: v.array(v.partial(v.object({ title: v.string(), feedUrl: v.string() }))),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'Bad request, OPML text not provided' },
        '403': { description: 'Forbidden, user is not admin' },
      },
    }),
    validator('json', v.partial(v.object({ opmlText: v.string() }))),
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
    describeRoute({
      summary: 'Check and download new episodes',
      operationId: 'checkNewEpisodes',
      tags: ['Podcasts'],
      responses: {
        '200': {
          description: 'Successfully checked and downloaded new episodes',
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ episodes: v.array(PodcastEpisodeSchema) }))),
            },
          },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not found' },
        '500': { description: 'Server error' },
      },
    }),
    validator('param', v.object({ id: PodcastIdSchema })),
    validator(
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
    describeRoute({
      summary: 'Clear episode download queue',
      operationId: 'clearEpisodeDownloadQueue',
      tags: ['Podcasts'],
      responses: {
        '200': { description: 'Successfully cleared download queue' },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ id: PodcastIdSchema })),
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
              schema: resolver(v.partial(v.object({ downloads: v.array(PodcastEpisodeSchema) }))),
            },
          },
        },
        '404': { description: 'Not found' },
      },
    }),
    validator('param', v.object({ id: PodcastIdSchema })),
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
              schema: resolver(v.partial(v.object({ episodes: v.array(PodcastEpisodeSchema) }))),
            },
          },
        },
        '404': { description: 'Not found' },
        '500': { description: 'Server error' },
      },
    }),
    validator('param', v.object({ id: PodcastIdSchema })),
    validator('query', v.object({ title: v.string() })),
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
    validator('param', v.object({ id: PodcastIdSchema })),
    validator('json', v.array(v.string())),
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
              schema: resolver(
                v.partial(v.object({ numEpisodesUpdated: v.pipe(v.number(), v.integer()) })),
              ),
            },
          },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', v.object({ id: PodcastIdSchema })),
    validator('query', v.partial(v.object({ override: v.string() }))),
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
    validator('param', v.object({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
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
    validator('param', v.object({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
    validator('query', v.partial(v.object({ hard: v.string() }))),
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
    validator('param', v.object({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
    validator('json', v.object({})),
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
    validator('param', v.object({ id: SeriesIdSchema })),
    validator(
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
    validator('param', v.object({ id: SeriesIdSchema })),
    validator(
      'json',
      v.partial(v.object({ name: SeriesNameSchema, description: SeriesDescriptionSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
