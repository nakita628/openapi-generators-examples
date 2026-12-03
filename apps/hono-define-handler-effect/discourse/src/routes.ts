import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const getDiscoursePostEventEventsJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_details: Schema.optionalKey(Schema.Literals(['true', 'false'])),
      include_card: Schema.optionalKey(Schema.Literals(['true', 'false'])),
      category_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      ),
      include_subcategories: Schema.optionalKey(Schema.Literals(['true', 'false'])),
      post_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      ),
      attending_user: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200)),
      ),
      tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      search: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.Literals(['public', 'private', 'standalone'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        events: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              category_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
              name: Schema.optionalKey(Schema.NullOr(Schema.String)),
              recurrence: Schema.optionalKey(Schema.NullOr(Schema.String)),
              recurrence_until: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
              ),
              starts_at: Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              ends_at: Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              rrule: Schema.optionalKey(Schema.String),
              show_local_time: Schema.Boolean,
              timezone: Schema.NullOr(Schema.String),
              duration: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{2}:\d{2}:\d{2}$/)),
              ),
              all_day: Schema.optionalKey(Schema.Boolean),
              custom_fields: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
              post: Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.Number.check(Schema.isInt()),
                  post_number: Schema.Number.check(Schema.isInt()),
                  url: Schema.String,
                  category_slug: Schema.String,
                  topic: Schema.StructWithRest(
                    Schema.Struct({
                      id: Schema.Number.check(Schema.isInt()),
                      title: Schema.String,
                      tags: Schema.Array(Schema.String),
                      tags_descriptions: Schema.Struct({}),
                      slug: Schema.String,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['id', 'title', 'tags', 'tags_descriptions', 'slug'].includes(key),
                      ),
                    ),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['id', 'post_number', 'url', 'category_slug', 'topic'].includes(key),
                  ),
                ),
              ),
              occurrences: Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    starts_at: Schema.NullOr(Schema.String),
                    ends_at: Schema.NullOr(Schema.String),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['starts_at', 'ends_at'].includes(key)),
                  ),
                ),
              ),
              can_act_on_discourse_post_event: Schema.NullOr(Schema.Boolean),
              can_update_attendance: Schema.NullOr(Schema.Boolean),
              creator: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.Number.check(Schema.isInt()),
                    username: Schema.String,
                    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    avatar_template: Schema.String,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['id', 'username', 'name', 'avatar_template'].includes(key),
                    ),
                  ),
                ),
              ),
              hosts: Schema.optionalKey(
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      id: Schema.Number.check(Schema.isInt()),
                      username: Schema.String,
                      name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      avatar_template: Schema.String,
                      title: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['id', 'username', 'name', 'avatar_template', 'title'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
              is_closed: Schema.Boolean,
              is_expired: Schema.Boolean,
              is_ongoing: Schema.Boolean,
              is_private: Schema.Boolean,
              is_public: Schema.Boolean,
              is_standalone: Schema.Boolean,
              minimal: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
              raw_invitees: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
              reminders: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    value: Schema.Number.check(Schema.isInt()),
                    unit: Schema.String,
                    period: Schema.Literals(['before', 'after']),
                    type: Schema.String,
                  }),
                ),
              ),
              sample_invitees: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              should_display_invitees: Schema.Boolean,
              stats: Schema.optionalKey(Schema.Struct({})),
              status: Schema.Literals(['public', 'private', 'standalone']),
              url: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.NullOr(Schema.String)),
              description_html: Schema.optionalKey(Schema.NullOr(Schema.String)),
              location: Schema.optionalKey(Schema.NullOr(Schema.String)),
              url_restates_location: Schema.optionalKey(Schema.Boolean),
              watching_invitee: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
              chat_enabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
              channel: Schema.optionalKey(Schema.Struct({})),
              livestream: Schema.optionalKey(Schema.Boolean),
              allow_anonymous_livestream: Schema.Boolean,
              livestream_onebox: Schema.optionalKey(Schema.NullOr(Schema.String)),
              is_zoom_livestream: Schema.optionalKey(Schema.Boolean),
              recording_url: Schema.optionalKey(Schema.String),
              recording_onebox: Schema.optionalKey(Schema.NullOr(Schema.String)),
              max_attendees: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
              at_capacity: Schema.Boolean,
              image_upload: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'id',
                  'category_id',
                  'name',
                  'recurrence',
                  'recurrence_until',
                  'starts_at',
                  'ends_at',
                  'rrule',
                  'show_local_time',
                  'timezone',
                  'duration',
                  'all_day',
                  'custom_fields',
                  'post',
                  'occurrences',
                  'can_act_on_discourse_post_event',
                  'can_update_attendance',
                  'creator',
                  'hosts',
                  'is_closed',
                  'is_expired',
                  'is_ongoing',
                  'is_private',
                  'is_public',
                  'is_standalone',
                  'minimal',
                  'raw_invitees',
                  'reminders',
                  'sample_invitees',
                  'should_display_invitees',
                  'stats',
                  'status',
                  'url',
                  'description',
                  'description_html',
                  'location',
                  'url_restates_location',
                  'watching_invitee',
                  'chat_enabled',
                  'channel',
                  'livestream',
                  'allow_anonymous_livestream',
                  'livestream_onebox',
                  'is_zoom_livestream',
                  'recording_url',
                  'recording_onebox',
                  'max_attendees',
                  'at_capacity',
                  'image_upload',
                ].includes(key),
              ),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['events'].includes(key))),
    ),
  ),
})

export const getDiscoursePostEventEventsIcsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      category_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      ),
      include_subcategories: Schema.optionalKey(Schema.Literals(['true', 'false'])),
      attending_user: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200)),
      ),
    }),
  ),
})

export const getAdminBackupsJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        filename: Schema.String,
        size: Schema.Number.check(Schema.isInt()),
        last_modified: Schema.String,
      }),
    ).check(Schema.isMinLength(1), Schema.isUnique()),
  ),
})

export const postAdminBackupsJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ with_uploads: Schema.Boolean }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['with_uploads'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ success: Schema.String.annotate({ jsonSchemaExamples: ['OK'] }) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['success'].includes(key))),
    ),
  ),
})

export const getAdminBackupsFilenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
})

export const putAdminBackupsFilenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })),
})

export const getAdminBadgesJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        badges: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              name: Schema.String,
              description: Schema.String,
              grant_count: Schema.Number.check(Schema.isInt()),
              allow_title: Schema.Boolean,
              multiple_grant: Schema.Boolean,
              icon: Schema.String,
              image_url: Schema.NullOr(Schema.String),
              listable: Schema.Boolean,
              enabled: Schema.Boolean,
              badge_grouping_id: Schema.Number.check(Schema.isInt()),
              system: Schema.Boolean,
              long_description: Schema.String,
              slug: Schema.String,
              manually_grantable: Schema.Boolean,
              query: Schema.NullOr(Schema.String),
              trigger: Schema.NullOr(Schema.Number.check(Schema.isInt())),
              target_posts: Schema.Boolean,
              auto_revoke: Schema.Boolean,
              show_posts: Schema.Boolean,
              i18n_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
              image_upload_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
              badge_type_id: Schema.Number.check(Schema.isInt()),
              show_in_post_header: Schema.Boolean,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'id',
                  'name',
                  'description',
                  'grant_count',
                  'allow_title',
                  'multiple_grant',
                  'icon',
                  'image_url',
                  'listable',
                  'enabled',
                  'badge_grouping_id',
                  'system',
                  'long_description',
                  'slug',
                  'manually_grantable',
                  'query',
                  'trigger',
                  'target_posts',
                  'auto_revoke',
                  'show_posts',
                  'i18n_name',
                  'image_upload_id',
                  'badge_type_id',
                  'show_in_post_header',
                ].includes(key),
              ),
            ),
          ),
        ),
        badge_types: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              name: Schema.String,
              sort_order: Schema.Number.check(Schema.isInt()),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['id', 'name', 'sort_order'].includes(key)),
            ),
          ),
        ),
        badge_groupings: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              name: Schema.String,
              description: Schema.NullOr(Schema.String),
              position: Schema.Number.check(Schema.isInt()),
              system: Schema.Boolean,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['id', 'name', 'description', 'position', 'system'].includes(key),
              ),
            ),
          ),
        ),
        admin_badges: Schema.StructWithRest(
          Schema.Struct({
            protected_system_fields: Schema.Array(Schema.Unknown),
            triggers: Schema.StructWithRest(
              Schema.Struct({
                user_change: Schema.Number.check(Schema.isInt()),
                none: Schema.Number.check(Schema.isInt()),
                post_revision: Schema.Number.check(Schema.isInt()),
                trust_level_change: Schema.Number.check(Schema.isInt()),
                post_action: Schema.Number.check(Schema.isInt()),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'user_change',
                    'none',
                    'post_revision',
                    'trust_level_change',
                    'post_action',
                  ].includes(key),
                ),
              ),
            ),
            badge_ids: Schema.Array(Schema.Unknown),
            badge_grouping_ids: Schema.Array(Schema.Unknown),
            badge_type_ids: Schema.Array(Schema.Unknown),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'protected_system_fields',
                'triggers',
                'badge_ids',
                'badge_grouping_ids',
                'badge_type_ids',
              ].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['badges', 'badge_types', 'badge_groupings', 'admin_badges'].includes(key),
        ),
      ),
    ),
  ),
})

export const postAdminBadgesJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        name: Schema.String.annotate({ description: 'The name for the new badge.' }),
        badge_type_id: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['name', 'badge_type_id'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        badge_types: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              name: Schema.String,
              sort_order: Schema.Number.check(Schema.isInt()),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['id', 'name', 'sort_order'].includes(key)),
            ),
          ),
        ),
        badge: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt()),
            name: Schema.String,
            description: Schema.String,
            grant_count: Schema.Number.check(Schema.isInt()),
            allow_title: Schema.Boolean,
            multiple_grant: Schema.Boolean,
            icon: Schema.String,
            image_url: Schema.NullOr(Schema.String),
            image_upload_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
            listable: Schema.Boolean,
            enabled: Schema.Boolean,
            badge_grouping_id: Schema.Number.check(Schema.isInt()),
            system: Schema.Boolean,
            long_description: Schema.String,
            slug: Schema.String,
            manually_grantable: Schema.Boolean,
            query: Schema.NullOr(Schema.String),
            trigger: Schema.NullOr(Schema.String),
            target_posts: Schema.Boolean,
            auto_revoke: Schema.Boolean,
            show_posts: Schema.Boolean,
            badge_type_id: Schema.Number.check(Schema.isInt()),
            show_in_post_header: Schema.Boolean,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'id',
                'name',
                'description',
                'grant_count',
                'allow_title',
                'multiple_grant',
                'icon',
                'image_url',
                'image_upload_id',
                'listable',
                'enabled',
                'badge_grouping_id',
                'system',
                'long_description',
                'slug',
                'manually_grantable',
                'query',
                'trigger',
                'target_posts',
                'auto_revoke',
                'show_posts',
                'badge_type_id',
                'show_in_post_header',
              ].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['badge_types', 'badge'].includes(key)),
      ),
    ),
  ),
})

export const putAdminBadgesIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        name: Schema.String.annotate({ description: 'The name for the new badge.' }),
        badge_type_id: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['name', 'badge_type_id'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        badge_types: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              name: Schema.String,
              sort_order: Schema.Number.check(Schema.isInt()),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['id', 'name', 'sort_order'].includes(key)),
            ),
          ),
        ),
        badge: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt()),
            name: Schema.String,
            description: Schema.String,
            grant_count: Schema.Number.check(Schema.isInt()),
            allow_title: Schema.Boolean,
            multiple_grant: Schema.Boolean,
            icon: Schema.String,
            image_url: Schema.NullOr(Schema.String),
            image_upload_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
            listable: Schema.Boolean,
            enabled: Schema.Boolean,
            badge_grouping_id: Schema.Number.check(Schema.isInt()),
            system: Schema.Boolean,
            long_description: Schema.String,
            slug: Schema.String,
            manually_grantable: Schema.Boolean,
            query: Schema.NullOr(Schema.String),
            trigger: Schema.NullOr(Schema.String),
            target_posts: Schema.Boolean,
            auto_revoke: Schema.Boolean,
            show_posts: Schema.Boolean,
            badge_type_id: Schema.Number.check(Schema.isInt()),
            show_in_post_header: Schema.Boolean,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'id',
                'name',
                'description',
                'grant_count',
                'allow_title',
                'multiple_grant',
                'icon',
                'image_url',
                'image_upload_id',
                'listable',
                'enabled',
                'badge_grouping_id',
                'system',
                'long_description',
                'slug',
                'manually_grantable',
                'query',
                'trigger',
                'target_posts',
                'auto_revoke',
                'show_posts',
                'badge_type_id',
                'show_in_post_header',
              ].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['badge_types', 'badge'].includes(key)),
      ),
    ),
  ),
})

export const deleteAdminBadgesIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})

export const postAdminGroupsJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        group: Schema.StructWithRest(
          Schema.Struct({
            name: Schema.String,
            full_name: Schema.optionalKey(Schema.String),
            bio_raw: Schema.optionalKey(Schema.String.annotate({ description: 'About Group' })),
            usernames: Schema.optionalKey(
              Schema.String.annotate({ description: 'comma,separated' }),
            ),
            owner_usernames: Schema.optionalKey(
              Schema.String.annotate({ description: 'comma,separated' }),
            ),
            automatic_membership_email_domains: Schema.optionalKey(
              Schema.String.annotate({ description: 'pipe|separated' }),
            ),
            visibility_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            primary_group: Schema.optionalKey(Schema.Boolean),
            flair_icon: Schema.optionalKey(Schema.String),
            flair_upload_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            flair_bg_color: Schema.optionalKey(Schema.String),
            public_admission: Schema.optionalKey(Schema.Boolean),
            public_exit: Schema.optionalKey(Schema.Boolean),
            default_notification_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            muted_category_ids: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())),
            ),
            regular_category_ids: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())),
            ),
            watching_category_ids: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())),
            ),
            tracking_category_ids: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())),
            ),
            watching_first_post_category_ids: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'name',
                'full_name',
                'bio_raw',
                'usernames',
                'owner_usernames',
                'automatic_membership_email_domains',
                'visibility_level',
                'primary_group',
                'flair_icon',
                'flair_upload_id',
                'flair_bg_color',
                'public_admission',
                'public_exit',
                'default_notification_level',
                'muted_category_ids',
                'regular_category_ids',
                'watching_category_ids',
                'tracking_category_ids',
                'watching_first_post_category_ids',
              ].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['group'].includes(key))),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        basic_group: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt()),
            automatic: Schema.Boolean,
            name: Schema.String,
            user_count: Schema.Number.check(Schema.isInt()),
            mentionable_level: Schema.Number.check(Schema.isInt()),
            messageable_level: Schema.Number.check(Schema.isInt()),
            visibility_level: Schema.Number.check(Schema.isInt()),
            primary_group: Schema.Boolean,
            title: Schema.NullOr(Schema.String),
            grant_trust_level: Schema.NullOr(Schema.String),
            incoming_email: Schema.NullOr(Schema.String),
            has_messages: Schema.Boolean,
            flair_url: Schema.NullOr(Schema.String),
            flair_bg_color: Schema.NullOr(Schema.String),
            flair_color: Schema.NullOr(Schema.String),
            bio_raw: Schema.NullOr(Schema.String),
            bio_cooked: Schema.NullOr(Schema.String),
            bio_excerpt: Schema.NullOr(Schema.String),
            public_admission: Schema.Boolean,
            public_exit: Schema.Boolean,
            allow_membership_requests: Schema.Boolean,
            full_name: Schema.NullOr(Schema.String),
            default_notification_level: Schema.Number.check(Schema.isInt()),
            membership_request_template: Schema.NullOr(Schema.String),
            members_visibility_level: Schema.Number.check(Schema.isInt()),
            can_see_members: Schema.Boolean,
            can_admin_group: Schema.Boolean,
            can_edit_group: Schema.optionalKey(Schema.Boolean),
            publish_read_state: Schema.Boolean,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'id',
                'automatic',
                'name',
                'user_count',
                'mentionable_level',
                'messageable_level',
                'visibility_level',
                'primary_group',
                'title',
                'grant_trust_level',
                'incoming_email',
                'has_messages',
                'flair_url',
                'flair_bg_color',
                'flair_color',
                'bio_raw',
                'bio_cooked',
                'bio_excerpt',
                'public_admission',
                'public_exit',
                'allow_membership_requests',
                'full_name',
                'default_notification_level',
                'membership_request_template',
                'members_visibility_level',
                'can_see_members',
                'can_admin_group',
                'can_edit_group',
                'publish_read_state',
              ].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['basic_group'].includes(key)),
      ),
    ),
  ),
})

export const deleteAdminGroupsIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ success: Schema.String.annotate({ jsonSchemaExamples: ['OK'] }) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['success'].includes(key))),
    ),
  ),
})

export const getAdminUsersIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        id: Schema.Number.check(Schema.isInt()),
        username: Schema.String,
        name: Schema.NullOr(Schema.String),
        avatar_template: Schema.String,
        active: Schema.Boolean,
        admin: Schema.Boolean,
        interactive_bot: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether the bot is interactive. Only present for\nbot users.',
          }),
        ),
        moderator: Schema.Boolean,
        last_seen_at: Schema.NullOr(Schema.String),
        last_emailed_at: Schema.NullOr(Schema.String),
        created_at: Schema.String,
        last_seen_age: Schema.NullOr(Schema.Number),
        last_emailed_age: Schema.NullOr(Schema.Number),
        created_at_age: Schema.NullOr(Schema.Number),
        trust_level: Schema.Number.check(Schema.isInt()),
        manual_locked_trust_level: Schema.NullOr(Schema.String),
        title: Schema.NullOr(Schema.String),
        time_read: Schema.Number.check(Schema.isInt()),
        staged: Schema.Boolean,
        days_visited: Schema.Number.check(Schema.isInt()),
        posts_read_count: Schema.Number.check(Schema.isInt()),
        topics_entered: Schema.Number.check(Schema.isInt()),
        post_count: Schema.Number.check(Schema.isInt()),
        associated_accounts: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        can_send_activation_email: Schema.Boolean,
        can_activate: Schema.Boolean,
        can_deactivate: Schema.Boolean,
        can_change_trust_level: Schema.optionalKey(Schema.Boolean),
        ip_address: Schema.String,
        registration_ip_address: Schema.NullOr(Schema.String),
        can_grant_admin: Schema.Boolean,
        can_revoke_admin: Schema.Boolean,
        can_grant_moderation: Schema.Boolean,
        can_revoke_moderation: Schema.Boolean,
        can_impersonate: Schema.Boolean,
        like_count: Schema.Number.check(Schema.isInt()),
        like_given_count: Schema.Number.check(Schema.isInt()),
        topic_count: Schema.Number.check(Schema.isInt()),
        flags_given_count: Schema.Number.check(Schema.isInt()),
        flags_received_count: Schema.Number.check(Schema.isInt()),
        private_topics_count: Schema.Number.check(Schema.isInt()),
        can_delete_all_posts: Schema.Boolean,
        can_be_deleted: Schema.optionalKey(Schema.Boolean),
        can_be_anonymized: Schema.Boolean,
        can_be_merged: Schema.Boolean,
        full_suspend_reason: Schema.NullOr(Schema.String),
        latest_export: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
        full_silence_reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
        silence_reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
        post_edits_count: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        primary_group_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
        badge_count: Schema.Number.check(Schema.isInt()),
        warnings_received_count: Schema.Number.check(Schema.isInt()),
        bounce_score: Schema.NullOr(Schema.Number.check(Schema.isInt())),
        reset_bounce_score_after: Schema.NullOr(Schema.String),
        can_view_action_logs: Schema.Boolean,
        can_disable_second_factor: Schema.Boolean,
        can_delete_sso_record: Schema.Boolean,
        api_key_count: Schema.Number.check(Schema.isInt()),
        similar_users_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        single_sign_on_record: Schema.NullOr(Schema.String),
        approved_by: Schema.NullOr(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              username: Schema.String,
              name: Schema.String,
              avatar_template: Schema.String,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['id', 'username', 'name', 'avatar_template'].includes(key),
              ),
            ),
          ),
        ),
        suspended_by: Schema.NullOr(Schema.String),
        silenced_by: Schema.NullOr(Schema.String),
        penalty_counts: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              silenced: Schema.Number.check(Schema.isInt()),
              suspended: Schema.Number.check(Schema.isInt()),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['silenced', 'suspended'].includes(key)),
            ),
          ),
        ),
        next_penalty: Schema.optionalKey(Schema.String),
        tl3_requirements: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              time_period: Schema.Number.check(Schema.isInt()),
              requirements_met: Schema.Boolean,
              requirements_lost: Schema.Boolean,
              trust_level_locked: Schema.Boolean,
              on_grace_period: Schema.Boolean,
              days_visited: Schema.Number.check(Schema.isInt()),
              min_days_visited: Schema.Number.check(Schema.isInt()),
              num_topics_replied_to: Schema.Number.check(Schema.isInt()),
              min_topics_replied_to: Schema.Number.check(Schema.isInt()),
              topics_viewed: Schema.Number.check(Schema.isInt()),
              min_topics_viewed: Schema.Number.check(Schema.isInt()),
              posts_read: Schema.Number.check(Schema.isInt()),
              min_posts_read: Schema.Number.check(Schema.isInt()),
              topics_viewed_all_time: Schema.Number.check(Schema.isInt()),
              min_topics_viewed_all_time: Schema.Number.check(Schema.isInt()),
              posts_read_all_time: Schema.Number.check(Schema.isInt()),
              min_posts_read_all_time: Schema.Number.check(Schema.isInt()),
              num_flagged_posts: Schema.Number.check(Schema.isInt()),
              max_flagged_posts: Schema.Number.check(Schema.isInt()),
              num_flagged_by_users: Schema.Number.check(Schema.isInt()),
              max_flagged_by_users: Schema.Number.check(Schema.isInt()),
              num_likes_given: Schema.Number.check(Schema.isInt()),
              min_likes_given: Schema.Number.check(Schema.isInt()),
              num_likes_received: Schema.Number.check(Schema.isInt()),
              min_likes_received: Schema.Number.check(Schema.isInt()),
              num_likes_received_days: Schema.Number.check(Schema.isInt()),
              min_likes_received_days: Schema.Number.check(Schema.isInt()),
              num_likes_received_users: Schema.Number.check(Schema.isInt()),
              min_likes_received_users: Schema.Number.check(Schema.isInt()),
              penalty_counts: Schema.StructWithRest(
                Schema.Struct({
                  silenced: Schema.Number.check(Schema.isInt()),
                  suspended: Schema.Number.check(Schema.isInt()),
                  total: Schema.Number.check(Schema.isInt()),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['silenced', 'suspended', 'total'].includes(key),
                  ),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'time_period',
                  'requirements_met',
                  'requirements_lost',
                  'trust_level_locked',
                  'on_grace_period',
                  'days_visited',
                  'min_days_visited',
                  'num_topics_replied_to',
                  'min_topics_replied_to',
                  'topics_viewed',
                  'min_topics_viewed',
                  'posts_read',
                  'min_posts_read',
                  'topics_viewed_all_time',
                  'min_topics_viewed_all_time',
                  'posts_read_all_time',
                  'min_posts_read_all_time',
                  'num_flagged_posts',
                  'max_flagged_posts',
                  'num_flagged_by_users',
                  'max_flagged_by_users',
                  'num_likes_given',
                  'min_likes_given',
                  'num_likes_received',
                  'min_likes_received',
                  'num_likes_received_days',
                  'min_likes_received_days',
                  'num_likes_received_users',
                  'min_likes_received_users',
                  'penalty_counts',
                ].includes(key),
              ),
            ),
          ),
        ),
        groups: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              automatic: Schema.Boolean,
              name: Schema.String,
              display_name: Schema.String,
              user_count: Schema.Number.check(Schema.isInt()),
              mentionable_level: Schema.Number.check(Schema.isInt()),
              messageable_level: Schema.Number.check(Schema.isInt()),
              visibility_level: Schema.Number.check(Schema.isInt()),
              primary_group: Schema.Boolean,
              title: Schema.NullOr(Schema.String),
              grant_trust_level: Schema.NullOr(Schema.String),
              incoming_email: Schema.NullOr(Schema.String),
              has_messages: Schema.Boolean,
              flair_url: Schema.NullOr(Schema.String),
              flair_bg_color: Schema.NullOr(Schema.String),
              flair_color: Schema.NullOr(Schema.String),
              flair_group_id: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())),
              ),
              bio_raw: Schema.NullOr(Schema.String),
              bio_cooked: Schema.NullOr(Schema.String),
              bio_excerpt: Schema.NullOr(Schema.String),
              public_admission: Schema.Boolean,
              public_exit: Schema.Boolean,
              allow_membership_requests: Schema.Boolean,
              full_name: Schema.NullOr(Schema.String),
              default_notification_level: Schema.Number.check(Schema.isInt()),
              membership_request_template: Schema.NullOr(Schema.String),
              members_visibility_level: Schema.Number.check(Schema.isInt()),
              can_see_members: Schema.Boolean,
              can_admin_group: Schema.Boolean,
              publish_read_state: Schema.Boolean,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'id',
                  'automatic',
                  'name',
                  'display_name',
                  'user_count',
                  'mentionable_level',
                  'messageable_level',
                  'visibility_level',
                  'primary_group',
                  'title',
                  'grant_trust_level',
                  'incoming_email',
                  'has_messages',
                  'flair_url',
                  'flair_bg_color',
                  'flair_color',
                  'flair_group_id',
                  'bio_raw',
                  'bio_cooked',
                  'bio_excerpt',
                  'public_admission',
                  'public_exit',
                  'allow_membership_requests',
                  'full_name',
                  'default_notification_level',
                  'membership_request_template',
                  'members_visibility_level',
                  'can_see_members',
                  'can_admin_group',
                  'publish_read_state',
                ].includes(key),
              ),
            ),
          ),
        ),
        external_ids: Schema.Struct({}),
        include_ip: Schema.Boolean,
        upcoming_changes_stats: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                name: Schema.String,
                humanized_name: Schema.String,
                description: Schema.String,
                enabled: Schema.Boolean,
                specific_groups: Schema.Array(Schema.String),
                reason: Schema.Literals([
                  'enabled_for_everyone',
                  'enabled_for_no_one',
                  'in_specific_groups',
                  'not_in_specific_groups',
                ]),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'name',
                    'humanized_name',
                    'description',
                    'enabled',
                    'specific_groups',
                    'reason',
                  ].includes(key),
                ),
              ),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'id',
            'username',
            'name',
            'avatar_template',
            'active',
            'admin',
            'interactive_bot',
            'moderator',
            'last_seen_at',
            'last_emailed_at',
            'created_at',
            'last_seen_age',
            'last_emailed_age',
            'created_at_age',
            'trust_level',
            'manual_locked_trust_level',
            'title',
            'time_read',
            'staged',
            'days_visited',
            'posts_read_count',
            'topics_entered',
            'post_count',
            'associated_accounts',
            'can_send_activation_email',
            'can_activate',
            'can_deactivate',
            'can_change_trust_level',
            'ip_address',
            'registration_ip_address',
            'can_grant_admin',
            'can_revoke_admin',
            'can_grant_moderation',
            'can_revoke_moderation',
            'can_impersonate',
            'like_count',
            'like_given_count',
            'topic_count',
            'flags_given_count',
            'flags_received_count',
            'private_topics_count',
            'can_delete_all_posts',
            'can_be_deleted',
            'can_be_anonymized',
            'can_be_merged',
            'full_suspend_reason',
            'latest_export',
            'full_silence_reason',
            'silence_reason',
            'post_edits_count',
            'primary_group_id',
            'badge_count',
            'warnings_received_count',
            'bounce_score',
            'reset_bounce_score_after',
            'can_view_action_logs',
            'can_disable_second_factor',
            'can_delete_sso_record',
            'api_key_count',
            'similar_users_count',
            'single_sign_on_record',
            'approved_by',
            'suspended_by',
            'silenced_by',
            'penalty_counts',
            'next_penalty',
            'tl3_requirements',
            'groups',
            'external_ids',
            'include_ip',
            'upcoming_changes_stats',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const deleteAdminUsersIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        delete_posts: Schema.optionalKey(Schema.Boolean),
        block_email: Schema.optionalKey(Schema.Boolean),
        block_urls: Schema.optionalKey(Schema.Boolean),
        block_ip: Schema.optionalKey(Schema.Boolean),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['delete_posts', 'block_email', 'block_urls', 'block_ip'].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ deleted: Schema.Boolean }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['deleted'].includes(key))),
    ),
  ),
})

export const putAdminUsersIdActivateJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ success: Schema.String.annotate({ jsonSchemaExamples: ['OK'] }) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['success'].includes(key))),
    ),
  ),
})

export const putAdminUsersIdDeactivateJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ success: Schema.String.annotate({ jsonSchemaExamples: ['OK'] }) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['success'].includes(key))),
    ),
  ),
})

export const putAdminUsersIdSuspendJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        suspend_until: Schema.String.annotate({ jsonSchemaExamples: ['2121-02-22'] }),
        reason: Schema.String,
        message: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Will send an email with this message when present',
          }),
        ),
        post_action: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['delete'] })),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['suspend_until', 'reason', 'message', 'post_action'].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        suspension: Schema.StructWithRest(
          Schema.Struct({
            suspend_reason: Schema.String,
            full_suspend_reason: Schema.String,
            suspended_till: Schema.String,
            suspended_at: Schema.String,
            suspended_by: Schema.StructWithRest(
              Schema.Struct({
                id: Schema.Number.check(Schema.isInt()),
                username: Schema.String,
                name: Schema.String,
                avatar_template: Schema.String,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['id', 'username', 'name', 'avatar_template'].includes(key),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'suspend_reason',
                'full_suspend_reason',
                'suspended_till',
                'suspended_at',
                'suspended_by',
              ].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['suspension'].includes(key))),
    ),
  ),
})

export const putAdminUsersIdSilenceJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        silenced_till: Schema.String.annotate({ jsonSchemaExamples: ['2022-06-01T08:00:00.000Z'] }),
        reason: Schema.String,
        message: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Will send an email with this message when present',
          }),
        ),
        post_action: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['delete'] })),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['silenced_till', 'reason', 'message', 'post_action'].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        silence: Schema.StructWithRest(
          Schema.Struct({
            silenced: Schema.Boolean,
            silence_reason: Schema.String,
            full_silence_reason: Schema.String,
            silenced_till: Schema.String,
            silenced_at: Schema.String,
            silenced_by: Schema.StructWithRest(
              Schema.Struct({
                id: Schema.Number.check(Schema.isInt()),
                username: Schema.String,
                name: Schema.String,
                avatar_template: Schema.String,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['id', 'username', 'name', 'avatar_template'].includes(key),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'silenced',
                'silence_reason',
                'full_silence_reason',
                'silenced_till',
                'silenced_at',
                'silenced_by',
              ].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['silence'].includes(key))),
    ),
  ),
})

export const putAdminUsersIdAnonymizeJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ success: Schema.String, username: Schema.String }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['success', 'username'].includes(key)),
      ),
    ),
  ),
})

export const postAdminUsersIdMergeJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        target_username: Schema.String.annotate({
          description: 'Username of the user to merge into',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['target_username'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ success: Schema.String.annotate({ jsonSchemaExamples: ['OK'] }) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['success'].includes(key))),
    ),
  ),
})

export const postAdminUsersIdLogOutJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ success: Schema.String.annotate({ jsonSchemaExamples: ['OK'] }) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['success'].includes(key))),
    ),
  ),
})

export const getAdminUsersJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(
        Schema.Literals([
          'created',
          'last_emailed',
          'seen',
          'username',
          'email',
          'trust_level',
          'days_visited',
          'posts_read',
          'topics_viewed',
          'posts',
          'read_time',
        ]),
      ),
      asc: Schema.optionalKey(Schema.Literal('true')),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      ),
      show_emails: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      stats: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      email: Schema.optionalKey(Schema.String),
      ip: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        id: Schema.Number.check(Schema.isInt()),
        username: Schema.String,
        name: Schema.NullOr(Schema.String),
        avatar_template: Schema.String,
        email: Schema.optionalKey(Schema.String),
        secondary_emails: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        active: Schema.Boolean,
        admin: Schema.Boolean,
        moderator: Schema.Boolean,
        last_seen_at: Schema.NullOr(Schema.String),
        last_emailed_at: Schema.NullOr(Schema.String),
        created_at: Schema.String,
        last_seen_age: Schema.NullOr(Schema.Number),
        last_emailed_age: Schema.NullOr(Schema.Number),
        created_at_age: Schema.NullOr(Schema.Number),
        trust_level: Schema.Number.check(Schema.isInt()),
        manual_locked_trust_level: Schema.NullOr(Schema.String),
        title: Schema.NullOr(Schema.String),
        time_read: Schema.Number.check(Schema.isInt()),
        staged: Schema.Boolean,
        days_visited: Schema.Number.check(Schema.isInt()),
        posts_read_count: Schema.Number.check(Schema.isInt()),
        topics_entered: Schema.Number.check(Schema.isInt()),
        post_count: Schema.Number.check(Schema.isInt()),
      }),
    ).check(Schema.isMinLength(1), Schema.isUnique()),
  ),
})

export const getAdminUsersListFlagJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      flag: Schema.Literals(['active', 'new', 'staff', 'suspended', 'blocked', 'suspect']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(
        Schema.Literals([
          'created',
          'last_emailed',
          'seen',
          'username',
          'email',
          'trust_level',
          'days_visited',
          'posts_read',
          'topics_viewed',
          'posts',
          'read_time',
        ]),
      ),
      asc: Schema.optionalKey(Schema.Literal('true')),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      ),
      show_emails: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      stats: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      email: Schema.optionalKey(Schema.String),
      ip: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        id: Schema.Number.check(Schema.isInt()),
        username: Schema.String,
        name: Schema.NullOr(Schema.String),
        avatar_template: Schema.String,
        email: Schema.optionalKey(Schema.String),
        secondary_emails: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        active: Schema.Boolean,
        admin: Schema.Boolean,
        moderator: Schema.Boolean,
        last_seen_at: Schema.NullOr(Schema.String),
        last_emailed_at: Schema.NullOr(Schema.String),
        created_at: Schema.String,
        last_seen_age: Schema.NullOr(Schema.Number),
        last_emailed_age: Schema.NullOr(Schema.Number),
        created_at_age: Schema.NullOr(Schema.Number),
        trust_level: Schema.Number.check(Schema.isInt()),
        manual_locked_trust_level: Schema.NullOr(Schema.String),
        title: Schema.NullOr(Schema.String),
        time_read: Schema.Number.check(Schema.isInt()),
        staged: Schema.Boolean,
        days_visited: Schema.Number.check(Schema.isInt()),
        posts_read_count: Schema.Number.check(Schema.isInt()),
        topics_entered: Schema.Number.check(Schema.isInt()),
        post_count: Schema.Number.check(Schema.isInt()),
      }),
    ).check(Schema.isMinLength(1), Schema.isUnique()),
  ),
})

export const getCategoriesJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_subcategories: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literal(true))),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        category_list: Schema.StructWithRest(
          Schema.Struct({
            can_create_category: Schema.Boolean,
            can_create_topic: Schema.Boolean,
            categories: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.Number.check(Schema.isInt()),
                  name: Schema.String,
                  color: Schema.String,
                  text_color: Schema.String,
                  style_type: Schema.String,
                  emoji: Schema.NullOr(Schema.String),
                  icon: Schema.NullOr(Schema.String),
                  slug: Schema.String,
                  topic_count: Schema.Number.check(Schema.isInt()),
                  post_count: Schema.Number.check(Schema.isInt()),
                  position: Schema.Number.check(Schema.isInt()),
                  description: Schema.NullOr(Schema.String),
                  description_text: Schema.NullOr(Schema.String),
                  description_excerpt: Schema.NullOr(Schema.String),
                  topic_url: Schema.NullOr(Schema.String),
                  read_restricted: Schema.Boolean,
                  permission: Schema.Number.check(Schema.isInt()),
                  notification_level: Schema.Number.check(Schema.isInt()),
                  can_edit: Schema.Boolean,
                  topic_template: Schema.NullOr(Schema.String),
                  topic_title_placeholder: Schema.NullOr(Schema.String),
                  has_children: Schema.Boolean,
                  subcategory_count: Schema.NullOr(Schema.Number.check(Schema.isInt())),
                  sort_order: Schema.NullOr(Schema.String),
                  sort_ascending: Schema.NullOr(Schema.String),
                  show_subcategory_list: Schema.Boolean,
                  num_featured_topics: Schema.Number.check(Schema.isInt()),
                  default_view: Schema.NullOr(Schema.String),
                  subcategory_list_style: Schema.String,
                  default_top_period: Schema.String,
                  default_list_filter: Schema.String,
                  minimum_required_tags: Schema.Number.check(Schema.isInt()),
                  navigate_to_first_post_after_read: Schema.Boolean,
                  topics_day: Schema.Number.check(Schema.isInt()),
                  topics_week: Schema.Number.check(Schema.isInt()),
                  topics_month: Schema.Number.check(Schema.isInt()),
                  topics_year: Schema.Number.check(Schema.isInt()),
                  topics_all_time: Schema.Number.check(Schema.isInt()),
                  is_uncategorized: Schema.optionalKey(Schema.Boolean),
                  subcategory_ids: Schema.Array(Schema.Unknown),
                  subcategory_list: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
                  uploaded_logo: Schema.NullOr(Schema.String),
                  uploaded_logo_dark: Schema.NullOr(Schema.String),
                  uploaded_background: Schema.NullOr(Schema.String),
                  uploaded_background_dark: Schema.NullOr(Schema.String),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'id',
                      'name',
                      'color',
                      'text_color',
                      'style_type',
                      'emoji',
                      'icon',
                      'slug',
                      'topic_count',
                      'post_count',
                      'position',
                      'description',
                      'description_text',
                      'description_excerpt',
                      'topic_url',
                      'read_restricted',
                      'permission',
                      'notification_level',
                      'can_edit',
                      'topic_template',
                      'topic_title_placeholder',
                      'has_children',
                      'subcategory_count',
                      'sort_order',
                      'sort_ascending',
                      'show_subcategory_list',
                      'num_featured_topics',
                      'default_view',
                      'subcategory_list_style',
                      'default_top_period',
                      'default_list_filter',
                      'minimum_required_tags',
                      'navigate_to_first_post_after_read',
                      'topics_day',
                      'topics_week',
                      'topics_month',
                      'topics_year',
                      'topics_all_time',
                      'is_uncategorized',
                      'subcategory_ids',
                      'subcategory_list',
                      'uploaded_logo',
                      'uploaded_logo_dark',
                      'uploaded_background',
                      'uploaded_background_dark',
                    ].includes(key),
                  ),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['can_create_category', 'can_create_topic', 'categories'].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['category_list'].includes(key)),
      ),
    ),
  ),
})

export const postCategoriesJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        name: Schema.String,
        color: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['49d9e9'] })),
        text_color: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['f0fcfd'] })),
        style_type: Schema.optionalKey(Schema.String),
        emoji: Schema.optionalKey(Schema.String),
        icon: Schema.optionalKey(Schema.String),
        parent_category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        allow_badges: Schema.optionalKey(Schema.Boolean),
        slug: Schema.optionalKey(Schema.String),
        topic_featured_links_allowed: Schema.optionalKey(Schema.Boolean),
        permissions: Schema.optionalKey(
          Schema.Struct({
            everyone: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
            ),
            staff: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        search_priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        form_template_ids: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        category_localizations: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The unique identifier for an existing localization.\nMust be included otherwise the record will be deleted.',
                }),
              ),
              locale: Schema.String.annotate({
                description:
                  "The locale for the localization, e.g., 'en',\n'zh_CN'. Locale should be in the list of SiteSetting.content_localization_supported_locales.",
              }),
              name: Schema.String.annotate({
                description: 'The name of the category in the specified locale.',
              }),
              description: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description excerpt of the category in the\nspecified locale.',
                }),
              ),
            }),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'name',
            'color',
            'text_color',
            'style_type',
            'emoji',
            'icon',
            'parent_category_id',
            'allow_badges',
            'slug',
            'topic_featured_links_allowed',
            'permissions',
            'search_priority',
            'form_template_ids',
            'category_localizations',
          ].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        category: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt()),
            name: Schema.String,
            color: Schema.String,
            text_color: Schema.String,
            style_type: Schema.String,
            emoji: Schema.NullOr(Schema.String),
            icon: Schema.NullOr(Schema.String),
            slug: Schema.String,
            locale: Schema.optionalKey(Schema.NullOr(Schema.String)),
            topic_count: Schema.Number.check(Schema.isInt()),
            post_count: Schema.Number.check(Schema.isInt()),
            position: Schema.Number.check(Schema.isInt()),
            description: Schema.NullOr(Schema.String),
            description_text: Schema.NullOr(Schema.String),
            description_excerpt: Schema.NullOr(Schema.String),
            topic_url: Schema.NullOr(Schema.String),
            read_restricted: Schema.Boolean,
            permission: Schema.NullOr(Schema.Number.check(Schema.isInt())),
            notification_level: Schema.Number.check(Schema.isInt()),
            can_edit: Schema.Boolean,
            topic_template: Schema.NullOr(Schema.String),
            topic_title_placeholder: Schema.NullOr(Schema.String),
            form_template_ids: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            has_children: Schema.NullOr(Schema.Boolean),
            subcategory_count: Schema.NullOr(Schema.Number.check(Schema.isInt())),
            sort_order: Schema.NullOr(Schema.String),
            sort_ascending: Schema.NullOr(Schema.String),
            show_subcategory_list: Schema.Boolean,
            num_featured_topics: Schema.Number.check(Schema.isInt()),
            default_view: Schema.NullOr(Schema.String),
            subcategory_list_style: Schema.String,
            default_top_period: Schema.String,
            default_list_filter: Schema.String,
            minimum_required_tags: Schema.Number.check(Schema.isInt()),
            navigate_to_first_post_after_read: Schema.Boolean,
            custom_fields: Schema.StructWithRest(Schema.Struct({}), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
            allowed_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            allowed_tag_groups: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            allow_global_tags: Schema.optionalKey(Schema.Boolean),
            required_tag_groups: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  name: Schema.String,
                  min_count: Schema.Number.check(Schema.isInt()),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['name', 'min_count'].includes(key)),
                ),
              ),
            ),
            category_setting: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  auto_bump_cooldown_days: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  num_auto_bump_daily: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())),
                  ),
                  require_reply_approval: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                  require_topic_approval: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                  nested_replies_default: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                  topic_posting_review_mode: Schema.optionalKey(Schema.String),
                  reply_posting_review_mode: Schema.optionalKey(Schema.String),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'auto_bump_cooldown_days',
                      'num_auto_bump_daily',
                      'require_reply_approval',
                      'require_topic_approval',
                      'nested_replies_default',
                      'topic_posting_review_mode',
                      'reply_posting_review_mode',
                    ].includes(key),
                  ),
                ),
              ),
            ),
            category_localizations: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            read_only_banner: Schema.NullOr(Schema.String),
            permission_groups: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({ id: Schema.Number.check(Schema.isInt()), name: Schema.String }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['id', 'name'].includes(key)),
                  ),
                ),
              ),
            ),
            available_groups: Schema.Array(Schema.Unknown),
            auto_close_hours: Schema.NullOr(Schema.String),
            auto_close_based_on_last_post: Schema.Boolean,
            allow_unlimited_owner_edits_on_first_post: Schema.Boolean,
            default_slow_mode_seconds: Schema.NullOr(Schema.String),
            group_permissions: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  permission_type: Schema.Number.check(Schema.isInt()),
                  group_name: Schema.String,
                  group_id: Schema.Number.check(Schema.isInt()),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['permission_type', 'group_name', 'group_id'].includes(key),
                  ),
                ),
              ),
            ),
            email_in: Schema.NullOr(Schema.String),
            email_in_allow_strangers: Schema.Boolean,
            mailinglist_mirror: Schema.Boolean,
            all_topics_wiki: Schema.Boolean,
            can_delete: Schema.Boolean,
            allow_badges: Schema.Boolean,
            topic_featured_link_allowed: Schema.Boolean,
            search_priority: Schema.Number.check(Schema.isInt()),
            topic_posting_review_group_ids: Schema.Array(Schema.Number.check(Schema.isInt())),
            reply_posting_review_group_ids: Schema.Array(Schema.Number.check(Schema.isInt())),
            uploaded_logo: Schema.NullOr(Schema.String),
            uploaded_logo_dark: Schema.NullOr(Schema.String),
            uploaded_background: Schema.NullOr(Schema.String),
            uploaded_background_dark: Schema.NullOr(Schema.String),
            category_types: Schema.optionalKey(Schema.Struct({})),
            category_type_settings: Schema.optionalKey(Schema.Struct({})),
            available_category_types: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.String,
                    name: Schema.String,
                    title: Schema.String,
                    description: Schema.String,
                    icon: Schema.String,
                    svg_icon: Schema.NullOr(Schema.String),
                    available: Schema.Boolean,
                    visible: Schema.Boolean,
                    configuration_schema: Schema.Struct({}),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'id',
                        'name',
                        'title',
                        'description',
                        'icon',
                        'svg_icon',
                        'available',
                        'visible',
                        'configuration_schema',
                      ].includes(key),
                    ),
                  ),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'id',
                'name',
                'color',
                'text_color',
                'style_type',
                'emoji',
                'icon',
                'slug',
                'locale',
                'topic_count',
                'post_count',
                'position',
                'description',
                'description_text',
                'description_excerpt',
                'topic_url',
                'read_restricted',
                'permission',
                'notification_level',
                'can_edit',
                'topic_template',
                'topic_title_placeholder',
                'form_template_ids',
                'has_children',
                'subcategory_count',
                'sort_order',
                'sort_ascending',
                'show_subcategory_list',
                'num_featured_topics',
                'default_view',
                'subcategory_list_style',
                'default_top_period',
                'default_list_filter',
                'minimum_required_tags',
                'navigate_to_first_post_after_read',
                'custom_fields',
                'allowed_tags',
                'allowed_tag_groups',
                'allow_global_tags',
                'required_tag_groups',
                'category_setting',
                'category_localizations',
                'read_only_banner',
                'permission_groups',
                'available_groups',
                'auto_close_hours',
                'auto_close_based_on_last_post',
                'allow_unlimited_owner_edits_on_first_post',
                'default_slow_mode_seconds',
                'group_permissions',
                'email_in',
                'email_in_allow_strangers',
                'mailinglist_mirror',
                'all_topics_wiki',
                'can_delete',
                'allow_badges',
                'topic_featured_link_allowed',
                'search_priority',
                'topic_posting_review_group_ids',
                'reply_posting_review_group_ids',
                'uploaded_logo',
                'uploaded_logo_dark',
                'uploaded_background',
                'uploaded_background_dark',
                'category_types',
                'category_type_settings',
                'available_category_types',
              ].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['category'].includes(key))),
    ),
  ),
})

export const putCategoriesIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        name: Schema.String,
        color: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['49d9e9'] })),
        text_color: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['f0fcfd'] })),
        style_type: Schema.optionalKey(Schema.String),
        emoji: Schema.optionalKey(Schema.String),
        icon: Schema.optionalKey(Schema.String),
        parent_category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        allow_badges: Schema.optionalKey(Schema.Boolean),
        slug: Schema.optionalKey(Schema.String),
        topic_featured_links_allowed: Schema.optionalKey(Schema.Boolean),
        permissions: Schema.optionalKey(
          Schema.Struct({
            everyone: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
            ),
            staff: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
        ),
        search_priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        form_template_ids: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        category_localizations: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The unique identifier for an existing localization.\nMust be included otherwise the record will be deleted.',
                }),
              ),
              locale: Schema.String.annotate({
                description:
                  "The locale for the localization, e.g., 'en',\n'zh_CN'. Locale should be in the list of SiteSetting.content_localization_supported_locales.",
              }),
              name: Schema.String.annotate({
                description: 'The name of the category in the specified locale.',
              }),
              description: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description excerpt of the category in the\nspecified locale.',
                }),
              ),
            }),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'name',
            'color',
            'text_color',
            'style_type',
            'emoji',
            'icon',
            'parent_category_id',
            'allow_badges',
            'slug',
            'topic_featured_links_allowed',
            'permissions',
            'search_priority',
            'form_template_ids',
            'category_localizations',
          ].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        success: Schema.String,
        category: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt()),
            name: Schema.String,
            color: Schema.String,
            text_color: Schema.String,
            style_type: Schema.optionalKey(Schema.String),
            emoji: Schema.optionalKey(Schema.NullOr(Schema.String)),
            icon: Schema.optionalKey(Schema.NullOr(Schema.String)),
            slug: Schema.String,
            locale: Schema.optionalKey(Schema.NullOr(Schema.String)),
            topic_count: Schema.Number.check(Schema.isInt()),
            post_count: Schema.Number.check(Schema.isInt()),
            position: Schema.Number.check(Schema.isInt()),
            description: Schema.NullOr(Schema.String),
            description_text: Schema.NullOr(Schema.String),
            description_excerpt: Schema.NullOr(Schema.String),
            topic_url: Schema.NullOr(Schema.String),
            read_restricted: Schema.Boolean,
            permission: Schema.NullOr(Schema.Number.check(Schema.isInt())),
            notification_level: Schema.Number.check(Schema.isInt()),
            can_edit: Schema.Boolean,
            topic_template: Schema.NullOr(Schema.String),
            topic_title_placeholder: Schema.NullOr(Schema.String),
            form_template_ids: Schema.Array(Schema.Unknown),
            has_children: Schema.NullOr(Schema.Boolean),
            subcategory_count: Schema.NullOr(Schema.Number.check(Schema.isInt())),
            sort_order: Schema.NullOr(Schema.String),
            sort_ascending: Schema.NullOr(Schema.String),
            show_subcategory_list: Schema.Boolean,
            num_featured_topics: Schema.Number.check(Schema.isInt()),
            default_view: Schema.NullOr(Schema.String),
            subcategory_list_style: Schema.String,
            default_top_period: Schema.String,
            default_list_filter: Schema.String,
            minimum_required_tags: Schema.Number.check(Schema.isInt()),
            navigate_to_first_post_after_read: Schema.Boolean,
            custom_fields: Schema.StructWithRest(Schema.Struct({}), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
            allowed_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            allowed_tag_groups: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            allow_global_tags: Schema.optionalKey(Schema.Boolean),
            required_tag_groups: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  name: Schema.String,
                  min_count: Schema.Number.check(Schema.isInt()),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['name', 'min_count'].includes(key)),
                ),
              ),
            ),
            category_setting: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  auto_bump_cooldown_days: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  num_auto_bump_daily: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())),
                  ),
                  require_reply_approval: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                  require_topic_approval: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                  nested_replies_default: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                  topic_posting_review_mode: Schema.optionalKey(Schema.String),
                  reply_posting_review_mode: Schema.optionalKey(Schema.String),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'auto_bump_cooldown_days',
                      'num_auto_bump_daily',
                      'require_reply_approval',
                      'require_topic_approval',
                      'nested_replies_default',
                      'topic_posting_review_mode',
                      'reply_posting_review_mode',
                    ].includes(key),
                  ),
                ),
              ),
            ),
            category_localizations: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            read_only_banner: Schema.NullOr(Schema.String),
            permission_groups: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({ id: Schema.Number.check(Schema.isInt()), name: Schema.String }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['id', 'name'].includes(key)),
                  ),
                ),
              ),
            ),
            available_groups: Schema.Array(Schema.Unknown),
            auto_close_hours: Schema.NullOr(Schema.String),
            auto_close_based_on_last_post: Schema.Boolean,
            allow_unlimited_owner_edits_on_first_post: Schema.Boolean,
            default_slow_mode_seconds: Schema.NullOr(Schema.String),
            group_permissions: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  permission_type: Schema.Number.check(Schema.isInt()),
                  group_name: Schema.String,
                  group_id: Schema.Number.check(Schema.isInt()),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['permission_type', 'group_name', 'group_id'].includes(key),
                  ),
                ),
              ),
            ),
            email_in: Schema.NullOr(Schema.String),
            email_in_allow_strangers: Schema.Boolean,
            mailinglist_mirror: Schema.Boolean,
            all_topics_wiki: Schema.Boolean,
            can_delete: Schema.Boolean,
            allow_badges: Schema.Boolean,
            topic_featured_link_allowed: Schema.Boolean,
            search_priority: Schema.Number.check(Schema.isInt()),
            topic_posting_review_group_ids: Schema.Array(Schema.Number.check(Schema.isInt())),
            reply_posting_review_group_ids: Schema.Array(Schema.Number.check(Schema.isInt())),
            uploaded_logo: Schema.NullOr(Schema.String),
            uploaded_logo_dark: Schema.NullOr(Schema.String),
            uploaded_background: Schema.NullOr(Schema.String),
            uploaded_background_dark: Schema.NullOr(Schema.String),
            category_types: Schema.optionalKey(Schema.Struct({})),
            category_type_settings: Schema.optionalKey(Schema.Struct({})),
            available_category_types: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.String,
                    name: Schema.String,
                    title: Schema.String,
                    description: Schema.String,
                    icon: Schema.String,
                    svg_icon: Schema.NullOr(Schema.String),
                    available: Schema.Boolean,
                    visible: Schema.Boolean,
                    configuration_schema: Schema.Struct({}),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'id',
                        'name',
                        'title',
                        'description',
                        'icon',
                        'svg_icon',
                        'available',
                        'visible',
                        'configuration_schema',
                      ].includes(key),
                    ),
                  ),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'id',
                'name',
                'color',
                'text_color',
                'style_type',
                'emoji',
                'icon',
                'slug',
                'locale',
                'topic_count',
                'post_count',
                'position',
                'description',
                'description_text',
                'description_excerpt',
                'topic_url',
                'read_restricted',
                'permission',
                'notification_level',
                'can_edit',
                'topic_template',
                'topic_title_placeholder',
                'form_template_ids',
                'has_children',
                'subcategory_count',
                'sort_order',
                'sort_ascending',
                'show_subcategory_list',
                'num_featured_topics',
                'default_view',
                'subcategory_list_style',
                'default_top_period',
                'default_list_filter',
                'minimum_required_tags',
                'navigate_to_first_post_after_read',
                'custom_fields',
                'allowed_tags',
                'allowed_tag_groups',
                'allow_global_tags',
                'required_tag_groups',
                'category_setting',
                'category_localizations',
                'read_only_banner',
                'permission_groups',
                'available_groups',
                'auto_close_hours',
                'auto_close_based_on_last_post',
                'allow_unlimited_owner_edits_on_first_post',
                'default_slow_mode_seconds',
                'group_permissions',
                'email_in',
                'email_in_allow_strangers',
                'mailinglist_mirror',
                'all_topics_wiki',
                'can_delete',
                'allow_badges',
                'topic_featured_link_allowed',
                'search_priority',
                'topic_posting_review_group_ids',
                'reply_posting_review_group_ids',
                'uploaded_logo',
                'uploaded_logo_dark',
                'uploaded_background',
                'uploaded_background_dark',
                'category_types',
                'category_type_settings',
                'available_category_types',
              ].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['success', 'category'].includes(key)),
      ),
    ),
  ),
})

export const getCSlugIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      slug: Schema.String,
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        users: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.Number.check(Schema.isInt()),
                username: Schema.String,
                name: Schema.String,
                avatar_template: Schema.String,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['id', 'username', 'name', 'avatar_template'].includes(key),
                ),
              ),
            ),
          ),
        ),
        primary_groups: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        topic_list: Schema.StructWithRest(
          Schema.Struct({
            filter: Schema.optionalKey(Schema.String),
            can_create_topic: Schema.Boolean,
            per_page: Schema.Number.check(Schema.isInt()),
            top_tags: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.Number.check(Schema.isInt()),
                  name: Schema.String,
                  slug: Schema.String,
                }),
              ),
            ),
            topics: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.Number.check(Schema.isInt()),
                  title: Schema.String,
                  fancy_title: Schema.String,
                  slug: Schema.String,
                  posts_count: Schema.Number.check(Schema.isInt()),
                  reply_count: Schema.Number.check(Schema.isInt()),
                  highest_post_number: Schema.Number.check(Schema.isInt()),
                  image_url: Schema.NullOr(Schema.String),
                  created_at: Schema.String,
                  last_posted_at: Schema.String,
                  bumped: Schema.Boolean,
                  bumped_at: Schema.String,
                  archetype: Schema.String,
                  unseen: Schema.Boolean,
                  pinned: Schema.Boolean,
                  unpinned: Schema.NullOr(Schema.String),
                  excerpt: Schema.String,
                  visible: Schema.Boolean,
                  closed: Schema.Boolean,
                  archived: Schema.Boolean,
                  bookmarked: Schema.NullOr(Schema.String),
                  liked: Schema.NullOr(Schema.String),
                  views: Schema.Number.check(Schema.isInt()),
                  like_count: Schema.Number.check(Schema.isInt()),
                  has_summary: Schema.Boolean,
                  last_poster_username: Schema.String,
                  category_id: Schema.Number.check(Schema.isInt()),
                  pinned_globally: Schema.Boolean,
                  featured_link: Schema.NullOr(Schema.String),
                  posters: Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        extras: Schema.String,
                        description: Schema.String,
                        user_id: Schema.Number.check(Schema.isInt()),
                        primary_group_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['extras', 'description', 'user_id', 'primary_group_id'].includes(key),
                        ),
                      ),
                    ),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'id',
                      'title',
                      'fancy_title',
                      'slug',
                      'posts_count',
                      'reply_count',
                      'highest_post_number',
                      'image_url',
                      'created_at',
                      'last_posted_at',
                      'bumped',
                      'bumped_at',
                      'archetype',
                      'unseen',
                      'pinned',
                      'unpinned',
                      'excerpt',
                      'visible',
                      'closed',
                      'archived',
                      'bookmarked',
                      'liked',
                      'views',
                      'like_count',
                      'has_summary',
                      'last_poster_username',
                      'category_id',
                      'pinned_globally',
                      'featured_link',
                      'posters',
                    ].includes(key),
                  ),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['filter', 'can_create_topic', 'per_page', 'top_tags', 'topics'].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['users', 'primary_groups', 'topic_list'].includes(key)),
      ),
    ),
  ),
})

