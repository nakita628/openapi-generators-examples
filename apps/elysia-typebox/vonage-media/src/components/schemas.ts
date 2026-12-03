import { t } from 'elysia'

export const MediaSchema = t.Object({
  account_id: t.Optional(
    t.String({
      example: 'abcd1234',
      description: 'The ID of your Nexmo account. This is the same as your API key.',
    }),
  ),
  etag: t.Optional(
    t.String({
      example: 'aaaaaaaabbbbccccdddd0123456789ab',
      description:
        'An identifier for the content. This will change if the content of the file has been changed (i.e. if you upload a new version of the file). For more information see Wikipedia: [HTTP ETag](https://en.wikipedia.org/wiki/HTTP_ETag)',
    }),
  ),
  id: t.Optional(
    t.String({
      example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
      description: 'A UUID representing the object.',
    }),
  ),
  max_downloads_allowed: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'The maximum number of times the file may be downloaded.',
    }),
  ),
  media_size: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1234567,
      description: 'The size of the file in bytes',
    }),
  ),
  metadata_primary: t.Optional(
    t.String({ description: 'A user set string containing metadata about the media file.' }),
  ),
  metadata_secondary: t.Optional(
    t.String({
      description: 'A user set string containing further metadata about the media file.',
    }),
  ),
  mime_type: t.Optional(
    t.String({ example: 'audio/vnd.wave', description: 'The IETF MIME type of the file.' }),
  ),
  original_file_name: t.Optional(
    t.String({
      example: 'test.wav',
      description: 'The filename of the object as it was originally uploaded.',
    }),
  ),
  public: t.Optional(
    t.Boolean({
      example: false,
      description: 'Whether the item is available for download without authentication.',
    }),
  ),
  store_id: t.Optional(
    t.String({ example: 's3', description: 'An internal identifier of how the file is stored.' }),
  ),
  time_created: t.Optional(
    t.String({
      example: '2020-01-01T14:00:00.000Z',
      description: 'A timestamp for the time that the file was created',
    }),
  ),
  time_last_updated: t.Optional(
    t.String({
      example: '2020-01-01T14:00:00.000Z',
      description: 'A timestamp for the time that the file was last modified',
    }),
  ),
  times_downloaded: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The number of times the file has been downloaded.',
    }),
  ),
})
