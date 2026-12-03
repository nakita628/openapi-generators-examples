import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LinkCollectionSchema, TagSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const UserRouter = t.router({
  getUserUserId: t.procedure
    .input(type({ UserId: 'string' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserId: t.procedure
    .input(type({ UserId: 'string' }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserId: t.procedure.input(type({ UserId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUserUserId: t.procedure
    .input(type({ UserId: 'string' }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdPermissions: t.procedure
    .input(type({ UserId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdTagTagId: t.procedure
    .input(type({ UserId: 'string', TagId: 'string' }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserUserIdTagTagId: t.procedure
    .input(type({ UserId: 'string', TagId: 'string' }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserIdTagTagId: t.procedure
    .input(type({ UserId: 'string', TagId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdTags: t.procedure
    .input(type({ UserId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
