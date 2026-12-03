import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const campagneRouter = t.router({
  getCampagne: t.procedure
    .input(
      type({ keyid: 'string', rapportCampagne: "'1'", date_deb: 'string', date_fin: 'string' }),
    )
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
