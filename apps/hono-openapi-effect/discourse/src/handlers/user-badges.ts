import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const userBadgesHandler = new Hono().get(
  '/user-badges/:username.json',
  describeRoute({
    summary: 'List badges for a user',
    tags: ['Badges', 'Users'],
    operationId: 'listUserBadges',
    responses: {
      '200': {
        description: 'success response',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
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
                            Object.keys(input).every((key) =>
                              ['id', 'name', 'sort_order'].includes(key),
                            ),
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
            ),
          },
        },
      },
    },
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
