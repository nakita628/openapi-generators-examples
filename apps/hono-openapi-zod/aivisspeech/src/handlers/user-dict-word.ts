import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { HTTPValidationErrorSchema, WordTypesSchema } from '../components'

export const userDictWordHandler = new Hono()
  .post(
    '/user_dict_word',
    describeRoute({
      tags: ['ユーザー辞書'],
      summary: 'ユーザー辞書に単語を追加する',
      description:
        'ユーザー辞書に単語を追加します。<br>\n複合語を辞書に追加するには、`?surface=新田&surface=真剣佑&pronunciation=あらた&pronunciation=まっけんゆう&accent_type=1&accent_type=3` のように、`surface`, `pronunciation`, `accent_type` を同じ長さのリストで指定します。',
      operationId: 'add_user_dict_word',
      responses: {
        '200': {
          description: '追加した単語の UUID',
          content: { 'application/json': { schema: resolver(z.string()) } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        surface: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: '単語の表層形' }),
        pronunciation: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: '単語の発音（カタカナ）' }),
        accent_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .meta({
            description:
              '東京式アクセントにおけるアクセント型<br>音高が下がる直前のモーラのインデックスを 1-indexed で指定します。0 は平板型を意味します。<br>例として、`surface: ["新田", "真剣佑"], pronunciation: ["あらた", "まっけんゆう"]` のとき、`accent_type: [1, 3]` (新田 → 頭高型, 真剣佑 → 中高型) のように指定します。',
          }),
        word_type: WordTypesSchema.default('PROPER_NOUN')
          .meta({
            description:
              '単語の品詞<br>固有名詞 / 地名 / 組織・施設名 / 人名 / 人名 (姓) / 人名 (名) / 普通名詞 / 動詞 / 形容詞 / 語尾 のいずれかを指定します。<br>未指定時は `固有名詞` が設定されます。',
          })
          .exactOptional(),
        priority: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10),
          )
          .default(5)
          .meta({
            description:
              '単語の優先度 (1~9 の範囲を推奨)<br>数値が大きいほど、辞書適用時に優先して利用されます。<br>未指定時は `5` が設定されます。',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user_dict_word/:word_uuid',
    describeRoute({
      tags: ['ユーザー辞書'],
      summary: 'ユーザー辞書に登録されている単語を更新する',
      description:
        'ユーザー辞書に登録されている単語を更新します。<br>\n複合語を辞書に追加するには、`?surface=新田&surface=真剣佑&pronunciation=あらた&pronunciation=まっけんゆう&accent_type=1&accent_type=3` のように、`surface`, `pronunciation`, `accent_type` を同じ長さのリストで指定します。',
      operationId: 'update_user_dict_word',
      responses: {
        '204': { description: 'Successful Response' },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ word_uuid: z.string().meta({ description: '更新する単語の UUID' }) }),
    ),
    validator(
      'query',
      z.object({
        surface: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: '単語の表層形' }),
        pronunciation: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: '単語の発音（カタカナ）' }),
        accent_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .meta({
            description:
              '東京式アクセントにおけるアクセント型<br>音高が下がる直前のモーラのインデックスを 1-indexed で指定します。0 は平板型を意味します。<br>例として、`surface: ["新田", "真剣佑"], pronunciation: ["あらた", "まっけんゆう"]` のとき、`accent_type: [1, 3]` (新田 → 頭高型, 真剣佑 → 中高型) のように指定します。',
          }),
        word_type: WordTypesSchema.default('PROPER_NOUN')
          .meta({
            description:
              '単語の品詞<br>固有名詞 / 地名 / 組織・施設名 / 人名 / 人名 (姓) / 人名 (名) / 普通名詞 / 動詞 / 形容詞 / 語尾 のいずれかを指定します。<br>未指定時は `固有名詞` が設定されます。',
          })
          .exactOptional(),
        priority: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(10),
          )
          .default(5)
          .meta({
            description:
              '単語の優先度 (1~9 の範囲を推奨)<br>数値が大きいほど、辞書適用時に優先して利用されます。<br>未指定時は `5` が設定されます。',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user_dict_word/:word_uuid',
    describeRoute({
      tags: ['ユーザー辞書'],
      summary: 'ユーザー辞書に登録されている単語を削除する',
      description: 'ユーザー辞書に登録されている単語を削除します。',
      operationId: 'delete_user_dict_word',
      responses: {
        '204': { description: 'Successful Response' },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ word_uuid: z.string().meta({ description: '削除する単語の UUID' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
