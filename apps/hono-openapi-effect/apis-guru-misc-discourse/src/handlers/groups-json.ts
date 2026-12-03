import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const groupsJsonHandler = new Hono().get(
  '/groups.json',
  describeRoute({
    operationId: 'listGroups',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    extras: Schema.StructWithRest(
                      Schema.Struct({ type_filters: Schema.Array(Schema.Unknown) }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['type_filters'].includes(key)),
                      ),
                    ),
                    groups: Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          allow_membership_requests: Schema.Boolean,
                          automatic: Schema.Boolean,
                          bio_cooked: Schema.NullOr(Schema.String),
                          bio_excerpt: Schema.NullOr(Schema.String),
                          bio_raw: Schema.NullOr(Schema.String),
                          can_admin_group: Schema.Boolean,
                          can_edit_group: Schema.optionalKey(Schema.Boolean),
                          can_see_members: Schema.Boolean,
                          default_notification_level: Schema.Number.check(Schema.isInt()),
                          display_name: Schema.String,
                          flair_bg_color: Schema.NullOr(Schema.String),
                          flair_color: Schema.NullOr(Schema.String),
                          flair_url: Schema.NullOr(Schema.String),
                          full_name: Schema.NullOr(Schema.String),
                          grant_trust_level: Schema.NullOr(Schema.String),
                          has_messages: Schema.Boolean,
                          id: Schema.Number.check(Schema.isInt()),
                          incoming_email: Schema.NullOr(Schema.String),
                          is_group_owner: Schema.optionalKey(Schema.Boolean),
                          is_group_user: Schema.optionalKey(Schema.Boolean),
                          members_visibility_level: Schema.Number.check(Schema.isInt()),
                          membership_request_template: Schema.NullOr(Schema.String),
                          mentionable_level: Schema.Number.check(Schema.isInt()),
                          messageable_level: Schema.Number.check(Schema.isInt()),
                          name: Schema.String,
                          primary_group: Schema.Boolean,
                          public_admission: Schema.Boolean,
                          public_exit: Schema.Boolean,
                          publish_read_state: Schema.Boolean,
                          title: Schema.NullOr(Schema.String),
                          user_count: Schema.Number.check(Schema.isInt()),
                          visibility_level: Schema.Number.check(Schema.isInt()),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'allow_membership_requests',
                              'automatic',
                              'bio_cooked',
                              'bio_excerpt',
                              'bio_raw',
                              'can_admin_group',
                              'can_edit_group',
                              'can_see_members',
                              'default_notification_level',
                              'display_name',
                              'flair_bg_color',
                              'flair_color',
                              'flair_url',
                              'full_name',
                              'grant_trust_level',
                              'has_messages',
                              'id',
                              'incoming_email',
                              'is_group_owner',
                              'is_group_user',
                              'members_visibility_level',
                              'membership_request_template',
                              'mentionable_level',
                              'messageable_level',
                              'name',
                              'primary_group',
                              'public_admission',
                              'public_exit',
                              'publish_read_state',
                              'title',
                              'user_count',
                              'visibility_level',
                            ].includes(key),
                          ),
                        ),
                      ),
                    ),
                    load_more_groups: Schema.String,
                    total_rows_groups: Schema.Number.check(Schema.isInt()),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['extras', 'groups', 'load_more_groups', 'total_rows_groups'].includes(key),
                    ),
                  ),
                ),
              ),
            ),
          },
        },
        description: 'response',
      },
    },
    summary: 'List groups',
    tags: ['Groups'],
  }),
  (c) => { throw new Error('Not implemented') },
)
