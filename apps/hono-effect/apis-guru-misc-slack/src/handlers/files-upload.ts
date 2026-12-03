import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const filesUploadHandler = new Hono().post(
  '/files.upload',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channels: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Comma-separated list of channel names or IDs where the file will be shared.',
          }),
        ),
        content: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'File contents via a POST variable. If omitting this parameter, you must provide a `file`.',
          }),
        ),
        file: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'File contents via `multipart/form-data`. If omitting this parameter, you must submit `content`.',
          }),
        ),
        filename: Schema.optionalKey(Schema.String.annotate({ description: 'Filename of file.' })),
        filetype: Schema.optionalKey(
          Schema.String.annotate({
            description: 'A [file type](/types/file#file_types) identifier.',
          }),
        ),
        initial_comment: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The message text introducing the file in specified `channels`.',
          }),
        ),
        thread_ts: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({
              description:
                "Provide another message's `ts` value to upload this file as a reply. Never use a reply's `ts` value; use its parent instead.",
            }),
        ),
        title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of file.' })),
        token: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Authentication token. Requires scope: `files:write:user`',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
