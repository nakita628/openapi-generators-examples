import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
}).configure({ ref: 'Media' })

export type Media = typeof MediaSchema.infer
