import { Schema } from 'effect'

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
}).annotate({ identifier: 'Media' })

export type Media = Schema.Schema.Type<typeof MediaSchema>
