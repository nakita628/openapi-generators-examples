import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const groupsHandler = new Hono()
  .get('/groups/:id.json', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/groups/:id.json',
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
  .get(
    '/groups/:id/members.json',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/groups/:id/members.json',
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
          usernames: Type.Optional(
            Type.String({ description: 'comma separated list', examples: ['username1,username2'] }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:id/members.json',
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
          usernames: Type.Optional(
            Type.String({ description: 'comma separated list', examples: ['username1,username2'] }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
