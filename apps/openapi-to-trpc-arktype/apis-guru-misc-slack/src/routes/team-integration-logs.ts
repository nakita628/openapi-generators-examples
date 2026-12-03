import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DefsAppIdSchema,
  DefsChannelSchema,
  DefsOkTrueSchema,
  DefsUserIdSchema,
  ObjsPagingSchema,
} from '../components'

const t = initTRPC.create()

export const teamIntegrationLogsRouter = t.router({
  getTeamIntegrationLogs: t.procedure
    .input(
      type({
        token: 'string',
        'app_id?': 'string',
        'change_type?': 'string',
        'count?': 'string',
        'page?': 'string',
        'service_id?': 'string',
        'user?': 'string',
      }),
    )
    .output(
      type({
        logs: type(
          type(
            type({
              'admin_app_id?': DefsAppIdSchema,
              app_id: DefsAppIdSchema,
              app_type: 'string',
              change_type: 'string',
              'channel?': DefsChannelSchema,
              date: 'string',
              scope: 'string',
              'service_id?': 'string',
              'service_type?': 'string',
              user_id: DefsUserIdSchema,
              user_name: 'string',
              '+': 'reject',
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ok: DefsOkTrueSchema,
        paging: ObjsPagingSchema,
        '+': 'reject',
      }).describe('Schema for successful response from team.integrationLogs method'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
