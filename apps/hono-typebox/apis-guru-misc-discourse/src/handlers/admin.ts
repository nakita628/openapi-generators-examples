import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const adminHandler = new Hono()
  .get('/admin/backups.json', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/backups.json',
    tbValidator(
      'json',
      Type.Object({ with_uploads: Type.Boolean() }, { additionalProperties: false }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/backups/:filename',
    tbValidator('param', Type.Object({ filename: Type.String() })),
    tbValidator('query', Type.Object({ token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/backups/:filename',
    tbValidator('param', Type.Object({ filename: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/badges.json', (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/badges.json',
    tbValidator(
      'json',
      Type.Object(
        {
          badge_type_id: Type.Integer({
            description: 'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
          }),
          name: Type.String({ description: 'The name for the new badge.' }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/badges/:id.json',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          badge_type_id: Type.Integer({
            description: 'The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.',
          }),
          name: Type.String({ description: 'The name for the new badge.' }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/badges/:id.json',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/groups.json',
    tbValidator(
      'json',
      Type.Object(
        {
          group: Type.Object(
            {
              automatic_membership_email_domains: Type.Optional(
                Type.String({ description: 'pipe|separated' }),
              ),
              bio_raw: Type.Optional(Type.String({ description: 'About Group' })),
              default_notification_level: Type.Optional(Type.Integer()),
              flair_bg_color: Type.Optional(Type.String()),
              flair_icon: Type.Optional(Type.String()),
              flair_upload_id: Type.Optional(Type.Integer()),
              full_name: Type.Optional(Type.String()),
              muted_category_ids: Type.Optional(Type.Array(Type.Integer())),
              name: Type.String(),
              owner_usernames: Type.Optional(Type.String({ description: 'comma,separated' })),
              primary_group: Type.Optional(Type.Boolean()),
              public_admission: Type.Optional(Type.Boolean()),
              public_exit: Type.Optional(Type.Boolean()),
              regular_category_ids: Type.Optional(Type.Array(Type.Integer())),
              tracking_category_ids: Type.Optional(Type.Array(Type.Integer())),
              usernames: Type.Optional(Type.String({ description: 'comma,separated' })),
              visibility_level: Type.Optional(Type.Integer()),
              watching_category_ids: Type.Optional(Type.Array(Type.Integer())),
              watching_first_post_category_ids: Type.Optional(Type.Array(Type.Integer())),
            },
            { additionalProperties: false },
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/groups/:id.json',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/list/:flag.json',
    tbValidator(
      'param',
      Type.Object({
        flag: Type.Union([
          Type.Literal('active'),
          Type.Literal('new'),
          Type.Literal('staff'),
          Type.Literal('suspended'),
          Type.Literal('blocked'),
          Type.Literal('suspect'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        order: Type.Optional(
          Type.Union([
            Type.Literal('created'),
            Type.Literal('last_emailed'),
            Type.Literal('seen'),
            Type.Literal('username'),
            Type.Literal('email'),
            Type.Literal('trust_level'),
            Type.Literal('days_visited'),
            Type.Literal('posts_read'),
            Type.Literal('topics_viewed'),
            Type.Literal('posts'),
            Type.Literal('read_time'),
          ]),
        ),
        asc: Type.Optional(Type.Literal('true')),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        show_emails: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:id.json',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:id.json',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          block_email: Type.Optional(Type.Boolean()),
          block_ip: Type.Optional(Type.Boolean()),
          block_urls: Type.Optional(Type.Boolean()),
          delete_posts: Type.Optional(Type.Boolean()),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:id/anonymize.json',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users/:id/log_out.json',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:id/silence.json',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          message: Type.Optional(
            Type.String({ description: 'Will send an email with this message when present' }),
          ),
          post_action: Type.Optional(Type.String({ examples: ['delete'] })),
          reason: Type.Optional(Type.String()),
          silenced_till: Type.Optional(Type.String({ examples: ['2022-06-01T08:00:00.000Z'] })),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/:id/suspend.json',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          message: Type.Optional(
            Type.String({ description: 'Will send an email with this message when present' }),
          ),
          post_action: Type.Optional(Type.String({ examples: ['delete'] })),
          reason: Type.String(),
          suspend_until: Type.String({ examples: ['2121-02-22'] }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
