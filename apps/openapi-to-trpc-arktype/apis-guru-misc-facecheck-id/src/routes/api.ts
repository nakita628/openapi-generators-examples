import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BrowserJsonResponseSchema, InfoResponseSchema, SearchDataSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiDeletePic: t.procedure
    .input(type({ 'id_search?': 'string', 'id_pic?': 'string' }))
    .output(BrowserJsonResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInfo: t.procedure.output(InfoResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiSearch: t.procedure
    .input(SearchDataSchema)
    .output(BrowserJsonResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadPic: t.procedure.output(BrowserJsonResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
