import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SuccessResponseSchema, TagRemoveRequestSchema, TagResponseSchema } from '../components'

const t = initTRPC.create()

export const tagRouter = t.router({
  getTag: t.procedure
    .input(type({ tag: 'string' }))
    .output(TagResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagRemove: t.procedure
    .input(TagRemoveRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
