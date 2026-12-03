import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AuthorSchema)) } },
        },
        '404': Author404Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: AuthorIdSchema }))),
    validator('query', toStandardSchemaV1(Type.Object({ include: Type.Optional(Type.String()) }))),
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
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Author deleted.'] }))),
            },
          },
        },
        '404': Author404Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: AuthorIdSchema }))),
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
                toStandardSchemaV1(
                  Type.Union([AuthorSchema, AuthorUpdatedSchema, AuthorMergedSchema]),
                ),
              ),
            },
          },
        },
        '404': Author404Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: AuthorIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(AuthorNameSchema),
          description: Type.Optional(AuthorDescriptionSchema),
          imagePath: Type.Optional(AuthorImagePathSchema),
          asin: Type.Optional(AuthorAsinSchema),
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
            'image/webp': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/jpeg': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'image/*': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '404': Author404Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: AuthorIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          width: Type.Optional(ImageWidthSchema),
          height: Type.Optional(ImageHeightSchema),
          format: Type.Optional(ImageFormatSchema),
          raw: Type.Optional(ImageRawSchema),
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
          content: { 'image/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '404': Author404Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: AuthorIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(ImageUrlSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: AuthorIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: { 'image/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '404': Author404Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: AuthorIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          width: Type.Optional(ImageWidthSchema),
          height: Type.Optional(ImageHeightSchema),
          format: Type.Optional(ImageFormatSchema),
          raw: Type.Optional(ImageRawSchema),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Union([AuthorSchema, AuthorUpdatedSchema]))),
            },
          },
        },
        '404': Author404Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: AuthorIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(AuthorSearchNameSchema),
          asin: Type.Optional(AuthorAsinSchema),
          region: Type.Optional(RegionSchema),
        }),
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
    validator('json', toStandardSchemaV1(EmailSettingsSchema)),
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
      toStandardSchemaV1(
        Type.Object({ ereaderDevices: Type.Optional(Type.Array(EreaderDeviceObjectSchema)) }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          libraryItemId: Type.Optional(LibraryItemIdSchema),
          deviceName: Type.Optional(EreaderNameSchema),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ libraries: Type.Optional(Type.Array(LibrarySchema)) }),
                ),
              ),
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
      toStandardSchemaV1(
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
    validator('param', toStandardSchemaV1(Type.Object({ id: LibraryIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    validator('param', toStandardSchemaV1(Type.Object({ id: LibraryIdSchema }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: LibraryIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object({ authors: Type.Optional(Type.Array(AuthorExpandedSchema)) }),
                ),
              ),
            },
          },
        },
        '404': Library404Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: LibraryIdSchema }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    results: Type.Optional(Type.Array(LibraryItemBaseSchema)),
                    total: Type.Optional(TotalSchema),
                    limit: Type.Optional(LimitSchema),
                    page: Type.Optional(PageSchema),
                    sortBy: Type.Optional(SortBySchema),
                    sortDesc: Type.Optional(SortDescSchema),
                    filterBy: Type.Optional(FilterBySchema),
                    mediaType: Type.Optional(MediaTypeSchema),
                    minified: Type.Optional(MinifiedSchema),
                    collapseSeries: Type.Optional(CollapseSeriesSchema),
                    include: Type.Optional(LibraryIncludeSchema),
                  }),
                ),
              ),
            },
          },
        },
        '404': Library404Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: LibraryIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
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
              schema: resolver(toStandardSchemaV1(Type.String({ examples: ['Issues deleted.'] }))),
            },
          },
        },
        '404': Library404Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: LibraryIdSchema }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    results: Type.Optional(Type.Array(SeriesBooksSchema)),
                    total: Type.Optional(TotalSchema),
                    limit: Type.Optional(LimitSchema),
                    page: Type.Optional(PageSchema),
                    sortBy: Type.Optional(SortBySchema),
                    sortDesc: Type.Optional(SortDescSchema),
                    filterBy: Type.Optional(FilterBySchema),
                    minified: Type.Optional(MinifiedSchema),
                    include: Type.Optional(LibraryIncludeSchema),
                  }),
                ),
              ),
            },
          },
        },
        '404': Library404Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: LibraryIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SeriesWithProgressAndRSSSchema)),
            },
          },
        },
        '404': Library404Response,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: LibraryIdSchema, seriesId: SeriesIdSchema })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(
                      Type.Object({ events: Type.Optional(Type.Array(NotificationEventSchema)) }),
                    ),
                    settings: Type.Optional(NotificationSettingsSchema),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ settings: Type.Optional(NotificationSettingsSchema) }),
                ),
              ),
            },
          },
        },
        '404': Notification404Response,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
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
      toStandardSchemaV1(
        Type.Object({
          appriseApiUrl: Type.Optional(AppriseApiUrlSchema),
          maxFailedAttempts: Type.Optional(MaxFailedAttemptsSchema),
          maxNotificationQueue: Type.Optional(MaxNotificationQueueSchema),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ events: Type.Optional(Type.Array(NotificationEventSchema)) }),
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
      toStandardSchemaV1(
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ settings: Type.Optional(NotificationSettingsSchema) }),
                ),
              ),
            },
          },
        },
        '404': Notification404Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: NotificationIdSchema }))),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ settings: Type.Optional(NotificationSettingsSchema) }),
                ),
              ),
            },
          },
        },
        '404': Notification404Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: NotificationIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    validator('param', toStandardSchemaV1(Type.Object({ id: NotificationIdSchema }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PodcastSchema)) } },
        },
        '400': { description: 'Bad request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not found' },
      },
    }),
    validator('json', toStandardSchemaV1(PodcastSchema)),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ podcast: Type.Optional(PodcastSchema) })),
              ),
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
      toStandardSchemaV1(
        Type.Object({
          rssFeed: Type.Optional(Type.String({ description: 'The RSS feed URL of the podcast' })),
        }),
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
                toStandardSchemaV1(
                  Type.Object({
                    feeds: Type.Optional(
                      Type.Array(
                        Type.Object({
                          title: Type.Optional(Type.String()),
                          feedUrl: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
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
    validator('json', toStandardSchemaV1(Type.Object({ opmlText: Type.Optional(Type.String()) }))),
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
      toStandardSchemaV1(
        Type.Object({
          feeds: Type.Optional(Type.Array(Type.String())),
          libraryId: Type.Optional(LibraryIdSchema),
          folderId: Type.Optional(FolderIdSchema),
          autoDownloadEpisodes: Type.Optional(AutoDownloadEpisodesSchema),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ episodes: Type.Optional(Type.Array(PodcastEpisodeSchema)) }),
                ),
              ),
            },
          },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not found' },
        '500': { description: 'Server error' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: PodcastIdSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    validator('param', toStandardSchemaV1(Type.Object({ id: PodcastIdSchema }))),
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
                toStandardSchemaV1(
                  Type.Object({ downloads: Type.Optional(Type.Array(PodcastEpisodeSchema)) }),
                ),
              ),
            },
          },
        },
        '404': { description: 'Not found' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: PodcastIdSchema }))),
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
                toStandardSchemaV1(
                  Type.Object({ episodes: Type.Optional(Type.Array(PodcastEpisodeSchema)) }),
                ),
              ),
            },
          },
        },
        '404': { description: 'Not found' },
        '500': { description: 'Server error' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: PodcastIdSchema }))),
    validator('query', toStandardSchemaV1(Type.Object({ title: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: PodcastIdSchema }))),
    validator('json', toStandardSchemaV1(Type.Array(Type.String()))),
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
                toStandardSchemaV1(
                  Type.Object({ numEpisodesUpdated: Type.Optional(Type.Integer()) }),
                ),
              ),
            },
          },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: PodcastIdSchema }))),
    validator('query', toStandardSchemaV1(Type.Object({ override: Type.Optional(Type.String()) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PodcastEpisodeSchema)) },
          },
        },
        '404': { description: 'Not found' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PodcastSchema)) } },
        },
        '404': { description: 'Not found' },
        '500': { description: 'Server error' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ hard: Type.Optional(Type.String()) }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PodcastSchema)) } },
        },
        '404': { description: 'Not found' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
    ),
    validator('json', toStandardSchemaV1(Type.Object({}))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SeriesWithProgressAndRSSSchema)),
            },
          },
        },
        '404': Series404Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: SeriesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SeriesSchema)) } },
        },
        '404': Series404Response,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: SeriesIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(SeriesNameSchema),
          description: Type.Optional(SeriesDescriptionSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
