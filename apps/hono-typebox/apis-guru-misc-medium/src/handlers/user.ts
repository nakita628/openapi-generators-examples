import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const userHandler = new Hono()
  .get(
    '/user/id_for/:username',
    tbValidator('param', Type.Object({ username: Type.String({ examples: ['nishu-jain'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id',
    tbValidator('param', Type.Object({ user_id: Type.String({ examples: ['1985b61817c3'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id/articles',
    tbValidator('param', Type.Object({ user_id: Type.String({ examples: ['1985b61817c3'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id/followers',
    tbValidator('param', Type.Object({ user_id: Type.String({ examples: ['1985b61817c3'] }) })),
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id/following',
    tbValidator('param', Type.Object({ user_id: Type.String({ examples: ['14d5c41e0264'] }) })),
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id/interests',
    tbValidator('param', Type.Object({ user_id: Type.String({ examples: ['1985b61817c3'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id/lists',
    tbValidator('param', Type.Object({ user_id: Type.String({ examples: ['5142451174a3'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id/publications',
    tbValidator('param', Type.Object({ user_id: Type.String({ examples: ['14d5c41e0264'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id/top_articles',
    tbValidator('param', Type.Object({ user_id: Type.String({ examples: ['1985b61817c3'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
