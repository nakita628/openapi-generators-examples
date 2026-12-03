import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeployKeySchema } from '../components'

const t = initTRPC.create()

export const deployKeysRouter = t.router({
  getDeployKeys: t.procedure.output(type(DeployKeySchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDeployKeys: t.procedure.output(DeployKeySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDeployKeysKeyId: t.procedure
    .input(type({ key_id: 'string' }))
    .output(DeployKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeployKeysKeyId: t.procedure.input(type({ key_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
