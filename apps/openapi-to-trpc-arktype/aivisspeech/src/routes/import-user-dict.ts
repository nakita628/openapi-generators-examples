import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UserDictWordForCompatSchema, UserDictWordSchema } from '../components'

const t = initTRPC.create()

export const importUserDictRouter = t.router({
  postImportUserDict: t.procedure
    .input(
      type({
        override: type('boolean').describe('重複したエントリがあった場合、上書きするかどうか'),
        body: type({
          '[string]': type(UserDictWordSchema).or(UserDictWordForCompatSchema),
        }).describe('インポートするユーザー辞書のデータ'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
