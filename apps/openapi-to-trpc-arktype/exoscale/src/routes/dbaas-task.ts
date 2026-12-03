import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DbaasServiceNameSchema, DbaasTaskSchema } from '../components'

const t = initTRPC.create()

export const dbaasTaskRouter = t.router({
  getDbaasTaskServiceId: t.procedure
    .input(type({ service: DbaasServiceNameSchema, id: 'string.uuid' }))
    .output(DbaasTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
