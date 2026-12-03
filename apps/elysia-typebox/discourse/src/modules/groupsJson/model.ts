import { t, type UnwrapSchema } from 'elysia'

export const GroupsJsonModel = {
  listGroupsResponse200: t.Object(
    {
      groups: t.Array(
        t.Object(
          {
            id: t.Integer({ maximum: 9007199254740991 }),
            automatic: t.Boolean(),
            name: t.String(),
            display_name: t.String(),
            user_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            mentionable_level: t.Integer({ maximum: 9007199254740991 }),
            messageable_level: t.Integer({ maximum: 9007199254740991 }),
            visibility_level: t.Integer({ maximum: 9007199254740991 }),
            primary_group: t.Boolean(),
            title: t.Union([t.String(), t.Null()]),
            grant_trust_level: t.Union([t.String(), t.Null()]),
            incoming_email: t.Union([t.String(), t.Null()]),
            has_messages: t.Boolean(),
            flair_url: t.Union([t.String(), t.Null()]),
            flair_bg_color: t.Union([t.String(), t.Null()]),
            flair_color: t.Union([t.String(), t.Null()]),
            bio_raw: t.Union([t.String(), t.Null()]),
            bio_cooked: t.Union([t.String(), t.Null()]),
            bio_excerpt: t.Union([t.String(), t.Null()]),
            public_admission: t.Boolean(),
            public_exit: t.Boolean(),
            allow_membership_requests: t.Boolean(),
            full_name: t.Union([t.String(), t.Null()]),
            default_notification_level: t.Integer({ maximum: 9007199254740991 }),
            membership_request_template: t.Union([t.String(), t.Null()]),
            is_group_user: t.Optional(t.Boolean()),
            is_group_owner: t.Optional(t.Boolean()),
            members_visibility_level: t.Integer({ maximum: 9007199254740991 }),
            can_see_members: t.Boolean(),
            can_admin_group: t.Boolean(),
            can_edit_group: t.Optional(t.Boolean()),
            publish_read_state: t.Boolean(),
          },
          { additionalProperties: false },
        ),
      ),
      extras: t.Object({ type_filters: t.Array(t.Unknown()) }, { additionalProperties: false }),
      total_rows_groups: t.Integer({ maximum: 9007199254740991 }),
      load_more_groups: t.String(),
    },
    { additionalProperties: false },
  ),
} as const

export type GroupsJsonModel = {
  [k in keyof typeof GroupsJsonModel]: UnwrapSchema<(typeof GroupsJsonModel)[k]>
}
