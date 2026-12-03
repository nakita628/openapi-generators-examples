import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const categoriesHandler = new Hono().put(
  '/categories/:id.json',
  describeRoute({
    operationId: 'updateCategory',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    category: Schema.StructWithRest(
                      Schema.Struct({
                        all_topics_wiki: Schema.Boolean,
                        allow_badges: Schema.Boolean,
                        allow_global_tags: Schema.optionalKey(Schema.Boolean),
                        allow_unlimited_owner_edits_on_first_post: Schema.Boolean,
                        allowed_tag_groups: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                        allowed_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                        auto_close_based_on_last_post: Schema.Boolean,
                        auto_close_hours: Schema.NullOr(Schema.String),
                        available_groups: Schema.Array(Schema.Unknown),
                        can_delete: Schema.Boolean,
                        can_edit: Schema.Boolean,
                        color: Schema.String,
                        custom_fields: Schema.StructWithRest(Schema.Struct({}), [
                          Schema.Record(Schema.String, Schema.Unknown),
                        ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                        default_list_filter: Schema.String,
                        default_slow_mode_seconds: Schema.NullOr(Schema.String),
                        default_top_period: Schema.String,
                        default_view: Schema.NullOr(Schema.String),
                        description: Schema.NullOr(Schema.String),
                        description_excerpt: Schema.NullOr(Schema.String),
                        description_text: Schema.NullOr(Schema.String),
                        email_in: Schema.NullOr(Schema.String),
                        email_in_allow_strangers: Schema.Boolean,
                        form_template_ids: Schema.Array(Schema.Unknown),
                        group_permissions: Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              group_name: Schema.String,
                              permission_type: Schema.Number.check(Schema.isInt()),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['group_name', 'permission_type'].includes(key),
                              ),
                            ),
                          ),
                        ),
                        has_children: Schema.NullOr(Schema.String),
                        id: Schema.Number.check(Schema.isInt()),
                        mailinglist_mirror: Schema.Boolean,
                        minimum_required_tags: Schema.Number.check(Schema.isInt()),
                        name: Schema.String,
                        navigate_to_first_post_after_read: Schema.Boolean,
                        notification_level: Schema.Number.check(Schema.isInt()),
                        num_featured_topics: Schema.Number.check(Schema.isInt()),
                        permission: Schema.NullOr(Schema.String),
                        position: Schema.Number.check(Schema.isInt()),
                        post_count: Schema.Number.check(Schema.isInt()),
                        read_only_banner: Schema.NullOr(Schema.String),
                        read_restricted: Schema.Boolean,
                        required_tag_groups: Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              min_count: Schema.Number.check(Schema.isInt()),
                              name: Schema.String,
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['min_count', 'name'].includes(key),
                              ),
                            ),
                          ),
                        ),
                        search_priority: Schema.Number.check(Schema.isInt()),
                        show_subcategory_list: Schema.Boolean,
                        slug: Schema.String,
                        sort_ascending: Schema.NullOr(Schema.String),
                        sort_order: Schema.NullOr(Schema.String),
                        subcategory_list_style: Schema.String,
                        text_color: Schema.String,
                        topic_count: Schema.Number.check(Schema.isInt()),
                        topic_featured_link_allowed: Schema.Boolean,
                        topic_template: Schema.NullOr(Schema.String),
                        topic_url: Schema.NullOr(Schema.String),
                        uploaded_background: Schema.NullOr(Schema.String),
                        uploaded_logo: Schema.NullOr(Schema.String),
                        uploaded_logo_dark: Schema.NullOr(Schema.String),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'all_topics_wiki',
                            'allow_badges',
                            'allow_global_tags',
                            'allow_unlimited_owner_edits_on_first_post',
                            'allowed_tag_groups',
                            'allowed_tags',
                            'auto_close_based_on_last_post',
                            'auto_close_hours',
                            'available_groups',
                            'can_delete',
                            'can_edit',
                            'color',
                            'custom_fields',
                            'default_list_filter',
                            'default_slow_mode_seconds',
                            'default_top_period',
                            'default_view',
                            'description',
                            'description_excerpt',
                            'description_text',
                            'email_in',
                            'email_in_allow_strangers',
                            'form_template_ids',
                            'group_permissions',
                            'has_children',
                            'id',
                            'mailinglist_mirror',
                            'minimum_required_tags',
                            'name',
                            'navigate_to_first_post_after_read',
                            'notification_level',
                            'num_featured_topics',
                            'permission',
                            'position',
                            'post_count',
                            'read_only_banner',
                            'read_restricted',
                            'required_tag_groups',
                            'search_priority',
                            'show_subcategory_list',
                            'slug',
                            'sort_ascending',
                            'sort_order',
                            'subcategory_list_style',
                            'text_color',
                            'topic_count',
                            'topic_featured_link_allowed',
                            'topic_template',
                            'topic_url',
                            'uploaded_background',
                            'uploaded_logo',
                            'uploaded_logo_dark',
                          ].includes(key),
                        ),
                      ),
                    ),
                    success: Schema.String,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['category', 'success'].includes(key)),
                  ),
                ),
              ),
            ),
          },
        },
        description: 'success response',
      },
    },
    summary: 'Updates a category',
    tags: ['Categories'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          allow_badges: Schema.optionalKey(Schema.Boolean),
          color: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['49d9e9'] })),
          form_template_ids: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          name: Schema.String,
          parent_category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          permissions: Schema.optionalKey(
            Schema.Struct({
              everyone: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
              ),
              staff: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
          search_priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          slug: Schema.optionalKey(Schema.String),
          text_color: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['f0fcfd'] }),
          ),
          topic_featured_links_allowed: Schema.optionalKey(Schema.Boolean),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'allow_badges',
              'color',
              'form_template_ids',
              'name',
              'parent_category_id',
              'permissions',
              'search_priority',
              'slug',
              'text_color',
              'topic_featured_links_allowed',
            ].includes(key),
          ),
        ),
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
