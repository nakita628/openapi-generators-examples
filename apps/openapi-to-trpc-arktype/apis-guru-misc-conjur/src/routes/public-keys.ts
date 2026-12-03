import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccountNameSchema, KindSchema, ResourceIDSchema } from '../components'

const t = initTRPC.create()

export const publicKeysRouter = t.router({
  getPublicKeysAccountKindIdentifier: t.procedure
    .input(type({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
