import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const dbaasSettingsThanosRouter = t.router({
  getDbaasSettingsThanos: t.procedure
    .output(
      type({
        'settings?': type({
          'thanos?': type({
            'properties?': type({}),
            'additionalProperties?': 'boolean',
            'type?': 'string',
            'title?': 'string',
          }).describe('Thanos configuration values'),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
