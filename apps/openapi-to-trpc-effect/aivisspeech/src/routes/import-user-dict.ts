import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UserDictWordForCompatSchema, UserDictWordSchema } from '../components'

const t = initTRPC.create()

export const importUserDictRouter = t.router({
  postImportUserDict: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          override: Schema.Boolean.annotate({
            description: '重複したエントリがあった場合、上書きするかどうか',
          }),
          body: Schema.Record(
            Schema.String,
            Schema.Union([UserDictWordSchema, UserDictWordForCompatSchema]),
          ).annotate({ description: 'インポートするユーザー辞書のデータ' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
