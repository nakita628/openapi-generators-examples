import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListSubscribedAddressesSchema } from '../components'

const t = initTRPC.create()

export const listSubscribedAddressesRouter = t.router({
  postListSubscribedAddresses: t.procedure
    .output(Schema.toStandardSchemaV1(ListSubscribedAddressesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
