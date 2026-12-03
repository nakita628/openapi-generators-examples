import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const archiveFilesHandler = new Hono().get(
  '/archive_files',
  tbValidator(
    'query',
    Type.Object({
      page_size: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) <= 300,
            () => 'must be <= 300',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      next_page_token: Type.Optional(Type.String()),
      from: Type.Optional(Type.String()),
      to: Type.Optional(Type.String()),
      query_data_type: Type.Optional(
        Type.Union([Type.Literal('meeting_start_time'), Type.Literal('archive_complete_time')], {
          default: 'meeting_start_time',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
