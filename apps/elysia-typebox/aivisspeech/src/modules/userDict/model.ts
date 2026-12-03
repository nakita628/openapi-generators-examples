import { t, type UnwrapSchema } from 'elysia'
import { UserDictWordSchema, UserDictWordForCompatSchema } from '../../components/schemas'

export const UserDictModel = {
  get_user_dict_wordsQuery: t.Object({
    enable_compound_accent: t.Optional(
      t.Boolean({
        title: 'Enable Compound Accent',
        description:
          '複数のアクセント句を持つ単語の扱いを指定する<br>false の場合は API 互換性のため、最初のアクセント句の情報のみを返します。<br>未指定時は `false` が設定されます。',
        default: false,
      }),
    ),
  }),
  get_user_dict_wordsResponse200: t.Record(
    t.String(),
    t.Union([UserDictWordSchema, UserDictWordForCompatSchema]),
    { title: 'Response Get User Dict Words User Dict Get' },
  ),
} as const

export type UserDictModel = {
  [k in keyof typeof UserDictModel]: UnwrapSchema<(typeof UserDictModel)[k]>
}
