import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UploadMediaResponseSchema } from '../components'

const t = initTRPC.create()

export const mediaRouter = t.router({
  postMedia: t.procedure.output(UploadMediaResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMediaMediaId: t.procedure.input(type({ MediaId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMediaMediaId: t.procedure.input(type({ MediaId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
