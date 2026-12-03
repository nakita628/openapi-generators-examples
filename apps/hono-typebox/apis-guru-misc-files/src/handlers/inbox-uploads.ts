import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const inboxUploadsHandler = new Hono().get(
  '/inbox_uploads',
  tbValidator(
    'query',
    Type.Object({
      cursor: Type.Optional(Type.String()),
      per_page: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      sort_by: Type.Optional(Type.Object({})),
      filter: Type.Optional(Type.Object({})),
      filter_gt: Type.Optional(Type.Object({})),
      filter_gteq: Type.Optional(Type.Object({})),
      filter_like: Type.Optional(Type.Object({})),
      filter_lt: Type.Optional(Type.Object({})),
      filter_lteq: Type.Optional(Type.Object({})),
      inbox_registration_id: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      inbox_id: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
