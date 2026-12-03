import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const categoryAddJsonHandler = new Hono().post(
  '/category.add.json',
  tbValidator(
    'query',
    Type.Object({
      name: Type.String(),
      parent_id: Type.Optional(Type.String()),
      stores_ids: Type.Optional(Type.String({ default: '0' })),
      store_id: Type.Optional(Type.String()),
      lang_id: Type.Optional(Type.String()),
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
      sort_order: Type.Optional(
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
      created_time: Type.Optional(Type.String()),
      modified_time: Type.Optional(Type.String()),
      description: Type.Optional(Type.String()),
      meta_title: Type.Optional(Type.String()),
      meta_description: Type.Optional(Type.String()),
      meta_keywords: Type.Optional(Type.String()),
      seo_url: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
