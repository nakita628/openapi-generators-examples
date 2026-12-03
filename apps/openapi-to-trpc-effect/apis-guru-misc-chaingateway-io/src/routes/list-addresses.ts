import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListAddressesSchema } from '../components'

const t = initTRPC.create()

export const listAddressesRouter = t.router({
  postListAddresses: t.procedure
    .output(Schema.toStandardSchemaV1(ListAddressesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
