import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const groupsJsonHandler = new Hono().get(
  '/groups.json',
  describeRoute({
    operationId: 'listGroups',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.strictObject({
                extras: z.strictObject({ type_filters: z.array(z.any()) }),
                groups: z.array(
                  z.strictObject({
                    allow_membership_requests: z.boolean(),
                    automatic: z.boolean(),
                    bio_cooked: z.string().nullable(),
                    bio_excerpt: z.string().nullable(),
                    bio_raw: z.string().nullable(),
                    can_admin_group: z.boolean(),
                    can_edit_group: z.boolean().exactOptional(),
                    can_see_members: z.boolean(),
                    default_notification_level: z.int(),
                    display_name: z.string(),
                    flair_bg_color: z.string().nullable(),
                    flair_color: z.string().nullable(),
                    flair_url: z.string().nullable(),
                    full_name: z.string().nullable(),
                    grant_trust_level: z.string().nullable(),
                    has_messages: z.boolean(),
                    id: z.int(),
                    incoming_email: z.string().nullable(),
                    is_group_owner: z.boolean().exactOptional(),
                    is_group_user: z.boolean().exactOptional(),
                    members_visibility_level: z.int(),
                    membership_request_template: z.string().nullable(),
                    mentionable_level: z.int(),
                    messageable_level: z.int(),
                    name: z.string(),
                    primary_group: z.boolean(),
                    public_admission: z.boolean(),
                    public_exit: z.boolean(),
                    publish_read_state: z.boolean(),
                    title: z.string().nullable(),
                    user_count: z.int(),
                    visibility_level: z.int(),
                  }),
                ),
                load_more_groups: z.string(),
                total_rows_groups: z.int(),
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
