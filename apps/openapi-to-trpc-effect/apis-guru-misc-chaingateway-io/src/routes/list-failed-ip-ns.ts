import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListFailedIPNsSchema } from '../components'

const t = initTRPC.create()

export const listFailedIPNsRouter = t.router({
  postListFailedIPNs: t.procedure
    .output(Schema.toStandardSchemaV1(ListFailedIPNsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
