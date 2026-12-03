import { Elysia, t } from 'elysia'
import {
  HTTPValidationErrorSchema,
  UserDictWordSchema,
  UserDictWordForCompatSchema,
  ValidationErrorSchema,
  WordTypesSchema,
} from '../../components/schemas'
import { ImportUserDictModel } from './model'

export const importUserDict = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    UserDictWord: UserDictWordSchema,
    UserDictWordForCompat: UserDictWordForCompatSchema,
    ValidationError: ValidationErrorSchema,
    WordTypes: WordTypesSchema,
  })
  .post('/import_user_dict', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ImportUserDictModel.import_user_dict_wordsQuery,
    body: ImportUserDictModel.import_user_dict_wordsBody,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['ユーザー辞書'],
      summary: 'ユーザー辞書をインポートする',
      description:
        '指定されたユーザー辞書をインポートします。<br>\n従来の API と互換性のある `UserDictWordForCompat` と、AivisSpeech Engine 1.1.0 以降で利用可能な `UserDictWord` の両方の型に対応しています。<br>\n`?override=true` を指定すると、UUID が重複したエントリはインポートしたデータで上書きされます。',
      operationId: 'import_user_dict_words',
    },
  })
