import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const groupsJsonHandler = new Hono().get(
  '/groups.json',
  describeRoute({
    summary: 'List groups',
    tags: ['Groups'],
    operationId: 'listGroups',
    responses: {
      '200': {
        description: 'response',
        content: {
          'application/json': {
            schema: resolver(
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
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
