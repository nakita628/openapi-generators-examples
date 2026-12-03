import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const mediaHandler = new Hono()
  .get(
    '/media',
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
              Type.Literal('available'),
              Type.Literal('partial'),
              Type.Literal('allavailable'),
              Type.Literal('processing'),
              Type.Literal('pending'),
              Type.Literal('deleted'),
            ]),
            Type.Null(),
          ]),
        ),
        sort: Type.Optional(
          Type.Union(
            [Type.Literal('added'), Type.Literal('modified'), Type.Literal('mediaAdded')],
            { default: 'added' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/media/:mediaId',
    tbValidator('param', Type.Object({ mediaId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/media/:mediaId/:status',
    tbValidator(
      'param',
      Type.Object({
        mediaId: Type.String(),
        status: Type.Union([
          Type.Literal('available'),
          Type.Literal('partial'),
          Type.Literal('processing'),
          Type.Literal('pending'),
          Type.Literal('unknown'),
          Type.Literal('deleted'),
        ]),
      }),
    ),
    tbValidator('json', Type.Object({ is4k: Type.Optional(Type.Boolean({ examples: [false] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/media/:mediaId/watch_data',
    tbValidator('param', Type.Object({ mediaId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
