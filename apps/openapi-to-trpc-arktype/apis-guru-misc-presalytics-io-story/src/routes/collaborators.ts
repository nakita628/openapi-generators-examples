import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CollaboratorBulkUpdateRequestSchema, PermissionTypeSchema } from '../components'

const t = initTRPC.create()

export const collaboratorsRouter = t.router({
  postCollaborators: t.procedure
    .input(CollaboratorBulkUpdateRequestSchema)
    .output(type(PermissionTypeSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
