import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PortainerTagSchema, TagsTagCreatePayloadSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure.output(type(PortainerTagSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTags: t.procedure
    .input(TagsTagCreatePayloadSchema)
    .output(PortainerTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
