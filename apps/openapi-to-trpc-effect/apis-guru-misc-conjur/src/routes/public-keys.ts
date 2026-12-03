import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccountNameSchema, KindSchema, ResourceIDSchema } from '../components'

const t = initTRPC.create()

export const publicKeysRouter = t.router({
  getPublicKeysAccountKindIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: AccountNameSchema,
          kind: KindSchema,
          identifier: ResourceIDSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
