import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const userBadgesHandler = new Hono().get(
  '/user-badges/:username.json',
  describeRoute({
    operationId: 'listUserBadges',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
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
                    badges: Schema.optionalKey(
                      Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            allow_title: Schema.Boolean,
                            badge_grouping_id: Schema.Number.check(Schema.isInt()),
                            badge_type_id: Schema.Number.check(Schema.isInt()),
                            description: Schema.String,
                            enabled: Schema.Boolean,
                            grant_count: Schema.Number.check(Schema.isInt()),
                            icon: Schema.String,
                            id: Schema.Number.check(Schema.isInt()),
                            image_url: Schema.NullOr(Schema.String),
                            listable: Schema.Boolean,
                            manually_grantable: Schema.Boolean,
                            multiple_grant: Schema.Boolean,
                            name: Schema.String,
                            slug: Schema.String,
                            system: Schema.Boolean,
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'allow_title',
                                'badge_grouping_id',
                                'badge_type_id',
                                'description',
                                'enabled',
                                'grant_count',
                                'icon',
                                'id',
                                'image_url',
                                'listable',
                                'manually_grantable',
                                'multiple_grant',
                                'name',
                                'slug',
                                'system',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                    ),
                    granted_bies: Schema.optionalKey(
                      Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            admin: Schema.Boolean,
                            avatar_template: Schema.String,
                            flair_name: Schema.NullOr(Schema.String),
                            id: Schema.Number.check(Schema.isInt()),
                            moderator: Schema.Boolean,
                            name: Schema.String,
                            trust_level: Schema.Number.check(Schema.isInt()),
                            username: Schema.String,
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'admin',
                                'avatar_template',
                                'flair_name',
                                'id',
                                'moderator',
                                'name',
                                'trust_level',
                                'username',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                    ),
                    user_badges: Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          badge_id: Schema.Number.check(Schema.isInt()),
                          can_favorite: Schema.Boolean,
                          granted_at: Schema.String,
                          granted_by_id: Schema.Number.check(Schema.isInt()),
                          grouping_position: Schema.Number.check(Schema.isInt()),
                          id: Schema.Number.check(Schema.isInt()),
                          is_favorite: Schema.NullOr(Schema.String),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'badge_id',
                              'can_favorite',
                              'granted_at',
                              'granted_by_id',
                              'grouping_position',
                              'id',
                              'is_favorite',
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
                      ['badge_types', 'badges', 'granted_bies', 'user_badges'].includes(key),
                    ),
                  ),
                ),
              ),
            ),
          },
        },
        description: 'success response',
      },
    },
    summary: 'List badges for a user',
    tags: ['Badges', 'Users'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
