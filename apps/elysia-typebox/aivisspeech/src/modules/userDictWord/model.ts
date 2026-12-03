import { t, type UnwrapSchema } from 'elysia'

export const UserDictWordModel = {
  add_user_dict_wordQuery: t.Object({
    surface: t.Array(t.String(), { title: 'Surface', description: '単語の表層形' }),
    pronunciation: t.Array(t.String(), {
      title: 'Pronunciation',
      description: '単語の発音（カタカナ）',
    }),
    accent_type: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      title: 'Accent Type',
      description:
        '東京式アクセントにおけるアクセント型<br>音高が下がる直前のモーラのインデックスを 1-indexed で指定します。0 は平板型を意味します。<br>例として、`surface: ["新田", "真剣佑"], pronunciation: ["あらた", "まっけんゆう"]` のとき、`accent_type: [1, 3]` (新田 → 頭高型, 真剣佑 → 中高型) のように指定します。',
    }),
    word_type: t.Optional(
      t.UnionEnum(
        [
          'PROPER_NOUN',
          'LOCATION_NAME',
          'ORGANIZATION_NAME',
          'PERSON_NAME',
          'PERSON_FAMILY_NAME',
          'PERSON_GIVEN_NAME',
          'COMMON_NOUN',
          'VERB',
          'ADJECTIVE',
          'SUFFIX',
        ],
        {
          title: 'WordTypes',
          description:
            '単語の品詞<br>固有名詞 / 地名 / 組織・施設名 / 人名 / 人名 (姓) / 人名 (名) / 普通名詞 / 動詞 / 形容詞 / 語尾 のいずれかを指定します。<br>未指定時は `固有名詞` が設定されます。',
          default: 'PROPER_NOUN',
        },
      ),
    ),
    priority: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 10,
        title: 'Priority',
        description:
          '単語の優先度 (1~9 の範囲を推奨)<br>数値が大きいほど、辞書適用時に優先して利用されます。<br>未指定時は `5` が設定されます。',
        default: 5,
      }),
    ),
  }),
  add_user_dict_wordResponse200: t.String({
    title: 'Response Add User Dict Word User Dict Word Post',
  }),
  update_user_dict_wordParams: t.Object({
    word_uuid: t.String({ title: 'Word Uuid', description: '更新する単語の UUID' }),
  }),
  update_user_dict_wordQuery: t.Object({
    surface: t.Array(t.String(), { title: 'Surface', description: '単語の表層形' }),
    pronunciation: t.Array(t.String(), {
      title: 'Pronunciation',
      description: '単語の発音（カタカナ）',
    }),
    accent_type: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      title: 'Accent Type',
      description:
        '東京式アクセントにおけるアクセント型<br>音高が下がる直前のモーラのインデックスを 1-indexed で指定します。0 は平板型を意味します。<br>例として、`surface: ["新田", "真剣佑"], pronunciation: ["あらた", "まっけんゆう"]` のとき、`accent_type: [1, 3]` (新田 → 頭高型, 真剣佑 → 中高型) のように指定します。',
    }),
    word_type: t.Optional(
      t.UnionEnum(
        [
          'PROPER_NOUN',
          'LOCATION_NAME',
          'ORGANIZATION_NAME',
          'PERSON_NAME',
          'PERSON_FAMILY_NAME',
          'PERSON_GIVEN_NAME',
          'COMMON_NOUN',
          'VERB',
          'ADJECTIVE',
          'SUFFIX',
        ],
        {
          title: 'WordTypes',
          description:
            '単語の品詞<br>固有名詞 / 地名 / 組織・施設名 / 人名 / 人名 (姓) / 人名 (名) / 普通名詞 / 動詞 / 形容詞 / 語尾 のいずれかを指定します。<br>未指定時は `固有名詞` が設定されます。',
          default: 'PROPER_NOUN',
        },
      ),
    ),
    priority: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 10,
        title: 'Priority',
        description:
          '単語の優先度 (1~9 の範囲を推奨)<br>数値が大きいほど、辞書適用時に優先して利用されます。<br>未指定時は `5` が設定されます。',
        default: 5,
      }),
    ),
  }),
  delete_user_dict_wordParams: t.Object({
    word_uuid: t.String({ title: 'Word Uuid', description: '削除する単語の UUID' }),
  }),
} as const

export type UserDictWordModel = {
  [k in keyof typeof UserDictWordModel]: UnwrapSchema<(typeof UserDictWordModel)[k]>
}
