import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PortainerRoleSchema } from '../components'

const t = initTRPC.create()

export const rolesRouter = t.router({
  getRoles: t.procedure.output(type(PortainerRoleSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
