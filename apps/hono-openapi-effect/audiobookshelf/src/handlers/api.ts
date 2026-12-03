import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AuthorSchema)) },
          },
        },
        '404': Author404Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: AuthorIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
    ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ jsonSchemaExamples: ['Author deleted.'] }),
                ),
              ),
            },
          },
        },
        '404': Author404Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: AuthorIdSchema }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([AuthorSchema, AuthorUpdatedSchema, AuthorMergedSchema]),
                ),
              ),
            },
          },
        },
        '404': Author404Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: AuthorIdSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(AuthorNameSchema),
          description: Schema.optionalKey(AuthorDescriptionSchema),
          imagePath: Schema.optionalKey(AuthorImagePathSchema),
          asin: Schema.optionalKey(AuthorAsinSchema),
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
            'image/webp': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
            'image/jpeg': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
            'image/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
        },
        '404': Author404Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: AuthorIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(Schema.String),
          ts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          width: Schema.optionalKey(ImageWidthSchema),
          height: Schema.optionalKey(ImageHeightSchema),
          format: Schema.optionalKey(ImageFormatSchema),
          raw: Schema.optionalKey(ImageRawSchema),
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
          content: {
            'image/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
        },
        '404': Author404Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: AuthorIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(Schema.String),
          ts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ImageUrlSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: AuthorIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(Schema.String),
          ts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
          content: {
            'image/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
        },
        '404': Author404Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: AuthorIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(Schema.String),
          ts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          width: Schema.optionalKey(ImageWidthSchema),
          height: Schema.optionalKey(ImageHeightSchema),
          format: Schema.optionalKey(ImageFormatSchema),
          raw: Schema.optionalKey(ImageRawSchema),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Union([AuthorSchema, AuthorUpdatedSchema])),
              ),
            },
          },
        },
        '404': Author404Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: AuthorIdSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(AuthorSearchNameSchema),
          asin: Schema.optionalKey(AuthorAsinSchema),
          region: Schema.optionalKey(RegionSchema),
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
    validator('json', Schema.toStandardSchemaV1(EmailSettingsSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ereaderDevices: Schema.optionalKey(Schema.Array(EreaderDeviceObjectSchema)),
        }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryItemId: Schema.optionalKey(LibraryItemIdSchema),
          deviceName: Schema.optionalKey(EreaderNameSchema),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ libraries: Schema.optionalKey(Schema.Array(LibrarySchema)) }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: LibraryNameSchema,
          folders: LibraryFoldersSchema,
          displayOrder: Schema.optionalKey(LibraryDisplayOrderSchema),
          icon: Schema.optionalKey(LibraryIconSchema),
          mediaType: Schema.optionalKey(LibraryMediaTypeSchema),
          provider: Schema.optionalKey(LibraryProviderSchema),
          settings: Schema.optionalKey(LibrarySettingsSchema),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: LibraryIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.String),
          minified: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
              .annotate({ jsonSchemaExamples: [1] }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: LibraryIdSchema }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: LibraryIdSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(LibraryNameSchema),
          folders: Schema.optionalKey(LibraryFoldersSchema),
          displayOrder: Schema.optionalKey(LibraryDisplayOrderSchema),
          icon: Schema.optionalKey(LibraryIconSchema),
          mediaType: Schema.optionalKey(LibraryMediaTypeSchema),
          provider: Schema.optionalKey(LibraryProviderSchema),
          settings: Schema.optionalKey(LibrarySettingsSchema),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    authors: Schema.optionalKey(Schema.Array(AuthorExpandedSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '404': Library404Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: LibraryIdSchema }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    results: Schema.optionalKey(Schema.Array(LibraryItemBaseSchema)),
                    total: Schema.optionalKey(TotalSchema),
                    limit: Schema.optionalKey(LimitSchema),
                    page: Schema.optionalKey(PageSchema),
                    sortBy: Schema.optionalKey(SortBySchema),
                    sortDesc: Schema.optionalKey(SortDescSchema),
                    filterBy: Schema.optionalKey(FilterBySchema),
                    mediaType: Schema.optionalKey(MediaTypeSchema),
                    minified: Schema.optionalKey(MinifiedSchema),
                    collapseSeries: Schema.optionalKey(CollapseSeriesSchema),
                    include: Schema.optionalKey(LibraryIncludeSchema),
                  }),
                ),
              ),
            },
          },
        },
        '404': Library404Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: LibraryIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
          desc: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          filter: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
          minified: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          collapseSeries: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ jsonSchemaExamples: ['Issues deleted.'] }),
                ),
              ),
            },
          },
        },
        '404': Library404Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: LibraryIdSchema }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    results: Schema.optionalKey(Schema.Array(SeriesBooksSchema)),
                    total: Schema.optionalKey(TotalSchema),
                    limit: Schema.optionalKey(LimitSchema),
                    page: Schema.optionalKey(PageSchema),
                    sortBy: Schema.optionalKey(SortBySchema),
                    sortDesc: Schema.optionalKey(SortDescSchema),
                    filterBy: Schema.optionalKey(FilterBySchema),
                    minified: Schema.optionalKey(MinifiedSchema),
                    include: Schema.optionalKey(LibraryIncludeSchema),
                  }),
                ),
              ),
            },
          },
        },
        '404': Library404Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: LibraryIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          sort: Schema.Literals([
            'name',
            'numBooks',
            'totalDuration',
            'addedAt',
            'lastBookAdded',
            'lastBookUpdated',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
          desc: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          filter: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
          minified: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
              .annotate({ jsonSchemaExamples: [1] }),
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
              schema: resolver(Schema.toStandardSchemaV1(SeriesWithProgressAndRSSSchema)),
            },
          },
        },
        '404': Library404Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: LibraryIdSchema, seriesId: SeriesIdSchema })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          sort: Schema.Literals([
            'name',
            'numBooks',
            'totalDuration',
            'addedAt',
            'lastBookAdded',
            'lastBookUpdated',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
          desc: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          filter: Schema.optionalKey(Schema.String),
          minified: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          include: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Struct({
                        events: Schema.optionalKey(Schema.Array(NotificationEventSchema)),
                      }),
                    ),
                    settings: Schema.optionalKey(NotificationSettingsSchema),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ settings: Schema.optionalKey(NotificationSettingsSchema) }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.optionalKey(LibraryIdNullableSchema),
          eventName: NotificationEventNameSchema,
          urls: UrlsSchema,
          titleTemplate: TitleTemplateSchema,
          bodyTemplate: BodyTemplateSchema,
          enabled: Schema.optionalKey(EnabledSchema),
          type: Schema.optionalKey(NotificationTypeSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appriseApiUrl: Schema.optionalKey(AppriseApiUrlSchema),
          maxFailedAttempts: Schema.optionalKey(MaxFailedAttemptsSchema),
          maxNotificationQueue: Schema.optionalKey(MaxNotificationQueueSchema),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    events: Schema.optionalKey(Schema.Array(NotificationEventSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fail: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ settings: Schema.optionalKey(NotificationSettingsSchema) }),
                ),
              ),
            },
          },
        },
        '404': Notification404Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: NotificationIdSchema }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ settings: Schema.optionalKey(NotificationSettingsSchema) }),
                ),
              ),
            },
          },
        },
        '404': Notification404Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: NotificationIdSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          libraryId: Schema.optionalKey(LibraryIdSchema),
          eventName: Schema.optionalKey(NotificationEventNameSchema),
          urls: Schema.optionalKey(UrlsSchema),
          titleTemplate: Schema.optionalKey(TitleTemplateSchema),
          bodyTemplate: Schema.optionalKey(BodyTemplateSchema),
          enabled: Schema.optionalKey(EnabledSchema),
          type: Schema.optionalKey(NotificationTypeSchema),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: NotificationIdSchema }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PodcastSchema)) },
          },
        },
        '400': { description: 'Bad request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not found' },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PodcastSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ podcast: Schema.optionalKey(PodcastSchema) }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rssFeed: Schema.optionalKey(
            Schema.String.annotate({ description: 'The RSS feed URL of the podcast' }),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    feeds: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          title: Schema.optionalKey(Schema.String),
                          feedUrl: Schema.optionalKey(Schema.String),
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
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ opmlText: Schema.optionalKey(Schema.String) })),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feeds: Schema.optionalKey(Schema.Array(Schema.String)),
          libraryId: Schema.optionalKey(LibraryIdSchema),
          folderId: Schema.optionalKey(FolderIdSchema),
          autoDownloadEpisodes: Schema.optionalKey(AutoDownloadEpisodesSchema),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    episodes: Schema.optionalKey(Schema.Array(PodcastEpisodeSchema)),
                  }),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: PodcastIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: PodcastIdSchema }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    downloads: Schema.optionalKey(Schema.Array(PodcastEpisodeSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '404': { description: 'Not found' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: PodcastIdSchema }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    episodes: Schema.optionalKey(Schema.Array(PodcastEpisodeSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '404': { description: 'Not found' },
        '500': { description: 'Server error' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: PodcastIdSchema }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ title: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: PodcastIdSchema }))),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    numEpisodesUpdated: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
              ),
            },
          },
        },
        '403': { description: 'Forbidden' },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: PodcastIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ override: Schema.optionalKey(Schema.String) })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PodcastEpisodeSchema)),
            },
          },
        },
        '404': { description: 'Not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PodcastSchema)) },
          },
        },
        '404': { description: 'Not found' },
        '500': { description: 'Server error' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ hard: Schema.optionalKey(Schema.String) })),
    ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PodcastSchema)) },
          },
        },
        '404': { description: 'Not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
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
              schema: resolver(Schema.toStandardSchemaV1(SeriesWithProgressAndRSSSchema)),
            },
          },
        },
        '404': Series404Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: SeriesIdSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.Literals([
              'progress',
              'rssfeed',
              'progress,rssfeed',
              'rssfeed,progress',
            ]).annotate({
              description: 'A comma separated list of what to include with the series.',
              jsonSchemaExamples: ['progress,rssfeed'],
            }),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SeriesSchema)) },
          },
        },
        '404': Series404Response,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: SeriesIdSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(SeriesNameSchema),
          description: Schema.optionalKey(SeriesDescriptionSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
