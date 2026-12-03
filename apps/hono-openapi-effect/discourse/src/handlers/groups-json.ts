import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const groupsJsonHandler = new Hono().get(
  '/groups.json',
  describeRoute({
    summary: 'List groups',
    tags: ['Groups'],
    operationId: 'listGroups',
    responses: {
      '200': {
        description: 'response',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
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
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
