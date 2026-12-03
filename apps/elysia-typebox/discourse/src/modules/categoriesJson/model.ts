import { t, type UnwrapSchema } from 'elysia'

export const CategoriesJsonModel = {
  listCategoriesQuery: t.Object({
    include_subcategories: t.Optional(
      t
        .Transform(t.Union([t.Literal('true'), t.Literal(true)]))
        .Decode((v): true => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  listCategoriesResponse200: t.Object(
    {
      category_list: t.Object(
        {
          can_create_category: t.Boolean(),
          can_create_topic: t.Boolean(),
          categories: t.Array(
            t.Object(
              {
                id: t.Integer({ maximum: 9007199254740991 }),
                name: t.String(),
                color: t.String(),
                text_color: t.String(),
                style_type: t.String(),
                emoji: t.Union([t.String(), t.Null()]),
                icon: t.Union([t.String(), t.Null()]),
                slug: t.String(),
                topic_count: t.Integer({ maximum: 9007199254740991 }),
                post_count: t.Integer({ maximum: 9007199254740991 }),
                position: t.Integer({ maximum: 9007199254740991 }),
                description: t.Union([t.String(), t.Null()]),
                description_text: t.Union([t.String(), t.Null()]),
                description_excerpt: t.Union([t.String(), t.Null()]),
                topic_url: t.Union([t.String(), t.Null()]),
                read_restricted: t.Boolean(),
                permission: t.Integer({ maximum: 9007199254740991 }),
                notification_level: t.Integer({ maximum: 9007199254740991 }),
                can_edit: t.Boolean(),
                topic_template: t.Union([t.String(), t.Null()]),
                topic_title_placeholder: t.Union([t.String(), t.Null()]),
                has_children: t.Boolean(),
                subcategory_count: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
                sort_order: t.Union([t.String(), t.Null()]),
                sort_ascending: t.Union([t.String(), t.Null()]),
                show_subcategory_list: t.Boolean(),
                num_featured_topics: t.Integer({ maximum: 9007199254740991 }),
                default_view: t.Union([t.String(), t.Null()]),
                subcategory_list_style: t.String(),
                default_top_period: t.String(),
                default_list_filter: t.String(),
                minimum_required_tags: t.Integer({ maximum: 9007199254740991 }),
                navigate_to_first_post_after_read: t.Boolean(),
                topics_day: t.Integer({ maximum: 9007199254740991 }),
                topics_week: t.Integer({ maximum: 9007199254740991 }),
                topics_month: t.Integer({ maximum: 9007199254740991 }),
                topics_year: t.Integer({ maximum: 9007199254740991 }),
                topics_all_time: t.Integer({ maximum: 9007199254740991 }),
                is_uncategorized: t.Optional(t.Boolean()),
                subcategory_ids: t.Array(t.Unknown()),
                subcategory_list: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
                uploaded_logo: t.Union([t.String(), t.Null()]),
                uploaded_logo_dark: t.Union([t.String(), t.Null()]),
                uploaded_background: t.Union([t.String(), t.Null()]),
                uploaded_background_dark: t.Union([t.String(), t.Null()]),
              },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    },
    { additionalProperties: false },
  ),
  createCategoryBody: t.Object(
    {
      name: t.String(),
      color: t.Optional(t.String({ example: '49d9e9' })),
      text_color: t.Optional(t.String({ example: 'f0fcfd' })),
      style_type: t.Optional(t.String()),
      emoji: t.Optional(t.String()),
      icon: t.Optional(t.String()),
      parent_category_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      allow_badges: t.Optional(t.Boolean()),
      slug: t.Optional(t.String()),
      topic_featured_links_allowed: t.Optional(t.Boolean()),
      permissions: t.Optional(
        t.Object({
          everyone: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
          staff: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
      search_priority: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      form_template_ids: t.Optional(t.Array(t.Unknown())),
      category_localizations: t.Optional(
        t.Array(
          t.Object({
            id: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'The unique identifier for an existing localization.\nMust be included otherwise the record will be deleted.',
              }),
            ),
            locale: t.String({
              description:
                "The locale for the localization, e.g., 'en',\n'zh_CN'. Locale should be in the list of SiteSetting.content_localization_supported_locales.",
            }),
            name: t.String({ description: 'The name of the category in the specified locale.' }),
            description: t.Optional(
              t.String({
                description: 'The description excerpt of the category in the\nspecified locale.',
              }),
            ),
          }),
        ),
      ),
    },
    { additionalProperties: false },
  ),
  createCategoryResponse200: t.Object(
    {
      category: t.Object(
        {
          id: t.Integer({ maximum: 9007199254740991 }),
          name: t.String(),
          color: t.String(),
          text_color: t.String(),
          style_type: t.String(),
          emoji: t.Union([t.String(), t.Null()]),
          icon: t.Union([t.String(), t.Null()]),
          slug: t.String(),
          locale: t.Optional(t.Union([t.String(), t.Null()])),
          topic_count: t.Integer({ maximum: 9007199254740991 }),
          post_count: t.Integer({ maximum: 9007199254740991 }),
          position: t.Integer({ maximum: 9007199254740991 }),
          description: t.Union([t.String(), t.Null()]),
          description_text: t.Union([t.String(), t.Null()]),
          description_excerpt: t.Union([t.String(), t.Null()]),
          topic_url: t.Union([t.String(), t.Null()]),
          read_restricted: t.Boolean(),
          permission: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          notification_level: t.Integer({ maximum: 9007199254740991 }),
          can_edit: t.Boolean(),
          topic_template: t.Union([t.String(), t.Null()]),
          topic_title_placeholder: t.Union([t.String(), t.Null()]),
          form_template_ids: t.Optional(t.Array(t.Unknown())),
          has_children: t.Union([t.Boolean(), t.Null()]),
          subcategory_count: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
          sort_order: t.Union([t.String(), t.Null()]),
          sort_ascending: t.Union([t.String(), t.Null()]),
          show_subcategory_list: t.Boolean(),
          num_featured_topics: t.Integer({ maximum: 9007199254740991 }),
          default_view: t.Union([t.String(), t.Null()]),
          subcategory_list_style: t.String(),
          default_top_period: t.String(),
          default_list_filter: t.String(),
          minimum_required_tags: t.Integer({ maximum: 9007199254740991 }),
          navigate_to_first_post_after_read: t.Boolean(),
          custom_fields: t.Object({}, { additionalProperties: false }),
          allowed_tags: t.Optional(t.Array(t.Unknown())),
          allowed_tag_groups: t.Optional(t.Array(t.Unknown())),
          allow_global_tags: t.Optional(t.Boolean()),
          required_tag_groups: t.Array(
            t.Object(
              { name: t.String(), min_count: t.Integer({ maximum: 9007199254740991 }) },
              { additionalProperties: false },
            ),
          ),
          category_setting: t.Optional(
            t.Object(
              {
                auto_bump_cooldown_days: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                num_auto_bump_daily: t.Optional(
                  t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
                ),
                require_reply_approval: t.Optional(t.Union([t.Boolean(), t.Null()])),
                require_topic_approval: t.Optional(t.Union([t.Boolean(), t.Null()])),
                nested_replies_default: t.Optional(t.Union([t.Boolean(), t.Null()])),
                topic_posting_review_mode: t.Optional(t.String()),
                reply_posting_review_mode: t.Optional(t.String()),
              },
              { additionalProperties: false },
            ),
          ),
          category_localizations: t.Optional(t.Array(t.Unknown())),
          read_only_banner: t.Union([t.String(), t.Null()]),
          permission_groups: t.Optional(
            t.Array(
              t.Object(
                { id: t.Integer({ maximum: 9007199254740991 }), name: t.String() },
                { additionalProperties: false },
              ),
            ),
          ),
          available_groups: t.Array(t.Unknown()),
          auto_close_hours: t.Union([t.String(), t.Null()]),
          auto_close_based_on_last_post: t.Boolean(),
          allow_unlimited_owner_edits_on_first_post: t.Boolean(),
          default_slow_mode_seconds: t.Union([t.String(), t.Null()]),
          group_permissions: t.Array(
            t.Object(
              {
                permission_type: t.Integer({ maximum: 9007199254740991 }),
                group_name: t.String(),
                group_id: t.Integer({ maximum: 9007199254740991 }),
              },
              { additionalProperties: false },
            ),
          ),
          email_in: t.Union([t.String(), t.Null()]),
          email_in_allow_strangers: t.Boolean(),
          mailinglist_mirror: t.Boolean(),
          all_topics_wiki: t.Boolean(),
          can_delete: t.Boolean(),
          allow_badges: t.Boolean(),
          topic_featured_link_allowed: t.Boolean(),
          search_priority: t.Integer({ maximum: 9007199254740991 }),
          topic_posting_review_group_ids: t.Array(t.Integer({ maximum: 9007199254740991 })),
          reply_posting_review_group_ids: t.Array(t.Integer({ maximum: 9007199254740991 })),
          uploaded_logo: t.Union([t.String(), t.Null()]),
          uploaded_logo_dark: t.Union([t.String(), t.Null()]),
          uploaded_background: t.Union([t.String(), t.Null()]),
          uploaded_background_dark: t.Union([t.String(), t.Null()]),
          category_types: t.Optional(t.Object({})),
          category_type_settings: t.Optional(t.Object({})),
          available_category_types: t.Optional(
            t.Array(
              t.Object(
                {
                  id: t.String(),
                  name: t.String(),
                  title: t.String(),
                  description: t.String(),
                  icon: t.String(),
                  svg_icon: t.Union([t.String(), t.Null()]),
                  available: t.Boolean(),
                  visible: t.Boolean(),
                  configuration_schema: t.Object({}),
                },
                { additionalProperties: false },
              ),
            ),
          ),
        },
        { additionalProperties: false },
      ),
    },
    { additionalProperties: false },
  ),
} as const

export type CategoriesJsonModel = {
  [k in keyof typeof CategoriesJsonModel]: UnwrapSchema<(typeof CategoriesJsonModel)[k]>
}
