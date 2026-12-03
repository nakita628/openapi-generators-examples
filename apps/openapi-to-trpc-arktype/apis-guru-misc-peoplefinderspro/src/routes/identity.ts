import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const identityRouter = t.router({
  postIdentityVerifyId: t.procedure
    .input(
      type({
        'Address?': type({ 'addressLine1?': 'string', 'addressLine2?': 'string' }),
        'Age?': 'number',
        'Dob?': 'string',
        'Email?': 'string',
        'FirstName?': 'string',
        'LastName?': 'string',
        'MiddleName?': 'string',
        'PhoneNumber?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
