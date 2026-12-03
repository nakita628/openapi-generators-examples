import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PermissionTypeSchema } from '../components'

const t = initTRPC.create()

export const permissionTypesRouter = t.router({
  getPermissionTypes: t.procedure.output(type(PermissionTypeSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
