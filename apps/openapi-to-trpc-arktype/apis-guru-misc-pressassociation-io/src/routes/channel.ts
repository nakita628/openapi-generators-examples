import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const channelRouter = t.router({
  getChannel: t.procedure
    .input(
      type({
        'platformId?': 'string',
        'regionId?': 'string',
        'aliases?': 'boolean',
        'date?': type('string').and(/date/),
        'scheduleStart?': type('string').and(/date-time/),
        'scheduleEnd?': type('string').and(/date-time/),
        'scheduleUpdatedSince?': type('string').and(/date-time/),
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelChannelId: t.procedure
    .input(type({ channelId: 'string', 'aliases?': 'boolean' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
