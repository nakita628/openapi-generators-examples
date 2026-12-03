import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const groupsJsonHandler = new Hono().get(
  '/groups.json',
  describeRoute({
    operationId: 'listGroups',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.strictObject({
                extras: v.strictObject({ type_filters: v.array(v.any()) }),
                groups: v.array(
                  v.strictObject({
                    allow_membership_requests: v.boolean(),
                    automatic: v.boolean(),
                    bio_cooked: v.nullable(v.string()),
                    bio_excerpt: v.nullable(v.string()),
                    bio_raw: v.nullable(v.string()),
                    can_admin_group: v.boolean(),
                    can_edit_group: v.optional(v.boolean()),
                    can_see_members: v.boolean(),
                    default_notification_level: v.pipe(v.number(), v.integer()),
                    display_name: v.string(),
                    flair_bg_color: v.nullable(v.string()),
                    flair_color: v.nullable(v.string()),
                    flair_url: v.nullable(v.string()),
                    full_name: v.nullable(v.string()),
                    grant_trust_level: v.nullable(v.string()),
                    has_messages: v.boolean(),
                    id: v.pipe(v.number(), v.integer()),
                    incoming_email: v.nullable(v.string()),
                    is_group_owner: v.optional(v.boolean()),
                    is_group_user: v.optional(v.boolean()),
                    members_visibility_level: v.pipe(v.number(), v.integer()),
                    membership_request_template: v.nullable(v.string()),
                    mentionable_level: v.pipe(v.number(), v.integer()),
                    messageable_level: v.pipe(v.number(), v.integer()),
                    name: v.string(),
                    primary_group: v.boolean(),
                    public_admission: v.boolean(),
                    public_exit: v.boolean(),
                    publish_read_state: v.boolean(),
                    title: v.nullable(v.string()),
                    user_count: v.pipe(v.number(), v.integer()),
                    visibility_level: v.pipe(v.number(), v.integer()),
                  }),
                ),
                load_more_groups: v.string(),
                total_rows_groups: v.pipe(v.number(), v.integer()),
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
