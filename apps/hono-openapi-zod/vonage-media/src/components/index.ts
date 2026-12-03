import * as z from 'zod'

export const MediaSchema = z
  .object({
    account_id: z
      .string()
      .meta({
        description: 'The ID of your Nexmo account. This is the same as your API key.',
        examples: ['abcd1234'],
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'An identifier for the content. This will change if the content of the file has been changed (i.e. if you upload a new version of the file). For more information see Wikipedia: [HTTP ETag](https://en.wikipedia.org/wiki/HTTP_ETag)',
        examples: ['aaaaaaaabbbbccccdddd0123456789ab'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'A UUID representing the object.',
        examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      })
      .exactOptional(),
    max_downloads_allowed: z
      .int()
      .meta({
        description: 'The maximum number of times the file may be downloaded.',
        examples: [0],
      })
      .exactOptional(),
    media_size: z
      .int()
      .meta({ description: 'The size of the file in bytes', examples: [1234567] })
      .exactOptional(),
    metadata_primary: z
      .string()
      .meta({ description: 'A user set string containing metadata about the media file.' })
      .exactOptional(),
    metadata_secondary: z
      .string()
      .meta({ description: 'A user set string containing further metadata about the media file.' })
      .exactOptional(),
    mime_type: z
      .string()
      .meta({ description: 'The IETF MIME type of the file.', examples: ['audio/vnd.wave'] })
      .exactOptional(),
    original_file_name: z
      .string()
      .meta({
        description: 'The filename of the object as it was originally uploaded.',
        examples: ['test.wav'],
      })
      .exactOptional(),
    public: z
      .boolean()
      .meta({
        description: 'Whether the item is available for download without authentication.',
        examples: [false],
      })
      .exactOptional(),
    store_id: z
      .string()
      .meta({ description: 'An internal identifier of how the file is stored.', examples: ['s3'] })
      .exactOptional(),
    time_created: z
      .string()
      .meta({
        description: 'A timestamp for the time that the file was created',
        examples: ['2020-01-01T14:00:00.000Z'],
      })
      .exactOptional(),
    time_last_updated: z
      .string()
      .meta({
        description: 'A timestamp for the time that the file was last modified',
        examples: ['2020-01-01T14:00:00.000Z'],
      })
      .exactOptional(),
    times_downloaded: z
      .int()
      .meta({ description: 'The number of times the file has been downloaded.', examples: [1] })
      .exactOptional(),
  })
  .meta({ ref: 'Media' })

export type Media = z.infer<typeof MediaSchema>
