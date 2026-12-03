import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ActivityLogSchema, ActivityLogsPaginatedSchema } from '../components'

const t = initTRPC.create()

export const activityLogsRouter = t.router({
  getActivityLogs: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'from_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'to_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'activity_types[]?': 'string[]',
        'activity_sources[]?': type("'api' | 'front' | 'system'").array(),
        'user_emails[]?': 'string[]',
        'external_customer_id?': 'string',
        'external_subscription_id?': 'string',
        'resource_ids[]?': 'string.uuid[]',
        'resource_types[]?': 'string[]',
      }),
    )
    .output(ActivityLogsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActivityLogsActivityId: t.procedure
    .input(type({ activity_id: 'string.uuid' }))
    .output(ActivityLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
