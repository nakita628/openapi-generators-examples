import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const groupsHandler = new Hono()
  .get(
    '/groups/:name.json',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/groups/:id.json',
    sValidator(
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/by-id/:id.json',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:name/members.json',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/groups/:id/members.json',
    sValidator(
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['usernames'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:id/members.json',
    sValidator(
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['usernames'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
