import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AddIpamOperatingRegionSchema, RemoveIpamOperatingRegionSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyIpamRouter = t.router({
  getActionModifyIpam: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        IpamId: 'string',
        'Description?': 'string',
        'AddOperatingRegion?': type(type(AddIpamOperatingRegionSchema).array()).and(
          type('0 <= unknown[] <= 50'),
        ),
        'RemoveOperatingRegion?': type(type(RemoveIpamOperatingRegionSchema).array()).and(
          type('0 <= unknown[] <= 50'),
        ),
        Action: "'ModifyIpam'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyIpam: t.procedure
    .input(type({ Action: "'ModifyIpam'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
