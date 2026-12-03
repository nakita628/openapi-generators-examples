import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApiLogSchema, ApiLogsPaginatedSchema } from '../components'

const t = initTRPC.create()

export const apiLogsRouter = t.router({
  getApiLogs: t.procedure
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
        'http_methods[]?': type("'post' | 'put' | 'patch' | 'delete'").array(),
        'http_statuses[]?': type(
          "'succeeded' | 'failed' | number.integer >= 100 & number.integer <= 599",
        ).array(),
        'api_version?': 'string',
        'request_paths[]?': 'string[]',
        'clients[]?': 'string[]',
      }),
    )
    .output(ApiLogsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogsRequestId: t.procedure
    .input(type({ request_id: 'string' }))
    .output(ApiLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
