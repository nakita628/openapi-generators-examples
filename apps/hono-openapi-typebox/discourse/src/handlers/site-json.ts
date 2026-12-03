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
    summary: 'Get site info',
    tags: ['Site', 'Categories'],
    operationId: 'getSite',
    description: 'Can be used to fetch all categories and subcategories',
    responses: {
      '200': {
        description: 'success response',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    tos_url: Type.Optional(Type.String()),
                    privacy_policy_url: Type.Optional(Type.String()),
                    default_archetype: Type.String(),
                    notification_types: Type.Object(
                      {
                        mentioned: Type.Integer(),
                        replied: Type.Integer(),
                        quoted: Type.Integer(),
                        edited: Type.Integer(),
                        liked: Type.Integer(),
                        private_message: Type.Integer(),
                        invited_to_private_message: Type.Integer(),
                        invitee_accepted: Type.Integer(),
                        posted: Type.Integer(),
                        watching_category_or_tag: Type.Integer(),
                        new_features: Type.Optional(Type.Integer()),
                        admin_problems: Type.Optional(Type.Integer()),
                        moved_post: Type.Integer(),
                        linked: Type.Integer(),
                        granted_badge: Type.Integer(),
                        invited_to_topic: Type.Integer(),
                        custom: Type.Integer(),
                        group_mentioned: Type.Integer(),
                        group_message_summary: Type.Integer(),
                        watching_first_post: Type.Integer(),
                        topic_reminder: Type.Integer(),
                        liked_consolidated: Type.Integer(),
                        linked_consolidated: Type.Integer(),
                        post_approved: Type.Integer(),
                        code_review_commit_approved: Type.Integer(),
                        membership_request_accepted: Type.Integer(),
                        membership_request_consolidated: Type.Integer(),
                        bookmark_reminder: Type.Integer(),
                        reaction: Type.Integer(),
                        votes_released: Type.Integer(),
                        event_reminder: Type.Integer(),
                        event_invitation: Type.Integer(),
                        chat_mention: Type.Integer(),
                        chat_message: Type.Integer(),
                        chat_invitation: Type.Integer(),
                        chat_group_mention: Type.Integer(),
                        chat_quoted: Type.Optional(Type.Integer()),
                        chat_watched_thread: Type.Optional(Type.Integer()),
                        upcoming_change_available: Type.Optional(Type.Integer()),
                        upcoming_change_automatically_promoted: Type.Optional(Type.Integer()),
                        assigned: Type.Optional(Type.Integer()),
                        question_answer_user_commented: Type.Optional(Type.Integer()),
                        following: Type.Optional(Type.Integer()),
                        following_created_topic: Type.Optional(Type.Integer()),
                        following_replied: Type.Optional(Type.Integer()),
                        circles_activity: Type.Optional(Type.Integer()),
                        boost: Type.Optional(Type.Integer()),
                        suggested_edit_created: Type.Optional(Type.Integer()),
                        suggested_edit_accepted: Type.Optional(Type.Integer()),
                        live_invitation: Type.Optional(Type.Integer()),
                      },
                      { additionalProperties: false },
                    ),
                    post_types: Type.Object(
                      {
                        regular: Type.Integer(),
                        moderator_action: Type.Integer(),
                        small_action: Type.Integer(),
                        whisper: Type.Integer(),
                      },
                      { additionalProperties: false },
                    ),
                    trust_levels: Type.Object(
                      {
                        newuser: Type.Integer(),
                        basic: Type.Integer(),
                        member: Type.Integer(),
                        regular: Type.Integer(),
                        leader: Type.Integer(),
                      },
                      { additionalProperties: false },
                    ),
                    user_tips: Type.Optional(
                      Type.Object(
                        {
                          first_notification: Type.Integer(),
                          topic_timeline: Type.Integer(),
                          post_menu: Type.Integer(),
                          topic_notification_levels: Type.Integer(),
                          suggested_topics: Type.Integer(),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    groups: Type.Array(
                      Type.Object(
                        {
                          id: Type.Integer(),
                          name: Type.String(),
                          full_name: Type.Optional(Type.String()),
                          display_name: Type.Optional(Type.String()),
                          flair_url: Type.Union([Type.String(), Type.Null()]),
                          flair_bg_color: Type.Union([Type.String(), Type.Null()]),
                          flair_color: Type.Union([Type.String(), Type.Null()]),
                          automatic: Type.Boolean(),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    filters: Type.Array(Type.Any()),
                    anonymous_list_filters: Type.Array(Type.Any()),
                    homepage_choices: Type.Array(Type.Any()),
                    homepage_options: Type.Array(
                      Type.Object({
                        id: Type.String(),
                        path: Type.String(),
                        server_side: Type.Boolean(),
                      }),
                    ),
                    periods: Type.Array(Type.Any()),
                    top_menu_items: Type.Array(Type.Any()),
                    anonymous_top_menu_items: Type.Array(Type.Any()),
                    uncategorized_category_id: Type.Integer(),
                    user_field_max_length: Type.Integer(),
                    post_action_types: Type.Array(
                      Type.Object(
                        {
                          id: Type.Union([Type.Integer(), Type.Null()]),
                          name_key: Type.Union([Type.String(), Type.Null()]),
                          name: Type.String(),
                          description: Type.String(),
                          short_description: Type.String(),
                          is_flag: Type.Boolean(),
                          require_message: Type.Boolean(),
                          enabled: Type.Boolean(),
                          applies_to: Type.Array(Type.Any()),
                          is_used: Type.Boolean(),
                          position: Type.Optional(Type.Integer()),
                          auto_action_type: Type.Boolean(),
                          system: Type.Optional(Type.Boolean()),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    topic_flag_types: Type.Array(
                      Type.Object(
                        {
                          id: Type.Union([Type.Integer(), Type.Null()]),
                          name_key: Type.Union([Type.String(), Type.Null()]),
                          name: Type.String(),
                          description: Type.String(),
                          short_description: Type.String(),
                          is_flag: Type.Boolean(),
                          require_message: Type.Boolean(),
                          enabled: Type.Boolean(),
                          applies_to: Type.Array(Type.Any()),
                          is_used: Type.Boolean(),
                          position: Type.Optional(Type.Integer()),
                          auto_action_type: Type.Boolean(),
                          system: Type.Optional(Type.Boolean()),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    can_create_tag: Type.Boolean(),
                    can_search: Type.Boolean(),
                    can_tag_topics: Type.Boolean(),
                    can_tag_pms: Type.Boolean(),
                    tags_filter_regexp: Type.String(),
                    top_tags: Type.Array(
                      Type.Object({ id: Type.Integer(), name: Type.String(), slug: Type.String() }),
                    ),
                    wizard_required: Type.Optional(Type.Boolean()),
                    can_associate_groups: Type.Optional(Type.Boolean()),
                    email_configured: Type.Boolean(),
                    upcoming_changes_with_css: Type.Optional(Type.Array(Type.String())),
                    topic_featured_link_allowed_category_ids: Type.Array(Type.Any()),
                    user_themes: Type.Array(
                      Type.Object(
                        {
                          theme_id: Type.Integer(),
                          name: Type.String(),
                          default: Type.Boolean(),
                          color_scheme_id: Type.Union([Type.Integer(), Type.Null()]),
                          dark_color_scheme_id: Type.Optional(
                            Type.Union([Type.Integer(), Type.Null()]),
                          ),
                          only_theme_color_schemes: Type.Optional(Type.Boolean()),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    user_color_schemes: Type.Array(
                      Type.Object(
                        {
                          id: Type.Integer(),
                          name: Type.String(),
                          is_dark: Type.Boolean(),
                          theme_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          colors: Type.Array(Type.Any()),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    default_light_color_scheme: Type.Union([Type.Object({}), Type.Null()]),
                    default_dark_color_scheme: Type.Union([Type.Object({}), Type.Null()]),
                    censored_regexp: Type.Array(Type.Object({})),
                    custom_emoji_translation: Type.Object({}, { additionalProperties: false }),
                    watched_words_replace: Type.Union([Type.String(), Type.Null()]),
                    watched_words_link: Type.Union([Type.String(), Type.Null()]),
                    markdown_additional_options: Type.Optional(Type.Object({})),
                    hashtag_configurations: Type.Optional(Type.Object({})),
                    hashtag_icons: Type.Optional(Type.Object({})),
                    displayed_about_plugin_stat_groups: Type.Optional(Type.Array(Type.Any())),
                    categories: Type.Array(
                      Type.Object(
                        {
                          id: Type.Integer(),
                          name: Type.String(),
                          color: Type.String(),
                          text_color: Type.String(),
                          style_type: Type.Optional(Type.String()),
                          emoji: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          icon: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          slug: Type.String(),
                          topic_count: Type.Integer(),
                          post_count: Type.Integer(),
                          position: Type.Integer(),
                          description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          description_text: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          description_excerpt: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          topic_url: Type.String(),
                          read_restricted: Type.Boolean(),
                          permission: Type.Integer(),
                          notification_level: Type.Integer(),
                          topic_template: Type.Union([Type.String(), Type.Null()]),
                          topic_title_placeholder: Type.Union([Type.String(), Type.Null()]),
                          has_children: Type.Boolean(),
                          subcategory_count: Type.Union([Type.Integer(), Type.Null()]),
                          sort_order: Type.Union([Type.String(), Type.Null()]),
                          sort_ascending: Type.Union([Type.String(), Type.Null()]),
                          show_subcategory_list: Type.Boolean(),
                          num_featured_topics: Type.Integer(),
                          default_view: Type.Union([Type.String(), Type.Null()]),
                          subcategory_list_style: Type.String(),
                          default_top_period: Type.String(),
                          default_list_filter: Type.String(),
                          minimum_required_tags: Type.Integer(),
                          navigate_to_first_post_after_read: Type.Boolean(),
                          allow_global_tags: Type.Boolean(),
                          required_tag_groups: Type.Array(
                            Type.Object(
                              { min_count: Type.Integer() },
                              { additionalProperties: false },
                            ),
                          ),
                          read_only_banner: Type.Union([Type.String(), Type.Null()]),
                          uploaded_logo: Type.Union([Type.String(), Type.Null()]),
                          uploaded_logo_dark: Type.Union([Type.String(), Type.Null()]),
                          uploaded_background: Type.Union([Type.String(), Type.Null()]),
                          uploaded_background_dark: Type.Union([Type.String(), Type.Null()]),
                          can_edit: Type.Boolean(),
                          custom_fields: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                          parent_category_id: Type.Optional(Type.Integer()),
                          form_template_ids: Type.Optional(Type.Array(Type.Any())),
                          category_types: Type.Optional(Type.Any()),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    archetypes: Type.Array(
                      Type.Object(
                        { id: Type.String(), name: Type.String(), options: Type.Array(Type.Any()) },
                        { additionalProperties: false },
                      ),
                    ),
                    user_fields: Type.Array(Type.Any()),
                    auth_providers: Type.Array(Type.Any()),
                    whispers_allowed_groups_names: Type.Optional(Type.Array(Type.Any())),
                    denied_emojis: Type.Optional(Type.Array(Type.Any())),
                    valid_flag_applies_to_types: Type.Optional(Type.Array(Type.Any())),
                    navigation_menu_site_top_tags: Type.Optional(Type.Array(Type.Any())),
                    full_name_required_for_signup: Type.Boolean(),
                    full_name_visible_in_signup: Type.Boolean(),
                    admin_config_login_routes: Type.Optional(Type.Array(Type.Any())),
                    access_control: Type.Optional(
                      Type.Object(
                        { mandatory_acl: Type.Any(), banned_acl: Type.Any() },
                        { additionalProperties: false },
                      ),
                    ),
                    permanent_upcoming_change_names: Type.Optional(Type.Array(Type.String())),
                    category_types: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            id: Type.String(),
                            name: Type.String(),
                            title: Type.String(),
                            description: Type.String(),
                            icon: Type.String(),
                            svg_icon: Type.Union([Type.String(), Type.Null()]),
                            available: Type.Boolean(),
                            visible: Type.Boolean(),
                            configuration_schema: Type.Any(),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    ),
                  },
                  { additionalProperties: false },
                ),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
