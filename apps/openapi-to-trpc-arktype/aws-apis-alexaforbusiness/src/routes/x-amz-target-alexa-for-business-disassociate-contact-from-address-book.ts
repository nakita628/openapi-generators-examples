import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateContactFromAddressBookRequestSchema,
  DisassociateContactFromAddressBookResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDisassociateContactFromAddressBookRouter = t.router({
  postXAmzTargetAlexaForBusinessDisassociateContactFromAddressBook: t.procedure
    .input(DisassociateContactFromAddressBookRequestSchema)
    .output(DisassociateContactFromAddressBookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
