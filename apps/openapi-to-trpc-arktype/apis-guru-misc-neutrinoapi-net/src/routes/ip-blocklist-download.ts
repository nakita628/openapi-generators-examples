import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ipBlocklistDownloadRouter = t.router({
  getIpBlocklistDownload: t.procedure
    .input(
      type({
        'format?': 'string',
        'include-vpn?': 'boolean',
        'cidr?': 'boolean',
        'ip6?': 'boolean',
      }),
    )
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
