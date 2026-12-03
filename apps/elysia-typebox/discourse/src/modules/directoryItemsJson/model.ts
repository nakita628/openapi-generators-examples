import { t, type UnwrapSchema } from 'elysia'

export const DirectoryItemsJsonModel = {
  listUsersPublicQuery: t.Object({
    period: t.UnionEnum(['daily', 'weekly', 'monthly', 'quarterly', 'yearly', 'all'], {
      default: undefined,
    }),
    order: t.UnionEnum(
      [
        'likes_received',
        'likes_given',
        'topic_count',
        'post_count',
        'topics_entered',
        'posts_read',
        'days_visited',
      ],
      { default: undefined },
    ),
    asc: t.Optional(t.Literal('true')),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listUsersPublicResponse200: t.Object(
    {
      directory_items: t.Array(
        t.Object(
          {
            id: t.Integer({ maximum: 9007199254740991 }),
            likes_received: t.Integer({ maximum: 9007199254740991 }),
            likes_given: t.Integer({ maximum: 9007199254740991 }),
            topics_entered: t.Integer({ maximum: 9007199254740991 }),
            topic_count: t.Integer({ maximum: 9007199254740991 }),
            post_count: t.Integer({ maximum: 9007199254740991 }),
            posts_read: t.Integer({ maximum: 9007199254740991 }),
            days_visited: t.Integer({ maximum: 9007199254740991 }),
            user: t.Object(
              {
                id: t.Integer({ maximum: 9007199254740991 }),
                username: t.String(),
                name: t.Union([t.String(), t.Null()]),
                avatar_template: t.String(),
                title: t.Union([t.String(), t.Null()]),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false },
        ),
      ),
      meta: t.Object(
        {
          last_updated_at: t.Union([t.String(), t.Null()]),
          total_rows_directory_items: t.Integer({ maximum: 9007199254740991 }),
          load_more_directory_items: t.String(),
        },
        { additionalProperties: false },
      ),
    },
    { additionalProperties: false },
  ),
} as const

export type DirectoryItemsJsonModel = {
  [k in keyof typeof DirectoryItemsJsonModel]: UnwrapSchema<(typeof DirectoryItemsJsonModel)[k]>
}
