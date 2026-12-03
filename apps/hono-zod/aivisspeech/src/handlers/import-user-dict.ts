import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UserDictWordSchema, UserDictWordForCompatSchema } from '../components'

export const importUserDictHandler = new Hono().post(
  '/import_user_dict',
  sValidator(
    'query',
    z.object({
      override: z
        .stringbool()
        .meta({ description: '重複したエントリがあった場合、上書きするかどうか' }),
    }),
  ),
  sValidator(
    'json',
    z
      .record(z.string(), z.union([UserDictWordSchema, UserDictWordForCompatSchema]))
      .meta({ description: 'インポートするユーザー辞書のデータ' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