export const getCIdShowJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        category: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt()),
            name: Schema.String,
            color: Schema.String,
            text_color: Schema.String,
            style_type: Schema.String,
            emoji: Schema.NullOr(Schema.String),
            icon: Schema.NullOr(Schema.String),
            slug: Schema.String,
            locale: Schema.optionalKey(Schema.NullOr(Schema.String)),
            topic_count: Schema.Number.check(Schema.isInt()),
            post_count: Schema.Number.check(Schema.isInt()),
            position: Schema.Number.check(Schema.isInt()),
            description: Schema.NullOr(Schema.String),
            description_text: Schema.NullOr(Schema.String),
            description_excerpt: Schema.NullOr(Schema.String),
            topic_url: Schema.NullOr(Schema.String),
            read_restricted: Schema.Boolean,
            permission: Schema.NullOr(Schema.Number.check(Schema.isInt())),
            notification_level: Schema.Number.check(Schema.isInt()),
            can_edit: Schema.Boolean,
            topic_template: Schema.NullOr(Schema.String),
            topic_title_placeholder: Schema.NullOr(Schema.String),
            form_template_ids: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            has_children: Schema.NullOr(Schema.Boolean),
            subcategory_count: Schema.NullOr(Schema.Number.check(Schema.isInt())),
            sort_order: Schema.NullOr(Schema.String),
            sort_ascending: Schema.NullOr(Schema.String),
            show_subcategory_list: Schema.Boolean,
            num_featured_topics: Schema.Number.check(Schema.isInt()),
            default_view: Schema.NullOr(Schema.String),
            subcategory_list_style: Schema.String,
            default_top_period: Schema.String,
            default_list_filter: Schema.String,
            minimum_required_tags: Schema.Number.check(Schema.isInt()),
            navigate_to_first_post_after_read: Schema.Boolean,
            custom_fields: Schema.StructWithRest(Schema.Struct({}), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
            allowed_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            allowed_tag_groups: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            allow_global_tags: Schema.optionalKey(Schema.Boolean),
            required_tag_groups: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  name: Schema.String,
                  min_count: Schema.Number.check(Schema.isInt()),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['name', 'min_count'].includes(key)),
                ),
              ),
            ),
            category_setting: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  auto_bump_cooldown_days: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  num_auto_bump_daily: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())),
                  ),
                  require_reply_approval: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                  require_topic_approval: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                  nested_replies_default: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
                  topic_posting_review_mode: Schema.optionalKey(Schema.String),
                  reply_posting_review_mode: Schema.optionalKey(Schema.String),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'auto_bump_cooldown_days',
                      'num_auto_bump_daily',
                      'require_reply_approval',
                      'require_topic_approval',
                      'nested_replies_default',
                      'topic_posting_review_mode',
                      'reply_posting_review_mode',
                    ].includes(key),
                  ),
                ),
              ),
            ),
            category_localizations: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            read_only_banner: Schema.NullOr(Schema.String),
            permission_groups: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({ id: Schema.Number.check(Schema.isInt()), name: Schema.String }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['id', 'name'].includes(key)),
                  ),
                ),
              ),
            ),
            available_groups: Schema.Array(Schema.Unknown),
            auto_close_hours: Schema.NullOr(Schema.String),
            auto_close_based_on_last_post: Schema.Boolean,
            allow_unlimited_owner_edits_on_first_post: Schema.Boolean,
            default_slow_mode_seconds: Schema.NullOr(Schema.String),
            group_permissions: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  permission_type: Schema.Number.check(Schema.isInt()),
                  group_name: Schema.String,
                  group_id: Schema.Number.check(Schema.isInt()),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['permission_type', 'group_name', 'group_id'].includes(key),
                  ),
                ),
              ),
            ),
            email_in: Schema.NullOr(Schema.String),
            email_in_allow_strangers: Schema.Boolean,
            mailinglist_mirror: Schema.Boolean,
            all_topics_wiki: Schema.Boolean,
            can_delete: Schema.Boolean,
            allow_badges: Schema.Boolean,
            topic_featured_link_allowed: Schema.Boolean,
            search_priority: Schema.Number.check(Schema.isInt()),
            topic_posting_review_group_ids: Schema.Array(Schema.Number.check(Schema.isInt())),
            reply_posting_review_group_ids: Schema.Array(Schema.Number.check(Schema.isInt())),
            uploaded_logo: Schema.NullOr(Schema.String),
            uploaded_logo_dark: Schema.NullOr(Schema.String),
            uploaded_background: Schema.NullOr(Schema.String),
            uploaded_background_dark: Schema.NullOr(Schema.String),
            category_types: Schema.optionalKey(Schema.Struct({})),
            category_type_settings: Schema.optionalKey(Schema.Struct({})),
            available_category_types: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.String,
                    name: Schema.String,
                    title: Schema.String,
                    description: Schema.String,
                    icon: Schema.String,
                    svg_icon: Schema.NullOr(Schema.String),
                    available: Schema.Boolean,
                    visible: Schema.Boolean,
                    configuration_schema: Schema.Struct({}),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'id',
                        'name',
                        'title',
                        'description',
                        'icon',
                        'svg_icon',
                        'available',
                        'visible',
                        'configuration_schema',
                      ].includes(key),
                    ),
                  ),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'id',
                'name',
                'color',
                'text_color',
                'style_type',
                'emoji',
                'icon',
                'slug',
                'locale',
                'topic_count',
                'post_count',
                'position',
                'description',
                'description_text',
                'description_excerpt',
                'topic_url',
                'read_restricted',
                'permission',
                'notification_level',
                'can_edit',
                'topic_template',
                'topic_title_placeholder',
                'form_template_ids',
                'has_children',
                'subcategory_count',
                'sort_order',
                'sort_ascending',
                'show_subcategory_list',
                'num_featured_topics',
                'default_view',
                'subcategory_list_style',
                'default_top_period',
                'default_list_filter',
                'minimum_required_tags',
                'navigate_to_first_post_after_read',
                'custom_fields',
                'allowed_tags',
                'allowed_tag_groups',
                'allow_global_tags',
                'required_tag_groups',
                'category_setting',
                'category_localizations',
                'read_only_banner',
                'permission_groups',
                'available_groups',
                'auto_close_hours',
                'auto_close_based_on_last_post',
                'allow_unlimited_owner_edits_on_first_post',
                'default_slow_mode_seconds',
                'group_permissions',
                'email_in',
                'email_in_allow_strangers',
                'mailinglist_mirror',
                'all_topics_wiki',
                'can_delete',
                'allow_badges',
                'topic_featured_link_allowed',
                'search_priority',
                'topic_posting_review_group_ids',
                'reply_posting_review_group_ids',
                'uploaded_logo',
                'uploaded_logo_dark',
                'uploaded_background',
                'uploaded_background_dark',
                'category_types',
                'category_type_settings',
                'available_category_types',
              ].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['category'].includes(key))),
    ),
  ),
})

export const getGroupsNameJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        group: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt()),
            automatic: Schema.Boolean,
            name: Schema.String,
            user_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            mentionable_level: Schema.Number.check(Schema.isInt()),
            messageable_level: Schema.Number.check(Schema.isInt()),
            visibility_level: Schema.Number.check(Schema.isInt()),
            primary_group: Schema.Boolean,
            title: Schema.NullOr(Schema.String),
            grant_trust_level: Schema.NullOr(Schema.String),
            incoming_email: Schema.NullOr(Schema.String),
            has_messages: Schema.Boolean,
            flair_url: Schema.NullOr(Schema.String),
            flair_bg_color: Schema.NullOr(Schema.String),
            flair_color: Schema.NullOr(Schema.String),
            bio_raw: Schema.NullOr(Schema.String),
            bio_cooked: Schema.NullOr(Schema.String),
            bio_excerpt: Schema.NullOr(Schema.String),
            public_admission: Schema.Boolean,
            public_exit: Schema.Boolean,
            allow_membership_requests: Schema.Boolean,
            full_name: Schema.NullOr(Schema.String),
            default_notification_level: Schema.Number.check(Schema.isInt()),
            membership_request_template: Schema.NullOr(Schema.String),
            is_group_user: Schema.Boolean,
            members_visibility_level: Schema.Number.check(Schema.isInt()),
            can_see_members: Schema.Boolean,
            can_admin_group: Schema.Boolean,
            can_edit_group: Schema.optionalKey(Schema.Boolean),
            publish_read_state: Schema.Boolean,
            is_group_owner_display: Schema.Boolean,
            mentionable: Schema.Boolean,
            messageable: Schema.Boolean,
            automatic_membership_email_domains: Schema.NullOr(Schema.String),
            smtp_updated_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
            smtp_updated_by: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
            smtp_enabled: Schema.optionalKey(Schema.Boolean),
            smtp_server: Schema.NullOr(Schema.String),
            smtp_port: Schema.NullOr(Schema.String),
            smtp_ssl_mode: Schema.NullOr(Schema.Number.check(Schema.isInt())),
            email_username: Schema.NullOr(Schema.String),
            email_from_alias: Schema.optionalKey(Schema.NullOr(Schema.String)),
            email_password: Schema.NullOr(Schema.String),
            message_count: Schema.Number.check(Schema.isInt()),
            allow_unknown_sender_topic_replies: Schema.Boolean,
            associated_group_ids: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            watching_category_ids: Schema.Array(Schema.Unknown),
            tracking_category_ids: Schema.Array(Schema.Unknown),
            watching_first_post_category_ids: Schema.Array(Schema.Unknown),
            regular_category_ids: Schema.Array(Schema.Unknown),
            muted_category_ids: Schema.Array(Schema.Unknown),
            watching_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            watching_first_post_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            tracking_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            regular_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            muted_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'id',
                'automatic',
                'name',
                'user_count',
                'mentionable_level',
                'messageable_level',
                'visibility_level',
                'primary_group',
                'title',
                'grant_trust_level',
                'incoming_email',
                'has_messages',
                'flair_url',
                'flair_bg_color',
                'flair_color',
                'bio_raw',
                'bio_cooked',
                'bio_excerpt',
                'public_admission',
                'public_exit',
                'allow_membership_requests',
                'full_name',
                'default_notification_level',
                'membership_request_template',
                'is_group_user',
                'members_visibility_level',
                'can_see_members',
                'can_admin_group',
                'can_edit_group',
                'publish_read_state',
                'is_group_owner_display',
                'mentionable',
                'messageable',
                'automatic_membership_email_domains',
                'smtp_updated_at',
                'smtp_updated_by',
                'smtp_enabled',
                'smtp_server',
                'smtp_port',
                'smtp_ssl_mode',
                'email_username',
                'email_from_alias',
                'email_password',
                'message_count',
                'allow_unknown_sender_topic_replies',
                'associated_group_ids',
                'watching_category_ids',
                'tracking_category_ids',
                'watching_first_post_category_ids',
                'regular_category_ids',
                'muted_category_ids',
                'watching_tags',
                'watching_first_post_tags',
                'tracking_tags',
                'regular_tags',
                'muted_tags',
              ].includes(key),
            ),
          ),
        ),
        extras: Schema.StructWithRest(
          Schema.Struct({ visible_group_names: Schema.Array(Schema.Unknown) }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['visible_group_names'].includes(key)),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['group', 'extras'].includes(key)),
      ),
    ),
  ),
})

export const putGroupsIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        group: Schema.StructWithRest(
          Schema.Struct({
            name: Schema.String,
            full_name: Schema.optionalKey(Schema.String),
            bio_raw: Schema.optionalKey(Schema.String.annotate({ description: 'About Group' })),
            usernames: Schema.optionalKey(
              Schema.String.annotate({ description: 'comma,separated' }),
            ),
            owner_usernames: Schema.optionalKey(
              Schema.String.annotate({ description: 'comma,separated' }),
            ),
            automatic_membership_email_domains: Schema.optionalKey(
              Schema.String.annotate({ description: 'pipe|separated' }),
            ),
            visibility_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            primary_group: Schema.optionalKey(Schema.Boolean),
            flair_icon: Schema.optionalKey(Schema.String),
            flair_upload_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            flair_bg_color: Schema.optionalKey(Schema.String),
            public_admission: Schema.optionalKey(Schema.Boolean),
            public_exit: Schema.optionalKey(Schema.Boolean),
            default_notification_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            muted_category_ids: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())),
            ),
            regular_category_ids: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())),
            ),
            watching_category_ids: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())),
            ),
            tracking_category_ids: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())),
            ),
            watching_first_post_category_ids: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'name',
                'full_name',
                'bio_raw',
                'usernames',
                'owner_usernames',
                'automatic_membership_email_domains',
                'visibility_level',
                'primary_group',
                'flair_icon',
                'flair_upload_id',
                'flair_bg_color',
                'public_admission',
                'public_exit',
                'default_notification_level',
                'muted_category_ids',
                'regular_category_ids',
                'watching_category_ids',
                'tracking_category_ids',
                'watching_first_post_category_ids',
              ].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['group'].includes(key))),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ success: Schema.String.annotate({ jsonSchemaExamples: ['OK'] }) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['success'].includes(key))),
    ),
  ),
})

export const getGroupsByIdIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        group: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt()),
            automatic: Schema.Boolean,
            name: Schema.String,
            user_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            mentionable_level: Schema.Number.check(Schema.isInt()),
            messageable_level: Schema.Number.check(Schema.isInt()),
            visibility_level: Schema.Number.check(Schema.isInt()),
            primary_group: Schema.Boolean,
            title: Schema.NullOr(Schema.String),
            grant_trust_level: Schema.NullOr(Schema.String),
            incoming_email: Schema.NullOr(Schema.String),
            has_messages: Schema.Boolean,
            flair_url: Schema.NullOr(Schema.String),
            flair_bg_color: Schema.NullOr(Schema.String),
            flair_color: Schema.NullOr(Schema.String),
            bio_raw: Schema.NullOr(Schema.String),
            bio_cooked: Schema.NullOr(Schema.String),
            bio_excerpt: Schema.NullOr(Schema.String),
            public_admission: Schema.Boolean,
            public_exit: Schema.Boolean,
            allow_membership_requests: Schema.Boolean,
            full_name: Schema.NullOr(Schema.String),
            default_notification_level: Schema.Number.check(Schema.isInt()),
            membership_request_template: Schema.NullOr(Schema.String),
            is_group_user: Schema.Boolean,
            members_visibility_level: Schema.Number.check(Schema.isInt()),
            can_see_members: Schema.Boolean,
            can_admin_group: Schema.Boolean,
            can_edit_group: Schema.optionalKey(Schema.Boolean),
            publish_read_state: Schema.Boolean,
            is_group_owner_display: Schema.Boolean,
            mentionable: Schema.Boolean,
            messageable: Schema.Boolean,
            automatic_membership_email_domains: Schema.NullOr(Schema.String),
            smtp_updated_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
            smtp_updated_by: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
            smtp_enabled: Schema.optionalKey(Schema.Boolean),
            smtp_server: Schema.NullOr(Schema.String),
            smtp_port: Schema.NullOr(Schema.String),
            smtp_ssl_mode: Schema.NullOr(Schema.Number.check(Schema.isInt())),
            email_username: Schema.NullOr(Schema.String),
            email_from_alias: Schema.optionalKey(Schema.NullOr(Schema.String)),
            email_password: Schema.NullOr(Schema.String),
            message_count: Schema.Number.check(Schema.isInt()),
            allow_unknown_sender_topic_replies: Schema.Boolean,
            associated_group_ids: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            watching_category_ids: Schema.Array(Schema.Unknown),
            tracking_category_ids: Schema.Array(Schema.Unknown),
            watching_first_post_category_ids: Schema.Array(Schema.Unknown),
            regular_category_ids: Schema.Array(Schema.Unknown),
            muted_category_ids: Schema.Array(Schema.Unknown),
            watching_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            watching_first_post_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            tracking_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            regular_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            muted_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'id',
                'automatic',
                'name',
                'user_count',
                'mentionable_level',
                'messageable_level',
                'visibility_level',
                'primary_group',
                'title',
                'grant_trust_level',
                'incoming_email',
                'has_messages',
                'flair_url',
                'flair_bg_color',
                'flair_color',
                'bio_raw',
                'bio_cooked',
                'bio_excerpt',
                'public_admission',
                'public_exit',
                'allow_membership_requests',
                'full_name',
                'default_notification_level',
                'membership_request_template',
                'is_group_user',
                'members_visibility_level',
                'can_see_members',
                'can_admin_group',
                'can_edit_group',
                'publish_read_state',
                'is_group_owner_display',
                'mentionable',
                'messageable',
                'automatic_membership_email_domains',
                'smtp_updated_at',
                'smtp_updated_by',
                'smtp_enabled',
                'smtp_server',
                'smtp_port',
                'smtp_ssl_mode',
                'email_username',
                'email_from_alias',
                'email_password',
                'message_count',
                'allow_unknown_sender_topic_replies',
                'associated_group_ids',
                'watching_category_ids',
                'tracking_category_ids',
                'watching_first_post_category_ids',
                'regular_category_ids',
                'muted_category_ids',
                'watching_tags',
                'watching_first_post_tags',
                'tracking_tags',
                'regular_tags',
                'muted_tags',
              ].includes(key),
            ),
          ),
        ),
        extras: Schema.StructWithRest(
          Schema.Struct({ visible_group_names: Schema.Array(Schema.Unknown) }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['visible_group_names'].includes(key)),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['group', 'extras'].includes(key)),
      ),
    ),
  ),
})

export const getGroupsNameMembersJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        members: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              username: Schema.String,
              name: Schema.NullOr(Schema.String),
              avatar_template: Schema.String,
              title: Schema.NullOr(Schema.String),
              last_posted_at: Schema.String,
              last_seen_at: Schema.String,
              added_at: Schema.String,
              timezone: Schema.String,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'id',
                  'username',
                  'name',
                  'avatar_template',
                  'title',
                  'last_posted_at',
                  'last_seen_at',
                  'added_at',
                  'timezone',
                ].includes(key),
              ),
            ),
          ),
        ),
        owners: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              username: Schema.String,
              name: Schema.NullOr(Schema.String),
              avatar_template: Schema.String,
              title: Schema.NullOr(Schema.String),
              last_posted_at: Schema.String,
              last_seen_at: Schema.String,
              added_at: Schema.String,
              timezone: Schema.String,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'id',
                  'username',
                  'name',
                  'avatar_template',
                  'title',
                  'last_posted_at',
                  'last_seen_at',
                  'added_at',
                  'timezone',
                ].includes(key),
              ),
            ),
          ),
        ),
        meta: Schema.StructWithRest(
          Schema.Struct({
            total: Schema.Number.check(Schema.isInt()),
            limit: Schema.Number.check(Schema.isInt()),
            offset: Schema.Number.check(Schema.isInt()),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['total', 'limit', 'offset'].includes(key)),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['members', 'owners', 'meta'].includes(key)),
      ),
    ),
  ),
})

export const putGroupsIdMembersJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        usernames: Schema.optionalKey(
          Schema.String.annotate({
            description: 'comma separated list',
            jsonSchemaExamples: ['username1,username2'],
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['usernames'].includes(key))),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        success: Schema.String,
        usernames: Schema.Array(Schema.Unknown),
        emails: Schema.Array(Schema.Unknown),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['success', 'usernames', 'emails'].includes(key)),
      ),
    ),
  ),
})

export const deleteGroupsIdMembersJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        usernames: Schema.optionalKey(
          Schema.String.annotate({
            description: 'comma separated list',
            jsonSchemaExamples: ['username1,username2'],
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['usernames'].includes(key))),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        success: Schema.String,
        usernames: Schema.Array(Schema.Unknown),
        skipped_usernames: Schema.Array(Schema.Unknown),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['success', 'usernames', 'skipped_usernames'].includes(key),
        ),
      ),
    ),
  ),
})

export const getGroupsJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        groups: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              automatic: Schema.Boolean,
              name: Schema.String,
              display_name: Schema.String,
              user_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              mentionable_level: Schema.Number.check(Schema.isInt()),
              messageable_level: Schema.Number.check(Schema.isInt()),
              visibility_level: Schema.Number.check(Schema.isInt()),
              primary_group: Schema.Boolean,
              title: Schema.NullOr(Schema.String),
              grant_trust_level: Schema.NullOr(Schema.String),
              incoming_email: Schema.NullOr(Schema.String),
              has_messages: Schema.Boolean,
              flair_url: Schema.NullOr(Schema.String),
              flair_bg_color: Schema.NullOr(Schema.String),
              flair_color: Schema.NullOr(Schema.String),
              bio_raw: Schema.NullOr(Schema.String),
              bio_cooked: Schema.NullOr(Schema.String),
              bio_excerpt: Schema.NullOr(Schema.String),
              public_admission: Schema.Boolean,
              public_exit: Schema.Boolean,
              allow_membership_requests: Schema.Boolean,
              full_name: Schema.NullOr(Schema.String),
              default_notification_level: Schema.Number.check(Schema.isInt()),
              membership_request_template: Schema.NullOr(Schema.String),
              is_group_user: Schema.optionalKey(Schema.Boolean),
              is_group_owner: Schema.optionalKey(Schema.Boolean),
              members_visibility_level: Schema.Number.check(Schema.isInt()),
              can_see_members: Schema.Boolean,
              can_admin_group: Schema.Boolean,
              can_edit_group: Schema.optionalKey(Schema.Boolean),
              publish_read_state: Schema.Boolean,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'id',
                  'automatic',
                  'name',
                  'display_name',
                  'user_count',
                  'mentionable_level',
                  'messageable_level',
                  'visibility_level',
                  'primary_group',
                  'title',
                  'grant_trust_level',
                  'incoming_email',
                  'has_messages',
                  'flair_url',
                  'flair_bg_color',
                  'flair_color',
                  'bio_raw',
                  'bio_cooked',
                  'bio_excerpt',
                  'public_admission',
                  'public_exit',
                  'allow_membership_requests',
                  'full_name',
                  'default_notification_level',
                  'membership_request_template',
                  'is_group_user',
                  'is_group_owner',
                  'members_visibility_level',
                  'can_see_members',
                  'can_admin_group',
                  'can_edit_group',
                  'publish_read_state',
                ].includes(key),
              ),
            ),
          ),
        ),
        extras: Schema.StructWithRest(
          Schema.Struct({ type_filters: Schema.Array(Schema.Unknown) }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['type_filters'].includes(key)),
          ),
        ),
        total_rows_groups: Schema.Number.check(Schema.isInt()),
        load_more_groups: Schema.String,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['groups', 'extras', 'total_rows_groups', 'load_more_groups'].includes(key),
        ),
      ),
    ),
  ),
})

export const postInvitesJsonHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        email: Schema.optionalKey(
          Schema.String.annotate({
            description: 'required for email invites only',
            jsonSchemaExamples: ['not-a-user-yet@example.com'],
          }),
        ),
        skip_email: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        custom_message: Schema.optionalKey(
          Schema.String.annotate({ description: 'optional, for email invites' }),
        ),
        max_redemptions_allowed: Schema.Number.check(Schema.isInt())
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({ description: 'optional, for link invites', jsonSchemaExamples: [5] }),
        topic_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        group_ids: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Optional, either this or `group_names`. Comma separated\nlist for multiple ids.',
            jsonSchemaExamples: ['42,43'],
          }),
        ),
        group_names: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Optional, either this or `group_ids`. Comma separated\nlist for multiple names.',
            jsonSchemaExamples: ['foo,bar'],
          }),
        ),
        expires_at: Schema.optionalKey(
          Schema.String.annotate({
            description: 'optional, if not supplied, the invite_expiry_days site\nsetting is used',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'email',
            'skip_email',
            'custom_message',
            'max_redemptions_allowed',
            'topic_id',
            'group_ids',
            'group_names',
            'expires_at',
          ].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        id: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [42] }),
        invite_key: Schema.String,
        link: Schema.String.annotate({
          jsonSchemaExamples: ['http://example.com/invites/9045fd767efe201ca60c6658bcf14158'],
        }),
        description: Schema.NullOr(Schema.String),
        email: Schema.String.annotate({ jsonSchemaExamples: ['not-a-user-yet@example.com'] }),
        domain: Schema.NullOr(Schema.String),
        emailed: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
        can_delete_invite: Schema.Boolean,
        custom_message: Schema.NullOr(Schema.String).annotate({
          jsonSchemaExamples: ['Hello world!'],
        }),
        created_at: Schema.String.annotate({ jsonSchemaExamples: ['2021-01-01T12:00:00.000Z'] }),
        updated_at: Schema.String.annotate({ jsonSchemaExamples: ['2021-01-01T12:00:00.000Z'] }),
        expires_at: Schema.String.annotate({ jsonSchemaExamples: ['2021-02-01T12:00:00.000Z'] }),
        expired: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
        grants_admin: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
        grants_moderator: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
        topics: Schema.Array(Schema.Struct({})).annotate({ jsonSchemaExamples: [[]] }),
        groups: Schema.Array(Schema.Struct({})).annotate({ jsonSchemaExamples: [[]] }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'id',
            'invite_key',
            'link',
            'description',
            'email',
            'domain',
            'emailed',
            'can_delete_invite',
            'custom_message',
            'created_at',
            'updated_at',
            'expires_at',
            'expired',
            'grants_admin',
            'grants_moderator',
            'topics',
            'groups',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const postInvitesCreateMultipleJsonHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'pass 1 email per invite to be generated. other properties\nwill be shared by each invite.',
          jsonSchemaExamples: [['not-a-user-yet-1@example.com', 'not-a-user-yet-2@example.com']],
        }),
      ),
      skip_email: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
      custom_message: Schema.optionalKey(
        Schema.String.annotate({ description: 'optional, for email invites' }),
      ),
      max_redemptions_allowed: Schema.Number.check(Schema.isInt())
        .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
        .annotate({ description: 'optional, for link invites', jsonSchemaExamples: [5] }),
      topic_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      group_ids: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Optional, either this or `group_names`. Comma separated\nlist for multiple ids.',
          jsonSchemaExamples: ['42,43'],
        }),
      ),
      group_names: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Optional, either this or `group_ids`. Comma separated\nlist for multiple names.',
          jsonSchemaExamples: ['foo,bar'],
        }),
      ),
      expires_at: Schema.optionalKey(
        Schema.String.annotate({
          description: 'optional, if not supplied, the invite_expiry_days site\nsetting is used',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      num_successfully_created_invitations: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [42] }),
      ),
      num_failed_invitations: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [42] }),
      ),
      failed_invitations: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ jsonSchemaExamples: [[]] }),
      ),
      successful_invitations: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({
          jsonSchemaExamples: [
            [
              {
                id: 42,
                link: 'http://example.com/invites/9045fd767efe201ca60c6658bcf14158',
                email: 'not-a-user-yet-1@example.com',
                emailed: true,
                custom_message: 'Hello world!',
                topics: [],
                groups: [],
                created_at: '2021-01-01T12:00:00.000Z',
                updated_at: '2021-01-01T12:00:00.000Z',
                expires_at: '2021-02-01T12:00:00.000Z',
                expired: false,
              },
              {
                id: 42,
                link: 'http://example.com/invites/c6658bcf141589045fd767efe201ca60',
                email: 'not-a-user-yet-2@example.com',
                emailed: true,
                custom_message: 'Hello world!',
                topics: [],
                groups: [],
                created_at: '2021-01-01T12:00:00.000Z',
                updated_at: '2021-01-01T12:00:00.000Z',
                expires_at: '2021-02-01T12:00:00.000Z',
                expired: false,
              },
            ],
          ],
        }),
      ),
    }),
  ),
})

export const getNotificationsJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      notifications: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            notification_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            read: Schema.optionalKey(Schema.Boolean),
            created_at: Schema.optionalKey(Schema.String),
            post_number: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
            topic_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
            slug: Schema.optionalKey(Schema.NullOr(Schema.String)),
            data: Schema.optionalKey(
              Schema.Struct({
                badge_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                badge_name: Schema.optionalKey(Schema.String),
                badge_slug: Schema.optionalKey(Schema.String),
                badge_title: Schema.optionalKey(Schema.Boolean),
                username: Schema.optionalKey(Schema.String),
              }),
            ),
          }),
        ),
      ),
      total_rows_notifications: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      seen_notification_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      load_more_notifications: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const putNotificationsMarkReadJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: '(optional) Leave off to mark all notifications as\nread',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.String) }),
  ),
})

