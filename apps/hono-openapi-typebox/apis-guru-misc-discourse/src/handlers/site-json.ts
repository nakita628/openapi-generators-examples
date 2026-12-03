import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const siteJsonHandler = new Hono().get(
  '/site.json',
  describeRoute({
    description: 'Can be used to fetch all categories and subcategories',
    operationId: 'getSite',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    anonymous_top_menu_items: Type.Array(Type.Any()),
                    archetypes: Type.Array(
                      Type.Object(
                        { id: Type.String(), name: Type.String(), options: Type.Array(Type.Any()) },
                        { additionalProperties: false },
                      ),
                    ),
                    auth_providers: Type.Array(Type.Any()),
                    can_associate_groups: Type.Optional(Type.Boolean()),
                    can_create_tag: Type.Boolean(),
                    can_tag_pms: Type.Boolean(),
                    can_tag_topics: Type.Boolean(),
                    categories: Type.Array(
                      Type.Object(
                        {
                          allow_global_tags: Type.Boolean(),
                          allowed_tag_groups: Type.Array(Type.Any()),
                          allowed_tags: Type.Array(Type.Any()),
                          can_edit: Type.Boolean(),
                          color: Type.String(),
                          custom_fields: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                          default_list_filter: Type.String(),
                          default_top_period: Type.String(),
                          default_view: Type.Union([Type.String(), Type.Null()]),
                          description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          description_excerpt: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          description_text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          form_template_ids: Type.Optional(Type.Array(Type.Any())),
                          has_children: Type.Boolean(),
                          id: Type.Integer(),
                          minimum_required_tags: Type.Integer(),
                          name: Type.String(),
                          navigate_to_first_post_after_read: Type.Boolean(),
                          notification_level: Type.Integer(),
                          num_featured_topics: Type.Integer(),
                          parent_category_id: Type.Optional(Type.Integer()),
                          permission: Type.Integer(),
                          position: Type.Integer(),
                          post_count: Type.Integer(),
                          read_only_banner: Type.Union([Type.String(), Type.Null()]),
                          read_restricted: Type.Boolean(),
                          required_tag_groups: Type.Array(
                            Type.Object(
                              { min_count: Type.Integer(), name: Type.String() },
                              { additionalProperties: false },
                            ),
                          ),
                          show_subcategory_list: Type.Boolean(),
                          slug: Type.String(),
                          sort_ascending: Type.Union([Type.String(), Type.Null()]),
                          sort_order: Type.Union([Type.String(), Type.Null()]),
                          subcategory_list_style: Type.String(),
                          text_color: Type.String(),
                          topic_count: Type.Integer(),
                          topic_template: Type.Union([Type.String(), Type.Null()]),
                          topic_url: Type.String(),
                          uploaded_background: Type.Union([Type.String(), Type.Null()]),
                          uploaded_logo: Type.Union([Type.String(), Type.Null()]),
                          uploaded_logo_dark: Type.Union([Type.String(), Type.Null()]),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    censored_regexp: Type.Array(Type.Object({})),
                    custom_emoji_translation: Type.Object({}, { additionalProperties: false }),
                    default_archetype: Type.String(),
                    default_dark_color_scheme: Type.Union([Type.Object({}), Type.Null()]),
                    displayed_about_plugin_stat_groups: Type.Optional(Type.Array(Type.Any())),
                    filters: Type.Array(Type.Any()),
                    groups: Type.Array(
                      Type.Object(
                        {
                          flair_bg_color: Type.Union([Type.String(), Type.Null()]),
                          flair_color: Type.Union([Type.String(), Type.Null()]),
                          flair_url: Type.Union([Type.String(), Type.Null()]),
                          id: Type.Integer(),
                          name: Type.String(),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    hashtag_configurations: Type.Optional(Type.Object({})),
                    hashtag_icons: Type.Optional(Type.Array(Type.Any())),
                    markdown_additional_options: Type.Optional(Type.Object({})),
                    notification_types: Type.Object(
                      {
                        assigned: Type.Optional(Type.Integer()),
                        bookmark_reminder: Type.Integer(),
                        chat_group_mention: Type.Integer(),
                        chat_invitation: Type.Integer(),
                        chat_mention: Type.Integer(),
                        chat_message: Type.Integer(),
                        chat_quoted: Type.Optional(Type.Integer()),
                        circles_activity: Type.Optional(Type.Integer()),
                        code_review_commit_approved: Type.Integer(),
                        custom: Type.Integer(),
                        edited: Type.Integer(),
                        event_invitation: Type.Integer(),
                        event_reminder: Type.Integer(),
                        following: Type.Optional(Type.Integer()),
                        following_created_topic: Type.Optional(Type.Integer()),
                        following_replied: Type.Optional(Type.Integer()),
                        granted_badge: Type.Integer(),
                        group_mentioned: Type.Integer(),
                        group_message_summary: Type.Integer(),
                        invited_to_private_message: Type.Integer(),
                        invited_to_topic: Type.Integer(),
                        invitee_accepted: Type.Integer(),
                        liked: Type.Integer(),
                        liked_consolidated: Type.Integer(),
                        linked: Type.Integer(),
                        membership_request_accepted: Type.Integer(),
                        membership_request_consolidated: Type.Integer(),
                        mentioned: Type.Integer(),
                        moved_post: Type.Integer(),
                        new_features: Type.Optional(Type.Integer()),
                        post_approved: Type.Integer(),
                        posted: Type.Integer(),
                        private_message: Type.Integer(),
                        question_answer_user_commented: Type.Optional(Type.Integer()),
                        quoted: Type.Integer(),
                        reaction: Type.Integer(),
                        replied: Type.Integer(),
                        topic_reminder: Type.Integer(),
                        votes_released: Type.Integer(),
                        watching_category_or_tag: Type.Integer(),
                        watching_first_post: Type.Integer(),
                      },
                      { additionalProperties: false },
                    ),
                    periods: Type.Array(Type.Any()),
                    post_action_types: Type.Array(
                      Type.Object(
                        {
                          description: Type.String(),
                          id: Type.Union([Type.Integer(), Type.Null()]),
                          is_custom_flag: Type.Boolean(),
                          is_flag: Type.Boolean(),
                          name: Type.String(),
                          name_key: Type.Union([Type.String(), Type.Null()]),
                          short_description: Type.String(),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    post_types: Type.Object(
                      {
                        moderator_action: Type.Integer(),
                        regular: Type.Integer(),
                        small_action: Type.Integer(),
                        whisper: Type.Integer(),
                      },
                      { additionalProperties: false },
                    ),
                    show_welcome_topic_banner: Type.Optional(Type.Boolean()),
                    tags_filter_regexp: Type.String(),
                    top_menu_items: Type.Array(Type.Any()),
                    top_tags: Type.Array(Type.Any()),
                    topic_featured_link_allowed_category_ids: Type.Array(Type.Any()),
                    topic_flag_types: Type.Array(
                      Type.Object(
                        {
                          description: Type.String(),
                          id: Type.Union([Type.Integer(), Type.Null()]),
                          is_custom_flag: Type.Boolean(),
                          is_flag: Type.Boolean(),
                          name: Type.String(),
                          name_key: Type.Union([Type.String(), Type.Null()]),
                          short_description: Type.String(),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    trust_levels: Type.Object(
                      {
                        basic: Type.Integer(),
                        leader: Type.Integer(),
                        member: Type.Integer(),
                        newuser: Type.Integer(),
                        regular: Type.Integer(),
                      },
                      { additionalProperties: false },
                    ),
                    uncategorized_category_id: Type.Integer(),
                    user_color_schemes: Type.Array(
                      Type.Object(
                        { id: Type.Integer(), is_dark: Type.Boolean(), name: Type.String() },
                        { additionalProperties: false },
                      ),
                    ),
                    user_field_max_length: Type.Integer(),
                    user_fields: Type.Array(Type.Any()),
                    user_themes: Type.Array(
                      Type.Object(
                        {
                          color_scheme_id: Type.Union([Type.Integer(), Type.Null()]),
                          default: Type.Boolean(),
                          name: Type.String(),
                          theme_id: Type.Integer(),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    watched_words_link: Type.Union([Type.String(), Type.Null()]),
                    watched_words_replace: Type.Union([Type.String(), Type.Null()]),
                    whispers_allowed_groups_names: Type.Optional(Type.Array(Type.Any())),
                    wizard_required: Type.Optional(Type.Boolean()),
                  },
                  { additionalProperties: false },
                ),
              ),
            ),
          },
        },
        description: 'success response',
      },
    },
    summary: 'Get site info',
    tags: ['Site', 'Categories'],
  }),
  (c) => { throw new Error('Not implemented') },
)
