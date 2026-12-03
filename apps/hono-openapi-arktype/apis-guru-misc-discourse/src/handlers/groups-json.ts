import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const groupsJsonHandler = new Hono().get(
  '/groups.json',
  describeRoute({
    operationId: 'listGroups',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                extras: type({ type_filters: 'unknown[]', '+': 'reject' }),
                groups: type(
                  type({
                    allow_membership_requests: 'boolean',
                    automatic: 'boolean',
                    bio_cooked: 'string | null',
                    bio_excerpt: 'string | null',
                    bio_raw: 'string | null',
                    can_admin_group: 'boolean',
                    'can_edit_group?': 'boolean',
                    can_see_members: 'boolean',
                    default_notification_level: 'number.integer',
                    display_name: 'string',
                    flair_bg_color: 'string | null',
                    flair_color: 'string | null',
                    flair_url: 'string | null',
                    full_name: 'string | null',
                    grant_trust_level: 'string | null',
                    has_messages: 'boolean',
                    id: 'number.integer',
                    incoming_email: 'string | null',
                    'is_group_owner?': 'boolean',
                    'is_group_user?': 'boolean',
                    members_visibility_level: 'number.integer',
                    membership_request_template: 'string | null',
                    mentionable_level: 'number.integer',
                    messageable_level: 'number.integer',
                    name: 'string',
                    primary_group: 'boolean',
                    public_admission: 'boolean',
                    public_exit: 'boolean',
                    publish_read_state: 'boolean',
                    title: 'string | null',
                    user_count: 'number.integer',
                    visibility_level: 'number.integer',
                    '+': 'reject',
                  }),
                ).array(),
                load_more_groups: 'string',
                total_rows_groups: 'number.integer',
                '+': 'reject',
              }),
            ),
          },
        },
        description: 'response',
      },
    },
    summary: 'List groups',
    tags: ['Groups'],
  }),
  (c) => { throw new Error('Not implemented') },
)
