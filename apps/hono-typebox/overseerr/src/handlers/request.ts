import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const requestHandler = new Hono()
  .get(
    '/request',
    tbValidator(
      'query',
      Type.Object({
        take: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        skip: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        filter: Type.Optional(
          Type.Union([
            Type.Union([
              Type.Literal('all'),
              Type.Literal('approved'),
              Type.Literal('available'),
              Type.Literal('pending'),
              Type.Literal('processing'),
              Type.Literal('unavailable'),
              Type.Literal('failed'),
              Type.Literal('deleted'),
              Type.Literal('completed'),
            ]),
            Type.Null(),
          ]),
        ),
        sort: Type.Optional(
          Type.Union([Type.Literal('added'), Type.Literal('modified')], { default: 'added' }),
        ),
        requestedBy: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/request',
    tbValidator(
      'json',
      Type.Object({
        mediaType: Type.Union([Type.Literal('movie'), Type.Literal('tv')], { examples: ['movie'] }),
        mediaId: Type.Number({ examples: [123] }),
        tvdbId: Type.Optional(Type.Number({ examples: [123] })),
        seasons: Type.Optional(
          Type.Union([Type.Array(Type.Number({ minimum: 0 })), Type.Literal('all')]),
        ),
        is4k: Type.Optional(Type.Boolean({ examples: [false] })),
        serverId: Type.Optional(Type.Number()),
        profileId: Type.Optional(Type.Number()),
        rootFolder: Type.Optional(Type.String()),
        languageProfileId: Type.Optional(Type.Number()),
        userId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/request/count', (c) => { throw new Error('Not implemented') })
  .get(
    '/request/:requestId',
    tbValidator('param', Type.Object({ requestId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/request/:requestId',
    tbValidator('param', Type.Object({ requestId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        mediaType: Type.Union([Type.Literal('movie'), Type.Literal('tv')]),
        seasons: Type.Optional(Type.Array(Type.Number({ minimum: 0 }))),
        is4k: Type.Optional(Type.Boolean({ examples: [false] })),
        serverId: Type.Optional(Type.Number()),
        profileId: Type.Optional(Type.Number()),
        rootFolder: Type.Optional(Type.String()),
        languageProfileId: Type.Optional(Type.Number()),
        userId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/request/:requestId',
    tbValidator('param', Type.Object({ requestId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/request/:requestId/retry',
    tbValidator('param', Type.Object({ requestId: Type.String({ examples: ['1'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/request/:requestId/:status',
    tbValidator(
      'param',
      Type.Object({
        requestId: Type.String({ examples: ['1'] }),
        status: Type.Union([Type.Literal('approve'), Type.Literal('decline')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
