import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const filesUploadHandler = new Hono().post(
  '/files.upload',
  tbValidator(
    'form',
    Type.Object({
      channels: Type.Optional(
        Type.String({
          description:
            'Comma-separated list of channel names or IDs where the file will be shared.',
        }),
      ),
      content: Type.Optional(
        Type.String({
          description:
            'File contents via a POST variable. If omitting this parameter, you must provide a `file`.',
        }),
      ),
      file: Type.Optional(
        Type.String({
          description:
            'File contents via `multipart/form-data`. If omitting this parameter, you must submit `content`.',
        }),
      ),
      filename: Type.Optional(Type.String({ description: 'Filename of file.' })),
      filetype: Type.Optional(
        Type.String({ description: 'A [file type](/types/file#file_types) identifier.' }),
      ),
      initial_comment: Type.Optional(
        Type.String({
          description: 'The message text introducing the file in specified `channels`.',
        }),
      ),
      thread_ts: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      title: Type.Optional(Type.String({ description: 'Title of file.' })),
      token: Type.Optional(
        Type.String({ description: 'Authentication token. Requires scope: `files:write:user`' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
