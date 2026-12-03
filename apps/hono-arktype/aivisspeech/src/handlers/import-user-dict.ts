import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UserDictWordSchema, UserDictWordForCompatSchema } from '../components'

export const importUserDictHandler = new Hono().post(
  '/import_user_dict',
  sValidator(
    'query',
    type({
      override: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('重複したエントリがあった場合、上書きするかどうか'),
    }),
  ),
  sValidator(
    'json',
    type({ '[string]': type(UserDictWordSchema).or(UserDictWordForCompatSchema) }).describe(
      'インポートするユーザー辞書のデータ',
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
