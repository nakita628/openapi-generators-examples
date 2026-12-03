import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const groupsJsonRouter = t.router({
  getGroupsJson: t.procedure
    .output(
      type({
        groups: type(
          type({
            id: 'number.integer',
            automatic: 'boolean',
            name: 'string',
            display_name: 'string',
            'user_count?': 'number.integer',
            mentionable_level: 'number.integer',
            messageable_level: 'number.integer',
            visibility_level: 'number.integer',
            primary_group: 'boolean',
            title: 'string | null',
            grant_trust_level: 'string | null',
            incoming_email: 'string | null',
            has_messages: 'boolean',
            flair_url: 'string | null',
            flair_bg_color: 'string | null',
            flair_color: 'string | null',
            bio_raw: 'string | null',
            bio_cooked: 'string | null',
            bio_excerpt: 'string | null',
            public_admission: 'boolean',
            public_exit: 'boolean',
            allow_membership_requests: 'boolean',
            full_name: 'string | null',
            default_notification_level: 'number.integer',
            membership_request_template: 'string | null',
            'is_group_user?': 'boolean',
            'is_group_owner?': 'boolean',
            members_visibility_level: 'number.integer',
            can_see_members: 'boolean',
            can_admin_group: 'boolean',
            'can_edit_group?': 'boolean',
            publish_read_state: 'boolean',
            '+': 'reject',
          }),
        ).array(),
        extras: type({ type_filters: 'unknown[]', '+': 'reject' }),
        total_rows_groups: 'number.integer',
        load_more_groups: 'string',
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