export const getPostsJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      before: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        latest_posts: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              name: Schema.NullOr(Schema.String),
              username: Schema.String,
              avatar_template: Schema.String,
              created_at: Schema.String,
              cooked: Schema.String,
              post_number: Schema.Number.check(Schema.isInt()),
              post_type: Schema.Number.check(Schema.isInt()),
              posts_count: Schema.Number.check(Schema.isInt()),
              updated_at: Schema.String,
              reply_count: Schema.Number.check(Schema.isInt()),
              reply_to_post_number: Schema.NullOr(Schema.String),
              quote_count: Schema.Number.check(Schema.isInt()),
              incoming_link_count: Schema.Number.check(Schema.isInt()),
              reads: Schema.Number.check(Schema.isInt()),
              readers_count: Schema.Number.check(Schema.isInt()),
              score: Schema.Number,
              yours: Schema.Boolean,
              topic_id: Schema.Number.check(Schema.isInt()),
              topic_slug: Schema.String,
              topic_title: Schema.String,
              topic_html_title: Schema.String,
              category_id: Schema.Number.check(Schema.isInt()),
              display_username: Schema.NullOr(Schema.String),
              primary_group_name: Schema.NullOr(Schema.String),
              flair_name: Schema.NullOr(Schema.String),
              flair_url: Schema.NullOr(Schema.String),
              flair_bg_color: Schema.NullOr(Schema.String),
              flair_color: Schema.NullOr(Schema.String),
              flair_group_id: Schema.NullOr(Schema.String),
              badges_granted: Schema.Array(Schema.Unknown),
              version: Schema.Number.check(Schema.isInt()),
              can_edit: Schema.Boolean,
              can_delete: Schema.Boolean,
              can_recover: Schema.Boolean,
              can_see_hidden_post: Schema.Boolean,
              can_wiki: Schema.Boolean,
              user_title: Schema.NullOr(Schema.String),
              bookmarked: Schema.Boolean,
              raw: Schema.String,
              actions_summary: Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.Number.check(Schema.isInt()),
                    can_act: Schema.Boolean,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['id', 'can_act'].includes(key)),
                  ),
                ),
              ),
              moderator: Schema.Boolean,
              admin: Schema.Boolean,
              staff: Schema.Boolean,
              user_id: Schema.Number.check(Schema.isInt()),
              hidden: Schema.Boolean,
              trust_level: Schema.Number.check(Schema.isInt()),
              deleted_at: Schema.NullOr(Schema.String),
              user_deleted: Schema.Boolean,
              edit_reason: Schema.NullOr(Schema.String),
              can_view_edit_history: Schema.Boolean,
              wiki: Schema.Boolean,
              excerpt: Schema.String,
              truncated: Schema.Boolean,
              reviewable_id: Schema.NullOr(Schema.String),
              reviewable_score_count: Schema.Number.check(Schema.isInt()),
              reviewable_score_pending_count: Schema.Number.check(Schema.isInt()),
              post_url: Schema.String,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'id',
                  'name',
                  'username',
                  'avatar_template',
                  'created_at',
                  'cooked',
                  'post_number',
                  'post_type',
                  'posts_count',
                  'updated_at',
                  'reply_count',
                  'reply_to_post_number',
                  'quote_count',
                  'incoming_link_count',
                  'reads',
                  'readers_count',
                  'score',
                  'yours',
                  'topic_id',
                  'topic_slug',
                  'topic_title',
                  'topic_html_title',
                  'category_id',
                  'display_username',
                  'primary_group_name',
                  'flair_name',
                  'flair_url',
                  'flair_bg_color',
                  'flair_color',
                  'flair_group_id',
                  'badges_granted',
                  'version',
                  'can_edit',
                  'can_delete',
                  'can_recover',
                  'can_see_hidden_post',
                  'can_wiki',
                  'user_title',
                  'bookmarked',
                  'raw',
                  'actions_summary',
                  'moderator',
                  'admin',
                  'staff',
                  'user_id',
                  'hidden',
                  'trust_level',
                  'deleted_at',
                  'user_deleted',
                  'edit_reason',
                  'can_view_edit_history',
                  'wiki',
                  'excerpt',
                  'truncated',
                  'reviewable_id',
                  'reviewable_score_count',
                  'reviewable_score_pending_count',
                  'post_url',
                ].includes(key),
              ),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['latest_posts'].includes(key)),
      ),
    ),
  ),
})

export const postPostsJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        title: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Required if creating a new topic or new private message.',
          }),
        ),
        raw: Schema.String,
        topic_id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Required if creating a new post.',
          }),
        ),
        category: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Optional if creating a new topic, and ignored if creating\na new post.',
          }),
        ),
        target_recipients: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Required for private message, comma separated.',
            jsonSchemaExamples: ['blake,sam'],
          }),
        ),
        target_usernames: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Deprecated. Use target_recipients instead.',
            jsonSchemaDeprecated: true,
          }),
        ),
        archetype: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Required for new private message.',
            jsonSchemaExamples: ['private_message'],
          }),
        ),
        created_at: Schema.optionalKey(Schema.String),
        reply_to_post_number: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Optional, the post number to reply to inside a topic.',
          }),
        ),
        embed_url: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Provide a URL from a remote system to associate a forum\ntopic with that URL, typically for using Discourse as a comments\nsystem for an external blog.',
          }),
        ),
        external_id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Provide an external_id from a remote system to associate\na forum topic with that id.',
          }),
        ),
        auto_track: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'If false, the user will not track the topic. By default,\nthe user will track the topic.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'title',
            'raw',
            'topic_id',
            'category',
            'target_recipients',
            'target_usernames',
            'archetype',
            'created_at',
            'reply_to_post_number',
            'embed_url',
            'external_id',
            'auto_track',
          ].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        id: Schema.Number.check(Schema.isInt()),
        name: Schema.NullOr(Schema.String),
        username: Schema.String,
        avatar_template: Schema.String,
        created_at: Schema.String,
        raw: Schema.optionalKey(Schema.String),
        cooked: Schema.String,
        post_number: Schema.Number.check(Schema.isInt()),
        post_type: Schema.Number.check(Schema.isInt()),
        posts_count: Schema.Number.check(Schema.isInt()),
        updated_at: Schema.String,
        reply_count: Schema.Number.check(Schema.isInt()),
        reply_to_post_number: Schema.NullOr(Schema.String),
        quote_count: Schema.Number.check(Schema.isInt()),
        incoming_link_count: Schema.Number.check(Schema.isInt()),
        reads: Schema.Number.check(Schema.isInt()),
        readers_count: Schema.Number.check(Schema.isInt()),
        score: Schema.Number,
        yours: Schema.Boolean,
        topic_id: Schema.Number.check(Schema.isInt()),
        topic_slug: Schema.String,
        display_username: Schema.NullOr(Schema.String),
        primary_group_name: Schema.NullOr(Schema.String),
        flair_name: Schema.NullOr(Schema.String),
        flair_url: Schema.NullOr(Schema.String),
        flair_bg_color: Schema.NullOr(Schema.String),
        flair_color: Schema.NullOr(Schema.String),
        flair_group_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        badges_granted: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        version: Schema.Number.check(Schema.isInt()),
        can_edit: Schema.Boolean,
        can_delete: Schema.Boolean,
        can_recover: Schema.Boolean,
        can_see_hidden_post: Schema.optionalKey(Schema.Boolean),
        can_wiki: Schema.Boolean,
        user_title: Schema.NullOr(Schema.String),
        bookmarked: Schema.Boolean,
        actions_summary: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({ id: Schema.Number.check(Schema.isInt()), can_act: Schema.Boolean }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['id', 'can_act'].includes(key)),
            ),
          ),
        ),
        moderator: Schema.Boolean,
        admin: Schema.Boolean,
        staff: Schema.Boolean,
        user_id: Schema.Number.check(Schema.isInt()),
        draft_sequence: Schema.Number.check(Schema.isInt()),
        hidden: Schema.Boolean,
        trust_level: Schema.Number.check(Schema.isInt()),
        deleted_at: Schema.NullOr(Schema.String),
        user_deleted: Schema.Boolean,
        edit_reason: Schema.NullOr(Schema.String),
        can_view_edit_history: Schema.Boolean,
        wiki: Schema.Boolean,
        reviewable_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
        reviewable_score_count: Schema.Number.check(Schema.isInt()),
        reviewable_score_pending_count: Schema.Number.check(Schema.isInt()),
        post_url: Schema.String,
        post_localizations: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        mentioned_users: Schema.optionalKey(Schema.Array(Schema.Unknown)),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'id',
            'name',
            'username',
            'avatar_template',
            'created_at',
            'raw',
            'cooked',
            'post_number',
            'post_type',
            'posts_count',
            'updated_at',
            'reply_count',
            'reply_to_post_number',
            'quote_count',
            'incoming_link_count',
            'reads',
            'readers_count',
            'score',
            'yours',
            'topic_id',
            'topic_slug',
            'display_username',
            'primary_group_name',
            'flair_name',
            'flair_url',
            'flair_bg_color',
            'flair_color',
            'flair_group_id',
            'badges_granted',
            'version',
            'can_edit',
            'can_delete',
            'can_recover',
            'can_see_hidden_post',
            'can_wiki',
            'user_title',
            'bookmarked',
            'actions_summary',
            'moderator',
            'admin',
            'staff',
            'user_id',
            'draft_sequence',
            'hidden',
            'trust_level',
            'deleted_at',
            'user_deleted',
            'edit_reason',
            'can_view_edit_history',
            'wiki',
            'reviewable_id',
            'reviewable_score_count',
            'reviewable_score_pending_count',
            'post_url',
            'post_localizations',
            'mentioned_users',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const getPostsIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Number.check(Schema.isInt()),
      username: Schema.String,
      avatar_template: Schema.String,
      created_at: Schema.String,
      cooked: Schema.String,
      post_number: Schema.Number.check(Schema.isInt()),
      post_type: Schema.Number.check(Schema.isInt()),
      posts_count: Schema.Number.check(Schema.isInt()),
      updated_at: Schema.String,
      reply_count: Schema.Number.check(Schema.isInt()),
      reply_to_post_number: Schema.NullOr(Schema.String),
      quote_count: Schema.Number.check(Schema.isInt()),
      incoming_link_count: Schema.Number.check(Schema.isInt()),
      reads: Schema.Number.check(Schema.isInt()),
      readers_count: Schema.Number.check(Schema.isInt()),
      score: Schema.Number,
      yours: Schema.Boolean,
      topic_id: Schema.Number.check(Schema.isInt()),
      topic_slug: Schema.String,
      primary_group_name: Schema.NullOr(Schema.String),
      flair_name: Schema.NullOr(Schema.String),
      flair_url: Schema.NullOr(Schema.String),
      flair_bg_color: Schema.NullOr(Schema.String),
      flair_color: Schema.NullOr(Schema.String),
      flair_group_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
      version: Schema.Number.check(Schema.isInt()),
      can_edit: Schema.Boolean,
      can_delete: Schema.Boolean,
      can_recover: Schema.Boolean,
      can_see_hidden_post: Schema.optionalKey(Schema.Boolean),
      can_wiki: Schema.Boolean,
      user_title: Schema.NullOr(Schema.String),
      bookmarked: Schema.Boolean,
      raw: Schema.String,
      actions_summary: Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt()).annotate({
              description: '`2`: like, `3`, `4`, `6`, `7`, `8`: flag',
            }),
            count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            acted: Schema.optionalKey(Schema.Boolean),
            can_undo: Schema.optionalKey(Schema.Boolean),
            can_act: Schema.optionalKey(Schema.Boolean),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id', 'count', 'acted', 'can_undo', 'can_act'].includes(key),
            ),
          ),
        ),
      ),
      moderator: Schema.Boolean,
      admin: Schema.Boolean,
      staff: Schema.Boolean,
      user_id: Schema.Number.check(Schema.isInt()),
      hidden: Schema.Boolean,
      trust_level: Schema.Number.check(Schema.isInt()),
      deleted_at: Schema.NullOr(Schema.String),
      user_deleted: Schema.Boolean,
      edit_reason: Schema.NullOr(Schema.String),
      can_view_edit_history: Schema.Boolean,
      wiki: Schema.Boolean,
      reviewable_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
      reviewable_score_count: Schema.Number.check(Schema.isInt()),
      reviewable_score_pending_count: Schema.Number.check(Schema.isInt()),
      post_url: Schema.String,
      mentioned_users: Schema.optionalKey(Schema.Array(Schema.Unknown)),
      name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      display_username: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
})

export const putPostsIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        post: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({ raw: Schema.String, edit_reason: Schema.optionalKey(Schema.String) }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['raw', 'edit_reason'].includes(key)),
            ),
          ),
        ),
        bypass_bump: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Skip bumping the topic when updating the post. Requires\nstaff or TL4 permissions.',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['post', 'bypass_bump'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        post: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt()),
            username: Schema.String,
            avatar_template: Schema.String,
            created_at: Schema.String,
            cooked: Schema.String,
            post_number: Schema.Number.check(Schema.isInt()),
            post_type: Schema.Number.check(Schema.isInt()),
            posts_count: Schema.Number.check(Schema.isInt()),
            updated_at: Schema.String,
            reply_count: Schema.Number.check(Schema.isInt()),
            reply_to_post_number: Schema.NullOr(Schema.String),
            quote_count: Schema.Number.check(Schema.isInt()),
            incoming_link_count: Schema.Number.check(Schema.isInt()),
            reads: Schema.Number.check(Schema.isInt()),
            readers_count: Schema.Number.check(Schema.isInt()),
            score: Schema.Number,
            yours: Schema.Boolean,
            topic_id: Schema.Number.check(Schema.isInt()),
            topic_slug: Schema.String,
            primary_group_name: Schema.NullOr(Schema.String),
            flair_name: Schema.NullOr(Schema.String),
            flair_url: Schema.NullOr(Schema.String),
            flair_bg_color: Schema.NullOr(Schema.String),
            flair_color: Schema.NullOr(Schema.String),
            flair_group_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
            badges_granted: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            version: Schema.Number.check(Schema.isInt()),
            can_edit: Schema.Boolean,
            can_delete: Schema.Boolean,
            can_recover: Schema.Boolean,
            can_see_hidden_post: Schema.optionalKey(Schema.Boolean),
            can_wiki: Schema.Boolean,
            user_title: Schema.NullOr(Schema.String),
            bookmarked: Schema.Boolean,
            raw: Schema.String,
            actions_summary: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({ id: Schema.Number.check(Schema.isInt()), can_act: Schema.Boolean }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['id', 'can_act'].includes(key)),
                ),
              ),
            ),
            moderator: Schema.Boolean,
            admin: Schema.Boolean,
            staff: Schema.Boolean,
            user_id: Schema.Number.check(Schema.isInt()),
            draft_sequence: Schema.Number.check(Schema.isInt()),
            hidden: Schema.Boolean,
            trust_level: Schema.Number.check(Schema.isInt()),
            deleted_at: Schema.NullOr(Schema.String),
            user_deleted: Schema.Boolean,
            edit_reason: Schema.NullOr(Schema.String),
            can_view_edit_history: Schema.Boolean,
            wiki: Schema.Boolean,
            reviewable_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
            reviewable_score_count: Schema.Number.check(Schema.isInt()),
            reviewable_score_pending_count: Schema.Number.check(Schema.isInt()),
            post_url: Schema.String,
            post_localizations: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            mentioned_users: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            display_username: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'id',
                'username',
                'avatar_template',
                'created_at',
                'cooked',
                'post_number',
                'post_type',
                'posts_count',
                'updated_at',
                'reply_count',
                'reply_to_post_number',
                'quote_count',
                'incoming_link_count',
                'reads',
                'readers_count',
                'score',
                'yours',
                'topic_id',
                'topic_slug',
                'primary_group_name',
                'flair_name',
                'flair_url',
                'flair_bg_color',
                'flair_color',
                'flair_group_id',
                'badges_granted',
                'version',
                'can_edit',
                'can_delete',
                'can_recover',
                'can_see_hidden_post',
                'can_wiki',
                'user_title',
                'bookmarked',
                'raw',
                'actions_summary',
                'moderator',
                'admin',
                'staff',
                'user_id',
                'draft_sequence',
                'hidden',
                'trust_level',
                'deleted_at',
                'user_deleted',
                'edit_reason',
                'can_view_edit_history',
                'wiki',
                'reviewable_id',
                'reviewable_score_count',
                'reviewable_score_pending_count',
                'post_url',
                'post_localizations',
                'mentioned_users',
                'name',
                'display_username',
              ].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['post'].includes(key))),
    ),
  ),
})

export const deletePostsIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        force_destroy: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'The `SiteSetting.can_permanently_delete` needs to be\nenabled first before this param can be used. Also this endpoint\nneeds to be called first without `force_destroy` and then followed\nup with a second call 5 minutes later with `force_destroy` to\npermanently delete.',
            jsonSchemaExamples: [true],
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['force_destroy'].includes(key)),
      ),
    ),
  ),
})

export const getPostsIdRepliesJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        id: Schema.Number.check(Schema.isInt()),
        name: Schema.NullOr(Schema.String),
        username: Schema.String,
        avatar_template: Schema.String,
        created_at: Schema.String,
        cooked: Schema.String,
        post_number: Schema.Number.check(Schema.isInt()),
        post_type: Schema.Number.check(Schema.isInt()),
        posts_count: Schema.Number.check(Schema.isInt()),
        updated_at: Schema.String,
        reply_count: Schema.Number.check(Schema.isInt()),
        reply_to_post_number: Schema.Number.check(Schema.isInt()),
        quote_count: Schema.Number.check(Schema.isInt()),
        incoming_link_count: Schema.Number.check(Schema.isInt()),
        reads: Schema.Number.check(Schema.isInt()),
        readers_count: Schema.Number.check(Schema.isInt()),
        score: Schema.Number,
        yours: Schema.Boolean,
        topic_id: Schema.Number.check(Schema.isInt()),
        topic_slug: Schema.String,
        display_username: Schema.NullOr(Schema.String),
        primary_group_name: Schema.NullOr(Schema.String),
        flair_name: Schema.NullOr(Schema.String),
        flair_url: Schema.NullOr(Schema.String),
        flair_bg_color: Schema.NullOr(Schema.String),
        flair_color: Schema.NullOr(Schema.String),
        flair_group_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        version: Schema.Number.check(Schema.isInt()),
        can_edit: Schema.Boolean,
        can_delete: Schema.Boolean,
        can_recover: Schema.Boolean,
        can_see_hidden_post: Schema.Boolean,
        can_wiki: Schema.Boolean,
        user_title: Schema.NullOr(Schema.String),
        reply_to_user: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            username: Schema.String,
            name: Schema.optionalKey(Schema.String),
            avatar_template: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id', 'username', 'name', 'avatar_template'].includes(key),
            ),
          ),
        ),
        bookmarked: Schema.Boolean,
        actions_summary: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({ id: Schema.Number.check(Schema.isInt()), can_act: Schema.Boolean }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['id', 'can_act'].includes(key)),
            ),
          ),
        ),
        moderator: Schema.Boolean,
        admin: Schema.Boolean,
        staff: Schema.Boolean,
        user_id: Schema.Number.check(Schema.isInt()),
        hidden: Schema.Boolean,
        trust_level: Schema.Number.check(Schema.isInt()),
        deleted_at: Schema.NullOr(Schema.String),
        user_deleted: Schema.Boolean,
        edit_reason: Schema.NullOr(Schema.String),
        can_view_edit_history: Schema.Boolean,
        wiki: Schema.Boolean,
        reviewable_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
        reviewable_score_count: Schema.Number.check(Schema.isInt()),
        reviewable_score_pending_count: Schema.Number.check(Schema.isInt()),
        post_url: Schema.String,
      }),
    ).check(Schema.isUnique()),
  ),
})

export const putPostsIdLockedJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      locked: Schema.String.annotate({ description: 'Whether to lock the post (true/false)' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      locked: Schema.Boolean.annotate({ description: 'Whether the post is locked' }),
    }),
  ),
})

export const postPostActionsJsonHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        id: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The ID of the post to perform the action on',
        }),
        post_action_type_id: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The ID of the post action type (e.g., 2 for like)',
        }),
        flag_topic: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Whether to flag the entire topic' }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['id', 'post_action_type_id', 'flag_topic'].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Number.check(Schema.isInt()).annotate({ description: 'The ID of the post' }),
      name: Schema.String.annotate({ description: 'The name of the post author' }),
      username: Schema.String.annotate({ description: 'The username of the post author' }),
      avatar_template: Schema.String.annotate({
        description: "Template for the author's avatar URL",
      }),
      created_at: Schema.String.annotate({ description: 'When the post was created' }),
      cooked: Schema.String.annotate({ description: 'The HTML content of the post' }),
      post_number: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The post number within the topic',
      }),
      post_type: Schema.Number.check(Schema.isInt()).annotate({ description: 'The type of post' }),
      posts_count: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Total posts count for the user',
      }),
      updated_at: Schema.String.annotate({ description: 'When the post was last updated' }),
      reply_count: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of replies to this post',
      }),
      reply_to_post_number: Schema.NullOr(Schema.String).annotate({
        description: 'Post number this post is replying to',
      }),
      quote_count: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of times this post has been quoted',
      }),
      incoming_link_count: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of incoming links to this post',
      }),
      reads: Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of reads' }),
      readers_count: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of readers',
      }),
      score: Schema.Number.annotate({ description: 'Post score' }),
      yours: Schema.Boolean.annotate({
        description: 'Whether this post belongs to the current user',
      }),
      topic_id: Schema.Number.check(Schema.isInt()).annotate({
        description: 'ID of the topic this post belongs to',
      }),
      topic_slug: Schema.String.annotate({ description: 'Slug of the topic this post belongs to' }),
      display_username: Schema.String.annotate({
        description: 'Display username of the post author',
      }),
      primary_group_name: Schema.NullOr(Schema.String).annotate({
        description: 'Primary group name of the author',
      }),
      flair_name: Schema.NullOr(Schema.String).annotate({
        description: 'Flair name of the author',
      }),
      flair_url: Schema.NullOr(Schema.String).annotate({ description: 'Flair URL of the author' }),
      flair_bg_color: Schema.NullOr(Schema.String).annotate({
        description: 'Flair background color of the author',
      }),
      flair_color: Schema.NullOr(Schema.String).annotate({
        description: 'Flair color of the author',
      }),
      flair_group_id: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'Flair group ID of the author',
      }),
      badges_granted: Schema.Array(Schema.Unknown).annotate({
        description: 'Badges granted to the user',
      }),
      version: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Version number of the post',
      }),
      can_edit: Schema.Boolean.annotate({
        description: 'Whether the current user can edit this post',
      }),
      can_delete: Schema.Boolean.annotate({
        description: 'Whether the current user can delete this post',
      }),
      can_recover: Schema.Boolean.annotate({
        description: 'Whether the current user can recover this post',
      }),
      can_see_hidden_post: Schema.Boolean.annotate({
        description: 'Whether the current user can see hidden posts',
      }),
      can_wiki: Schema.Boolean.annotate({
        description: 'Whether the current user can wiki this post',
      }),
      user_title: Schema.NullOr(Schema.String).annotate({
        description: 'Title of the post author',
      }),
      bookmarked: Schema.Boolean.annotate({
        description: 'Whether the post is bookmarked by the current user',
      }),
      actions_summary: Schema.Array(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'ID of the action type (e.g., 2 for like)',
            }),
          ),
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of times this action has been performed',
            }),
          ),
          acted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the current user has performed this\naction',
            }),
          ),
          can_undo: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the current user can undo this action',
            }),
          ),
          can_act: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the current user can perform this action',
            }),
          ),
        }),
      ).annotate({ description: 'Summary of actions performed on this post' }),
      moderator: Schema.Boolean.annotate({ description: 'Whether the post author is a moderator' }),
      admin: Schema.Boolean.annotate({ description: 'Whether the post author is an admin' }),
      staff: Schema.Boolean.annotate({ description: 'Whether the post author is staff' }),
      user_id: Schema.Number.check(Schema.isInt()).annotate({
        description: 'ID of the post author',
      }),
      hidden: Schema.Boolean.annotate({ description: 'Whether the post is hidden' }),
      trust_level: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Trust level of the post author',
      }),
      deleted_at: Schema.NullOr(Schema.String).annotate({
        description: 'When the post was deleted',
      }),
      user_deleted: Schema.Boolean.annotate({
        description: 'Whether the post was deleted by the user',
      }),
      edit_reason: Schema.NullOr(Schema.String).annotate({
        description: 'Reason for the last edit',
      }),
      can_view_edit_history: Schema.Boolean.annotate({
        description: 'Whether the current user can view edit history',
      }),
      wiki: Schema.Boolean.annotate({ description: 'Whether this is a wiki post' }),
      reviewable_id: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'ID of the reviewable if this post is under review',
      }),
      reviewable_score_count: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of reviewable scores',
      }),
      reviewable_score_pending_count: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of pending reviewable scores',
      }),
      post_url: Schema.String.annotate({ description: 'URL of the post' }),
    }),
  ),
})

export const getTopicsPrivateMessagesUsernameJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      users: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            username: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            avatar_template: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      primary_groups: Schema.optionalKey(Schema.Array(Schema.Unknown)),
      topic_list: Schema.optionalKey(
        Schema.Struct({
          can_create_topic: Schema.optionalKey(Schema.Boolean),
          draft: Schema.optionalKey(Schema.NullOr(Schema.String)),
          draft_key: Schema.optionalKey(Schema.String),
          draft_sequence: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          topics: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                title: Schema.optionalKey(Schema.String),
                fancy_title: Schema.optionalKey(Schema.String),
                slug: Schema.optionalKey(Schema.String),
                posts_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                reply_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                highest_post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                image_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                created_at: Schema.optionalKey(Schema.String),
                last_posted_at: Schema.optionalKey(Schema.String),
                bumped: Schema.optionalKey(Schema.Boolean),
                bumped_at: Schema.optionalKey(Schema.String),
                archetype: Schema.optionalKey(Schema.String),
                unseen: Schema.optionalKey(Schema.Boolean),
                last_read_post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                unread_posts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                pinned: Schema.optionalKey(Schema.Boolean),
                unpinned: Schema.optionalKey(Schema.NullOr(Schema.String)),
                visible: Schema.optionalKey(Schema.Boolean),
                closed: Schema.optionalKey(Schema.Boolean),
                archived: Schema.optionalKey(Schema.Boolean),
                notification_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                bookmarked: Schema.optionalKey(Schema.Boolean),
                liked: Schema.optionalKey(Schema.Boolean),
                views: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                like_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                has_summary: Schema.optionalKey(Schema.Boolean),
                last_poster_username: Schema.optionalKey(Schema.String),
                category_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
                pinned_globally: Schema.optionalKey(Schema.Boolean),
                featured_link: Schema.optionalKey(Schema.NullOr(Schema.String)),
                allowed_user_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                posters: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      extras: Schema.optionalKey(Schema.String),
                      description: Schema.optionalKey(Schema.String),
                      user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      primary_group_id: Schema.optionalKey(
                        Schema.NullOr(Schema.Number.check(Schema.isInt())),
                      ),
                    }),
                  ),
                ),
                participants: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      extras: Schema.optionalKey(Schema.String),
                      description: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      primary_group_id: Schema.optionalKey(
                        Schema.NullOr(Schema.Number.check(Schema.isInt())),
                      ),
                    }),
                  ),
                ),
              }),
            ),
          ),
        }),
      ),
    }),
  ),
})

export const getTopicsPrivateMessagesSentUsernameJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      users: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            username: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            avatar_template: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      primary_groups: Schema.optionalKey(Schema.Array(Schema.Unknown)),
      topic_list: Schema.optionalKey(
        Schema.Struct({
          can_create_topic: Schema.optionalKey(Schema.Boolean),
          draft: Schema.optionalKey(Schema.NullOr(Schema.String)),
          draft_key: Schema.optionalKey(Schema.String),
          draft_sequence: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          topics: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                title: Schema.optionalKey(Schema.String),
                fancy_title: Schema.optionalKey(Schema.String),
                slug: Schema.optionalKey(Schema.String),
                posts_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                reply_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                highest_post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                image_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                created_at: Schema.optionalKey(Schema.String),
                last_posted_at: Schema.optionalKey(Schema.String),
                bumped: Schema.optionalKey(Schema.Boolean),
                bumped_at: Schema.optionalKey(Schema.String),
                archetype: Schema.optionalKey(Schema.String),
                unseen: Schema.optionalKey(Schema.Boolean),
                last_read_post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                unread_posts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                pinned: Schema.optionalKey(Schema.Boolean),
                unpinned: Schema.optionalKey(Schema.NullOr(Schema.String)),
                visible: Schema.optionalKey(Schema.Boolean),
                closed: Schema.optionalKey(Schema.Boolean),
                archived: Schema.optionalKey(Schema.Boolean),
                notification_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                bookmarked: Schema.optionalKey(Schema.Boolean),
                liked: Schema.optionalKey(Schema.Boolean),
                views: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                like_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                has_summary: Schema.optionalKey(Schema.Boolean),
                last_poster_username: Schema.optionalKey(Schema.String),
                category_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
                pinned_globally: Schema.optionalKey(Schema.Boolean),
                featured_link: Schema.optionalKey(Schema.NullOr(Schema.String)),
                allowed_user_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                posters: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      extras: Schema.optionalKey(Schema.String),
                      description: Schema.optionalKey(Schema.String),
                      user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      primary_group_id: Schema.optionalKey(
                        Schema.NullOr(Schema.Number.check(Schema.isInt())),
                      ),
                    }),
                  ),
                ),
                participants: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              }),
            ),
          ),
        }),
      ),
    }),
  ),
})

export const getSearchJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        posts: Schema.Array(Schema.Unknown),
        users: Schema.Array(Schema.Unknown),
        categories: Schema.Array(Schema.Unknown),
        tags: Schema.Array(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt()),
            name: Schema.String,
            slug: Schema.String,
          }),
        ),
        groups: Schema.Array(Schema.Unknown),
        grouped_search_result: Schema.StructWithRest(
          Schema.Struct({
            more_posts: Schema.NullOr(Schema.String),
            more_users: Schema.NullOr(Schema.String),
            more_categories: Schema.NullOr(Schema.String),
            term: Schema.String,
            search_log_id: Schema.Number.check(Schema.isInt()),
            more_full_page_results: Schema.NullOr(Schema.String),
            can_create_topic: Schema.Boolean,
            error: Schema.NullOr(Schema.String),
            extra: Schema.optionalKey(
              Schema.Struct({
                categories: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
              }),
            ),
            post_ids: Schema.Array(Schema.Unknown),
            user_ids: Schema.Array(Schema.Unknown),
            category_ids: Schema.Array(Schema.Unknown),
            tag_ids: Schema.Array(Schema.Unknown),
            group_ids: Schema.Array(Schema.Unknown),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'more_posts',
                'more_users',
                'more_categories',
                'term',
                'search_log_id',
                'more_full_page_results',
                'can_create_topic',
                'error',
                'extra',
                'post_ids',
                'user_ids',
                'category_ids',
                'tag_ids',
                'group_ids',
              ].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['posts', 'users', 'categories', 'tags', 'groups', 'grouped_search_result'].includes(key),
        ),
      ),
    ),
  ),
})

