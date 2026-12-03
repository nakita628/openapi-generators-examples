import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const adminHandler = new Hono()
  .get('/admin/backups.json', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/backups.json',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ with_uploads: Schema.Boolean }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['with_uploads'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/backups/:filename',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/backups/:filename',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/badges.json', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/badges.json',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            badge_type_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
            }),
            name: Schema.String.annotate({ description: 'The name for the new badge.' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['badge_type_id', 'name'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/badges/:id.json',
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
            badge_type_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
            }),
            name: Schema.String.annotate({ description: 'The name for the new badge.' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['badge_type_id', 'name'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/badges/:id.json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/groups.json',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            group: Schema.StructWithRest(
              Schema.Struct({
                automatic_membership_email_domains: Schema.optionalKey(
                  Schema.String.annotate({ description: 'pipe|separated' }),
                ),
                bio_raw: Schema.optionalKey(Schema.String.annotate({ description: 'About Group' })),
                default_notification_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                flair_bg_color: Schema.optionalKey(Schema.String),
                flair_icon: Schema.optionalKey(Schema.String),
                flair_upload_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                full_name: Schema.optionalKey(Schema.String),
                muted_category_ids: Schema.optionalKey(
                  Schema.Array(Schema.Number.check(Schema.isInt())),
                ),
                name: Schema.String,
                owner_usernames: Schema.optionalKey(
                  Schema.String.annotate({ description: 'comma,separated' }),
                ),
                primary_group: Schema.optionalKey(Schema.Boolean),
                public_admission: Schema.optionalKey(Schema.Boolean),
                public_exit: Schema.optionalKey(Schema.Boolean),
                regular_category_ids: Schema.optionalKey(
                  Schema.Array(Schema.Number.check(Schema.isInt())),
                ),
                tracking_category_ids: Schema.optionalKey(
                  Schema.Array(Schema.Number.check(Schema.isInt())),
                ),
                usernames: Schema.optionalKey(
                  Schema.String.annotate({ description: 'comma,separated' }),
                ),
                visibility_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                watching_category_ids: Schema.optionalKey(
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
                    'automatic_membership_email_domains',
                    'bio_raw',
                    'default_notification_level',
                    'flair_bg_color',
                    'flair_icon',
                    'flair_upload_id',
                    'full_name',
                    'muted_category_ids',
                    'name',
                    'owner_usernames',
                    'primary_group',
                    'public_admission',
                    'public_exit',
                    'regular_category_ids',
                    'tracking_category_ids',
                    'usernames',
                    'visibility_level',
                    'watching_category_ids',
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
  .delete(
    '/admin/groups/:id.json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/list/:flag.json',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flag: Schema.Literals(['active', 'new', 'staff', 'suspended', 'blocked', 'suspect']),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:id.json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:id.json',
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
            block_email: Schema.optionalKey(Schema.Boolean),
            block_ip: Schema.optionalKey(Schema.Boolean),
            block_urls: Schema.optionalKey(Schema.Boolean),
            delete_posts: Schema.optionalKey(Schema.Boolean),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['block_email', 'block_ip', 'block_urls', 'delete_posts'].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:id/anonymize.json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users/:id/log_out.json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:id/silence.json',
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
            message: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Will send an email with this message when present',
              }),
            ),
            post_action: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['delete'] }),
            ),
            reason: Schema.optionalKey(Schema.String),
            silenced_till: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['2022-06-01T08:00:00.000Z'] }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['message', 'post_action', 'reason', 'silenced_till'].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:id/suspend.json',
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
            message: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Will send an email with this message when present',
              }),
            ),
            post_action: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['delete'] }),
            ),
            reason: Schema.String,
            suspend_until: Schema.String.annotate({ jsonSchemaExamples: ['2121-02-22'] }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['message', 'post_action', 'reason', 'suspend_until'].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
