import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const messagesHandler = new Hono()
  .get(
    '/messages',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String(),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '10',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-query-id': Type.Optional(Type.String()),
        'x-cursor': Type.Optional(Type.String()),
        authorization: Type.Optional(Type.String({ default: 'Bearer <<YOUR_API_KEY_HERE>>' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/download',
    tbValidator('query', Type.Object({ query: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Bearer <<YOUR_API_KEY_HERE>>' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/download/:download_uuid',
    tbValidator('param', Type.Object({ download_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Bearer <<YOUR_API_KEY_HERE>>' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/:msg_id',
    tbValidator('param', Type.Object({ msg_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Bearer <<YOUR_API_KEY_HERE>>' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
