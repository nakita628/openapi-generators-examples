import { t, type UnwrapSchema } from 'elysia'
import { UserDictWordSchema, UserDictWordForCompatSchema } from '../../components/schemas'

export const ImportUserDictModel = {
  import_user_dict_wordsQuery: t.Object({
    override: t.Boolean({
      title: 'Override',
      description: '重複したエントリがあった場合、上書きするかどうか',
    }),
  }),
  import_user_dict_wordsBody: t.Record(
    t.String(),
    t.Union([UserDictWordSchema, UserDictWordForCompatSchema]),
    { title: 'Import Dict Data', description: 'インポートするユーザー辞書のデータ' },
  ),
} as const

export type ImportUserDictModel = {
  [k in keyof typeof ImportUserDictModel]: UnwrapSchema<(typeof ImportUserDictModel)[k]>
}
