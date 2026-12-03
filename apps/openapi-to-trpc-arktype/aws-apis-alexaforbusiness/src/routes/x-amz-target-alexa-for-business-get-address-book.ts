import { initTRPC, TRPCError } from '@trpc/server'
import { GetAddressBookRequestSchema, GetAddressBookResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessGetAddressBookRouter = t.router({
  postXAmzTargetAlexaForBusinessGetAddressBook: t.procedure
    .input(GetAddressBookRequestSchema)
    .output(GetAddressBookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
