import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const binListDownloadRouter = t.router({
  getBinListDownload: t.procedure
    .input(type({ 'include-iso3?': 'boolean', 'include-8digit?': 'boolean' }))
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
