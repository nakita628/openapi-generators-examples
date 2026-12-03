import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const MediaSchema = v.partial(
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
)

export type Media = v.InferOutput<typeof MediaSchema>

export const getHandler = defineHandler({
  query: v.object({
    order: v.pipe(
      v.optional(v.picklist(['ascending', 'descending']), 'descending'),
      v.metadata({ examples: ['ascending'] }),
    ),
    page_index: v.pipe(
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
      v.metadata({ examples: [1], default: 0 }),
    ),
    page_size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.metadata({ examples: [50], default: 20 }),
    ),
    start_time: v.pipe(
      v.optional(v.string(), '1 week ago'),
      v.metadata({ examples: ['2020-01-01T14:00:00.000Z'] }),
    ),
    end_time: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['2020-01-01T14:00:00.000Z'] })),
    ),
  }),
  response: v.object({
    _embedded: v.optional(
      v.pipe(
        v.partial(v.object({ media: v.array(MediaSchema) })),
        v.description(
          'A collection of media items. See [retrieve a media item](#retrieve-a-media-item) for a description of the returned fields',
        ),
      ),
    ),
    _links: v.optional(
      v.partial(
        v.object({
          first: v.object({
            href: v.pipe(
              v.optional(v.string(), ''),
              v.metadata({
                examples: ['/v3/media?page_size=20&account_id=abcd1234&order=descending'],
              }),
            ),
          }),
          last: v.object({
            href: v.pipe(
              v.optional(v.string(), ''),
              v.metadata({
                examples: ['/v3/media?page_size=20&account_id=abcd1234&order=descending'],
              }),
            ),
          }),
          self: v.object({
            href: v.pipe(
              v.optional(v.string(), ''),
              v.metadata({
                examples: ['/v3/media?page_size=20&account_id=abcd1234&order=descending'],
              }),
            ),
          }),
        }),
      ),
    ),
    count: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 0),
      v.description('The total number of records returned by your request.'),
      v.metadata({ examples: [1] }),
    ),
    page_index: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 0),
      v.description('The `page_index` used in your request.'),
      v.metadata({ examples: [0] }),
    ),
    page_size: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 0),
      v.description('The amount of records returned in this response.'),
      v.metadata({ examples: [20] }),
    ),
  }),
})

export const deleteIdHandler = defineHandler({})

export const getIdInfoHandler = defineHandler({ response: MediaSchema })

export const putIdInfoHandler = defineHandler({
  form: v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('A description of the media file.'),
        v.metadata({ examples: ['This is a very important recording. Do not delete.'] }),
      ),
      max_downloads_allowed: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          'The maximum number of times the file may be downloaded. Unlimited when not provided.',
        ),
        v.metadata({ examples: [100] }),
      ),
      metadata_primary: v.pipe(
        v.string(),
        v.description('A string containing metadata about the media file.'),
        v.metadata({ examples: ['foo,bar'] }),
      ),
      metadata_secondary: v.pipe(
        v.string(),
        v.description('A string containing further metadata about the media file.'),
        v.metadata({ examples: ['123'] }),
      ),
      mime_type: v.pipe(
        v.string(),
        v.description('The MIME type of the media file.'),
        v.metadata({ examples: ['audio/vnd.wave'] }),
      ),
      public: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Whether the item is publicly available without authentication.'),
        v.metadata({ examples: [true] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('A string containing a title for the media file.'),
        v.metadata({ examples: ['Very important recording'] }),
      ),
    }),
  ),
})
