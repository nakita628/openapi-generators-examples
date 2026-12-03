import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const userContentHandler = new Hono()
  .get(
    '/user-content/by-date.json',
    tbValidator('query', Type.Object({ date: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user-content/recent.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/user-content/url.json',
    tbValidator('query', Type.Object({ url: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user-content/user.json',
    tbValidator(
      'query',
      Type.Object({
        userID: Type.Optional(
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
