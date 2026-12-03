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
            excerpt: t.String(),
            action_type: t.Integer({ maximum: 9007199254740991 }),
            created_at: t.String(),
            avatar_template: t.String(),
            acting_avatar_template: t.String(),
            slug: t.String(),
            topic_id: t.Integer({ maximum: 9007199254740991 }),
            target_user_id: t.Integer({ maximum: 9007199254740991 }),
            target_name: t.Union([t.String(), t.Null()]),
            target_username: t.String(),
            post_number: t.Integer({ maximum: 9007199254740991 }),
            post_id: t.Union([t.String(), t.Null()]),
            username: t.String(),
            name: t.Union([t.String(), t.Null()]),
            user_id: t.Integer({ maximum: 9007199254740991 }),
            acting_username: t.String(),
            acting_name: t.Union([t.String(), t.Null()]),
            acting_user_id: t.Integer({ maximum: 9007199254740991 }),
            title: t.String(),
            deleted: t.Boolean(),
            hidden: t.Union([t.String(), t.Null()]),
            post_type: t.Union([t.String(), t.Null()]),
            action_code: t.Union([t.String(), t.Null()]),
            category_id: t.Integer({ maximum: 9007199254740991 }),
            closed: t.Boolean(),
            archived: t.Boolean(),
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
