import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const MediaSchema = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of your Nexmo account. This is the same as your API key.',
      jsonSchemaExamples: ['abcd1234'],
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An identifier for the content. This will change if the content of the file has been changed (i.e. if you upload a new version of the file). For more information see Wikipedia: [HTTP ETag](https://en.wikipedia.org/wiki/HTTP_ETag)',
      jsonSchemaExamples: ['aaaaaaaabbbbccccdddd0123456789ab'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A UUID representing the object.',
      jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
    }),
  ),
  max_downloads_allowed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The maximum number of times the file may be downloaded.',
      jsonSchemaExamples: [0],
    }),
  ),
  media_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The size of the file in bytes',
      jsonSchemaExamples: [1234567],
    }),
  ),
  metadata_primary: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A user set string containing metadata about the media file.',
    }),
  ),
  metadata_secondary: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A user set string containing further metadata about the media file.',
    }),
  ),
  mime_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The IETF MIME type of the file.',
      jsonSchemaExamples: ['audio/vnd.wave'],
    }),
  ),
  original_file_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The filename of the object as it was originally uploaded.',
      jsonSchemaExamples: ['test.wav'],
    }),
  ),
  public: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the item is available for download without authentication.',
      jsonSchemaExamples: [false],
    }),
  ),
  store_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An internal identifier of how the file is stored.',
      jsonSchemaExamples: ['s3'],
    }),
  ),
  time_created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A timestamp for the time that the file was created',
      jsonSchemaExamples: ['2020-01-01T14:00:00.000Z'],
    }),
  ),
  time_last_updated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A timestamp for the time that the file was last modified',
      jsonSchemaExamples: ['2020-01-01T14:00:00.000Z'],
    }),
  ),
  times_downloaded: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of times the file has been downloaded.',
      jsonSchemaExamples: [1],
    }),
  ),
})

export type Media = Schema.Schema.Type<typeof MediaSchema>

export const getHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.Literals(['ascending', 'descending'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('descending')))
        .annotate({ jsonSchemaExamples: ['ascending'] }),
      page_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({ jsonSchemaExamples: [1] }),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({ jsonSchemaExamples: [50] }),
      start_time: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('1 week ago')),
      ).annotate({ jsonSchemaExamples: ['2020-01-01T14:00:00.000Z'] }),
      end_time: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['2020-01-01T14:00:00.000Z'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      _embedded: Schema.optionalKey(
        Schema.Struct({ media: Schema.optionalKey(Schema.Array(MediaSchema)) }).annotate({
          description:
            'A collection of media items. See [retrieve a media item](#retrieve-a-media-item) for a description of the returned fields',
        }),
      ),
      _links: Schema.Struct({
        first: Schema.Struct({
          href: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            jsonSchemaExamples: ['/v3/media?page_size=20&account_id=abcd1234&order=descending'],
          }),
        }),
        last: Schema.Struct({
          href: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            jsonSchemaExamples: ['/v3/media?page_size=20&account_id=abcd1234&order=descending'],
          }),
        }),
        self: Schema.Struct({
          href: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            jsonSchemaExamples: ['/v3/media?page_size=20&account_id=abcd1234&order=descending'],
          }),
        }),
      }),
      count: Schema.Number.check(Schema.isInt())
        .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
        .annotate({
          description: 'The total number of records returned by your request.',
          jsonSchemaExamples: [1],
        }),
      page_index: Schema.Number.check(Schema.isInt())
        .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
        .annotate({
          description: 'The `page_index` used in your request.',
          jsonSchemaExamples: [0],
        }),
      page_size: Schema.Number.check(Schema.isInt())
        .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
        .annotate({
          description: 'The amount of records returned in this response.',
          jsonSchemaExamples: [20],
        }),
    }),
  ),
})

export const deleteIdHandler = defineHandler({})

export const getIdInfoHandler = defineHandler({ response: Schema.toStandardSchemaV1(MediaSchema) })

export const putIdInfoHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A description of the media file.',
          jsonSchemaExamples: ['This is a very important recording. Do not delete.'],
        }),
      ),
      max_downloads_allowed: Schema.optionalKey(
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
          .check(Schema.isInt())
          .annotate({
            description:
              'The maximum number of times the file may be downloaded. Unlimited when not provided.',
            jsonSchemaExamples: [100],
          }),
      ),
      metadata_primary: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A string containing metadata about the media file.',
          jsonSchemaExamples: ['foo,bar'],
        }),
      ),
      metadata_secondary: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A string containing further metadata about the media file.',
          jsonSchemaExamples: ['123'],
        }),
      ),
      mime_type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The MIME type of the media file.',
          jsonSchemaExamples: ['audio/vnd.wave'],
        }),
      ),
      public: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: 'Whether the item is publicly available without authentication.',
            jsonSchemaExamples: [true],
          }),
      ),
      title: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A string containing a title for the media file.',
          jsonSchemaExamples: ['Very important recording'],
        }),
      ),
    }),
  ),
})