export const getSiteJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        tos_url: Schema.optionalKey(Schema.String),
        privacy_policy_url: Schema.optionalKey(Schema.String),
        default_archetype: Schema.String,
        notification_types: Schema.StructWithRest(
          Schema.Struct({
            mentioned: Schema.Number.check(Schema.isInt()),
            replied: Schema.Number.check(Schema.isInt()),
            quoted: Schema.Number.check(Schema.isInt()),
            edited: Schema.Number.check(Schema.isInt()),
            liked: Schema.Number.check(Schema.isInt()),
            private_message: Schema.Number.check(Schema.isInt()),
            invited_to_private_message: Schema.Number.check(Schema.isInt()),
            invitee_accepted: Schema.Number.check(Schema.isInt()),
            posted: Schema.Number.check(Schema.isInt()),
            watching_category_or_tag: Schema.Number.check(Schema.isInt()),
            new_features: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            admin_problems: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            moved_post: Schema.Number.check(Schema.isInt()),
            linked: Schema.Number.check(Schema.isInt()),
            granted_badge: Schema.Number.check(Schema.isInt()),
            invited_to_topic: Schema.Number.check(Schema.isInt()),
            custom: Schema.Number.check(Schema.isInt()),
            group_mentioned: Schema.Number.check(Schema.isInt()),
            group_message_summary: Schema.Number.check(Schema.isInt()),
            watching_first_post: Schema.Number.check(Schema.isInt()),
            topic_reminder: Schema.Number.check(Schema.isInt()),
            liked_consolidated: Schema.Number.check(Schema.isInt()),
            linked_consolidated: Schema.Number.check(Schema.isInt()),
            post_approved: Schema.Number.check(Schema.isInt()),
            code_review_commit_approved: Schema.Number.check(Schema.isInt()),
            membership_request_accepted: Schema.Number.check(Schema.isInt()),
            membership_request_consolidated: Schema.Number.check(Schema.isInt()),
            bookmark_reminder: Schema.Number.check(Schema.isInt()),
            reaction: Schema.Number.check(Schema.isInt()),
            votes_released: Schema.Number.check(Schema.isInt()),
            event_reminder: Schema.Number.check(Schema.isInt()),
            event_invitation: Schema.Number.check(Schema.isInt()),
            chat_mention: Schema.Number.check(Schema.isInt()),
            chat_message: Schema.Number.check(Schema.isInt()),
            chat_invitation: Schema.Number.check(Schema.isInt()),
            chat_group_mention: Schema.Number.check(Schema.isInt()),
            chat_quoted: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            chat_watched_thread: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            upcoming_change_available: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            upcoming_change_automatically_promoted: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()),
            ),
            assigned: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            question_answer_user_commented: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            following: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            following_created_topic: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            following_replied: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            circles_activity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            boost: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            suggested_edit_created: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            suggested_edit_accepted: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            live_invitation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'mentioned',
                'replied',
                'quoted',
                'edited',
                'liked',
                'private_message',
                'invited_to_private_message',
                'invitee_accepted',
                'posted',
                'watching_category_or_tag',
                'new_features',
                'admin_problems',
                'moved_post',
                'linked',
                'granted_badge',
                'invited_to_topic',
                'custom',
                'group_mentioned',
                'group_message_summary',
                'watching_first_post',
                'topic_reminder',
                'liked_consolidated',
                'linked_consolidated',
                'post_approved',
                'code_review_commit_approved',
                'membership_request_accepted',
                'membership_request_consolidated',
                'bookmark_reminder',
                'reaction',
                'votes_released',
                'event_reminder',
                'event_invitation',
                'chat_mention',
                'chat_message',
                'chat_invitation',
                'chat_group_mention',
                'chat_quoted',
                'chat_watched_thread',
                'upcoming_change_available',
                'upcoming_change_automatically_promoted',
                'assigned',
                'question_answer_user_commented',
                'following',
                'following_created_topic',
                'following_replied',
                'circles_activity',
                'boost',
                'suggested_edit_created',
                'suggested_edit_accepted',
                'live_invitation',
              ].includes(key),
            ),
          ),
        ),
        post_types: Schema.StructWithRest(
          Schema.Struct({
            regular: Schema.Number.check(Schema.isInt()),
            moderator_action: Schema.Number.check(Schema.isInt()),
            small_action: Schema.Number.check(Schema.isInt()),
            whisper: Schema.Number.check(Schema.isInt()),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['regular', 'moderator_action', 'small_action', 'whisper'].includes(key),
            ),
          ),
        ),
        trust_levels: Schema.StructWithRest(
          Schema.Struct({
            newuser: Schema.Number.check(Schema.isInt()),
            basic: Schema.Number.check(Schema.isInt()),
            member: Schema.Number.check(Schema.isInt()),
            regular: Schema.Number.check(Schema.isInt()),
            leader: Schema.Number.check(Schema.isInt()),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['newuser', 'basic', 'member', 'regular', 'leader'].includes(key),
            ),
          ),
        ),
        user_tips: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              first_notification: Schema.Number.check(Schema.isInt()),
              topic_timeline: Schema.Number.check(Schema.isInt()),
              post_menu: Schema.Number.check(Schema.isInt()),
              topic_notification_levels: Schema.Number.check(Schema.isInt()),
              suggested_topics: Schema.Number.check(Schema.isInt()),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'first_notification',
                  'topic_timeline',
                  'post_menu',
                  'topic_notification_levels',
                  'suggested_topics',
                ].includes(key),
              ),
            ),
          ),
        ),
        groups: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              name: Schema.String,
              full_name: Schema.optionalKey(Schema.String),
              display_name: Schema.optionalKey(Schema.String),
              flair_url: Schema.NullOr(Schema.String),
              flair_bg_color: Schema.NullOr(Schema.String),
              flair_color: Schema.NullOr(Schema.String),
              automatic: Schema.Boolean,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'id',
                  'name',
                  'full_name',
                  'display_name',
                  'flair_url',
                  'flair_bg_color',
                  'flair_color',
                  'automatic',
                ].includes(key),
              ),
            ),
          ),
        ),
        filters: Schema.Array(Schema.Unknown),
        anonymous_list_filters: Schema.Array(Schema.Unknown),
        homepage_choices: Schema.Array(Schema.Unknown),
        homepage_options: Schema.Array(
          Schema.Struct({ id: Schema.String, path: Schema.String, server_side: Schema.Boolean }),
        ),
        periods: Schema.Array(Schema.Unknown),
        top_menu_items: Schema.Array(Schema.Unknown),
        anonymous_top_menu_items: Schema.Array(Schema.Unknown),
        uncategorized_category_id: Schema.Number.check(Schema.isInt()),
        user_field_max_length: Schema.Number.check(Schema.isInt()),
        post_action_types: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
              name_key: Schema.NullOr(Schema.String),
              name: Schema.String,
              description: Schema.String,
              short_description: Schema.String,
              is_flag: Schema.Boolean,
              require_message: Schema.Boolean,
              enabled: Schema.Boolean,
              applies_to: Schema.Array(Schema.Unknown),
              is_used: Schema.Boolean,
              position: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              auto_action_type: Schema.Boolean,
              system: Schema.optionalKey(Schema.Boolean),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'id',
                  'name_key',
                  'name',
                  'description',
                  'short_description',
                  'is_flag',
                  'require_message',
                  'enabled',
                  'applies_to',
                  'is_used',
                  'position',
                  'auto_action_type',
                  'system',
                ].includes(key),
              ),
            ),
          ),
        ),
        topic_flag_types: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
              name_key: Schema.NullOr(Schema.String),
              name: Schema.String,
              description: Schema.String,
              short_description: Schema.String,
              is_flag: Schema.Boolean,
              require_message: Schema.Boolean,
              enabled: Schema.Boolean,
              applies_to: Schema.Array(Schema.Unknown),
              is_used: Schema.Boolean,
              position: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              auto_action_type: Schema.Boolean,
              system: Schema.optionalKey(Schema.Boolean),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'id',
                  'name_key',
                  'name',
                  'description',
                  'short_description',
                  'is_flag',
                  'require_message',
                  'enabled',
                  'applies_to',
                  'is_used',
                  'position',
                  'auto_action_type',
                  'system',
                ].includes(key),
              ),
            ),
          ),
        ),
        can_create_tag: Schema.Boolean,
        can_search: Schema.Boolean,
        can_tag_topics: Schema.Boolean,
        can_tag_pms: Schema.Boolean,
        tags_filter_regexp: Schema.String,
        top_tags: Schema.Array(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt()),
            name: Schema.String,
            slug: Schema.String,
          }),
        ),
        wizard_required: Schema.optionalKey(Schema.Boolean),
        can_associate_groups: Schema.optionalKey(Schema.Boolean),
        email_configured: Schema.Boolean,
        upcoming_changes_with_css: Schema.optionalKey(Schema.Array(Schema.String)),
        topic_featured_link_allowed_category_ids: Schema.Array(Schema.Unknown),
        user_themes: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              theme_id: Schema.Number.check(Schema.isInt()),
              name: Schema.String,
              default: Schema.Boolean,
              color_scheme_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
              dark_color_scheme_id: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())),
              ),
              only_theme_color_schemes: Schema.optionalKey(Schema.Boolean),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'theme_id',
                  'name',
                  'default',
                  'color_scheme_id',
                  'dark_color_scheme_id',
                  'only_theme_color_schemes',
                ].includes(key),
              ),
            ),
          ),
        ),
        user_color_schemes: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              name: Schema.String,
              is_dark: Schema.Boolean,
              theme_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
              colors: Schema.Array(Schema.Unknown),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['id', 'name', 'is_dark', 'theme_id', 'colors'].includes(key),
              ),
            ),
          ),
        ),
        default_light_color_scheme: Schema.NullOr(Schema.Struct({})),
        default_dark_color_scheme: Schema.NullOr(Schema.Struct({})),
        censored_regexp: Schema.Array(Schema.Struct({})),
        custom_emoji_translation: Schema.StructWithRest(Schema.Struct({}), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
        watched_words_replace: Schema.NullOr(Schema.String),
        watched_words_link: Schema.NullOr(Schema.String),
        markdown_additional_options: Schema.optionalKey(Schema.Struct({})),
        hashtag_configurations: Schema.optionalKey(Schema.Struct({})),
        hashtag_icons: Schema.optionalKey(Schema.Struct({})),
        displayed_about_plugin_stat_groups: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        categories: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              name: Schema.String,
              color: Schema.String,
              text_color: Schema.String,
              style_type: Schema.optionalKey(Schema.String),
              emoji: Schema.optionalKey(Schema.NullOr(Schema.String)),
              icon: Schema.optionalKey(Schema.NullOr(Schema.String)),
              slug: Schema.String,
              topic_count: Schema.Number.check(Schema.isInt()),
              post_count: Schema.Number.check(Schema.isInt()),
              position: Schema.Number.check(Schema.isInt()),
              description: Schema.optionalKey(Schema.NullOr(Schema.String)),
              description_text: Schema.optionalKey(Schema.NullOr(Schema.String)),
              description_excerpt: Schema.optionalKey(Schema.NullOr(Schema.String)),
              topic_url: Schema.String,
              read_restricted: Schema.Boolean,
              permission: Schema.Number.check(Schema.isInt()),
              notification_level: Schema.Number.check(Schema.isInt()),
              topic_template: Schema.NullOr(Schema.String),
              topic_title_placeholder: Schema.NullOr(Schema.String),
              has_children: Schema.Boolean,
              subcategory_count: Schema.NullOr(Schema.Number.check(Schema.isInt())),
              sort_order: Schema.NullOr(Schema.String),
              sort_ascending: Schema.NullOr(Schema.String),
              show_subcategory_list: Schema.Boolean,
              num_featured_topics: Schema.Number.check(Schema.isInt()),
              default_view: Schema.NullOr(Schema.String),
              subcategory_list_style: Schema.String,
              default_top_period: Schema.String,
              default_list_filter: Schema.String,
              minimum_required_tags: Schema.Number.check(Schema.isInt()),
              navigate_to_first_post_after_read: Schema.Boolean,
              allow_global_tags: Schema.Boolean,
              required_tag_groups: Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({ min_count: Schema.Number.check(Schema.isInt()) }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['min_count'].includes(key)),
                  ),
                ),
              ),
              read_only_banner: Schema.NullOr(Schema.String),
              uploaded_logo: Schema.NullOr(Schema.String),
              uploaded_logo_dark: Schema.NullOr(Schema.String),
              uploaded_background: Schema.NullOr(Schema.String),
              uploaded_background_dark: Schema.NullOr(Schema.String),
              can_edit: Schema.Boolean,
              custom_fields: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
              parent_category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              form_template_ids: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              category_types: Schema.optionalKey(Schema.Unknown),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'id',
                  'name',
                  'color',
                  'text_color',
                  'style_type',
                  'emoji',
                  'icon',
                  'slug',
                  'topic_count',
                  'post_count',
                  'position',
                  'description',
                  'description_text',
                  'description_excerpt',
                  'topic_url',
                  'read_restricted',
                  'permission',
                  'notification_level',
                  'topic_template',
                  'topic_title_placeholder',
                  'has_children',
                  'subcategory_count',
                  'sort_order',
                  'sort_ascending',
                  'show_subcategory_list',
                  'num_featured_topics',
                  'default_view',
                  'subcategory_list_style',
                  'default_top_period',
                  'default_list_filter',
                  'minimum_required_tags',
                  'navigate_to_first_post_after_read',
                  'allow_global_tags',
                  'required_tag_groups',
                  'read_only_banner',
                  'uploaded_logo',
                  'uploaded_logo_dark',
                  'uploaded_background',
                  'uploaded_background_dark',
                  'can_edit',
                  'custom_fields',
                  'parent_category_id',
                  'form_template_ids',
                  'category_types',
                ].includes(key),
              ),
            ),
          ),
        ),
        archetypes: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.String,
              name: Schema.String,
              options: Schema.Array(Schema.Unknown),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['id', 'name', 'options'].includes(key)),
            ),
          ),
        ),
        user_fields: Schema.Array(Schema.Unknown),
        auth_providers: Schema.Array(Schema.Unknown),
        whispers_allowed_groups_names: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        denied_emojis: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        valid_flag_applies_to_types: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        navigation_menu_site_top_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        full_name_required_for_signup: Schema.Boolean,
        full_name_visible_in_signup: Schema.Boolean,
        admin_config_login_routes: Schema.optionalKey(Schema.Array(Schema.Unknown)),
        access_control: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({ mandatory_acl: Schema.Unknown, banned_acl: Schema.Unknown }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['mandatory_acl', 'banned_acl'].includes(key)),
            ),
          ),
        ),
        permanent_upcoming_change_names: Schema.optionalKey(Schema.Array(Schema.String)),
        category_types: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.String,
                name: Schema.String,
                title: Schema.String,
                description: Schema.String,
                icon: Schema.String,
                svg_icon: Schema.NullOr(Schema.String),
                available: Schema.Boolean,
                visible: Schema.Boolean,
                configuration_schema: Schema.Unknown,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'id',
                    'name',
                    'title',
                    'description',
                    'icon',
                    'svg_icon',
                    'available',
                    'visible',
                    'configuration_schema',
                  ].includes(key),
                ),
              ),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'tos_url',
            'privacy_policy_url',
            'default_archetype',
            'notification_types',
            'post_types',
            'trust_levels',
            'user_tips',
            'groups',
            'filters',
            'anonymous_list_filters',
            'homepage_choices',
            'homepage_options',
            'periods',
            'top_menu_items',
            'anonymous_top_menu_items',
            'uncategorized_category_id',
            'user_field_max_length',
            'post_action_types',
            'topic_flag_types',
            'can_create_tag',
            'can_search',
            'can_tag_topics',
            'can_tag_pms',
            'tags_filter_regexp',
            'top_tags',
            'wizard_required',
            'can_associate_groups',
            'email_configured',
            'upcoming_changes_with_css',
            'topic_featured_link_allowed_category_ids',
            'user_themes',
            'user_color_schemes',
            'default_light_color_scheme',
            'default_dark_color_scheme',
            'censored_regexp',
            'custom_emoji_translation',
            'watched_words_replace',
            'watched_words_link',
            'markdown_additional_options',
            'hashtag_configurations',
            'hashtag_icons',
            'displayed_about_plugin_stat_groups',
            'categories',
            'archetypes',
            'user_fields',
            'auth_providers',
            'whispers_allowed_groups_names',
            'denied_emojis',
            'valid_flag_applies_to_types',
            'navigation_menu_site_top_tags',
            'full_name_required_for_signup',
            'full_name_visible_in_signup',
            'admin_config_login_routes',
            'access_control',
            'permanent_upcoming_change_names',
            'category_types',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const getSiteBasicInfoJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        logo_url: Schema.String,
        logo_small_url: Schema.String,
        apple_touch_icon_url: Schema.String,
        favicon_url: Schema.String,
        title: Schema.String,
        description: Schema.String,
        header_primary_color: Schema.String,
        header_background_color: Schema.String,
        login_required: Schema.Boolean,
        locale: Schema.String,
        include_in_discourse_discover: Schema.Boolean,
        mobile_logo_url: Schema.String,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'logo_url',
            'logo_small_url',
            'apple_touch_icon_url',
            'favicon_url',
            'title',
            'description',
            'header_primary_color',
            'header_background_color',
            'login_required',
            'locale',
            'include_in_discourse_discover',
            'mobile_logo_url',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const getTagGroupsJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        tag_groups: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              name: Schema.String,
              tags: Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.Number.check(Schema.isInt()),
                    name: Schema.String,
                    slug: Schema.String,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['id', 'name', 'slug'].includes(key)),
                  ),
                ),
              ),
              parent_tag: Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.Number.check(Schema.isInt()),
                    name: Schema.String,
                    slug: Schema.String,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['id', 'name', 'slug'].includes(key)),
                  ),
                ),
              ),
              one_per_topic: Schema.Boolean,
              permissions: Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['id', 'name', 'tags', 'parent_tag', 'one_per_topic', 'permissions'].includes(key),
              ),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['tag_groups'].includes(key))),
    ),
  ),
})

export const postTagGroupsJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ name: Schema.String }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        tag_group: Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.String,
          tags: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              name: Schema.String,
              slug: Schema.String,
            }),
          ),
          parent_tag: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              name: Schema.String,
              slug: Schema.String,
            }),
          ),
          one_per_topic: Schema.Boolean,
          permissions: Schema.Struct({}),
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['tag_group'].includes(key))),
    ),
  ),
})

export const getTagGroupsIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      tag_group: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.optionalKey(Schema.String),
          tag_names: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          parent_tag_name: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          one_per_topic: Schema.optionalKey(Schema.Boolean),
          permissions: Schema.optionalKey(
            Schema.Struct({ everyone: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
          ),
        }),
      ),
    }),
  ),
})

export const putTagGroupsIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.String),
      tag_group: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.optionalKey(Schema.String),
          tag_names: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          parent_tag_name: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          one_per_topic: Schema.optionalKey(Schema.Boolean),
          permissions: Schema.optionalKey(
            Schema.Struct({ everyone: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
          ),
        }),
      ),
    }),
  ),
})

export const getTagsJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      tags: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            text: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            pm_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            target_tag: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      ),
      extras: Schema.optionalKey(
        Schema.Struct({ categories: Schema.optionalKey(Schema.Array(Schema.Unknown)) }),
      ),
    }),
  ),
})

export const getTagNameJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      users: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            username: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            avatar_template: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      primary_groups: Schema.optionalKey(Schema.Array(Schema.Unknown)),
      topic_list: Schema.optionalKey(
        Schema.Struct({
          can_create_topic: Schema.optionalKey(Schema.Boolean),
          draft: Schema.optionalKey(Schema.NullOr(Schema.String)),
          draft_key: Schema.optionalKey(Schema.String),
          draft_sequence: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                name: Schema.optionalKey(Schema.String),
                topic_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                staff: Schema.optionalKey(Schema.Boolean),
              }),
            ),
          ),
          topics: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                title: Schema.optionalKey(Schema.String),
                fancy_title: Schema.optionalKey(Schema.String),
                slug: Schema.optionalKey(Schema.String),
                posts_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                reply_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                highest_post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                image_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                created_at: Schema.optionalKey(Schema.String),
                last_posted_at: Schema.optionalKey(Schema.String),
                bumped: Schema.optionalKey(Schema.Boolean),
                bumped_at: Schema.optionalKey(Schema.String),
                archetype: Schema.optionalKey(Schema.String),
                unseen: Schema.optionalKey(Schema.Boolean),
                last_read_post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                unread_posts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                pinned: Schema.optionalKey(Schema.Boolean),
                unpinned: Schema.optionalKey(Schema.NullOr(Schema.String)),
                visible: Schema.optionalKey(Schema.Boolean),
                closed: Schema.optionalKey(Schema.Boolean),
                archived: Schema.optionalKey(Schema.Boolean),
                notification_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                bookmarked: Schema.optionalKey(Schema.Boolean),
                liked: Schema.optionalKey(Schema.Boolean),
                tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                views: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                like_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                has_summary: Schema.optionalKey(Schema.Boolean),
                last_poster_username: Schema.optionalKey(Schema.String),
                category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                pinned_globally: Schema.optionalKey(Schema.Boolean),
                featured_link: Schema.optionalKey(Schema.NullOr(Schema.String)),
                posters: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      extras: Schema.optionalKey(Schema.String),
                      description: Schema.optionalKey(Schema.String),
                      user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      primary_group_id: Schema.optionalKey(
                        Schema.NullOr(Schema.Number.check(Schema.isInt())),
                      ),
                    }),
                  ),
                ),
              }),
            ),
          ),
        }),
      ),
    }),
  ),
})

export const getTIdPostsJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ 'post_ids[]': Schema.Number.check(Schema.isInt()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      post_stream: Schema.optionalKey(
        Schema.Struct({
          posts: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                username: Schema.optionalKey(Schema.String),
                avatar_template: Schema.optionalKey(Schema.String),
                created_at: Schema.optionalKey(Schema.String),
                cooked: Schema.optionalKey(Schema.String),
                post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                post_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                updated_at: Schema.optionalKey(Schema.String),
                reply_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                reply_to_post_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
                quote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                incoming_link_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                reads: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                readers_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                score: Schema.optionalKey(Schema.Number),
                yours: Schema.optionalKey(Schema.Boolean),
                topic_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                topic_slug: Schema.optionalKey(Schema.String),
                display_username: Schema.optionalKey(Schema.NullOr(Schema.String)),
                primary_group_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                flair_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                flair_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                flair_bg_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
                flair_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
                version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                can_edit: Schema.optionalKey(Schema.Boolean),
                can_delete: Schema.optionalKey(Schema.Boolean),
                can_recover: Schema.optionalKey(Schema.Boolean),
                can_wiki: Schema.optionalKey(Schema.Boolean),
                read: Schema.optionalKey(Schema.Boolean),
                user_title: Schema.optionalKey(Schema.NullOr(Schema.String)),
                actions_summary: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      can_act: Schema.optionalKey(Schema.Boolean),
                    }),
                  ),
                ),
                moderator: Schema.optionalKey(Schema.Boolean),
                admin: Schema.optionalKey(Schema.Boolean),
                staff: Schema.optionalKey(Schema.Boolean),
                user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                hidden: Schema.optionalKey(Schema.Boolean),
                trust_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                deleted_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
                user_deleted: Schema.optionalKey(Schema.Boolean),
                edit_reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
                can_view_edit_history: Schema.optionalKey(Schema.Boolean),
                wiki: Schema.optionalKey(Schema.Boolean),
                reviewable_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                reviewable_score_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                reviewable_score_pending_count: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()),
                ),
              }),
            ),
          ),
        }),
      ),
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
})

