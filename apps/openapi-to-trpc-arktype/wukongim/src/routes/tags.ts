import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagResponseSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure.output(type(TagResponseSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
