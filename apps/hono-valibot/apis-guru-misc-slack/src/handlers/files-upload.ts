import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const filesUploadHandler = new Hono().post(
  '/files.upload',
  sValidator(
    'form',
    v.partial(
      v.object({
        channels: v.pipe(
          v.string(),
          v.description(
            'Comma-separated list of channel names or IDs where the file will be shared.',
          ),
        ),
        content: v.pipe(
          v.string(),
          v.description(
            'File contents via a POST variable. If omitting this parameter, you must provide a `file`.',
          ),
        ),
        file: v.pipe(
          v.string(),
          v.description(
            'File contents via `multipart/form-data`. If omitting this parameter, you must submit `content`.',
          ),
        ),
        filename: v.pipe(v.string(), v.description('Filename of file.')),
        filetype: v.pipe(
          v.string(),
          v.description('A [file type](/types/file#file_types) identifier.'),
        ),
        initial_comment: v.pipe(
          v.string(),
          v.description('The message text introducing the file in specified `channels`.'),
        ),
        thread_ts: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.description(
            "Provide another message's `ts` value to upload this file as a reply. Never use a reply's `ts` value; use its parent instead.",
          ),
        ),
        title: v.pipe(v.string(), v.description('Title of file.')),
        token: v.pipe(
          v.string(),
          v.description('Authentication token. Requires scope: `files:write:user`'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
