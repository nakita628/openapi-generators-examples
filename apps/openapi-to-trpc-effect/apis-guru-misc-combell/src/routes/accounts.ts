import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AccountDetailSchema,
  AccountSchema,
  AssetTypeSchema,
  CreateAccountSchema,
} from '../components'

const t = initTRPC.create()

export const accountsRouter = t.router({
  getAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skip: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The number of items to skip in the resultset.',
            }),
          ),
          take: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'The number of items to return in the resultset. The returned count can be equal or less than this number.',
            }),
          ),
          asset_type: Schema.optionalKey(AssetTypeSchema),
          identifier: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Return only accounts, matching the specified identifier.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AccountSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccounts: t.procedure.input(Schema.toStandardSchemaV1(CreateAccountSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountsAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt32()).annotate({
            description: 'The id of the account.',
          }),
          accountId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
