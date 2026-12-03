import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GrantAccountSchema } from '../components'

const t = initTRPC.create()

export const grantAccountsRouter = t.router({
  getGrantAccountsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GrantAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
