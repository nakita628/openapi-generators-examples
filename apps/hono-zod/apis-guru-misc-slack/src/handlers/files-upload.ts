import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const filesUploadHandler = new Hono().post(
  '/files.upload',
  sValidator(
    'form',
    z.object({
      channels: z
        .string()
        .meta({
          description:
            'Comma-separated list of channel names or IDs where the file will be shared.',
        })
        .exactOptional(),
      content: z
        .string()
        .meta({
          description:
            'File contents via a POST variable. If omitting this parameter, you must provide a `file`.',
        })
        .exactOptional(),
      file: z
        .string()
        .meta({
          description:
            'File contents via `multipart/form-data`. If omitting this parameter, you must submit `content`.',
        })
        .exactOptional(),
      filename: z.string().meta({ description: 'Filename of file.' }).exactOptional(),
      filetype: z
        .string()
        .meta({ description: 'A [file type](/types/file#file_types) identifier.' })
        .exactOptional(),
      initial_comment: z
        .string()
        .meta({ description: 'The message text introducing the file in specified `channels`.' })
        .exactOptional(),
      thread_ts: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description:
            "Provide another message's `ts` value to upload this file as a reply. Never use a reply's `ts` value; use its parent instead.",
        })
        .exactOptional(),
      title: z.string().meta({ description: 'Title of file.' }).exactOptional(),
      token: z
        .string()
        .meta({ description: 'Authentication token. Requires scope: `files:write:user`' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
