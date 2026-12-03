import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const qshowHandler = new Hono()
  .get('/qshow', tbValidator('query', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/qshow',
    tbValidator(
      'query',
      Type.Object({
        title: Type.String(),
        description: Type.Optional(Type.String()),
        tags: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/qshow', tbValidator('query', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/qshow',
    tbValidator(
      'query',
      Type.Object({
        id: Type.String(),
        title: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        tags: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/qshow/list',
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        public: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/qshow/quotes', tbValidator('query', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/qshow/quotes/add',
    tbValidator('query', Type.Object({ id: Type.String(), quoteid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/qshow/quotes/remove',
    tbValidator('query', Type.Object({ id: Type.String(), quoteid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
