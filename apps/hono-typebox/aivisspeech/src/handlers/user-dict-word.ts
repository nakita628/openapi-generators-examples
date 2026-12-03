import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { WordTypesSchema } from '../components'

export const userDictWordHandler = new Hono()
  .post(
    '/user_dict_word',
    tbValidator(
      'query',
      Type.Object({
        surface: Type.Array(Type.String(), { description: '単語の表層形' }),
        pronunciation: Type.Array(Type.String(), { description: '単語の発音（カタカナ）' }),
        accent_type: Type.Array(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          {
            description:
              '東京式アクセントにおけるアクセント型<br>音高が下がる直前のモーラのインデックスを 1-indexed で指定します。0 は平板型を意味します。<br>例として、`surface: ["新田", "真剣佑"], pronunciation: ["あらた", "まっけんゆう"]` のとき、`accent_type: [1, 3]` (新田 → 頭高型, 真剣佑 → 中高型) のように指定します。',
          },
        ),
        word_type: Type.Optional(Type.Intersect([WordTypesSchema], { default: 'PROPER_NOUN' })),
        priority: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 10,
              () => 'must be <= 10',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user_dict_word/:word_uuid',
    tbValidator(
      'param',
      Type.Object({ word_uuid: Type.String({ description: '更新する単語の UUID' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        surface: Type.Array(Type.String(), { description: '単語の表層形' }),
        pronunciation: Type.Array(Type.String(), { description: '単語の発音（カタカナ）' }),
        accent_type: Type.Array(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          {
            description:
              '東京式アクセントにおけるアクセント型<br>音高が下がる直前のモーラのインデックスを 1-indexed で指定します。0 は平板型を意味します。<br>例として、`surface: ["新田", "真剣佑"], pronunciation: ["あらた", "まっけんゆう"]` のとき、`accent_type: [1, 3]` (新田 → 頭高型, 真剣佑 → 中高型) のように指定します。',
          },
        ),
        word_type: Type.Optional(Type.Intersect([WordTypesSchema], { default: 'PROPER_NOUN' })),
        priority: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 10,
              () => 'must be <= 10',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user_dict_word/:word_uuid',
    tbValidator(
      'param',
      Type.Object({ word_uuid: Type.String({ description: '削除する単語の UUID' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
