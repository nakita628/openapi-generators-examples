import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccountTypeSchema } from '../components'

const t = initTRPC.create()

export const accountTypesRouter = t.router({
  getAccountTypes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ expand: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accounttypes: Schema.Array(AccountTypeSchema),
          total: Schema.optionalKey(
            Schema.Number.annotate({ description: 'total number of results' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountTypesIdAccountType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id_account_type: Schema.Number.check(Schema.isInt()),
          expand: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
