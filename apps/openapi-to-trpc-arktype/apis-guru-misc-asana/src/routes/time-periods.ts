import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TimePeriodCompactSchema, TimePeriodResponseSchema } from '../components'

const t = initTRPC.create()

export const timePeriodsRouter = t.router({
  getTimePeriods: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
        'start_on?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_on?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        workspace: 'string',
      }),
    )
    .output(type({ 'data?': type(TimePeriodCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimePeriodsTimePeriodGid: t.procedure
    .input(type({ time_period_gid: 'string', 'opt_pretty?': 'boolean', 'opt_fields?': 'string[]' }))
    .output(type({ 'data?': TimePeriodResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
