import { t, type UnwrapSchema } from 'elysia'

export const UserActionsJsonModel = {
  listUserActionsQuery: t.Object({
    offset: t.Integer({ maximum: 9007199254740991 }),
    username: t.String(),
    filter: t.String(),
  }),
  listUserActionsResponse200: t.Object(
    {
      user_actions: t.Array(
        t.Object(
          {
            acting_avatar_template: t.String(),
            acting_name: t.Union([t.String(), t.Null()]),
            acting_user_id: t.Integer({ maximum: 9007199254740991 }),
            acting_username: t.String(),
            action_code: t.Union([t.String(), t.Null()]),
            action_type: t.Integer({ maximum: 9007199254740991 }),
            archived: t.Boolean(),
            avatar_template: t.String(),
            category_id: t.Integer({ maximum: 9007199254740991 }),
            closed: t.Boolean(),
            created_at: t.String(),
            deleted: t.Boolean(),
            excerpt: t.String(),
            hidden: t.Union([t.String(), t.Null()]),
            name: t.Union([t.String(), t.Null()]),
            post_id: t.Union([t.String(), t.Null()]),
            post_number: t.Integer({ maximum: 9007199254740991 }),
            post_type: t.Union([t.String(), t.Null()]),
            slug: t.String(),
            target_name: t.Union([t.String(), t.Null()]),
            target_user_id: t.Integer({ maximum: 9007199254740991 }),
            target_username: t.String(),
            title: t.String(),
            topic_id: t.Integer({ maximum: 9007199254740991 }),
            user_id: t.Integer({ maximum: 9007199254740991 }),
            username: t.String(),
          },
          { additionalProperties: false },
        ),
      ),
    },
    { additionalProperties: false },
  ),
} as const

export type UserActionsJsonModel = {
  [k in keyof typeof UserActionsJsonModel]: UnwrapSchema<(typeof UserActionsJsonModel)[k]>
}
