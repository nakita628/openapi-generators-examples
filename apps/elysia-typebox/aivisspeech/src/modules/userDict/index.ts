import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  UserDictWordSchema,
  UserDictWordForCompatSchema,
  ValidationErrorSchema,
  WordTypesSchema,
} from '../../components/schemas'
import { UserDictModel } from './model'

export const userDict = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    UserDictWord: UserDictWordSchema,
    UserDictWordForCompat: UserDictWordForCompatSchema,
    ValidationError: ValidationErrorSchema,
    WordTypes: WordTypesSchema,
  })
  .get('/user_dict', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserDictModel.get_user_dict_wordsQuery,
    response: { 200: UserDictModel.get_user_dict_wordsResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['ユーザー辞書'],
      summary: 'ユーザー辞書に登録されている単語の一覧を取得する',
      description:
        'ユーザー辞書に登録されている単語の一覧を返します。<br>\n複合語アクセントのサポートを有効にするか次第で、返されるデータ型が変化します。<br>\nデフォルトでは、従来の API と互換性のある `UserDictWordForCompat` を返します。<br>\n`?enable_compound_accent=true` を指定すると、AivisSpeech Engine 1.1.0 以降で利用可能な `UserDictWord` を返します。',
      operationId: 'get_user_dict_words',
    },
  })
