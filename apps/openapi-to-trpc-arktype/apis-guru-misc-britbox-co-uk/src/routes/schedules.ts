import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ItemScheduleListSchema } from '../components'

const t = initTRPC.create()

export const schedulesRouter = t.router({
  getSchedules: t.procedure
    .input(
      type({
        channels: 'string[]',
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        hour: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 23',
        duration:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -24 & number.integer <= 24',
        'intersect?': 'boolean',
        'device?': 'string',
        'sub?': 'string',
        'segments?': 'string[]',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(type(ItemScheduleListSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
