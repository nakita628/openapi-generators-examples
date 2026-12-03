import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { UserDictWordSchema, UserDictWordForCompatSchema } from '../components'

export const importUserDictHandler = new Hono().post(
  '/import_user_dict',
  tbValidator(
    'query',
    Type.Object({
      override: Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    }),
  ),
  tbValidator(
    'json',
    Type.Record(Type.String(), Type.Union([UserDictWordSchema, UserDictWordForCompatSchema]), {
      description: 'インポートするユーザー辞書のデータ',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
