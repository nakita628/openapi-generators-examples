import * as v from 'valibot'

export const MediaSchema = v.pipe(
  v.partial(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.description('The ID of your Nexmo account. This is the same as your API key.'),
        v.metadata({ examples: ['abcd1234'] }),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'An identifier for the content. This will change if the content of the file has been changed (i.e. if you upload a new version of the file). For more information see Wikipedia: [HTTP ETag](https://en.wikipedia.org/wiki/HTTP_ETag)',
        ),
        v.metadata({ examples: ['aaaaaaaabbbbccccdddd0123456789ab'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('A UUID representing the object.'),
        v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
      ),
      max_downloads_allowed: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The maximum number of times the file may be downloaded.'),
        v.metadata({ examples: [0] }),
      ),
      media_size: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The size of the file in bytes'),
        v.metadata({ examples: [1234567] }),
      ),
      metadata_primary: v.pipe(
        v.string(),
        v.description('A user set string containing metadata about the media file.'),
      ),
      metadata_secondary: v.pipe(
        v.string(),
        v.description('A user set string containing further metadata about the media file.'),
      ),
      mime_type: v.pipe(
        v.string(),
        v.description('The IETF MIME type of the file.'),
        v.metadata({ examples: ['audio/vnd.wave'] }),
      ),
      original_file_name: v.pipe(
        v.string(),
        v.description('The filename of the object as it was originally uploaded.'),
        v.metadata({ examples: ['test.wav'] }),
      ),
      public: v.pipe(
        v.boolean(),
        v.description('Whether the item is available for download without authentication.'),
        v.metadata({ examples: [false] }),
      ),
      store_id: v.pipe(
        v.string(),
        v.description('An internal identifier of how the file is stored.'),
        v.metadata({ examples: ['s3'] }),
      ),
      time_created: v.pipe(
        v.string(),
        v.description('A timestamp for the time that the file was created'),
        v.metadata({ examples: ['2020-01-01T14:00:00.000Z'] }),
      ),
      time_last_updated: v.pipe(
        v.string(),
        v.description('A timestamp for the time that the file was last modified'),
        v.metadata({ examples: ['2020-01-01T14:00:00.000Z'] }),
      ),
      times_downloaded: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of times the file has been downloaded.'),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Media' }),
)

export type Media = v.InferOutput<typeof MediaSchema>
