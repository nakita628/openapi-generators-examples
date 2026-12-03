import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  SecureSendCreateBodySchema,
  SecureSendCreatedSchema,
  SecureSendLinkSchema,
  SecureSendPolicySchema,
  SecureSendRevokedSchema,
} from '../components'

const t = initTRPC.create()

export const secureSendRouter = t.router({
  getSecureSendPolicy: t.procedure.output(SecureSendPolicySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSecureSendCreate: t.procedure
    .input(SecureSendCreateBodySchema)
    .output(SecureSendCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecureSendList: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(type(SecureSendLinkSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecureSendRevoke: t.procedure
    .input(type({ id: 'number.integer >= 1 & number.integer <= 2147483647' }))
    .output(SecureSendRevokedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
