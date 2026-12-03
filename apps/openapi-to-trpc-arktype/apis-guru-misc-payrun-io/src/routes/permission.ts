import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LinkCollectionSchema, PermissionSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const PermissionRouter = t.router({
  getPermissionPermissionId: t.procedure
    .input(type({ PermissionId: 'string' }))
    .output(PermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPermissionPermissionId: t.procedure
    .input(type({ PermissionId: 'string' }))
    .output(PermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePermissionPermissionId: t.procedure.input(type({ PermissionId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPermissionPermissionId: t.procedure
    .input(type({ PermissionId: 'string' }))
    .output(PermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPermissionPermissionIdTagTagId: t.procedure
    .input(type({ PermissionId: 'string', TagId: 'string' }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPermissionPermissionIdTagTagId: t.procedure
    .input(type({ PermissionId: 'string', TagId: 'string' }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePermissionPermissionIdTagTagId: t.procedure
    .input(type({ PermissionId: 'string', TagId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPermissionPermissionIdTags: t.procedure
    .input(type({ PermissionId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
