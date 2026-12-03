import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CollectionInfoSchema, ProviderCollectionSchema } from '../components'

const t = initTRPC.create()

export const providersRouter = t.router({
  getProviders: t.procedure
    .output(type(ProviderCollectionSchema).and(CollectionInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
