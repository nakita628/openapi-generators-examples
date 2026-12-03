import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PermissionsModelSchema, RoleModelGetSchema, RoleModelPostSchema } from '../components'

const t = initTRPC.create()

export const rolesRouter = t.router({
  getRoles: t.procedure.output(type(RoleModelGetSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRoles: t.procedure
    .input(RoleModelPostSchema)
    .output(RoleModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRolesRoleId: t.procedure
    .input(type({ role_id: 'string' }))
    .output(RoleModelGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRolesRoleId: t.procedure.input(type({ role_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRolesRoleId: t.procedure
    .input(type({ role_id: 'string', 'name?': 'string', 'permissions?': PermissionsModelSchema }))
    .output(RoleModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
