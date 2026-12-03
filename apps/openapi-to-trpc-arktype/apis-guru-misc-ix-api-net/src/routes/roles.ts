import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RoleSchema } from '../components'

const t = initTRPC.create()

export const rolesRouter = t.router({
  getRoles: t.procedure
    .input(type({ 'id?': 'string[]', 'name?': 'string', 'contact?': 'string' }))
    .output(type(RoleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRolesId: t.procedure
    .input(type({ id: 'string[]', 'name?': 'string' }))
    .output(RoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
