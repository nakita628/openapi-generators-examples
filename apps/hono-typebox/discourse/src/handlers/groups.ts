import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const groupsHandler = new Hono()
  .get('/groups/:name.json', tbValidator('param', Type.Object({ name: Type.String() })), (c) => { throw new Error('Not implemented') })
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
              name: Type.String(),
              full_name: Type.Optional(Type.String()),
              bio_raw: Type.Optional(Type.String({ description: 'About Group' })),
              usernames: Type.Optional(Type.String({ description: 'comma,separated' })),
              owner_usernames: Type.Optional(Type.String({ description: 'comma,separated' })),
              automatic_membership_email_domains: Type.Optional(
                Type.String({ description: 'pipe|separated' }),
              ),
              visibility_level: Type.Optional(Type.Integer()),
              primary_group: Type.Optional(Type.Boolean()),
              flair_icon: Type.Optional(Type.String()),
              flair_upload_id: Type.Optional(Type.Integer()),
              flair_bg_color: Type.Optional(Type.String()),
              public_admission: Type.Optional(Type.Boolean()),
              public_exit: Type.Optional(Type.Boolean()),
              default_notification_level: Type.Optional(Type.Integer()),
              muted_category_ids: Type.Optional(Type.Array(Type.Integer())),
              regular_category_ids: Type.Optional(Type.Array(Type.Integer())),
              watching_category_ids: Type.Optional(Type.Array(Type.Integer())),
              tracking_category_ids: Type.Optional(Type.Array(Type.Integer())),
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
    '/groups/by-id/:id.json',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:name/members.json',
    tbValidator('param', Type.Object({ name: Type.String() })),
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
