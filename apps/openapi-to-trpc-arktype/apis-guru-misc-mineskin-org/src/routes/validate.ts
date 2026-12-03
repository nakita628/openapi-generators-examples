import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UserValidationSchema } from '../components'

const t = initTRPC.create()

export const validateRouter = t.router({
  getValidateNameName: t.procedure
    .input(type({ name: 'string' }))
    .output(UserValidationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getValidateUuidUuid: t.procedure
    .input(type({ uuid: 'string' }))
    .output(UserValidationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
