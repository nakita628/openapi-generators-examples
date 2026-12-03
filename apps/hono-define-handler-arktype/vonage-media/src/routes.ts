import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const MediaSchema = type({
  'account_id?': type('string').describe(
    'The ID of your Nexmo account. This is the same as your API key.',
  ),
  'etag?': type('string').describe(
    'An identifier for the content. This will change if the content of the file has been changed (i.e. if you upload a new version of the file). For more information see Wikipedia: [HTTP ETag](https://en.wikipedia.org/wiki/HTTP_ETag)',
  ),
  'id?': type('string').describe('A UUID representing the object.'),
  'max_downloads_allowed?': type('number.integer').describe(
    'The maximum number of times the file may be downloaded.',
  ),
  'media_size?': type('number.integer').describe('The size of the file in bytes'),
  'metadata_primary?': type('string').describe(
    'A user set string containing metadata about the media file.',
  ),
  'metadata_secondary?': type('string').describe(
    'A user set string containing further metadata about the media file.',
  ),
  'mime_type?': type('string').describe('The IETF MIME type of the file.'),
  'original_file_name?': type('string').describe(
    'The filename of the object as it was originally uploaded.',
  ),
  'public?': type('boolean').describe(
    'Whether the item is available for download without authentication.',
  ),
  'store_id?': type('string').describe('An internal identifier of how the file is stored.'),
  'time_created?': type('string').describe('A timestamp for the time that the file was created'),
  'time_last_updated?': type('string').describe(
    'A timestamp for the time that the file was last modified',
  ),
  'times_downloaded?': type('number.integer').describe(
    'The number of times the file has been downloaded.',
  ),
})

export type Media = typeof MediaSchema.infer

export const getHandler = defineHandler({
  query: {
    '~standard': type({
      'order?': "'ascending' | 'descending'",
      'page_index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start_time?': 'string',
      'end_time?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      '_embedded?': type({ 'media?': type(MediaSchema).array() }).describe(
        'A collection of media items. See [retrieve a media item](#retrieve-a-media-item) for a description of the returned fields',
      ),
      '_links?': type({
        'first?': type({ 'href?': 'string' }),
        'last?': type({ 'href?': 'string' }),
        'self?': type({ 'href?': 'string' }),
      }),
      'count?': type('number.integer').describe(
        'The total number of records returned by your request.',
      ),
      'page_index?': type('number.integer').describe('The `page_index` used in your request.'),
      'page_size?': type('number.integer').describe(
        'The amount of records returned in this response.',
      ),
    })['~standard'],
  },
})

export const deleteIdHandler = defineHandler({})

export const getIdInfoHandler = defineHandler({
  response: { '~standard': MediaSchema['~standard'] },
})

export const putIdInfoHandler = defineHandler({
  form: {
    '~standard': type({
      'description?': type('string').describe('A description of the media file.'),
      'max_downloads_allowed?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'The maximum number of times the file may be downloaded. Unlimited when not provided.',
        ),
      'metadata_primary?': type('string').describe(
        'A string containing metadata about the media file.',
      ),
      'metadata_secondary?': type('string').describe(
        'A string containing further metadata about the media file.',
      ),
      'mime_type?': type('string').describe('The MIME type of the media file.'),
      'public?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether the item is publicly available without authentication.'),
      'title?': type('string').describe('A string containing a title for the media file.'),
    })['~standard'],
  },
})