export const getTIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        post_stream: Schema.StructWithRest(
          Schema.Struct({
            posts: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.Number.check(Schema.isInt()),
                  name: Schema.String,
                  username: Schema.String,
                  avatar_template: Schema.String,
                  created_at: Schema.String,
                  cooked: Schema.String,
                  post_number: Schema.Number.check(Schema.isInt()),
                  post_type: Schema.Number.check(Schema.isInt()),
                  updated_at: Schema.String,
                  reply_count: Schema.Number.check(Schema.isInt()),
                  reply_to_post_number: Schema.NullOr(Schema.String),
                  quote_count: Schema.Number.check(Schema.isInt()),
                  incoming_link_count: Schema.Number.check(Schema.isInt()),
                  reads: Schema.Number.check(Schema.isInt()),
                  readers_count: Schema.Number.check(Schema.isInt()),
                  score: Schema.Number,
                  yours: Schema.Boolean,
                  topic_id: Schema.Number.check(Schema.isInt()),
                  topic_slug: Schema.String,
                  display_username: Schema.String,
                  primary_group_name: Schema.NullOr(Schema.String),
                  flair_name: Schema.NullOr(Schema.String),
                  flair_url: Schema.NullOr(Schema.String),
                  flair_bg_color: Schema.NullOr(Schema.String),
                  flair_color: Schema.NullOr(Schema.String),
                  version: Schema.Number.check(Schema.isInt()),
                  can_edit: Schema.Boolean,
                  can_delete: Schema.Boolean,
                  can_recover: Schema.Boolean,
                  can_see_hidden_post: Schema.optionalKey(Schema.Boolean),
                  can_wiki: Schema.Boolean,
                  link_counts: Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        url: Schema.String,
                        internal: Schema.Boolean,
                        reflection: Schema.Boolean,
                        title: Schema.String,
                        clicks: Schema.Number.check(Schema.isInt()),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['url', 'internal', 'reflection', 'title', 'clicks'].includes(key),
                        ),
                      ),
                    ),
                  ),
                  read: Schema.Boolean,
                  user_title: Schema.NullOr(Schema.String),
                  bookmarked: Schema.Boolean,
                  actions_summary: Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        id: Schema.Number.check(Schema.isInt()),
                        can_act: Schema.Boolean,
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['id', 'can_act'].includes(key)),
                      ),
                    ),
                  ),
                  moderator: Schema.Boolean,
                  admin: Schema.Boolean,
                  staff: Schema.Boolean,
                  user_id: Schema.Number.check(Schema.isInt()),
                  hidden: Schema.Boolean,
                  trust_level: Schema.Number.check(Schema.isInt()),
                  deleted_at: Schema.NullOr(Schema.String),
                  user_deleted: Schema.Boolean,
                  edit_reason: Schema.NullOr(Schema.String),
                  can_view_edit_history: Schema.Boolean,
                  wiki: Schema.Boolean,
                  reviewable_id: Schema.Number.check(Schema.isInt()),
                  reviewable_score_count: Schema.Number.check(Schema.isInt()),
                  reviewable_score_pending_count: Schema.Number.check(Schema.isInt()),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'id',
                      'name',
                      'username',
                      'avatar_template',
                      'created_at',
                      'cooked',
                      'post_number',
                      'post_type',
                      'updated_at',
                      'reply_count',
                      'reply_to_post_number',
                      'quote_count',
                      'incoming_link_count',
                      'reads',
                      'readers_count',
                      'score',
                      'yours',
                      'topic_id',
                      'topic_slug',
                      'display_username',
                      'primary_group_name',
                      'flair_name',
                      'flair_url',
                      'flair_bg_color',
                      'flair_color',
                      'version',
                      'can_edit',
                      'can_delete',
                      'can_recover',
                      'can_see_hidden_post',
                      'can_wiki',
                      'link_counts',
                      'read',
                      'user_title',
                      'bookmarked',
                      'actions_summary',
                      'moderator',
                      'admin',
                      'staff',
                      'user_id',
                      'hidden',
                      'trust_level',
                      'deleted_at',
                      'user_deleted',
                      'edit_reason',
                      'can_view_edit_history',
                      'wiki',
                      'reviewable_id',
                      'reviewable_score_count',
                      'reviewable_score_pending_count',
                    ].includes(key),
                  ),
                ),
              ),
            ),
            stream: Schema.Array(Schema.Unknown),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['posts', 'stream'].includes(key)),
          ),
        ),
        timeline_lookup: Schema.Array(Schema.Unknown),
        suggested_topics: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              title: Schema.String,
              fancy_title: Schema.String,
              slug: Schema.String,
              posts_count: Schema.Number.check(Schema.isInt()),
              reply_count: Schema.Number.check(Schema.isInt()),
              highest_post_number: Schema.Number.check(Schema.isInt()),
              image_url: Schema.NullOr(Schema.String),
              created_at: Schema.String,
              last_posted_at: Schema.NullOr(Schema.String),
              bumped: Schema.Boolean,
              bumped_at: Schema.String,
              archetype: Schema.String,
              unseen: Schema.Boolean,
              pinned: Schema.Boolean,
              unpinned: Schema.NullOr(Schema.String),
              excerpt: Schema.String,
              visible: Schema.Boolean,
              closed: Schema.Boolean,
              archived: Schema.Boolean,
              bookmarked: Schema.NullOr(Schema.String),
              liked: Schema.NullOr(Schema.String),
              tags: Schema.Array(
                Schema.Struct({
                  id: Schema.Number.check(Schema.isInt()),
                  name: Schema.String,
                  slug: Schema.String,
                }),
              ),
              tags_descriptions: Schema.StructWithRest(Schema.Struct({}), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
              like_count: Schema.Number.check(Schema.isInt()),
              views: Schema.Number.check(Schema.isInt()),
              category_id: Schema.Number.check(Schema.isInt()),
              featured_link: Schema.NullOr(Schema.String),
              posters: Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    extras: Schema.String,
                    description: Schema.String,
                    user: Schema.StructWithRest(
                      Schema.Struct({
                        id: Schema.Number.check(Schema.isInt()),
                        username: Schema.String,
                        name: Schema.String,
                        avatar_template: Schema.String,
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['id', 'username', 'name', 'avatar_template'].includes(key),
                        ),
                      ),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['extras', 'description', 'user'].includes(key),
                    ),
                  ),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'id',
                  'title',
                  'fancy_title',
                  'slug',
                  'posts_count',
                  'reply_count',
                  'highest_post_number',
                  'image_url',
                  'created_at',
                  'last_posted_at',
                  'bumped',
                  'bumped_at',
                  'archetype',
                  'unseen',
                  'pinned',
                  'unpinned',
                  'excerpt',
                  'visible',
                  'closed',
                  'archived',
                  'bookmarked',
                  'liked',
                  'tags',
                  'tags_descriptions',
                  'like_count',
                  'views',
                  'category_id',
                  'featured_link',
                  'posters',
                ].includes(key),
              ),
            ),
          ),
        ),
        tags: Schema.Array(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt()),
            name: Schema.String,
            slug: Schema.String,
          }),
        ),
        tags_descriptions: Schema.StructWithRest(Schema.Struct({}), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
        id: Schema.Number.check(Schema.isInt()),
        title: Schema.String,
        fancy_title: Schema.String,
        posts_count: Schema.Number.check(Schema.isInt()),
        created_at: Schema.String,
        views: Schema.Number.check(Schema.isInt()),
        reply_count: Schema.Number.check(Schema.isInt()),
        like_count: Schema.Number.check(Schema.isInt()),
        last_posted_at: Schema.NullOr(Schema.String),
        visible: Schema.Boolean,
        closed: Schema.Boolean,
        archived: Schema.Boolean,
        has_summary: Schema.Boolean,
        archetype: Schema.String,
        slug: Schema.String,
        category_id: Schema.Number.check(Schema.isInt()),
        word_count: Schema.NullOr(Schema.Number.check(Schema.isInt())),
        deleted_at: Schema.NullOr(Schema.String),
        user_id: Schema.Number.check(Schema.isInt()),
        featured_link: Schema.NullOr(Schema.String),
        pinned_globally: Schema.Boolean,
        pinned_at: Schema.NullOr(Schema.String),
        pinned_until: Schema.NullOr(Schema.String),
        image_url: Schema.NullOr(Schema.String),
        slow_mode_seconds: Schema.Number.check(Schema.isInt()),
        draft: Schema.NullOr(Schema.String),
        draft_key: Schema.String,
        draft_sequence: Schema.Number.check(Schema.isInt()),
        unpinned: Schema.NullOr(Schema.String),
        pinned: Schema.Boolean,
        current_post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        highest_post_number: Schema.NullOr(Schema.Number.check(Schema.isInt())),
        deleted_by: Schema.NullOr(Schema.String),
        has_deleted: Schema.Boolean,
        actions_summary: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              count: Schema.Number.check(Schema.isInt()),
              hidden: Schema.Boolean,
              can_act: Schema.Boolean,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['id', 'count', 'hidden', 'can_act'].includes(key)),
            ),
          ),
        ),
        chunk_size: Schema.Number.check(Schema.isInt()),
        bookmarked: Schema.Boolean,
        bookmarks: Schema.Array(Schema.Unknown),
        topic_timer: Schema.NullOr(Schema.String),
        message_bus_last_id: Schema.Number.check(Schema.isInt()),
        participant_count: Schema.Number.check(Schema.isInt()),
        show_read_indicator: Schema.Boolean,
        thumbnails: Schema.NullOr(Schema.String),
        slow_mode_enabled_until: Schema.NullOr(Schema.String),
        details: Schema.StructWithRest(
          Schema.Struct({
            can_edit: Schema.Boolean,
            notification_level: Schema.Number.check(Schema.isInt()),
            can_move_posts: Schema.Boolean,
            can_delete: Schema.Boolean,
            can_remove_allowed_users: Schema.Boolean,
            can_create_post: Schema.Boolean,
            can_reply_as_new_topic: Schema.Boolean,
            can_invite_to: Schema.optionalKey(Schema.Boolean),
            can_invite_via_email: Schema.optionalKey(Schema.Boolean),
            can_flag_topic: Schema.optionalKey(Schema.Boolean),
            can_convert_topic: Schema.Boolean,
            can_review_topic: Schema.Boolean,
            can_close_topic: Schema.Boolean,
            can_archive_topic: Schema.Boolean,
            can_split_merge_topic: Schema.Boolean,
            can_edit_staff_notes: Schema.Boolean,
            can_toggle_topic_visibility: Schema.Boolean,
            can_pin_unpin_topic: Schema.Boolean,
            can_banner_topic: Schema.optionalKey(Schema.Boolean),
            can_moderate_category: Schema.Boolean,
            can_remove_self_id: Schema.Number.check(Schema.isInt()),
            participants: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.Number.check(Schema.isInt()),
                    username: Schema.String,
                    name: Schema.String,
                    avatar_template: Schema.String,
                    post_count: Schema.Number.check(Schema.isInt()),
                    primary_group_name: Schema.NullOr(Schema.String),
                    flair_name: Schema.NullOr(Schema.String),
                    flair_url: Schema.NullOr(Schema.String),
                    flair_color: Schema.NullOr(Schema.String),
                    flair_bg_color: Schema.NullOr(Schema.String),
                    flair_group_id: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())),
                    ),
                    admin: Schema.Boolean,
                    moderator: Schema.Boolean,
                    trust_level: Schema.Number.check(Schema.isInt()),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'id',
                        'username',
                        'name',
                        'avatar_template',
                        'post_count',
                        'primary_group_name',
                        'flair_name',
                        'flair_url',
                        'flair_color',
                        'flair_bg_color',
                        'flair_group_id',
                        'admin',
                        'moderator',
                        'trust_level',
                      ].includes(key),
                    ),
                  ),
                ),
              ),
            ),
            created_by: Schema.StructWithRest(
              Schema.Struct({
                id: Schema.Number.check(Schema.isInt()),
                username: Schema.String,
                name: Schema.String,
                avatar_template: Schema.String,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['id', 'username', 'name', 'avatar_template'].includes(key),
                ),
              ),
            ),
            last_poster: Schema.StructWithRest(
              Schema.Struct({
                id: Schema.Number.check(Schema.isInt()),
                username: Schema.String,
                name: Schema.String,
                avatar_template: Schema.String,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['id', 'username', 'name', 'avatar_template'].includes(key),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'can_edit',
                'notification_level',
                'can_move_posts',
                'can_delete',
                'can_remove_allowed_users',
                'can_create_post',
                'can_reply_as_new_topic',
                'can_invite_to',
                'can_invite_via_email',
                'can_flag_topic',
                'can_convert_topic',
                'can_review_topic',
                'can_close_topic',
                'can_archive_topic',
                'can_split_merge_topic',
                'can_edit_staff_notes',
                'can_toggle_topic_visibility',
                'can_pin_unpin_topic',
                'can_banner_topic',
                'can_moderate_category',
                'can_remove_self_id',
                'participants',
                'created_by',
                'last_poster',
              ].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'post_stream',
            'timeline_lookup',
            'suggested_topics',
            'tags',
            'tags_descriptions',
            'id',
            'title',
            'fancy_title',
            'posts_count',
            'created_at',
            'views',
            'reply_count',
            'like_count',
            'last_posted_at',
            'visible',
            'closed',
            'archived',
            'has_summary',
            'archetype',
            'slug',
            'category_id',
            'word_count',
            'deleted_at',
            'user_id',
            'featured_link',
            'pinned_globally',
            'pinned_at',
            'pinned_until',
            'image_url',
            'slow_mode_seconds',
            'draft',
            'draft_key',
            'draft_sequence',
            'unpinned',
            'pinned',
            'current_post_number',
            'highest_post_number',
            'deleted_by',
            'has_deleted',
            'actions_summary',
            'chunk_size',
            'bookmarked',
            'bookmarks',
            'topic_timer',
            'message_bus_last_id',
            'participant_count',
            'show_read_indicator',
            'thumbnails',
            'slow_mode_enabled_until',
            'details',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const deleteTIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
})

export const putTIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      topic: Schema.optionalKey(
        Schema.Struct({
          title: Schema.optionalKey(Schema.String),
          category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      basic_topic: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          title: Schema.optionalKey(Schema.String),
          fancy_title: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          posts_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    }),
  ),
})

export const postTIdInviteJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      user: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      user: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          username: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          avatar_template: Schema.optionalKey(Schema.String),
        }),
      ),
    }),
  ),
})

export const postTIdInviteGroupJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      group: Schema.optionalKey(
        Schema.String.annotate({ description: 'The name of the group to invite' }),
      ),
      should_notify: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether to notify the group, it defaults to true',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      group: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    }),
  ),
})

export const putTIdBookmarkJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
})

export const putTIdStatusJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.Literals(['closed', 'pinned', 'pinned_globally', 'archived', 'visible']),
      enabled: Schema.Literals(['true', 'false']),
      until: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Only required for `pinned` and `pinned_globally`',
          jsonSchemaExamples: ['2030-12-31'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['OK'] })),
      topic_status_update: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
  ),
})

export const postTIdNotificationsJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ notification_level: Schema.Literals(['0', '1', '2', '3']) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['OK'] })),
    }),
  ),
})

export const putTIdChangeTimestampJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ timestamp: Schema.String.annotate({ jsonSchemaExamples: ['1594291380'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['OK'] })),
    }),
  ),
})

export const postTIdTimerJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      time: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
      status_type: Schema.optionalKey(Schema.String),
      based_on_last_post: Schema.optionalKey(Schema.Boolean),
      category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['OK'] })),
      execute_at: Schema.optionalKey(Schema.String),
      duration: Schema.optionalKey(Schema.NullOr(Schema.String)),
      based_on_last_post: Schema.optionalKey(Schema.Boolean),
      closed: Schema.optionalKey(Schema.Boolean),
      category_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    }),
  ),
})

export const getTExternalIdExternalIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String })),
})

export const getLatestJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order: Schema.optionalKey(Schema.String),
      ascending: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      users: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            username: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            avatar_template: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      primary_groups: Schema.optionalKey(Schema.Array(Schema.Unknown)),
      topic_list: Schema.optionalKey(
        Schema.Struct({
          can_create_topic: Schema.optionalKey(Schema.Boolean),
          draft: Schema.optionalKey(Schema.NullOr(Schema.String)),
          draft_key: Schema.optionalKey(Schema.String),
          draft_sequence: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          topics: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                title: Schema.optionalKey(Schema.String),
                fancy_title: Schema.optionalKey(Schema.String),
                slug: Schema.optionalKey(Schema.String),
                posts_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                reply_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                highest_post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                image_url: Schema.optionalKey(Schema.String),
                created_at: Schema.optionalKey(Schema.String),
                last_posted_at: Schema.optionalKey(Schema.String),
                bumped: Schema.optionalKey(Schema.Boolean),
                bumped_at: Schema.optionalKey(Schema.String),
                archetype: Schema.optionalKey(Schema.String),
                unseen: Schema.optionalKey(Schema.Boolean),
                last_read_post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                unread_posts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                pinned: Schema.optionalKey(Schema.Boolean),
                unpinned: Schema.optionalKey(Schema.NullOr(Schema.String)),
                visible: Schema.optionalKey(Schema.Boolean),
                closed: Schema.optionalKey(Schema.Boolean),
                archived: Schema.optionalKey(Schema.Boolean),
                notification_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                bookmarked: Schema.optionalKey(Schema.Boolean),
                liked: Schema.optionalKey(Schema.Boolean),
                views: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                like_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                has_summary: Schema.optionalKey(Schema.Boolean),
                last_poster_username: Schema.optionalKey(Schema.String),
                category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                op_like_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                pinned_globally: Schema.optionalKey(Schema.Boolean),
                featured_link: Schema.optionalKey(Schema.NullOr(Schema.String)),
                posters: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      extras: Schema.optionalKey(Schema.String),
                      description: Schema.optionalKey(Schema.String),
                      user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      primary_group_id: Schema.optionalKey(
                        Schema.NullOr(Schema.Number.check(Schema.isInt())),
                      ),
                    }),
                  ),
                ),
              }),
            ),
          ),
        }),
      ),
    }),
  ),
})

export const getTopJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      period: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      users: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            username: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            avatar_template: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      primary_groups: Schema.optionalKey(Schema.Array(Schema.Unknown)),
      topic_list: Schema.optionalKey(
        Schema.Struct({
          can_create_topic: Schema.optionalKey(Schema.Boolean),
          draft: Schema.optionalKey(Schema.NullOr(Schema.String)),
          draft_key: Schema.optionalKey(Schema.String),
          draft_sequence: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          for_period: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          topics: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                title: Schema.optionalKey(Schema.String),
                fancy_title: Schema.optionalKey(Schema.String),
                slug: Schema.optionalKey(Schema.String),
                posts_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                reply_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                highest_post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                image_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                created_at: Schema.optionalKey(Schema.String),
                last_posted_at: Schema.optionalKey(Schema.String),
                bumped: Schema.optionalKey(Schema.Boolean),
                bumped_at: Schema.optionalKey(Schema.String),
                archetype: Schema.optionalKey(Schema.String),
                unseen: Schema.optionalKey(Schema.Boolean),
                last_read_post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                unread_posts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                pinned: Schema.optionalKey(Schema.Boolean),
                unpinned: Schema.optionalKey(Schema.Boolean),
                visible: Schema.optionalKey(Schema.Boolean),
                closed: Schema.optionalKey(Schema.Boolean),
                archived: Schema.optionalKey(Schema.Boolean),
                notification_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                bookmarked: Schema.optionalKey(Schema.Boolean),
                liked: Schema.optionalKey(Schema.Boolean),
                views: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                like_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                has_summary: Schema.optionalKey(Schema.Boolean),
                last_poster_username: Schema.optionalKey(Schema.String),
                category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                op_like_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                pinned_globally: Schema.optionalKey(Schema.Boolean),
                featured_link: Schema.optionalKey(Schema.NullOr(Schema.String)),
                posters: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      extras: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      description: Schema.optionalKey(Schema.String),
                      user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      primary_group_id: Schema.optionalKey(
                        Schema.NullOr(Schema.Number.check(Schema.isInt())),
                      ),
                    }),
                  ),
                ),
              }),
            ),
          ),
        }),
      ),
    }),
  ),
})

export const postUploadsJsonHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        upload_type: Schema.Literals([
          'avatar',
          'profile_background',
          'card_background',
          'custom_emoji',
          'composer',
        ]),
        user_id: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ description: 'required if uploading an avatar' }),
        ),
        synchronous: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ description: 'Use this flag to return an id and url' }),
        ),
        file: Schema.optionalKey(Schema.instanceOf(File)),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['upload_type', 'user_id', 'synchronous', 'file'].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        id: Schema.Number.check(Schema.isInt()),
        url: Schema.String,
        original_filename: Schema.String,
        filesize: Schema.Number.check(Schema.isInt()),
        width: Schema.Number.check(Schema.isInt()),
        height: Schema.Number.check(Schema.isInt()),
        thumbnail_width: Schema.Number.check(Schema.isInt()),
        thumbnail_height: Schema.Number.check(Schema.isInt()),
        extension: Schema.String,
        short_url: Schema.String,
        short_path: Schema.String,
        retain_hours: Schema.NullOr(Schema.String),
        human_filesize: Schema.String,
        dominant_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
        thumbnail: Schema.optionalKey(
          Schema.NullOr(
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                upload_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                url: Schema.optionalKey(Schema.String),
                extension: Schema.optionalKey(Schema.String),
                width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                filesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['id', 'upload_id', 'url', 'extension', 'width', 'height', 'filesize'].includes(
                    key,
                  ),
                ),
              ),
            ),
          ),
        ),
        optimized_video: Schema.optionalKey(
          Schema.NullOr(
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                upload_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                url: Schema.optionalKey(Schema.String),
                extension: Schema.optionalKey(Schema.String),
                filesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                sha1: Schema.optionalKey(Schema.String),
                original_filename: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'id',
                    'upload_id',
                    'url',
                    'extension',
                    'filesize',
                    'sha1',
                    'original_filename',
                  ].includes(key),
                ),
              ),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'id',
            'url',
            'original_filename',
            'filesize',
            'width',
            'height',
            'thumbnail_width',
            'thumbnail_height',
            'extension',
            'short_url',
            'short_path',
            'retain_hours',
            'human_filesize',
            'dominant_color',
            'thumbnail',
            'optimized_video',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const postUploadsGeneratePresignedPutJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        type: Schema.Literals([
          'avatar',
          'profile_background',
          'card_background',
          'custom_emoji',
          'composer',
        ]),
        file_name: Schema.String.annotate({ jsonSchemaExamples: ['IMG_2021.jpeg'] }),
        file_size: Schema.Number.check(Schema.isInt()).annotate({
          description: 'File size should be represented in bytes.',
          jsonSchemaExamples: [4096],
        }),
        metadata: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              'sha1-checksum': Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The SHA1 checksum of the upload binary blob. Optionally\nbe provided and serves as an additional security check when\nlater processing the file in complete-external-upload endpoint.',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['sha1-checksum'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['type', 'file_name', 'file_size', 'metadata'].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        key: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The path of the temporary file on the external storage\nservice.',
            jsonSchemaExamples: ['temp/site/uploads/default/12345/67890.jpg'],
          }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A presigned PUT URL which must be used to upload\nthe file binary blob to.',
            jsonSchemaExamples: [
              'https://file-uploads.s3.us-west-2.amazonaws.com/temp/site/uploads/default/123/456.jpg?x-amz-acl=private&x-amz-meta-sha1-checksum=sha1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AAAAus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20211221T011246Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=12345678',
            ],
          }),
        ),
        signed_headers: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'A map of headers that must be sent with the PUT request.',
            jsonSchemaExamples: [{ 'x-amz-acl': 'private', 'x-amz-meta-sha1-checksum': 'sha1' }],
          }),
        ),
        unique_identifier: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A unique string that identifies the external upload.\nThis must be stored and then sent in the /complete-external-upload\nendpoint to complete the direct upload.',
            jsonSchemaExamples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['key', 'url', 'signed_headers', 'unique_identifier'].includes(key),
        ),
      ),
    ),
  ),
})

export const postUploadsCompleteExternalUploadJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        unique_identifier: Schema.String.annotate({
          description:
            'The unique identifier returned in the original /generate-presigned-put\nrequest.',
          jsonSchemaExamples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
        }),
        for_private_message: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Optionally set this to true if the upload is for a\nprivate message.',
            jsonSchemaExamples: ['true'],
          }),
        ),
        for_site_setting: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Optionally set this to true if the upload is for a\nsite setting.',
            jsonSchemaExamples: ['true'],
          }),
        ),
        pasted: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Optionally set this to true if the upload was pasted\ninto the upload area. This will convert PNG files to JPEG.',
            jsonSchemaExamples: ['true'],
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['unique_identifier', 'for_private_message', 'for_site_setting', 'pasted'].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        id: Schema.Number.check(Schema.isInt()),
        url: Schema.String,
        original_filename: Schema.String,
        filesize: Schema.Number.check(Schema.isInt()),
        width: Schema.Number.check(Schema.isInt()),
        height: Schema.Number.check(Schema.isInt()),
        thumbnail_width: Schema.Number.check(Schema.isInt()),
        thumbnail_height: Schema.Number.check(Schema.isInt()),
        extension: Schema.String,
        short_url: Schema.String,
        short_path: Schema.String,
        retain_hours: Schema.NullOr(Schema.String),
        human_filesize: Schema.String,
        dominant_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
        thumbnail: Schema.optionalKey(
          Schema.NullOr(
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                upload_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                url: Schema.optionalKey(Schema.String),
                extension: Schema.optionalKey(Schema.String),
                width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                filesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['id', 'upload_id', 'url', 'extension', 'width', 'height', 'filesize'].includes(
                    key,
                  ),
                ),
              ),
            ),
          ),
        ),
        optimized_video: Schema.optionalKey(
          Schema.NullOr(
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                upload_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                url: Schema.optionalKey(Schema.String),
                extension: Schema.optionalKey(Schema.String),
                filesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                sha1: Schema.optionalKey(Schema.String),
                original_filename: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'id',
                    'upload_id',
                    'url',
                    'extension',
                    'filesize',
                    'sha1',
                    'original_filename',
                  ].includes(key),
                ),
              ),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'id',
            'url',
            'original_filename',
            'filesize',
            'width',
            'height',
            'thumbnail_width',
            'thumbnail_height',
            'extension',
            'short_url',
            'short_path',
            'retain_hours',
            'human_filesize',
            'dominant_color',
            'thumbnail',
            'optimized_video',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const postUploadsCreateMultipartJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        upload_type: Schema.Literals([
          'avatar',
          'profile_background',
          'card_background',
          'custom_emoji',
          'composer',
        ]),
        file_name: Schema.String.annotate({ jsonSchemaExamples: ['IMG_2021.jpeg'] }),
        file_size: Schema.Number.check(Schema.isInt()).annotate({
          description: 'File size should be represented in bytes.',
          jsonSchemaExamples: [4096],
        }),
        metadata: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              'sha1-checksum': Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The SHA1 checksum of the upload binary blob. Optionally\nbe provided and serves as an additional security check when\nlater processing the file in complete-external-upload endpoint.',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['sha1-checksum'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['upload_type', 'file_name', 'file_size', 'metadata'].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        key: Schema.String.annotate({
          description: 'The path of the temporary file on the external storage\nservice.',
          jsonSchemaExamples: ['temp/site/uploads/default/12345/67890.jpg'],
        }),
        external_upload_identifier: Schema.String.annotate({
          description:
            'The identifier of the multipart upload in the external\nstorage provider. This is the multipart upload_id in AWS S3.',
          jsonSchemaExamples: [
            '84x83tmxy398t3y._Q_z8CoJYVr69bE6D7f8J6Oo0434QquLFoYdGVerWFx9X5HDEI_TP_95c34n853495x35345394.d.ghQ',
          ],
        }),
        unique_identifier: Schema.String.annotate({
          description:
            'A unique string that identifies the external upload.\nThis must be stored and then sent in the /complete-multipart\nand /batch-presign-multipart-parts endpoints.',
          jsonSchemaExamples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['key', 'external_upload_identifier', 'unique_identifier'].includes(key),
        ),
      ),
    ),
  ),
})

export const postUploadsBatchPresignMultipartPartsJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        part_numbers: Schema.Array(Schema.Unknown)
          .check(Schema.isMaxLength(100))
          .annotate({
            description:
              'The part numbers to generate the presigned URLs for.\nEach part number must be between 1 and 10000. A request can have\nat most 100 part numbers.',
            jsonSchemaExamples: [[1, 2, 3]],
          }),
        unique_identifier: Schema.String.annotate({
          description: 'The unique identifier returned in the original /create-multipart\nrequest.',
          jsonSchemaExamples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['part_numbers', 'unique_identifier'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        presigned_urls: Schema.Struct({}).annotate({
          description:
            'The presigned URLs for each part number, which has\nthe part numbers as keys.',
          jsonSchemaExamples: [
            {
              '1': 'https://discourse-martin-uploads-test.s3.us-east-2.amazonaws.com/temp/uploads/default/123abc/123abc.jpg?partNumber=1&uploadId=123456abcd&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=test&X-Amz-Date=20211222T012336Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=abc123',
            },
          ],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['presigned_urls'].includes(key)),
      ),
    ),
  ),
})

export const postUploadsAbortMultipartJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        external_upload_identifier: Schema.String.annotate({
          description:
            'The identifier of the multipart upload in the external\nstorage provider. This is the multipart upload_id in AWS S3.',
          jsonSchemaExamples: [
            '84x83tmxy398t3y._Q_z8CoJYVr69bE6D7f8J6Oo0434QquLFoYdGVerWFx9X5HDEI_TP_95c34n853495x35345394.d.ghQ',
          ],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['external_upload_identifier'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ success: Schema.String.annotate({ jsonSchemaExamples: ['OK'] }) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['success'].includes(key))),
    ),
  ),
})

export const postUploadsCompleteMultipartJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        unique_identifier: Schema.String.annotate({
          description: 'The unique identifier returned in the original /create-multipart\nrequest.',
          jsonSchemaExamples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
        }),
        parts: Schema.Array(Schema.Unknown).annotate({
          description:
            'All of the part numbers and their corresponding ETags\nthat have been uploaded must be provided.',
          jsonSchemaExamples: [
            [
              { part_number: 1, etag: '0c376dcfcc2606f4335bbc732de93344' },
              { part_number: 2, etag: '09ert8cfcc2606f4335bbc732de91122' },
            ],
          ],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['unique_identifier', 'parts'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        id: Schema.Number.check(Schema.isInt()),
        url: Schema.String,
        original_filename: Schema.String,
        filesize: Schema.Number.check(Schema.isInt()),
        width: Schema.Number.check(Schema.isInt()),
        height: Schema.Number.check(Schema.isInt()),
        thumbnail_width: Schema.Number.check(Schema.isInt()),
        thumbnail_height: Schema.Number.check(Schema.isInt()),
        extension: Schema.String,
        short_url: Schema.String,
        short_path: Schema.String,
        retain_hours: Schema.NullOr(Schema.String),
        human_filesize: Schema.String,
        dominant_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
        thumbnail: Schema.optionalKey(
          Schema.NullOr(
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                upload_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                url: Schema.optionalKey(Schema.String),
                extension: Schema.optionalKey(Schema.String),
                width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                filesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['id', 'upload_id', 'url', 'extension', 'width', 'height', 'filesize'].includes(
                    key,
                  ),
                ),
              ),
            ),
          ),
        ),
        optimized_video: Schema.optionalKey(
          Schema.NullOr(
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                upload_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                url: Schema.optionalKey(Schema.String),
                extension: Schema.optionalKey(Schema.String),
                filesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                sha1: Schema.optionalKey(Schema.String),
                original_filename: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'id',
                    'upload_id',
                    'url',
                    'extension',
                    'filesize',
                    'sha1',
                    'original_filename',
                  ].includes(key),
                ),
              ),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'id',
            'url',
            'original_filename',
            'filesize',
            'width',
            'height',
            'thumbnail_width',
            'thumbnail_height',
            'extension',
            'short_url',
            'short_path',
            'retain_hours',
            'human_filesize',
            'dominant_color',
            'thumbnail',
            'optimized_video',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const postUserBadgesJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Union([Schema.Unknown, Schema.Unknown])),
})

export const getUserBadgesUsernameJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        badges: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.Number.check(Schema.isInt()),
                name: Schema.String,
                description: Schema.String,
                grant_count: Schema.Number.check(Schema.isInt()),
                allow_title: Schema.Boolean,
                multiple_grant: Schema.Boolean,
                icon: Schema.String,
                image_url: Schema.NullOr(Schema.String),
                listable: Schema.Boolean,
                enabled: Schema.Boolean,
                badge_grouping_id: Schema.Number.check(Schema.isInt()),
                system: Schema.Boolean,
                slug: Schema.String,
                manually_grantable: Schema.Boolean,
                badge_type_id: Schema.Number.check(Schema.isInt()),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'id',
                    'name',
                    'description',
                    'grant_count',
                    'allow_title',
                    'multiple_grant',
                    'icon',
                    'image_url',
                    'listable',
                    'enabled',
                    'badge_grouping_id',
                    'system',
                    'slug',
                    'manually_grantable',
                    'badge_type_id',
                  ].includes(key),
                ),
              ),
            ),
          ),
        ),
        badge_types: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.Number.check(Schema.isInt()),
                name: Schema.String,
                sort_order: Schema.Number.check(Schema.isInt()),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['id', 'name', 'sort_order'].includes(key)),
              ),
            ),
          ),
        ),
        granted_bies: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.Number.check(Schema.isInt()),
                username: Schema.String,
                name: Schema.String,
                avatar_template: Schema.String,
                flair_name: Schema.NullOr(Schema.String),
                admin: Schema.Boolean,
                moderator: Schema.Boolean,
                trust_level: Schema.Number.check(Schema.isInt()),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'id',
                    'username',
                    'name',
                    'avatar_template',
                    'flair_name',
                    'admin',
                    'moderator',
                    'trust_level',
                  ].includes(key),
                ),
              ),
            ),
          ),
        ),
        user_badges: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              granted_at: Schema.String,
              grouping_position: Schema.Number.check(Schema.isInt()),
              is_favorite: Schema.NullOr(Schema.String),
              can_favorite: Schema.Boolean,
              badge_id: Schema.Number.check(Schema.isInt()),
              granted_by_id: Schema.Number.check(Schema.isInt()),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'id',
                  'granted_at',
                  'grouping_position',
                  'is_favorite',
                  'can_favorite',
                  'badge_id',
                  'granted_by_id',
                ].includes(key),
              ),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['badges', 'badge_types', 'granted_bies', 'user_badges'].includes(key),
        ),
      ),
    ),
  ),
})

