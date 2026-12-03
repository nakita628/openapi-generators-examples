import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UserDictWordSchema, UserDictWordForCompatSchema } from '../components'

export const importUserDictHandler = new Hono().post(
  '/import_user_dict',
  sValidator(
    'query',
    v.object({
      override: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('重複したエントリがあった場合、上書きするかどうか'),
      ),
    }),
  ),
  sValidator(
    'json',
    v.pipe(
      v.record(v.string(), v.union([UserDictWordSchema, UserDictWordForCompatSchema])),
      v.description('インポートするユーザー辞書のデータ'),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
