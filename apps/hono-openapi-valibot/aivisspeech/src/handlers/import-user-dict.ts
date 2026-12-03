import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  HTTPValidationErrorSchema,
  UserDictWordSchema,
  UserDictWordForCompatSchema,
} from '../components'

export const importUserDictHandler = new Hono().post(
  '/import_user_dict',
  describeRoute({
    tags: ['ユーザー辞書'],
    summary: 'ユーザー辞書をインポートする',
    description:
      '指定されたユーザー辞書をインポートします。<br>\n従来の API と互換性のある `UserDictWordForCompat` と、AivisSpeech Engine 1.1.0 以降で利用可能な `UserDictWord` の両方の型に対応しています。<br>\n`?override=true` を指定すると、UUID が重複したエントリはインポートしたデータで上書きされます。',
    operationId: 'import_user_dict_words',
    responses: {
      '204': { description: 'Successful Response' },
      '422': {
        description: 'Validation Error',
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
      },
    },
  }),
  validator(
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
  validator(
    'json',
    v.pipe(
      v.record(v.string(), v.union([UserDictWordSchema, UserDictWordForCompatSchema])),
      v.description('インポートするユーザー辞書のデータ'),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
