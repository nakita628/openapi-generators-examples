import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InstanceTypeSchema } from '../components'

const t = initTRPC.create()

export const instanceTypeRouter = t.router({
  getInstanceTypeId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(InstanceTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceType: t.procedure
    .output(type({ 'instance-types?': type(InstanceTypeSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
