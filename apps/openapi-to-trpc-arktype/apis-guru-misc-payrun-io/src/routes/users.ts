import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LinkCollectionSchema, LinkSchema } from '../components'

const t = initTRPC.create()

export const UsersRouter = t.router({
  getUsers: t.procedure.output(LinkCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsers: t.procedure.output(LinkSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersTagTagId: t.procedure
    .input(type({ TagId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTags: t.procedure.output(LinkCollectionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
