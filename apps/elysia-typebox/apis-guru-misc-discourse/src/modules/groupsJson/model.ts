import { t, type UnwrapSchema } from 'elysia'

export const GroupsJsonModel = {
  listGroupsResponse200: t.Object(
    {
      extras: t.Object({ type_filters: t.Array(t.Unknown()) }, { additionalProperties: false }),
      groups: t.Array(
        t.Object(
          {
            allow_membership_requests: t.Boolean(),
            automatic: t.Boolean(),
            bio_cooked: t.Union([t.String(), t.Null()]),
            bio_excerpt: t.Union([t.String(), t.Null()]),
            bio_raw: t.Union([t.String(), t.Null()]),
            can_admin_group: t.Boolean(),
            can_edit_group: t.Optional(t.Boolean()),
            can_see_members: t.Boolean(),
            default_notification_level: t.Integer({ maximum: 9007199254740991 }),
            display_name: t.String(),
            flair_bg_color: t.Union([t.String(), t.Null()]),
            flair_color: t.Union([t.String(), t.Null()]),
            flair_url: t.Union([t.String(), t.Null()]),
            full_name: t.Union([t.String(), t.Null()]),
            grant_trust_level: t.Union([t.String(), t.Null()]),
            has_messages: t.Boolean(),
            id: t.Integer({ maximum: 9007199254740991 }),
            incoming_email: t.Union([t.String(), t.Null()]),
            is_group_owner: t.Optional(t.Boolean()),
            is_group_user: t.Optional(t.Boolean()),
            members_visibility_level: t.Integer({ maximum: 9007199254740991 }),
            membership_request_template: t.Union([t.String(), t.Null()]),
            mentionable_level: t.Integer({ maximum: 9007199254740991 }),
            messageable_level: t.Integer({ maximum: 9007199254740991 }),
            name: t.String(),
            primary_group: t.Boolean(),
            public_admission: t.Boolean(),
            public_exit: t.Boolean(),
            publish_read_state: t.Boolean(),
            title: t.Union([t.String(), t.Null()]),
            user_count: t.Integer({ maximum: 9007199254740991 }),
            visibility_level: t.Integer({ maximum: 9007199254740991 }),
          },
          { additionalProperties: false },
        ),
      ),
      load_more_groups: t.String(),
      total_rows_groups: t.Integer({ maximum: 9007199254740991 }),
    },
    { additionalProperties: false },
  ),
} as const

export type GroupsJsonModel = {
  [k in keyof typeof GroupsJsonModel]: UnwrapSchema<(typeof GroupsJsonModel)[k]>
}
