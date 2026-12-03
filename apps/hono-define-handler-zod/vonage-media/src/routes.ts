import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const MediaSchema = z.object({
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
    .meta({ description: 'The maximum number of times the file may be downloaded.', examples: [0] })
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

export type Media = z.infer<typeof MediaSchema>

export const getHandler = defineHandler({
  query: z.object({
    order: z
      .enum(['ascending', 'descending'])
      .default('descending')
      .meta({ examples: ['ascending'] })
      .exactOptional(),
    page_index: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .meta({ examples: [1] })
      .exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .meta({ examples: [50] })
      .exactOptional(),
    start_time: z
      .string()
      .default('1 week ago')
      .meta({ examples: ['2020-01-01T14:00:00.000Z'] })
      .exactOptional(),
    end_time: z
      .string()
      .meta({ examples: ['2020-01-01T14:00:00.000Z'] })
      .exactOptional(),
  }),
  response: z.object({
    _embedded: z
      .object({ media: z.array(MediaSchema).exactOptional() })
      .meta({
        description:
          'A collection of media items. See [retrieve a media item](#retrieve-a-media-item) for a description of the returned fields',
      })
      .exactOptional(),
    _links: z
      .object({
        first: z
          .object({
            href: z
              .string()
              .default('')
              .meta({ examples: ['/v3/media?page_size=20&account_id=abcd1234&order=descending'] })
              .exactOptional(),
          })
          .exactOptional(),
        last: z
          .object({
            href: z
              .string()
              .default('')
              .meta({ examples: ['/v3/media?page_size=20&account_id=abcd1234&order=descending'] })
              .exactOptional(),
          })
          .exactOptional(),
        self: z
          .object({
            href: z
              .string()
              .default('')
              .meta({ examples: ['/v3/media?page_size=20&account_id=abcd1234&order=descending'] })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    count: z
      .int()
      .default(0)
      .meta({ description: 'The total number of records returned by your request.', examples: [1] })
      .exactOptional(),
    page_index: z
      .int()
      .default(0)
      .meta({ description: 'The `page_index` used in your request.', examples: [0] })
      .exactOptional(),
    page_size: z
      .int()
      .default(0)
      .meta({ description: 'The amount of records returned in this response.', examples: [20] })
      .exactOptional(),
  }),
})

export const deleteIdHandler = defineHandler({})

export const getIdInfoHandler = defineHandler({ response: MediaSchema })

export const putIdInfoHandler = defineHandler({
  form: z.object({
    description: z
      .string()
      .meta({
        description: 'A description of the media file.',
        examples: ['This is a very important recording. Do not delete.'],
      })
      .exactOptional(),
    max_downloads_allowed: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          'The maximum number of times the file may be downloaded. Unlimited when not provided.',
        examples: [100],
      })
      .exactOptional(),
    metadata_primary: z
      .string()
      .meta({
        description: 'A string containing metadata about the media file.',
        examples: ['foo,bar'],
      })
      .exactOptional(),
    metadata_secondary: z
      .string()
      .meta({
        description: 'A string containing further metadata about the media file.',
        examples: ['123'],
      })
      .exactOptional(),
    mime_type: z
      .string()
      .meta({ description: 'The MIME type of the media file.', examples: ['audio/vnd.wave'] })
      .exactOptional(),
    public: z
      .stringbool()
      .meta({
        description: 'Whether the item is publicly available without authentication.',
        examples: [true],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'A string containing a title for the media file.',
        examples: ['Very important recording'],
      })
      .exactOptional(),
  }),
})
