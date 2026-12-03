import { Elysia, t } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { UserDictWordModel } from './model'

export const userDictWord = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .post('/user_dict_word', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserDictWordModel.add_user_dict_wordQuery,
    response: { 200: UserDictWordModel.add_user_dict_wordResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['ユーザー辞書'],
      summary: 'ユーザー辞書に単語を追加する',
      description:
        'ユーザー辞書に単語を追加します。<br>\n複合語を辞書に追加するには、`?surface=新田&surface=真剣佑&pronunciation=あらた&pronunciation=まっけんゆう&accent_type=1&accent_type=3` のように、`surface`, `pronunciation`, `accent_type` を同じ長さのリストで指定します。',
      operationId: 'add_user_dict_word',
    },
  })
  .put('/user_dict_word/:word_uuid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserDictWordModel.update_user_dict_wordParams,
    query: UserDictWordModel.update_user_dict_wordQuery,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['ユーザー辞書'],
      summary: 'ユーザー辞書に登録されている単語を更新する',
      description:
        'ユーザー辞書に登録されている単語を更新します。<br>\n複合語を辞書に追加するには、`?surface=新田&surface=真剣佑&pronunciation=あらた&pronunciation=まっけんゆう&accent_type=1&accent_type=3` のように、`surface`, `pronunciation`, `accent_type` を同じ長さのリストで指定します。',
      operationId: 'update_user_dict_word',
    },
  })
  .delete('/user_dict_word/:word_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserDictWordModel.delete_user_dict_wordParams,
    response: { 204: t.Void(), 422: 'HTTPValidationError' },
    detail: {
      tags: ['ユーザー辞書'],
      summary: 'ユーザー辞書に登録されている単語を削除する',
      description: 'ユーザー辞書に登録されている単語を削除します。',
      operationId: 'delete_user_dict_word',
    },
  })
