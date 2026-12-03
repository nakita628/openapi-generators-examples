import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const postsHandler = new Hono()
  .get('/posts/:id.json', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/posts/:id.json',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          post: Type.Optional(
            Type.Object(
              { raw: Type.String(), edit_reason: Type.Optional(Type.String()) },
              { additionalProperties: false },
            ),
          ),
          bypass_bump: Type.Optional(
            Type.Boolean({
              description:
                'Skip bumping the topic when updating the post. Requires\nstaff or TL4 permissions.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/posts/:id.json',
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
          force_destroy: Type.Optional(
            Type.Boolean({
              description:
                'The `SiteSetting.can_permanently_delete` needs to be\nenabled first before this param can be used. Also this endpoint\nneeds to be called first without `force_destroy` and then followed\nup with a second call 5 minutes later with `force_destroy` to\npermanently delete.',
              examples: [true],
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/posts/:id/replies.json',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/posts/:id/locked.json',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('header', Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        locked: Type.String({ description: 'Whether to lock the post (true/false)' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
