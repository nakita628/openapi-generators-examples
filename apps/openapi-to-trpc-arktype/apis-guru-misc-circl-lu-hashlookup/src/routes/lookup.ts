import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const lookupRouter = t.router({
  getLookupMd5Md5: t.procedure.input(type({ md5: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLookupSha1Sha1: t.procedure.input(type({ sha1: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLookupSha256Sha256: t.procedure.input(type({ sha256: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
