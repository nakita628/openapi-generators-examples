import { Type, type Static } from 'typebox'

export const MediaSchema = Type.Object(
  {
    account_id: Type.Optional(
      Type.String({
        description: 'The ID of your Nexmo account. This is the same as your API key.',
        examples: ['abcd1234'],
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'An identifier for the content. This will change if the content of the file has been changed (i.e. if you upload a new version of the file). For more information see Wikipedia: [HTTP ETag](https://en.wikipedia.org/wiki/HTTP_ETag)',
        examples: ['aaaaaaaabbbbccccdddd0123456789ab'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'A UUID representing the object.',
        examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      }),
    ),
    max_downloads_allowed: Type.Optional(
      Type.Integer({
        description: 'The maximum number of times the file may be downloaded.',
        examples: [0],
      }),
    ),
    media_size: Type.Optional(
      Type.Integer({ description: 'The size of the file in bytes', examples: [1234567] }),
    ),
    metadata_primary: Type.Optional(
      Type.String({ description: 'A user set string containing metadata about the media file.' }),
    ),
    metadata_secondary: Type.Optional(
      Type.String({
        description: 'A user set string containing further metadata about the media file.',
      }),
    ),
    mime_type: Type.Optional(
      Type.String({ description: 'The IETF MIME type of the file.', examples: ['audio/vnd.wave'] }),
    ),
    original_file_name: Type.Optional(
      Type.String({
        description: 'The filename of the object as it was originally uploaded.',
        examples: ['test.wav'],
      }),
    ),
    public: Type.Optional(
      Type.Boolean({
        description: 'Whether the item is available for download without authentication.',
        examples: [false],
      }),
    ),
    store_id: Type.Optional(
      Type.String({
        description: 'An internal identifier of how the file is stored.',
        examples: ['s3'],
      }),
    ),
    time_created: Type.Optional(
      Type.String({
        description: 'A timestamp for the time that the file was created',
        examples: ['2020-01-01T14:00:00.000Z'],
      }),
    ),
    time_last_updated: Type.Optional(
      Type.String({
        description: 'A timestamp for the time that the file was last modified',
        examples: ['2020-01-01T14:00:00.000Z'],
      }),
    ),
    times_downloaded: Type.Optional(
      Type.Integer({
        description: 'The number of times the file has been downloaded.',
        examples: [1],
      }),
    ),
  },
  { ref: 'Media' },
)

export type Media = Static<typeof MediaSchema>