export const postUsersJsonHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        name: Schema.String,
        email: Schema.String,
        password: Schema.String,
        username: Schema.String,
        active: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'This param requires an admin api key in the request\nheader or it will be ignored',
          }),
        ),
        approved: Schema.optionalKey(Schema.Boolean),
        user_fields: Schema.optionalKey(Schema.Struct({ '1': Schema.optionalKey(Schema.Boolean) })),
        external_ids: Schema.optionalKey(Schema.Struct({})),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'name',
            'email',
            'password',
            'username',
            'active',
            'approved',
            'user_fields',
            'external_ids',
          ].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        success: Schema.Boolean,
        active: Schema.Boolean,
        message: Schema.String,
        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['success', 'active', 'message', 'user_id'].includes(key),
        ),
      ),
    ),
  ),
})

export const getUUsernameJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        user_badges: Schema.Array(Schema.Unknown),
        user: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt()),
            username: Schema.String,
            name: Schema.String,
            avatar_template: Schema.String,
            last_posted_at: Schema.NullOr(Schema.String),
            last_seen_at: Schema.NullOr(Schema.String),
            created_at: Schema.String,
            ignored: Schema.Boolean,
            muted: Schema.Boolean,
            available_profile_flag_ids: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())),
            ),
            pending_profile_flag_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            pending_profile_report_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            pending_profile_report_flag_count: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()),
            ),
            can_report_profile_by_email: Schema.optionalKey(Schema.Boolean),
            can_submit_profile_dsa_notice: Schema.optionalKey(Schema.Boolean),
            can_ignore_user: Schema.Boolean,
            can_ignore_users: Schema.optionalKey(Schema.Boolean),
            can_mute_user: Schema.Boolean,
            can_mute_users: Schema.optionalKey(Schema.Boolean),
            can_send_private_messages: Schema.Boolean,
            can_send_private_message_to_user: Schema.Boolean,
            trust_level: Schema.Number.check(Schema.isInt()),
            moderator: Schema.Boolean,
            admin: Schema.Boolean,
            title: Schema.NullOr(Schema.String),
            badge_count: Schema.Number.check(Schema.isInt()),
            second_factor_backup_enabled: Schema.optionalKey(Schema.Boolean),
            user_fields: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  '1': Schema.NullOr(Schema.String),
                  '2': Schema.NullOr(Schema.String),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['1', '2'].includes(key)),
                ),
              ),
            ),
            custom_fields: Schema.StructWithRest(
              Schema.Struct({ first_name: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['first_name'].includes(key)),
              ),
            ),
            time_read: Schema.Number.check(Schema.isInt()),
            recent_time_read: Schema.Number.check(Schema.isInt()),
            primary_group_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
            primary_group_name: Schema.NullOr(Schema.String),
            flair_group_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
            flair_name: Schema.NullOr(Schema.String),
            flair_url: Schema.NullOr(Schema.String),
            flair_bg_color: Schema.NullOr(Schema.String),
            flair_color: Schema.NullOr(Schema.String),
            featured_topic: Schema.StructWithRest(
              Schema.Struct({
                id: Schema.Number.check(Schema.isInt()),
                title: Schema.String,
                fancy_title: Schema.String,
                slug: Schema.String,
                posts_count: Schema.Number.check(Schema.isInt()),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['id', 'title', 'fancy_title', 'slug', 'posts_count'].includes(key),
                ),
              ),
            ),
            staged: Schema.Boolean,
            can_edit: Schema.Boolean,
            can_edit_avatar: Schema.Boolean,
            can_upload_avatar: Schema.Boolean,
            can_edit_username: Schema.Boolean,
            can_edit_email: Schema.Boolean,
            can_edit_name: Schema.Boolean,
            uploaded_avatar_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
            has_title_badges: Schema.Boolean,
            pending_count: Schema.Number.check(Schema.isInt()),
            pending_posts_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            profile_view_count: Schema.Number.check(Schema.isInt()),
            second_factor_enabled: Schema.Boolean,
            can_upload_profile_header: Schema.Boolean,
            can_upload_user_card_background: Schema.Boolean,
            post_count: Schema.Number.check(Schema.isInt()),
            topic_count: Schema.Number.check(Schema.isInt()),
            can_be_deleted: Schema.Boolean,
            can_delete_all_posts: Schema.Boolean,
            staff_only_settings: Schema.optionalKey(Schema.Array(Schema.String)),
            locale: Schema.NullOr(Schema.String),
            muted_category_ids: Schema.Array(Schema.Unknown),
            regular_category_ids: Schema.Array(Schema.Unknown),
            watched_tags: Schema.Array(Schema.Unknown),
            watching_first_post_tags: Schema.Array(Schema.Unknown),
            tracked_tags: Schema.Array(Schema.Unknown),
            muted_tags: Schema.Array(Schema.Unknown),
            tracked_category_ids: Schema.Array(Schema.Unknown),
            watched_category_ids: Schema.Array(Schema.Unknown),
            watched_first_post_category_ids: Schema.Array(Schema.Unknown),
            system_avatar_upload_id: Schema.NullOr(Schema.String),
            system_avatar_template: Schema.String,
            associated_account_avatars: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.Number.check(Schema.isInt()),
                  name: Schema.String,
                  upload_id: Schema.Number.check(Schema.isInt()),
                  avatar_template: Schema.String,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['id', 'name', 'upload_id', 'avatar_template'].includes(key),
                  ),
                ),
              ),
            ),
            selected_user_associated_account_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
            muted_usernames: Schema.Array(Schema.Unknown),
            ignored_usernames: Schema.Array(Schema.Unknown),
            allowed_pm_usernames: Schema.Array(Schema.Unknown),
            mailing_list_posts_per_day: Schema.Number.check(Schema.isInt()),
            can_change_bio: Schema.Boolean,
            can_change_location: Schema.Boolean,
            can_change_website: Schema.Boolean,
            can_change_tracking_preferences: Schema.Boolean,
            user_api_keys: Schema.NullOr(Schema.String),
            user_passkeys: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            sidebar_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            sidebar_category_ids: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            display_sidebar_tags: Schema.optionalKey(Schema.Boolean),
            can_pick_theme_with_custom_homepage: Schema.optionalKey(Schema.Boolean),
            user_auth_tokens: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.Number.check(Schema.isInt()),
                  client_ip: Schema.String,
                  location: Schema.String,
                  browser: Schema.String,
                  device: Schema.String,
                  os: Schema.String,
                  icon: Schema.String,
                  created_at: Schema.String,
                  seen_at: Schema.String,
                  is_active: Schema.Boolean,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'id',
                      'client_ip',
                      'location',
                      'browser',
                      'device',
                      'os',
                      'icon',
                      'created_at',
                      'seen_at',
                      'is_active',
                    ].includes(key),
                  ),
                ),
              ),
            ),
            user_notification_schedule: Schema.StructWithRest(
              Schema.Struct({
                enabled: Schema.Boolean,
                day_0_start_time: Schema.Number.check(Schema.isInt()),
                day_0_end_time: Schema.Number.check(Schema.isInt()),
                day_1_start_time: Schema.Number.check(Schema.isInt()),
                day_1_end_time: Schema.Number.check(Schema.isInt()),
                day_2_start_time: Schema.Number.check(Schema.isInt()),
                day_2_end_time: Schema.Number.check(Schema.isInt()),
                day_3_start_time: Schema.Number.check(Schema.isInt()),
                day_3_end_time: Schema.Number.check(Schema.isInt()),
                day_4_start_time: Schema.Number.check(Schema.isInt()),
                day_4_end_time: Schema.Number.check(Schema.isInt()),
                day_5_start_time: Schema.Number.check(Schema.isInt()),
                day_5_end_time: Schema.Number.check(Schema.isInt()),
                day_6_start_time: Schema.Number.check(Schema.isInt()),
                day_6_end_time: Schema.Number.check(Schema.isInt()),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'enabled',
                    'day_0_start_time',
                    'day_0_end_time',
                    'day_1_start_time',
                    'day_1_end_time',
                    'day_2_start_time',
                    'day_2_end_time',
                    'day_3_start_time',
                    'day_3_end_time',
                    'day_4_start_time',
                    'day_4_end_time',
                    'day_5_start_time',
                    'day_5_end_time',
                    'day_6_start_time',
                    'day_6_end_time',
                  ].includes(key),
                ),
              ),
            ),
            use_logo_small_as_avatar: Schema.Boolean,
            featured_user_badge_ids: Schema.Array(Schema.Unknown),
            invited_by: Schema.NullOr(Schema.String),
            groups: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.Number.check(Schema.isInt()),
                  automatic: Schema.Boolean,
                  name: Schema.String,
                  display_name: Schema.String,
                  user_count: Schema.Number.check(Schema.isInt()),
                  mentionable_level: Schema.Number.check(Schema.isInt()),
                  messageable_level: Schema.Number.check(Schema.isInt()),
                  visibility_level: Schema.Number.check(Schema.isInt()),
                  primary_group: Schema.Boolean,
                  title: Schema.NullOr(Schema.String),
                  grant_trust_level: Schema.NullOr(Schema.String),
                  incoming_email: Schema.NullOr(Schema.String),
                  has_messages: Schema.Boolean,
                  flair_url: Schema.NullOr(Schema.String),
                  flair_bg_color: Schema.NullOr(Schema.String),
                  flair_color: Schema.NullOr(Schema.String),
                  bio_raw: Schema.NullOr(Schema.String),
                  bio_cooked: Schema.NullOr(Schema.String),
                  bio_excerpt: Schema.NullOr(Schema.String),
                  public_admission: Schema.Boolean,
                  public_exit: Schema.Boolean,
                  allow_membership_requests: Schema.Boolean,
                  full_name: Schema.NullOr(Schema.String),
                  default_notification_level: Schema.Number.check(Schema.isInt()),
                  membership_request_template: Schema.NullOr(Schema.String),
                  members_visibility_level: Schema.Number.check(Schema.isInt()),
                  can_see_members: Schema.Boolean,
                  can_admin_group: Schema.Boolean,
                  publish_read_state: Schema.Boolean,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'id',
                      'automatic',
                      'name',
                      'display_name',
                      'user_count',
                      'mentionable_level',
                      'messageable_level',
                      'visibility_level',
                      'primary_group',
                      'title',
                      'grant_trust_level',
                      'incoming_email',
                      'has_messages',
                      'flair_url',
                      'flair_bg_color',
                      'flair_color',
                      'bio_raw',
                      'bio_cooked',
                      'bio_excerpt',
                      'public_admission',
                      'public_exit',
                      'allow_membership_requests',
                      'full_name',
                      'default_notification_level',
                      'membership_request_template',
                      'members_visibility_level',
                      'can_see_members',
                      'can_admin_group',
                      'publish_read_state',
                    ].includes(key),
                  ),
                ),
              ),
            ),
            group_users: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  group_id: Schema.Number.check(Schema.isInt()),
                  user_id: Schema.Number.check(Schema.isInt()),
                  notification_level: Schema.Number.check(Schema.isInt()),
                  owner: Schema.optionalKey(Schema.Boolean),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['group_id', 'user_id', 'notification_level', 'owner'].includes(key),
                  ),
                ),
              ),
            ),
            user_option: Schema.StructWithRest(
              Schema.Struct({
                user_id: Schema.Number.check(Schema.isInt()),
                mailing_list_mode: Schema.Boolean,
                mailing_list_mode_frequency: Schema.Number.check(Schema.isInt()),
                email_digests: Schema.Boolean,
                email_level: Schema.Number.check(Schema.isInt()),
                email_messages_level: Schema.Number.check(Schema.isInt()),
                external_links_in_new_tab: Schema.Boolean,
                bookmark_auto_delete_preference: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()),
                ),
                color_scheme_id: Schema.NullOr(Schema.String),
                dark_scheme_id: Schema.NullOr(Schema.String),
                dynamic_favicon: Schema.Boolean,
                enable_quoting: Schema.Boolean,
                enable_smart_lists: Schema.Boolean,
                enable_markdown_monospace_font: Schema.Boolean,
                digest_after_minutes: Schema.Number.check(Schema.isInt()),
                automatically_unpin_topics: Schema.Boolean,
                auto_track_topics_after_msecs: Schema.Number.check(Schema.isInt()),
                notification_level_when_replying: Schema.Number.check(Schema.isInt()),
                new_topic_duration_minutes: Schema.Number.check(Schema.isInt()),
                email_previous_replies: Schema.Number.check(Schema.isInt()),
                email_in_reply_to: Schema.Boolean,
                like_notification_frequency: Schema.Number.check(Schema.isInt()),
                notify_on_linked_posts: Schema.Boolean,
                push_notification_level: Schema.String,
                enable_upcoming_change_available_notifications: Schema.Boolean,
                include_tl0_in_digests: Schema.Boolean,
                theme_ids: Schema.Array(Schema.Unknown),
                theme_key_seq: Schema.Number.check(Schema.isInt()),
                allow_private_messages: Schema.Boolean,
                enable_allowed_pm_users: Schema.Boolean,
                homepage_id: Schema.NullOr(Schema.String),
                hide_profile_and_presence: Schema.Boolean,
                hide_profile: Schema.Boolean,
                hide_presence: Schema.Boolean,
                text_size: Schema.String,
                text_size_seq: Schema.Number.check(Schema.isInt()),
                title_count_mode: Schema.String,
                timezone: Schema.NullOr(Schema.String),
                skip_new_user_tips: Schema.Boolean,
                default_calendar: Schema.optionalKey(Schema.String),
                oldest_search_log_date: Schema.optionalKey(Schema.NullOr(Schema.String)),
                sidebar_link_to_filtered_list: Schema.optionalKey(Schema.Boolean),
                sidebar_show_count_of_new_items: Schema.optionalKey(Schema.Boolean),
                watched_precedence_over_muted: Schema.optionalKey(Schema.Boolean),
                seen_popups: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
                composition_mode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                interface_color_mode: Schema.Number.check(Schema.isInt()),
                automatically_translate: Schema.Boolean,
                understood_languages: Schema.Array(Schema.String),
                hidden_composer_toolbar_buttons: Schema.Array(Schema.String),
                show_original_content: Schema.Boolean,
                send_shortcut: Schema.String,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'user_id',
                    'mailing_list_mode',
                    'mailing_list_mode_frequency',
                    'email_digests',
                    'email_level',
                    'email_messages_level',
                    'external_links_in_new_tab',
                    'bookmark_auto_delete_preference',
                    'color_scheme_id',
                    'dark_scheme_id',
                    'dynamic_favicon',
                    'enable_quoting',
                    'enable_smart_lists',
                    'enable_markdown_monospace_font',
                    'digest_after_minutes',
                    'automatically_unpin_topics',
                    'auto_track_topics_after_msecs',
                    'notification_level_when_replying',
                    'new_topic_duration_minutes',
                    'email_previous_replies',
                    'email_in_reply_to',
                    'like_notification_frequency',
                    'notify_on_linked_posts',
                    'push_notification_level',
                    'enable_upcoming_change_available_notifications',
                    'include_tl0_in_digests',
                    'theme_ids',
                    'theme_key_seq',
                    'allow_private_messages',
                    'enable_allowed_pm_users',
                    'homepage_id',
                    'hide_profile_and_presence',
                    'hide_profile',
                    'hide_presence',
                    'text_size',
                    'text_size_seq',
                    'title_count_mode',
                    'timezone',
                    'skip_new_user_tips',
                    'default_calendar',
                    'oldest_search_log_date',
                    'sidebar_link_to_filtered_list',
                    'sidebar_show_count_of_new_items',
                    'watched_precedence_over_muted',
                    'seen_popups',
                    'composition_mode',
                    'interface_color_mode',
                    'automatically_translate',
                    'understood_languages',
                    'hidden_composer_toolbar_buttons',
                    'show_original_content',
                    'send_shortcut',
                  ].includes(key),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'id',
                'username',
                'name',
                'avatar_template',
                'last_posted_at',
                'last_seen_at',
                'created_at',
                'ignored',
                'muted',
                'available_profile_flag_ids',
                'pending_profile_flag_id',
                'pending_profile_report_id',
                'pending_profile_report_flag_count',
                'can_report_profile_by_email',
                'can_submit_profile_dsa_notice',
                'can_ignore_user',
                'can_ignore_users',
                'can_mute_user',
                'can_mute_users',
                'can_send_private_messages',
                'can_send_private_message_to_user',
                'trust_level',
                'moderator',
                'admin',
                'title',
                'badge_count',
                'second_factor_backup_enabled',
                'user_fields',
                'custom_fields',
                'time_read',
                'recent_time_read',
                'primary_group_id',
                'primary_group_name',
                'flair_group_id',
                'flair_name',
                'flair_url',
                'flair_bg_color',
                'flair_color',
                'featured_topic',
                'staged',
                'can_edit',
                'can_edit_avatar',
                'can_upload_avatar',
                'can_edit_username',
                'can_edit_email',
                'can_edit_name',
                'uploaded_avatar_id',
                'has_title_badges',
                'pending_count',
                'pending_posts_count',
                'profile_view_count',
                'second_factor_enabled',
                'can_upload_profile_header',
                'can_upload_user_card_background',
                'post_count',
                'topic_count',
                'can_be_deleted',
                'can_delete_all_posts',
                'staff_only_settings',
                'locale',
                'muted_category_ids',
                'regular_category_ids',
                'watched_tags',
                'watching_first_post_tags',
                'tracked_tags',
                'muted_tags',
                'tracked_category_ids',
                'watched_category_ids',
                'watched_first_post_category_ids',
                'system_avatar_upload_id',
                'system_avatar_template',
                'associated_account_avatars',
                'selected_user_associated_account_id',
                'muted_usernames',
                'ignored_usernames',
                'allowed_pm_usernames',
                'mailing_list_posts_per_day',
                'can_change_bio',
                'can_change_location',
                'can_change_website',
                'can_change_tracking_preferences',
                'user_api_keys',
                'user_passkeys',
                'sidebar_tags',
                'sidebar_category_ids',
                'display_sidebar_tags',
                'can_pick_theme_with_custom_homepage',
                'user_auth_tokens',
                'user_notification_schedule',
                'use_logo_small_as_avatar',
                'featured_user_badge_ids',
                'invited_by',
                'groups',
                'group_users',
                'user_option',
              ].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['user_badges', 'user'].includes(key)),
      ),
    ),
  ),
})

export const putUUsernameJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        name: Schema.optionalKey(Schema.String),
        external_ids: Schema.optionalKey(Schema.Struct({})),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['name', 'external_ids'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ success: Schema.String, user: Schema.Struct({}) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['success', 'user'].includes(key)),
      ),
    ),
  ),
})

export const getUByExternalExternalIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        user_badges: Schema.Array(Schema.Unknown),
        user: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt()),
            username: Schema.String,
            name: Schema.String,
            avatar_template: Schema.String,
            last_posted_at: Schema.NullOr(Schema.String),
            last_seen_at: Schema.NullOr(Schema.String),
            created_at: Schema.String,
            ignored: Schema.Boolean,
            muted: Schema.Boolean,
            available_profile_flag_ids: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())),
            ),
            pending_profile_flag_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            pending_profile_report_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            pending_profile_report_flag_count: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()),
            ),
            can_report_profile_by_email: Schema.optionalKey(Schema.Boolean),
            can_submit_profile_dsa_notice: Schema.optionalKey(Schema.Boolean),
            can_ignore_user: Schema.Boolean,
            can_ignore_users: Schema.optionalKey(Schema.Boolean),
            can_mute_user: Schema.Boolean,
            can_mute_users: Schema.optionalKey(Schema.Boolean),
            can_send_private_messages: Schema.Boolean,
            can_send_private_message_to_user: Schema.Boolean,
            trust_level: Schema.Number.check(Schema.isInt()),
            moderator: Schema.Boolean,
            admin: Schema.Boolean,
            title: Schema.NullOr(Schema.String),
            badge_count: Schema.Number.check(Schema.isInt()),
            second_factor_backup_enabled: Schema.optionalKey(Schema.Boolean),
            user_fields: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  '1': Schema.NullOr(Schema.String),
                  '2': Schema.NullOr(Schema.String),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['1', '2'].includes(key)),
                ),
              ),
            ),
            custom_fields: Schema.StructWithRest(
              Schema.Struct({ first_name: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['first_name'].includes(key)),
              ),
            ),
            time_read: Schema.Number.check(Schema.isInt()),
            recent_time_read: Schema.Number.check(Schema.isInt()),
            primary_group_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
            primary_group_name: Schema.NullOr(Schema.String),
            flair_group_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
            flair_name: Schema.NullOr(Schema.String),
            flair_url: Schema.NullOr(Schema.String),
            flair_bg_color: Schema.NullOr(Schema.String),
            flair_color: Schema.NullOr(Schema.String),
            featured_topic: Schema.StructWithRest(
              Schema.Struct({
                id: Schema.Number.check(Schema.isInt()),
                title: Schema.String,
                fancy_title: Schema.String,
                slug: Schema.String,
                posts_count: Schema.Number.check(Schema.isInt()),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['id', 'title', 'fancy_title', 'slug', 'posts_count'].includes(key),
                ),
              ),
            ),
            staged: Schema.Boolean,
            can_edit: Schema.Boolean,
            can_edit_avatar: Schema.Boolean,
            can_upload_avatar: Schema.Boolean,
            can_edit_username: Schema.Boolean,
            can_edit_email: Schema.Boolean,
            can_edit_name: Schema.Boolean,
            uploaded_avatar_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
            has_title_badges: Schema.Boolean,
            pending_count: Schema.Number.check(Schema.isInt()),
            pending_posts_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            profile_view_count: Schema.Number.check(Schema.isInt()),
            second_factor_enabled: Schema.Boolean,
            can_upload_profile_header: Schema.Boolean,
            can_upload_user_card_background: Schema.Boolean,
            post_count: Schema.Number.check(Schema.isInt()),
            topic_count: Schema.Number.check(Schema.isInt()),
            can_be_deleted: Schema.Boolean,
            can_delete_all_posts: Schema.Boolean,
            staff_only_settings: Schema.optionalKey(Schema.Array(Schema.String)),
            locale: Schema.NullOr(Schema.String),
            muted_category_ids: Schema.Array(Schema.Unknown),
            regular_category_ids: Schema.Array(Schema.Unknown),
            watched_tags: Schema.Array(Schema.Unknown),
            watching_first_post_tags: Schema.Array(Schema.Unknown),
            tracked_tags: Schema.Array(Schema.Unknown),
            muted_tags: Schema.Array(Schema.Unknown),
            tracked_category_ids: Schema.Array(Schema.Unknown),
            watched_category_ids: Schema.Array(Schema.Unknown),
            watched_first_post_category_ids: Schema.Array(Schema.Unknown),
            system_avatar_upload_id: Schema.NullOr(Schema.String),
            system_avatar_template: Schema.String,
            associated_account_avatars: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.Number.check(Schema.isInt()),
                  name: Schema.String,
                  upload_id: Schema.Number.check(Schema.isInt()),
                  avatar_template: Schema.String,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['id', 'name', 'upload_id', 'avatar_template'].includes(key),
                  ),
                ),
              ),
            ),
            selected_user_associated_account_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
            muted_usernames: Schema.Array(Schema.Unknown),
            ignored_usernames: Schema.Array(Schema.Unknown),
            allowed_pm_usernames: Schema.Array(Schema.Unknown),
            mailing_list_posts_per_day: Schema.Number.check(Schema.isInt()),
            can_change_bio: Schema.Boolean,
            can_change_location: Schema.Boolean,
            can_change_website: Schema.Boolean,
            can_change_tracking_preferences: Schema.Boolean,
            user_api_keys: Schema.NullOr(Schema.String),
            user_passkeys: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            sidebar_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            sidebar_category_ids: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            display_sidebar_tags: Schema.optionalKey(Schema.Boolean),
            can_pick_theme_with_custom_homepage: Schema.optionalKey(Schema.Boolean),
            user_auth_tokens: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.Number.check(Schema.isInt()),
                  client_ip: Schema.String,
                  location: Schema.String,
                  browser: Schema.String,
                  device: Schema.String,
                  os: Schema.String,
                  icon: Schema.String,
                  created_at: Schema.String,
                  seen_at: Schema.String,
                  is_active: Schema.Boolean,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'id',
                      'client_ip',
                      'location',
                      'browser',
                      'device',
                      'os',
                      'icon',
                      'created_at',
                      'seen_at',
                      'is_active',
                    ].includes(key),
                  ),
                ),
              ),
            ),
            user_notification_schedule: Schema.StructWithRest(
              Schema.Struct({
                enabled: Schema.Boolean,
                day_0_start_time: Schema.Number.check(Schema.isInt()),
                day_0_end_time: Schema.Number.check(Schema.isInt()),
                day_1_start_time: Schema.Number.check(Schema.isInt()),
                day_1_end_time: Schema.Number.check(Schema.isInt()),
                day_2_start_time: Schema.Number.check(Schema.isInt()),
                day_2_end_time: Schema.Number.check(Schema.isInt()),
                day_3_start_time: Schema.Number.check(Schema.isInt()),
                day_3_end_time: Schema.Number.check(Schema.isInt()),
                day_4_start_time: Schema.Number.check(Schema.isInt()),
                day_4_end_time: Schema.Number.check(Schema.isInt()),
                day_5_start_time: Schema.Number.check(Schema.isInt()),
                day_5_end_time: Schema.Number.check(Schema.isInt()),
                day_6_start_time: Schema.Number.check(Schema.isInt()),
                day_6_end_time: Schema.Number.check(Schema.isInt()),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'enabled',
                    'day_0_start_time',
                    'day_0_end_time',
                    'day_1_start_time',
                    'day_1_end_time',
                    'day_2_start_time',
                    'day_2_end_time',
                    'day_3_start_time',
                    'day_3_end_time',
                    'day_4_start_time',
                    'day_4_end_time',
                    'day_5_start_time',
                    'day_5_end_time',
                    'day_6_start_time',
                    'day_6_end_time',
                  ].includes(key),
                ),
              ),
            ),
            use_logo_small_as_avatar: Schema.Boolean,
            featured_user_badge_ids: Schema.Array(Schema.Unknown),
            invited_by: Schema.NullOr(Schema.String),
            groups: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.Number.check(Schema.isInt()),
                  automatic: Schema.Boolean,
                  name: Schema.String,
                  display_name: Schema.String,
                  user_count: Schema.Number.check(Schema.isInt()),
                  mentionable_level: Schema.Number.check(Schema.isInt()),
                  messageable_level: Schema.Number.check(Schema.isInt()),
                  visibility_level: Schema.Number.check(Schema.isInt()),
                  primary_group: Schema.Boolean,
                  title: Schema.NullOr(Schema.String),
                  grant_trust_level: Schema.NullOr(Schema.String),
                  incoming_email: Schema.NullOr(Schema.String),
                  has_messages: Schema.Boolean,
                  flair_url: Schema.NullOr(Schema.String),
                  flair_bg_color: Schema.NullOr(Schema.String),
                  flair_color: Schema.NullOr(Schema.String),
                  bio_raw: Schema.NullOr(Schema.String),
                  bio_cooked: Schema.NullOr(Schema.String),
                  bio_excerpt: Schema.NullOr(Schema.String),
                  public_admission: Schema.Boolean,
                  public_exit: Schema.Boolean,
                  allow_membership_requests: Schema.Boolean,
                  full_name: Schema.NullOr(Schema.String),
                  default_notification_level: Schema.Number.check(Schema.isInt()),
                  membership_request_template: Schema.NullOr(Schema.String),
                  members_visibility_level: Schema.Number.check(Schema.isInt()),
                  can_see_members: Schema.Boolean,
                  can_admin_group: Schema.Boolean,
                  publish_read_state: Schema.Boolean,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'id',
                      'automatic',
                      'name',
                      'display_name',
                      'user_count',
                      'mentionable_level',
                      'messageable_level',
                      'visibility_level',
                      'primary_group',
                      'title',
                      'grant_trust_level',
                      'incoming_email',
                      'has_messages',
                      'flair_url',
                      'flair_bg_color',
                      'flair_color',
                      'bio_raw',
                      'bio_cooked',
                      'bio_excerpt',
                      'public_admission',
                      'public_exit',
                      'allow_membership_requests',
                      'full_name',
                      'default_notification_level',
                      'membership_request_template',
                      'members_visibility_level',
                      'can_see_members',
                      'can_admin_group',
                      'publish_read_state',
                    ].includes(key),
                  ),
                ),
              ),
            ),
            group_users: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  group_id: Schema.Number.check(Schema.isInt()),
                  user_id: Schema.Number.check(Schema.isInt()),
                  notification_level: Schema.Number.check(Schema.isInt()),
                  owner: Schema.optionalKey(Schema.Boolean),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['group_id', 'user_id', 'notification_level', 'owner'].includes(key),
                  ),
                ),
              ),
            ),
            user_option: Schema.StructWithRest(
              Schema.Struct({
                user_id: Schema.Number.check(Schema.isInt()),
                mailing_list_mode: Schema.Boolean,
                mailing_list_mode_frequency: Schema.Number.check(Schema.isInt()),
                email_digests: Schema.Boolean,
                email_level: Schema.Number.check(Schema.isInt()),
                email_messages_level: Schema.Number.check(Schema.isInt()),
                external_links_in_new_tab: Schema.Boolean,
                bookmark_auto_delete_preference: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()),
                ),
                color_scheme_id: Schema.NullOr(Schema.String),
                dark_scheme_id: Schema.NullOr(Schema.String),
                dynamic_favicon: Schema.Boolean,
                enable_quoting: Schema.Boolean,
                enable_smart_lists: Schema.Boolean,
                enable_markdown_monospace_font: Schema.Boolean,
                digest_after_minutes: Schema.Number.check(Schema.isInt()),
                automatically_unpin_topics: Schema.Boolean,
                auto_track_topics_after_msecs: Schema.Number.check(Schema.isInt()),
                notification_level_when_replying: Schema.Number.check(Schema.isInt()),
                new_topic_duration_minutes: Schema.Number.check(Schema.isInt()),
                email_previous_replies: Schema.Number.check(Schema.isInt()),
                email_in_reply_to: Schema.Boolean,
                like_notification_frequency: Schema.Number.check(Schema.isInt()),
                notify_on_linked_posts: Schema.Boolean,
                push_notification_level: Schema.String,
                enable_upcoming_change_available_notifications: Schema.Boolean,
                include_tl0_in_digests: Schema.Boolean,
                theme_ids: Schema.Array(Schema.Unknown),
                theme_key_seq: Schema.Number.check(Schema.isInt()),
                allow_private_messages: Schema.Boolean,
                enable_allowed_pm_users: Schema.Boolean,
                homepage_id: Schema.NullOr(Schema.String),
                hide_profile_and_presence: Schema.Boolean,
                hide_profile: Schema.Boolean,
                hide_presence: Schema.Boolean,
                text_size: Schema.String,
                text_size_seq: Schema.Number.check(Schema.isInt()),
                title_count_mode: Schema.String,
                timezone: Schema.NullOr(Schema.String),
                skip_new_user_tips: Schema.Boolean,
                default_calendar: Schema.optionalKey(Schema.String),
                oldest_search_log_date: Schema.optionalKey(Schema.NullOr(Schema.String)),
                sidebar_link_to_filtered_list: Schema.optionalKey(Schema.Boolean),
                sidebar_show_count_of_new_items: Schema.optionalKey(Schema.Boolean),
                watched_precedence_over_muted: Schema.optionalKey(Schema.Boolean),
                seen_popups: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
                composition_mode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                interface_color_mode: Schema.Number.check(Schema.isInt()),
                automatically_translate: Schema.Boolean,
                understood_languages: Schema.Array(Schema.String),
                hidden_composer_toolbar_buttons: Schema.Array(Schema.String),
                show_original_content: Schema.Boolean,
                send_shortcut: Schema.String,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'user_id',
                    'mailing_list_mode',
                    'mailing_list_mode_frequency',
                    'email_digests',
                    'email_level',
                    'email_messages_level',
                    'external_links_in_new_tab',
                    'bookmark_auto_delete_preference',
                    'color_scheme_id',
                    'dark_scheme_id',
                    'dynamic_favicon',
                    'enable_quoting',
                    'enable_smart_lists',
                    'enable_markdown_monospace_font',
                    'digest_after_minutes',
                    'automatically_unpin_topics',
                    'auto_track_topics_after_msecs',
                    'notification_level_when_replying',
                    'new_topic_duration_minutes',
                    'email_previous_replies',
                    'email_in_reply_to',
                    'like_notification_frequency',
                    'notify_on_linked_posts',
                    'push_notification_level',
                    'enable_upcoming_change_available_notifications',
                    'include_tl0_in_digests',
                    'theme_ids',
                    'theme_key_seq',
                    'allow_private_messages',
                    'enable_allowed_pm_users',
                    'homepage_id',
                    'hide_profile_and_presence',
                    'hide_profile',
                    'hide_presence',
                    'text_size',
                    'text_size_seq',
                    'title_count_mode',
                    'timezone',
                    'skip_new_user_tips',
                    'default_calendar',
                    'oldest_search_log_date',
                    'sidebar_link_to_filtered_list',
                    'sidebar_show_count_of_new_items',
                    'watched_precedence_over_muted',
                    'seen_popups',
                    'composition_mode',
                    'interface_color_mode',
                    'automatically_translate',
                    'understood_languages',
                    'hidden_composer_toolbar_buttons',
                    'show_original_content',
                    'send_shortcut',
                  ].includes(key),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'id',
                'username',
                'name',
                'avatar_template',
                'last_posted_at',
                'last_seen_at',
                'created_at',
                'ignored',
                'muted',
                'available_profile_flag_ids',
                'pending_profile_flag_id',
                'pending_profile_report_id',
                'pending_profile_report_flag_count',
                'can_report_profile_by_email',
                'can_submit_profile_dsa_notice',
                'can_ignore_user',
                'can_ignore_users',
                'can_mute_user',
                'can_mute_users',
                'can_send_private_messages',
                'can_send_private_message_to_user',
                'trust_level',
                'moderator',
                'admin',
                'title',
                'badge_count',
                'second_factor_backup_enabled',
                'user_fields',
                'custom_fields',
                'time_read',
                'recent_time_read',
                'primary_group_id',
                'primary_group_name',
                'flair_group_id',
                'flair_name',
                'flair_url',
                'flair_bg_color',
                'flair_color',
                'featured_topic',
                'staged',
                'can_edit',
                'can_edit_avatar',
                'can_upload_avatar',
                'can_edit_username',
                'can_edit_email',
                'can_edit_name',
                'uploaded_avatar_id',
                'has_title_badges',
                'pending_count',
                'pending_posts_count',
                'profile_view_count',
                'second_factor_enabled',
                'can_upload_profile_header',
                'can_upload_user_card_background',
                'post_count',
                'topic_count',
                'can_be_deleted',
                'can_delete_all_posts',
                'staff_only_settings',
                'locale',
                'muted_category_ids',
                'regular_category_ids',
                'watched_tags',
                'watching_first_post_tags',
                'tracked_tags',
                'muted_tags',
                'tracked_category_ids',
                'watched_category_ids',
                'watched_first_post_category_ids',
                'system_avatar_upload_id',
                'system_avatar_template',
                'associated_account_avatars',
                'selected_user_associated_account_id',
                'muted_usernames',
                'ignored_usernames',
                'allowed_pm_usernames',
                'mailing_list_posts_per_day',
                'can_change_bio',
                'can_change_location',
                'can_change_website',
                'can_change_tracking_preferences',
                'user_api_keys',
                'user_passkeys',
                'sidebar_tags',
                'sidebar_category_ids',
                'display_sidebar_tags',
                'can_pick_theme_with_custom_homepage',
                'user_auth_tokens',
                'user_notification_schedule',
                'use_logo_small_as_avatar',
                'featured_user_badge_ids',
                'invited_by',
                'groups',
                'group_users',
                'user_option',
              ].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['user_badges', 'user'].includes(key)),
      ),
    ),
  ),
})

export const getUByExternalProviderExternalIdJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ provider: Schema.String, external_id: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        user_badges: Schema.Array(Schema.Unknown),
        user: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt()),
            username: Schema.String,
            name: Schema.String,
            avatar_template: Schema.String,
            last_posted_at: Schema.NullOr(Schema.String),
            last_seen_at: Schema.NullOr(Schema.String),
            created_at: Schema.String,
            ignored: Schema.Boolean,
            muted: Schema.Boolean,
            available_profile_flag_ids: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())),
            ),
            pending_profile_flag_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            pending_profile_report_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            pending_profile_report_flag_count: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()),
            ),
            can_report_profile_by_email: Schema.optionalKey(Schema.Boolean),
            can_submit_profile_dsa_notice: Schema.optionalKey(Schema.Boolean),
            can_ignore_user: Schema.Boolean,
            can_ignore_users: Schema.optionalKey(Schema.Boolean),
            can_mute_user: Schema.Boolean,
            can_mute_users: Schema.optionalKey(Schema.Boolean),
            can_send_private_messages: Schema.Boolean,
            can_send_private_message_to_user: Schema.Boolean,
            trust_level: Schema.Number.check(Schema.isInt()),
            moderator: Schema.Boolean,
            admin: Schema.Boolean,
            title: Schema.NullOr(Schema.String),
            badge_count: Schema.Number.check(Schema.isInt()),
            second_factor_backup_enabled: Schema.optionalKey(Schema.Boolean),
            user_fields: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  '1': Schema.NullOr(Schema.String),
                  '2': Schema.NullOr(Schema.String),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['1', '2'].includes(key)),
                ),
              ),
            ),
            custom_fields: Schema.StructWithRest(
              Schema.Struct({ first_name: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['first_name'].includes(key)),
              ),
            ),
            time_read: Schema.Number.check(Schema.isInt()),
            recent_time_read: Schema.Number.check(Schema.isInt()),
            primary_group_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
            primary_group_name: Schema.NullOr(Schema.String),
            flair_group_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
            flair_name: Schema.NullOr(Schema.String),
            flair_url: Schema.NullOr(Schema.String),
            flair_bg_color: Schema.NullOr(Schema.String),
            flair_color: Schema.NullOr(Schema.String),
            featured_topic: Schema.StructWithRest(
              Schema.Struct({
                id: Schema.Number.check(Schema.isInt()),
                title: Schema.String,
                fancy_title: Schema.String,
                slug: Schema.String,
                posts_count: Schema.Number.check(Schema.isInt()),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['id', 'title', 'fancy_title', 'slug', 'posts_count'].includes(key),
                ),
              ),
            ),
            staged: Schema.Boolean,
            can_edit: Schema.Boolean,
            can_edit_avatar: Schema.Boolean,
            can_upload_avatar: Schema.Boolean,
            can_edit_username: Schema.Boolean,
            can_edit_email: Schema.Boolean,
            can_edit_name: Schema.Boolean,
            uploaded_avatar_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
            has_title_badges: Schema.Boolean,
            pending_count: Schema.Number.check(Schema.isInt()),
            pending_posts_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            profile_view_count: Schema.Number.check(Schema.isInt()),
            second_factor_enabled: Schema.Boolean,
            can_upload_profile_header: Schema.Boolean,
            can_upload_user_card_background: Schema.Boolean,
            post_count: Schema.Number.check(Schema.isInt()),
            topic_count: Schema.Number.check(Schema.isInt()),
            can_be_deleted: Schema.Boolean,
            can_delete_all_posts: Schema.Boolean,
            staff_only_settings: Schema.optionalKey(Schema.Array(Schema.String)),
            locale: Schema.NullOr(Schema.String),
            muted_category_ids: Schema.Array(Schema.Unknown),
            regular_category_ids: Schema.Array(Schema.Unknown),
            watched_tags: Schema.Array(Schema.Unknown),
            watching_first_post_tags: Schema.Array(Schema.Unknown),
            tracked_tags: Schema.Array(Schema.Unknown),
            muted_tags: Schema.Array(Schema.Unknown),
            tracked_category_ids: Schema.Array(Schema.Unknown),
            watched_category_ids: Schema.Array(Schema.Unknown),
            watched_first_post_category_ids: Schema.Array(Schema.Unknown),
            system_avatar_upload_id: Schema.NullOr(Schema.String),
            system_avatar_template: Schema.String,
            associated_account_avatars: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.Number.check(Schema.isInt()),
                  name: Schema.String,
                  upload_id: Schema.Number.check(Schema.isInt()),
                  avatar_template: Schema.String,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['id', 'name', 'upload_id', 'avatar_template'].includes(key),
                  ),
                ),
              ),
            ),
            selected_user_associated_account_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
            muted_usernames: Schema.Array(Schema.Unknown),
            ignored_usernames: Schema.Array(Schema.Unknown),
            allowed_pm_usernames: Schema.Array(Schema.Unknown),
            mailing_list_posts_per_day: Schema.Number.check(Schema.isInt()),
            can_change_bio: Schema.Boolean,
            can_change_location: Schema.Boolean,
            can_change_website: Schema.Boolean,
            can_change_tracking_preferences: Schema.Boolean,
            user_api_keys: Schema.NullOr(Schema.String),
            user_passkeys: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            sidebar_tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            sidebar_category_ids: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            display_sidebar_tags: Schema.optionalKey(Schema.Boolean),
            can_pick_theme_with_custom_homepage: Schema.optionalKey(Schema.Boolean),
            user_auth_tokens: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.Number.check(Schema.isInt()),
                  client_ip: Schema.String,
                  location: Schema.String,
                  browser: Schema.String,
                  device: Schema.String,
                  os: Schema.String,
                  icon: Schema.String,
                  created_at: Schema.String,
                  seen_at: Schema.String,
                  is_active: Schema.Boolean,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'id',
                      'client_ip',
                      'location',
                      'browser',
                      'device',
                      'os',
                      'icon',
                      'created_at',
                      'seen_at',
                      'is_active',
                    ].includes(key),
                  ),
                ),
              ),
            ),
            user_notification_schedule: Schema.StructWithRest(
              Schema.Struct({
                enabled: Schema.Boolean,
                day_0_start_time: Schema.Number.check(Schema.isInt()),
                day_0_end_time: Schema.Number.check(Schema.isInt()),
                day_1_start_time: Schema.Number.check(Schema.isInt()),
                day_1_end_time: Schema.Number.check(Schema.isInt()),
                day_2_start_time: Schema.Number.check(Schema.isInt()),
                day_2_end_time: Schema.Number.check(Schema.isInt()),
                day_3_start_time: Schema.Number.check(Schema.isInt()),
                day_3_end_time: Schema.Number.check(Schema.isInt()),
                day_4_start_time: Schema.Number.check(Schema.isInt()),
                day_4_end_time: Schema.Number.check(Schema.isInt()),
                day_5_start_time: Schema.Number.check(Schema.isInt()),
                day_5_end_time: Schema.Number.check(Schema.isInt()),
                day_6_start_time: Schema.Number.check(Schema.isInt()),
                day_6_end_time: Schema.Number.check(Schema.isInt()),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'enabled',
                    'day_0_start_time',
                    'day_0_end_time',
                    'day_1_start_time',
                    'day_1_end_time',
                    'day_2_start_time',
                    'day_2_end_time',
                    'day_3_start_time',
                    'day_3_end_time',
                    'day_4_start_time',
                    'day_4_end_time',
                    'day_5_start_time',
                    'day_5_end_time',
                    'day_6_start_time',
                    'day_6_end_time',
                  ].includes(key),
                ),
              ),
            ),
            use_logo_small_as_avatar: Schema.Boolean,
            featured_user_badge_ids: Schema.Array(Schema.Unknown),
            invited_by: Schema.NullOr(Schema.String),
            groups: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.Number.check(Schema.isInt()),
                  automatic: Schema.Boolean,
                  name: Schema.String,
                  display_name: Schema.String,
                  user_count: Schema.Number.check(Schema.isInt()),
                  mentionable_level: Schema.Number.check(Schema.isInt()),
                  messageable_level: Schema.Number.check(Schema.isInt()),
                  visibility_level: Schema.Number.check(Schema.isInt()),
                  primary_group: Schema.Boolean,
                  title: Schema.NullOr(Schema.String),
                  grant_trust_level: Schema.NullOr(Schema.String),
                  incoming_email: Schema.NullOr(Schema.String),
                  has_messages: Schema.Boolean,
                  flair_url: Schema.NullOr(Schema.String),
                  flair_bg_color: Schema.NullOr(Schema.String),
                  flair_color: Schema.NullOr(Schema.String),
                  bio_raw: Schema.NullOr(Schema.String),
                  bio_cooked: Schema.NullOr(Schema.String),
                  bio_excerpt: Schema.NullOr(Schema.String),
                  public_admission: Schema.Boolean,
                  public_exit: Schema.Boolean,
                  allow_membership_requests: Schema.Boolean,
                  full_name: Schema.NullOr(Schema.String),
                  default_notification_level: Schema.Number.check(Schema.isInt()),
                  membership_request_template: Schema.NullOr(Schema.String),
                  members_visibility_level: Schema.Number.check(Schema.isInt()),
                  can_see_members: Schema.Boolean,
                  can_admin_group: Schema.Boolean,
                  publish_read_state: Schema.Boolean,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'id',
                      'automatic',
                      'name',
                      'display_name',
                      'user_count',
                      'mentionable_level',
                      'messageable_level',
                      'visibility_level',
                      'primary_group',
                      'title',
                      'grant_trust_level',
                      'incoming_email',
                      'has_messages',
                      'flair_url',
                      'flair_bg_color',
                      'flair_color',
                      'bio_raw',
                      'bio_cooked',
                      'bio_excerpt',
                      'public_admission',
                      'public_exit',
                      'allow_membership_requests',
                      'full_name',
                      'default_notification_level',
                      'membership_request_template',
                      'members_visibility_level',
                      'can_see_members',
                      'can_admin_group',
                      'publish_read_state',
                    ].includes(key),
                  ),
                ),
              ),
            ),
            group_users: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  group_id: Schema.Number.check(Schema.isInt()),
                  user_id: Schema.Number.check(Schema.isInt()),
                  notification_level: Schema.Number.check(Schema.isInt()),
                  owner: Schema.optionalKey(Schema.Boolean),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['group_id', 'user_id', 'notification_level', 'owner'].includes(key),
                  ),
                ),
              ),
            ),
            user_option: Schema.StructWithRest(
              Schema.Struct({
                user_id: Schema.Number.check(Schema.isInt()),
                mailing_list_mode: Schema.Boolean,
                mailing_list_mode_frequency: Schema.Number.check(Schema.isInt()),
                email_digests: Schema.Boolean,
                email_level: Schema.Number.check(Schema.isInt()),
                email_messages_level: Schema.Number.check(Schema.isInt()),
                external_links_in_new_tab: Schema.Boolean,
                bookmark_auto_delete_preference: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()),
                ),
                color_scheme_id: Schema.NullOr(Schema.String),
                dark_scheme_id: Schema.NullOr(Schema.String),
                dynamic_favicon: Schema.Boolean,
                enable_quoting: Schema.Boolean,
                enable_smart_lists: Schema.Boolean,
                enable_markdown_monospace_font: Schema.Boolean,
                digest_after_minutes: Schema.Number.check(Schema.isInt()),
                automatically_unpin_topics: Schema.Boolean,
                auto_track_topics_after_msecs: Schema.Number.check(Schema.isInt()),
                notification_level_when_replying: Schema.Number.check(Schema.isInt()),
                new_topic_duration_minutes: Schema.Number.check(Schema.isInt()),
                email_previous_replies: Schema.Number.check(Schema.isInt()),
                email_in_reply_to: Schema.Boolean,
                like_notification_frequency: Schema.Number.check(Schema.isInt()),
                notify_on_linked_posts: Schema.Boolean,
                push_notification_level: Schema.String,
                enable_upcoming_change_available_notifications: Schema.Boolean,
                include_tl0_in_digests: Schema.Boolean,
                theme_ids: Schema.Array(Schema.Unknown),
                theme_key_seq: Schema.Number.check(Schema.isInt()),
                allow_private_messages: Schema.Boolean,
                enable_allowed_pm_users: Schema.Boolean,
                homepage_id: Schema.NullOr(Schema.String),
                hide_profile_and_presence: Schema.Boolean,
                hide_profile: Schema.Boolean,
                hide_presence: Schema.Boolean,
                text_size: Schema.String,
                text_size_seq: Schema.Number.check(Schema.isInt()),
                title_count_mode: Schema.String,
                timezone: Schema.NullOr(Schema.String),
                skip_new_user_tips: Schema.Boolean,
                default_calendar: Schema.optionalKey(Schema.String),
                oldest_search_log_date: Schema.optionalKey(Schema.NullOr(Schema.String)),
                sidebar_link_to_filtered_list: Schema.optionalKey(Schema.Boolean),
                sidebar_show_count_of_new_items: Schema.optionalKey(Schema.Boolean),
                watched_precedence_over_muted: Schema.optionalKey(Schema.Boolean),
                seen_popups: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
                composition_mode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                interface_color_mode: Schema.Number.check(Schema.isInt()),
                automatically_translate: Schema.Boolean,
                understood_languages: Schema.Array(Schema.String),
                hidden_composer_toolbar_buttons: Schema.Array(Schema.String),
                show_original_content: Schema.Boolean,
                send_shortcut: Schema.String,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'user_id',
                    'mailing_list_mode',
                    'mailing_list_mode_frequency',
                    'email_digests',
                    'email_level',
                    'email_messages_level',
                    'external_links_in_new_tab',
                    'bookmark_auto_delete_preference',
                    'color_scheme_id',
                    'dark_scheme_id',
                    'dynamic_favicon',
                    'enable_quoting',
                    'enable_smart_lists',
                    'enable_markdown_monospace_font',
                    'digest_after_minutes',
                    'automatically_unpin_topics',
                    'auto_track_topics_after_msecs',
                    'notification_level_when_replying',
                    'new_topic_duration_minutes',
                    'email_previous_replies',
                    'email_in_reply_to',
                    'like_notification_frequency',
                    'notify_on_linked_posts',
                    'push_notification_level',
                    'enable_upcoming_change_available_notifications',
                    'include_tl0_in_digests',
                    'theme_ids',
                    'theme_key_seq',
                    'allow_private_messages',
                    'enable_allowed_pm_users',
                    'homepage_id',
                    'hide_profile_and_presence',
                    'hide_profile',
                    'hide_presence',
                    'text_size',
                    'text_size_seq',
                    'title_count_mode',
                    'timezone',
                    'skip_new_user_tips',
                    'default_calendar',
                    'oldest_search_log_date',
                    'sidebar_link_to_filtered_list',
                    'sidebar_show_count_of_new_items',
                    'watched_precedence_over_muted',
                    'seen_popups',
                    'composition_mode',
                    'interface_color_mode',
                    'automatically_translate',
                    'understood_languages',
                    'hidden_composer_toolbar_buttons',
                    'show_original_content',
                    'send_shortcut',
                  ].includes(key),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'id',
                'username',
                'name',
                'avatar_template',
                'last_posted_at',
                'last_seen_at',
                'created_at',
                'ignored',
                'muted',
                'available_profile_flag_ids',
                'pending_profile_flag_id',
                'pending_profile_report_id',
                'pending_profile_report_flag_count',
                'can_report_profile_by_email',
                'can_submit_profile_dsa_notice',
                'can_ignore_user',
                'can_ignore_users',
                'can_mute_user',
                'can_mute_users',
                'can_send_private_messages',
                'can_send_private_message_to_user',
                'trust_level',
                'moderator',
                'admin',
                'title',
                'badge_count',
                'second_factor_backup_enabled',
                'user_fields',
                'custom_fields',
                'time_read',
                'recent_time_read',
                'primary_group_id',
                'primary_group_name',
                'flair_group_id',
                'flair_name',
                'flair_url',
                'flair_bg_color',
                'flair_color',
                'featured_topic',
                'staged',
                'can_edit',
                'can_edit_avatar',
                'can_upload_avatar',
                'can_edit_username',
                'can_edit_email',
                'can_edit_name',
                'uploaded_avatar_id',
                'has_title_badges',
                'pending_count',
                'pending_posts_count',
                'profile_view_count',
                'second_factor_enabled',
                'can_upload_profile_header',
                'can_upload_user_card_background',
                'post_count',
                'topic_count',
                'can_be_deleted',
                'can_delete_all_posts',
                'staff_only_settings',
                'locale',
                'muted_category_ids',
                'regular_category_ids',
                'watched_tags',
                'watching_first_post_tags',
                'tracked_tags',
                'muted_tags',
                'tracked_category_ids',
                'watched_category_ids',
                'watched_first_post_category_ids',
                'system_avatar_upload_id',
                'system_avatar_template',
                'associated_account_avatars',
                'selected_user_associated_account_id',
                'muted_usernames',
                'ignored_usernames',
                'allowed_pm_usernames',
                'mailing_list_posts_per_day',
                'can_change_bio',
                'can_change_location',
                'can_change_website',
                'can_change_tracking_preferences',
                'user_api_keys',
                'user_passkeys',
                'sidebar_tags',
                'sidebar_category_ids',
                'display_sidebar_tags',
                'can_pick_theme_with_custom_homepage',
                'user_auth_tokens',
                'user_notification_schedule',
                'use_logo_small_as_avatar',
                'featured_user_badge_ids',
                'invited_by',
                'groups',
                'group_users',
                'user_option',
              ].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['user_badges', 'user'].includes(key)),
      ),
    ),
  ),
})

export const putUUsernamePreferencesAvatarPickJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.StructWithRest(
        Schema.Struct({
          type: Schema.optionalKey(Schema.Literals(['uploaded', 'custom', 'gravatar', 'current'])),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(Schema.makeFilter((input) => ['upload_id'].every((key) => key in input))),
      Schema.StructWithRest(
        Schema.Struct({ type: Schema.optionalKey(Schema.Literal('associated_account')) }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(Schema.makeFilter((input) => ['associated_account_id'].every((key) => key in input))),
      Schema.Struct({ type: Schema.optionalKey(Schema.Literal('system')) }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ success: Schema.String.annotate({ jsonSchemaExamples: ['OK'] }) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['success'].includes(key))),
    ),
  ),
})

export const putUUsernamePreferencesEmailJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        email: Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['email'].includes(key))),
    ),
  ),
})

export const putUUsernamePreferencesUsernameJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ new_username: Schema.String }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['new_username'].includes(key)),
      ),
    ),
  ),
})

export const getUUsernameEmailsJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        email: Schema.String,
        secondary_emails: Schema.Array(Schema.Unknown),
        unconfirmed_emails: Schema.Array(Schema.Unknown),
        associated_accounts: Schema.Array(Schema.Unknown),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['email', 'secondary_emails', 'unconfirmed_emails', 'associated_accounts'].includes(key),
        ),
      ),
    ),
  ),
})

export const getDirectoryItemsJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      period: Schema.Literals(['daily', 'weekly', 'monthly', 'quarterly', 'yearly', 'all']),
      order: Schema.Literals([
        'likes_received',
        'likes_given',
        'topic_count',
        'post_count',
        'topics_entered',
        'posts_read',
        'days_visited',
      ]),
      asc: Schema.optionalKey(Schema.Literal('true')),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        directory_items: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()),
              likes_received: Schema.Number.check(Schema.isInt()),
              likes_given: Schema.Number.check(Schema.isInt()),
              topics_entered: Schema.Number.check(Schema.isInt()),
              topic_count: Schema.Number.check(Schema.isInt()),
              post_count: Schema.Number.check(Schema.isInt()),
              posts_read: Schema.Number.check(Schema.isInt()),
              days_visited: Schema.Number.check(Schema.isInt()),
              user: Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.Number.check(Schema.isInt()),
                  username: Schema.String,
                  name: Schema.NullOr(Schema.String),
                  avatar_template: Schema.String,
                  title: Schema.NullOr(Schema.String),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['id', 'username', 'name', 'avatar_template', 'title'].includes(key),
                  ),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'id',
                  'likes_received',
                  'likes_given',
                  'topics_entered',
                  'topic_count',
                  'post_count',
                  'posts_read',
                  'days_visited',
                  'user',
                ].includes(key),
              ),
            ),
          ),
        ),
        meta: Schema.StructWithRest(
          Schema.Struct({
            last_updated_at: Schema.NullOr(Schema.String),
            total_rows_directory_items: Schema.Number.check(Schema.isInt()),
            load_more_directory_items: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'last_updated_at',
                'total_rows_directory_items',
                'load_more_directory_items',
              ].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['directory_items', 'meta'].includes(key)),
      ),
    ),
  ),
})

export const postUserAvatarUsernameRefreshGravatarJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        gravatar_upload_id: Schema.NullOr(Schema.Number.check(Schema.isInt())),
        gravatar_avatar_template: Schema.NullOr(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['gravatar_upload_id', 'gravatar_avatar_template'].includes(key),
        ),
      ),
    ),
  ),
})

export const getUserActionsJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      username: Schema.String,
      filter: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        user_actions: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              excerpt: Schema.String,
              action_type: Schema.Number.check(Schema.isInt()),
              created_at: Schema.String,
              avatar_template: Schema.String,
              acting_avatar_template: Schema.String,
              slug: Schema.String,
              topic_id: Schema.Number.check(Schema.isInt()),
              target_user_id: Schema.Number.check(Schema.isInt()),
              target_name: Schema.NullOr(Schema.String),
              target_username: Schema.String,
              post_number: Schema.Number.check(Schema.isInt()),
              post_id: Schema.NullOr(Schema.String),
              username: Schema.String,
              name: Schema.NullOr(Schema.String),
              user_id: Schema.Number.check(Schema.isInt()),
              acting_username: Schema.String,
              acting_name: Schema.NullOr(Schema.String),
              acting_user_id: Schema.Number.check(Schema.isInt()),
              title: Schema.String,
              deleted: Schema.Boolean,
              hidden: Schema.NullOr(Schema.String),
              post_type: Schema.NullOr(Schema.String),
              action_code: Schema.NullOr(Schema.String),
              category_id: Schema.Number.check(Schema.isInt()),
              closed: Schema.Boolean,
              archived: Schema.Boolean,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'excerpt',
                  'action_type',
                  'created_at',
                  'avatar_template',
                  'acting_avatar_template',
                  'slug',
                  'topic_id',
                  'target_user_id',
                  'target_name',
                  'target_username',
                  'post_number',
                  'post_id',
                  'username',
                  'name',
                  'user_id',
                  'acting_username',
                  'acting_name',
                  'acting_user_id',
                  'title',
                  'deleted',
                  'hidden',
                  'post_type',
                  'action_code',
                  'category_id',
                  'closed',
                  'archived',
                ].includes(key),
              ),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['user_actions'].includes(key)),
      ),
    ),
  ),
})

export const postSessionForgotPasswordJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ login: Schema.String }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['login'].includes(key))),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ success: Schema.String, user_found: Schema.Boolean }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['success', 'user_found'].includes(key)),
      ),
    ),
  ),
})

export const putUsersPasswordResetTokenJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ username: Schema.String, password: Schema.String }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['username', 'password'].includes(key)),
      ),
    ),
  ),
})
