import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LinkCollectionSchema, LinkSchema } from '../components'

const t = initTRPC.create()

export const PermissionsRouter = t.router({
  getPermissions: t.procedure.output(LinkCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPermissions: t.procedure.output(LinkSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPermissionsTagTagId: t.procedure
    .input(type({ TagId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPermissionsTags: t.procedure.output(LinkCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
