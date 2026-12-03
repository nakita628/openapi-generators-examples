import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteAddressBookRequestSchema, DeleteAddressBookResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDeleteAddressBookRouter = t.router({
  postXAmzTargetAlexaForBusinessDeleteAddressBook: t.procedure
    .input(DeleteAddressBookRequestSchema)
    .output(DeleteAddressBookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
