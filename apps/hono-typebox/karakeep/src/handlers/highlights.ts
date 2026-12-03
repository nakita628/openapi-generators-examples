import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { HighlightIdSchema, CursorSchema } from '../components'

export const highlightsHandler = new Hono()
  .get(
    '/highlights',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(CursorSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/highlights',
    tbValidator(
      'json',
      Type.Object({
        bookmarkId: Type.String(),
        startOffset: Type.Number(),
        endOffset: Type.Number(),
        color: Type.Optional(
          Type.Union(
            [
              Type.Literal('yellow'),
              Type.Literal('red'),
              Type.Literal('green'),
              Type.Literal('blue'),
            ],
            { default: 'yellow' },
          ),
        ),
        text: Type.Union([Type.String(), Type.Null()]),
        prefix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        suffix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        note: Type.Union([Type.String(), Type.Null()]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/highlights/:highlightId',
    tbValidator('param', Type.Object({ highlightId: HighlightIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/highlights/:highlightId',
    tbValidator('param', Type.Object({ highlightId: HighlightIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/highlights/:highlightId',
    tbValidator('param', Type.Object({ highlightId: HighlightIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        color: Type.Optional(
          Type.Union([
            Type.Literal('yellow'),
            Type.Literal('red'),
            Type.Literal('green'),
            Type.Literal('blue'),
          ]),
        ),
        note: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
