import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const categoryListJsonHandler = new Hono().get(
  '/category.list.json',
  tbValidator(
    'query',
    Type.Object({
      start: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      count: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      page_cursor: Type.Optional(Type.String()),
      parent_id: Type.Optional(Type.String()),
      params: Type.Optional(Type.String({ default: 'id,parent_id,name,description' })),
      response_fields: Type.Optional(Type.String()),
      exclude: Type.Optional(Type.String()),
      store_id: Type.Optional(Type.String()),
      lang_id: Type.Optional(Type.String()),
      created_from: Type.Optional(Type.String()),
      created_to: Type.Optional(Type.String()),
      modified_from: Type.Optional(Type.String()),
      modified_to: Type.Optional(Type.String()),
      avail: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            default: 'true',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
