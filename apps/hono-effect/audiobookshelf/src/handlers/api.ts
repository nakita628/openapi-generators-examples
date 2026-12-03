import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: AuthorIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/authors/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: AuthorIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/authors/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: AuthorIdSchema }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: AuthorIdSchema }))),
    sValidator(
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
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: AuthorIdSchema }))),
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(ImageUrlSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/authors/:id/image',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: AuthorIdSchema }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: AuthorIdSchema }))),
    sValidator(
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
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: AuthorIdSchema }))),
    sValidator(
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
  .get('/api/emails/settings', (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/emails/settings',
    sValidator('json', Schema.toStandardSchemaV1(EmailSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/emails/test', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/emails/ereader-devices',
    sValidator(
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
    sValidator(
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
  .get('/api/libraries', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/libraries',
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: LibraryIdSchema }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: LibraryIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/libraries/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: LibraryIdSchema }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: LibraryIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/libraries/:id/items',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: LibraryIdSchema }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: LibraryIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/libraries/:id/series',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: LibraryIdSchema }))),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: LibraryIdSchema, seriesId: SeriesIdSchema })),
    ),
    sValidator(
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
  .get('/api/notifications', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/notifications',
    sValidator(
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
    sValidator(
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
  .get('/api/notificationdata', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/notifications/test',
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: NotificationIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/notifications/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: NotificationIdSchema }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: NotificationIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/podcasts', sValidator('json', Schema.toStandardSchemaV1(PodcastSchema)), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/podcasts/feed',
    sValidator(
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ opmlText: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/podcasts/opml/create',
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: PodcastIdSchema }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: PodcastIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/podcasts/:id/downloads',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: PodcastIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/podcasts/:id/search-episode',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: PodcastIdSchema }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ title: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/podcasts/:id/download-episodes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: PodcastIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/podcasts/:id/match-episodes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: PodcastIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ override: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/podcasts/:id/episode/:episodeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/podcasts/:id/episode/:episodeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ hard: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/podcasts/:id/episode/:episodeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: PodcastIdSchema, episodeId: PodcastIdSchema })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/series/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: SeriesIdSchema }))),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: SeriesIdSchema }))),
    sValidator(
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
