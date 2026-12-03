import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const contactsHandler = new Hono().get(
  '/contacts',
  tbValidator(
    'query',
    Type.Object({
      search_key: Type.String(),
      query_presence_status: Type.Optional(Type.String()),
      page_size: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) <= 25,
            () => 'must be <= 25',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      next_page_token: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
