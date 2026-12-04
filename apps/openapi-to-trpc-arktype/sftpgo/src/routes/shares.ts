import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApiResponseSchema, DirEntrySchema } from '../components'

const t = initTRPC.create()

export const sharesRouter = t.router({
  getSharesId: t.procedure.input(type({ id: 'string', 'compress?': 'boolean' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSharesId: t.procedure
    .input(type({ id: 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharesIdFiles: t.procedure.input(type({ id: 'string', path: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSharesIdDirs: t.procedure
    .input(type({ id: 'string', 'path?': 'string' }))
    .output(type(DirEntrySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSharesIdFileName: t.procedure
    .input(type({ id: 'string', fileName: 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
