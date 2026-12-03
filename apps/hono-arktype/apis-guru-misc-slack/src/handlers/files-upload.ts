import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const filesUploadHandler = new Hono().post(
  '/files.upload',
  sValidator(
    'form',
    type({
      'channels?': type('string').describe(
        'Comma-separated list of channel names or IDs where the file will be shared.',
      ),
      'content?': type('string').describe(
        'File contents via a POST variable. If omitting this parameter, you must provide a `file`.',
      ),
      'file?': type('string').describe(
        'File contents via `multipart/form-data`. If omitting this parameter, you must submit `content`.',
      ),
      'filename?': type('string').describe('Filename of file.'),
      'filetype?': type('string').describe('A [file type](/types/file#file_types) identifier.'),
      'initial_comment?': type('string').describe(
        'The message text introducing the file in specified `channels`.',
      ),
      'thread_ts?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe(
          "Provide another message's `ts` value to upload this file as a reply. Never use a reply's `ts` value; use its parent instead.",
        ),
      'title?': type('string').describe('Title of file.'),
      'token?': type('string').describe('Authentication token. Requires scope: `files:write:user`'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
