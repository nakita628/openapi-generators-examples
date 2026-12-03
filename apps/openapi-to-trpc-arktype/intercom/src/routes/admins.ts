import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActivityLogEventTypeListSchema,
  ActivityLogListSchema,
  AdminListSchema,
  AdminSchema,
} from '../components'

const t = initTRPC.create()

export const adminsRouter = t.router({
  putAdminsAdminIdAway: t.procedure
    .input(
      type({
        admin_id: 'number.integer',
        away_mode_enabled: type('boolean').describe(
          'Set to `true` to change the status of the admin to away, or `false` to set them back to active.',
        ),
        away_mode_reassign: type('boolean').describe(
          'Set to "true" to assign any new conversation replies to your default inbox.',
        ),
        'away_status_reason_id?': type('number.integer').describe(
          "The unique identifier of the away status reason. Only allowed when `away_mode_enabled` is `true`, and the reason can't be archived, unless it is already the admin's current reason. Required if your workspace makes away status reasons mandatory.",
        ),
      }),
    )
    .output(AdminSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminsActivityLogs: t.procedure
    .input(
      type({
        'created_at_after?': 'string',
        'created_at_before?': 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(ActivityLogListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminsActivityLogsSearch: t.procedure
    .input(
      type({
        'created_at_after?': type('number.integer').describe(
          'The start date that you request data for. It must be formatted as a UNIX timestamp. If you leave it out, it defaults to 30 days before the request.',
        ),
        'created_at_before?': type('number.integer').describe(
          'The end date that you request data for. It must be formatted as a UNIX timestamp. If you leave it out, it defaults to the time of the request.',
        ),
        'event_types?': type('string[]').describe(
          'An optional list of event types to filter activity logs by. Use the list all activity log event types endpoint to retrieve available values.',
        ),
        'page?': type('number.integer').describe('The page number of results to return.'),
        'per_page?': type('number.integer >= 1 & number.integer <= 250').describe(
          'The number of results per page. Must be between 1 and 250.',
        ),
      }),
    )
    .output(ActivityLogListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminsActivityLogEventTypes: t.procedure.output(ActivityLogEventTypeListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdmins: t.procedure
    .input(type({ 'display_avatar?': 'boolean' }))
    .output(AdminListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminsAdminId: t.procedure
    .input(type({ admin_id: 'number.integer' }))
    .output(AdminSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminsRemove: t.procedure
    .input(
      type({
        admin_id: 'number.integer',
        reassign_messages_admin_id: 'number.integer',
        reassign_owner_admin_id: 'number.integer',
        reassign_articles_author_id: 'number.integer',
        reassign_conversations_admin_id: 'number.integer',
        'reassign_replies_teams?': type(
          type({ 'team_id?': 'number.integer', 'assignee_id?': 'number.integer' }),
        ).array(),
      }),
    )
    .output(
      type({
        'id?': type('string').describe('The unique identifier of the removed admin.'),
        'object?': "'admin'",
        'removed?': type("'true'").describe(
          'Whether the admin was removed. Returned as the string `"true"`.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
